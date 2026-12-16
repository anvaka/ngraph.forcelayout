// Reads a database's tables, their columns and the foreign keys that join them from SQL: the
// CREATE TABLE and ALTER TABLE statements that pg_dump, mysqldump, SQLite's .schema and schema
// tools write. Everything else (views, functions, triggers, inserts) is passed over.
//
// readSchema(text) gives {tables, references, views}:
// - a table is {id, name, schema, columns, partitions}, and a column {name, type, primary,
//   notNull};
// - a reference is {from, to, columns, toColumns, name}: table `from` holds `columns`, which
//   point at `toColumns` of table `to` (its primary key when the SQL doesn't name them);
// - a table that inherits another's columns (INHERITS, PARTITION OF) is not a table of its own:
//   it is in its parent's `partitions`, and its references are its parent's.

const QUOTES = {'"': '"', '`': '`', '[': ']'};

// Words, quoted names, strings, numbers and single characters; comments are dropped, and a
// dollar-quoted body (a Postgres function) is one string
function tokenize(text) {
  const tokens = [];
  let i = 0;
  const n = text.length;
  while (i < n) {
    const c = text[i];
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f') {
      i += 1;
    } else if (c === '-' && text[i + 1] === '-') {
      i = lineEnd(text, i);
    } else if (c === '#' && (i === 0 || text[i - 1] === '\n')) {
      i = lineEnd(text, i);   // a MySQL comment
    } else if (c === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      i = end < 0 ? n : end + 2;
    } else if (c === "'") {
      let j = i + 1;
      // ('' and \' are quotes inside it)
      while (j < n && !(text[j] === "'" && text[j + 1] !== "'")) j += text[j] === "'" || text[j] === '\\' ? 2 : 1;
      tokens.push({kind: 'string', text: text.slice(i, j + 1)});
      i = j + 1;
    } else if (c === '$' && /^\$[A-Za-z_]*\$/.test(text.slice(i, i + 64))) {
      const tag = text.slice(i, text.indexOf('$', i + 1) + 1);
      const end = text.indexOf(tag, i + tag.length);
      tokens.push({kind: 'string', text: tag});
      i = end < 0 ? n : end + tag.length;
    } else if (QUOTES[c] && !(c === '[' && /[\]\d]/.test(text[i + 1] || ''))) {
      const close = QUOTES[c];
      let j = i + 1;
      let name = '';
      while (j < n) {
        if (text[j] === close && text[j + 1] === close) { name += close; j += 2; continue; }
        if (text[j] === close) break;
        name += text[j];
        j += 1;
      }
      tokens.push({kind: 'name', text: name, quoted: true});
      i = j + 1;
    } else if (/[A-Za-z_0-9\u0080-￿]/.test(c)) {
      let j = i + 1;
      while (j < n && /[A-Za-z_0-9$\u0080-￿]/.test(text[j])) j += 1;
      tokens.push({kind: 'name', text: text.slice(i, j)});
      i = j;
    } else {
      tokens.push({kind: 'mark', text: c});
      i += 1;
    }
  }
  return tokens;
}

function lineEnd(text, i) {
  const end = text.indexOf('\n', i);
  return end < 0 ? text.length : end + 1;
}

// A word, whatever its case (a quoted name is never a word)
const is = (token, word) => token && token.kind === 'name' && !token.quoted && token.text.toUpperCase() === word;
const isMark = (token, mark) => token && token.kind === 'mark' && token.text === mark;

// Statements end at a ';' outside brackets (MySQL's DELIMITER lines wrap procedures, whose inner
// statements are passed over as any other that is not about tables)
function statements(tokens) {
  const all = [];
  let current = [];
  let depth = 0;
  for (const token of tokens) {
    if (isMark(token, '(')) depth += 1;
    if (isMark(token, ')')) depth = Math.max(0, depth - 1);
    if (isMark(token, ';') && depth === 0) {
      if (current.length) all.push(current);
      current = [];
    } else {
      current.push(token);
    }
  }
  if (current.length) all.push(current);
  return all;
}

// A reader of one statement's tokens
function cursor(tokens) {
  let at = 0;
  const api = {
    peek: (ahead = 0) => tokens[at + ahead],
    next: () => tokens[at++],
    done: () => at >= tokens.length,
    take(...words) {
      if (!words.every((word, i) => is(tokens[at + i], word))) return false;
      at += words.length;
      return true;
    },
    takeMark(mark) {
      if (!isMark(tokens[at], mark)) return false;
      at += 1;
      return true;
    },
    // A name, maybe with its schema: "public"."film" or sakila.film
    name() {
      const parts = [];
      do {
        const token = tokens[at];
        if (!token || token.kind !== 'name') break;
        parts.push(token.text);
        at += 1;
      } while (isMark(tokens[at], '.') && (at += 1));
      return parts.length ? {name: parts[parts.length - 1], schema: parts.length > 1 ? parts[parts.length - 2] : null} : null;
    },
    // The tokens between this '(' and its ')', split at the commas between them
    list() {
      if (!isMark(tokens[at], '(')) return null;
      at += 1;
      const items = [];
      let item = [];
      let depth = 0;
      while (at < tokens.length) {
        const token = tokens[at++];
        if (isMark(token, '(')) depth += 1;
        if (isMark(token, ')')) {
          if (depth === 0) break;
          depth -= 1;
        }
        if (isMark(token, ',') && depth === 0) {
          items.push(item);
          item = [];
        } else {
          item.push(token);
        }
      }
      if (item.length) items.push(item);
      return items;
    },
    // A list of names: (film_id, actor_id)
    names() {
      const items = api.list();
      return items ? items.map(item => item[0] && item[0].text).filter(Boolean) : null;
    }
  };
  return api;
}

// The words that end a column's type and start what is said about the column
const AFTER_TYPE = new Set(['NOT', 'NULL', 'DEFAULT', 'PRIMARY', 'REFERENCES', 'UNIQUE', 'CHECK',
  'CONSTRAINT', 'COLLATE', 'GENERATED', 'AUTO_INCREMENT', 'AUTOINCREMENT', 'COMMENT', 'ON',
  'IDENTITY', 'CHARSET', 'AS', 'ENCODE', 'DISTKEY', 'SORTKEY', 'INVISIBLE', 'VISIBLE', 'STORED',
  'VIRTUAL', 'WITHOUT']);
// The words that start what a table's list holds besides columns
const CONSTRAINTS = new Set(['CONSTRAINT', 'PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK', 'EXCLUDE', 'LIKE']);
// These start an index in MySQL, but Postgres and SQLite let a column have one as its name
// (key varchar(50), or Sakila's fulltext tsvector)
const INDEXES = new Set(['KEY', 'INDEX', 'FULLTEXT', 'SPATIAL']);

// Whether an item of a table's list is a constraint or an index rather than a column. An index
// is [FULLTEXT | SPATIAL] [KEY | INDEX] [name] [USING method] (columns); what a column's type
// has in its brackets is a number
function isConstraint(item) {
  const first = item[0];
  if (!first || first.kind !== 'name' || first.quoted) return false;
  const word = first.text.toUpperCase();
  if (CONSTRAINTS.has(word)) return true;
  if (word === 'PERIOD') return is(item[1], 'FOR');
  if (!INDEXES.has(word)) return false;
  let at = 1;
  if (is(item[at], 'KEY') || is(item[at], 'INDEX')) at += 1;
  if (item[at] && item[at].kind === 'name' && !is(item[at], 'USING')) at += 1;
  if (is(item[at], 'USING')) return true;
  const inside = item[at + 1];
  return isMark(item[at], '(') && !!inside && !/^\d/.test(inside.text) && !is(inside, 'MAX');
}

export function readSchema(text) {
  if (typeof text !== 'string') throw new Error('readSchema() takes the text of SQL statements');
  const tables = [];
  const byKey = new Map();
  const references = [];
  const views = [];
  const primaries = [];
  // Sets of columns that no two rows share: UNIQUE on a column, in a table, or as an index
  const uniques = [];

  const keyOf = (name, schema) => (schema ? schema + '.' : '') + name;
  const tableOf = ref => byKey.get(keyOf(ref.name, ref.schema)) || (!ref.schema ? tables.find(table => table.name === ref.name) : byKey.get(ref.name));

  for (const tokens of statements(tokenize(text))) {
    const s = cursor(tokens);
    if (s.take('CREATE')) {
      s.take('OR', 'REPLACE');
      if (s.take('TEMPORARY') || s.take('TEMP') || s.take('GLOBAL') || s.take('LOCAL')) continue;
      s.take('UNLOGGED') || s.take('FOREIGN') || s.take('VIRTUAL');
      if (s.take('MATERIALIZED')) s.take('VIEW') && views.push(s.name());
      else if (s.take('VIEW')) views.push((s.take('IF', 'NOT', 'EXISTS'), s.name()));
      else if (s.take('TABLE')) readTable(s);
      else if (s.take('UNIQUE')) {
        s.take('CLUSTERED') || s.take('NONCLUSTERED');
        if (s.take('INDEX')) readUniqueIndex(s);
      }
    } else if (s.take('ALTER', 'TABLE')) {
      s.take('ONLY') || s.take('IF', 'EXISTS');
      s.take('ONLY');
      const ref = s.name();
      if (!ref) continue;
      // One ALTER may add several constraints: ADD ..., ADD ...
      while (!s.done()) {
        if (!s.take('ADD')) {
          s.next();
          continue;
        }
        const item = [];
        let depth = 0;
        while (!s.done() && !(isMark(s.peek(), ',') && depth === 0)) {
          const token = s.next();
          if (isMark(token, '(')) depth += 1;
          if (isMark(token, ')')) depth -= 1;
          item.push(token);
        }
        s.takeMark(',');
        if (isConstraint(item)) {
          readConstraint(item, ref);
        } else {
          // ADD [COLUMN] [IF NOT EXISTS] name type
          const table = tableOf(ref);
          let start = is(item[0], 'COLUMN') ? 1 : 0;
          if (is(item[start], 'IF') && is(item[start + 1], 'NOT') && is(item[start + 2], 'EXISTS')) start += 3;
          if (table && item.length > start) readColumn(table, ref, item.slice(start));
        }
      }
    }
  }

  function readTable(s) {
    s.take('IF', 'NOT', 'EXISTS');
    const ref = s.name();
    if (!ref) return;
    const table = {id: keyOf(ref.name, ref.schema), name: ref.name, schema: ref.schema, columns: [], partitions: [], parent: null};
    if (s.take('PARTITION', 'OF')) table.parent = s.name();
    const items = s.list();
    if (!items && !table.parent) return;   // CREATE TABLE ... AS SELECT: no columns to show
    for (const item of items || []) {
      const first = item[0];
      if (!first) continue;
      if (isConstraint(item)) {
        readConstraint(item, ref);
        continue;
      }
      readColumn(table, ref, item);
    }
    // INHERITS (payment) comes after the list
    while (!s.done()) {
      if (s.take('INHERITS')) {
        const parents = s.list();
        if (parents && parents[0]) table.parent = cursor(parents[0]).name();
      } else {
        s.next();
      }
    }
    const key = table.id;
    if (byKey.has(key)) return;
    byKey.set(key, table);
    tables.push(table);
  }

  function readColumn(table, ref, item) {
    const c = cursor(item);
    const name = c.next().text;
    const type = [];
    let depth = 0;
    while (!c.done()) {
      const token = c.peek();
      if (depth === 0 && token.kind === 'name' && !token.quoted && AFTER_TYPE.has(token.text.toUpperCase())) break;
      if (depth === 0 && is(token, 'CHARACTER') && is(c.peek(1), 'SET')) break;
      if (isMark(token, '(')) depth += 1;
      if (isMark(token, ')')) depth -= 1;
      type.push(c.next());
    }
    const column = {name, type: typeText(type), primary: false, notNull: false};
    table.columns.push(column);
    while (!c.done()) {
      if (c.take('PRIMARY', 'KEY')) {
        column.primary = true;
        column.notNull = true;
      } else if (c.take('NOT', 'NULL')) {
        column.notNull = true;
      } else if (c.take('UNIQUE')) {
        uniques.push({ref, columns: [name]});
      } else if (c.take('REFERENCES')) {
        const to = c.name();
        if (to) references.push({from: ref, to, columns: [name], toColumns: c.names(), name: null});
      } else {
        c.next();
      }
    }
  }

  function readConstraint(item, ref) {
    const c = cursor(item);
    let name = null;
    // (MySQL lets the name out: CONSTRAINT FOREIGN KEY ...)
    if (c.take('CONSTRAINT') && !['PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK'].some(word => is(c.peek(), word))) name = c.next().text;
    if (c.take('PRIMARY', 'KEY')) {
      c.take('CLUSTERED') || c.take('NONCLUSTERED');
      primaries.push({ref, columns: c.names() || []});
    } else if (c.take('FOREIGN', 'KEY')) {
      if (c.peek() && c.peek().kind === 'name') c.next();   // MySQL: FOREIGN KEY name (column)
      const columns = c.names() || [];
      if (!c.take('REFERENCES')) return;
      const to = c.name();
      if (to && columns.length) references.push({from: ref, to, columns, toColumns: c.names(), name});
    } else if (c.take('UNIQUE')) {
      c.take('KEY') || c.take('INDEX');
      if (c.peek() && c.peek().kind === 'name' && !is(c.peek(), 'USING')) c.next();   // its name
      if (c.take('USING')) c.next();
      uniques.push({ref, columns: c.names() || []});
    }
  }

  // CREATE UNIQUE INDEX [CONCURRENTLY] [IF NOT EXISTS] [name] ON [ONLY] table [USING method] (columns)
  function readUniqueIndex(s) {
    s.take('CONCURRENTLY');
    s.take('IF', 'NOT', 'EXISTS');
    if (!is(s.peek(), 'ON')) s.name();
    if (!s.take('ON')) return;
    s.take('ONLY');
    const ref = s.name();
    if (s.take('USING')) s.next();
    const columns = s.names();
    if (ref && columns && columns.length) uniques.push({ref, columns});
  }

  // Keys that statements after a table gave it
  for (const {ref, columns} of primaries) {
    const table = tableOf(ref);
    if (!table) continue;
    for (const column of table.columns) {
      if (columns.includes(column.name)) {
        column.primary = true;
        column.notNull = true;
      }
    }
  }

  const sameSet = (a, b) => a.length === b.length && a.every(name => b.includes(name));
  const uniqueSets = new Map();
  for (const {ref, columns} of uniques) {
    const table = tableOf(ref);
    if (!table || !columns.length) continue;
    if (!uniqueSets.has(table)) uniqueSets.set(table, []);
    uniqueSets.get(table).push(columns);
  }
  // Whether no two rows of a table share these columns' values: they are its primary key, or a
  // unique set
  function isUnique(table, columns) {
    const primary = table.columns.filter(column => column.primary).map(column => column.name);
    return [primary, ...(uniqueSets.get(table) || [])].some(key => key.length > 0 && sameSet(key, columns));
  }

  // A table that inherits another's columns is drawn as part of it
  for (const table of tables) {
    if (!table.parent) continue;
    const parent = tableOf(table.parent);
    if (parent && parent !== table) {
      parent.partitions.push(table.name);
      table.partOf = parent;
    }
  }
  const drawn = table => table && (table.partOf || table);

  // References between drawn tables, once each, with the columns they point at
  const seen = new Set();
  const joined = [];
  for (const reference of references) {
    const from = drawn(tableOf(reference.from));
    const to = drawn(tableOf(reference.to));
    if (!from || !to) continue;
    let toColumns = reference.toColumns;
    if (!toColumns || !toColumns.length) toColumns = to.columns.filter(column => column.primary).map(column => column.name);
    if (!toColumns.length) toColumns = reference.columns;
    const key = [from.id, reference.columns.join(), to.id, toColumns.join()].join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    // One row at most points at each row it points at (a unique key), and the key may be null
    const own = tableOf(reference.from);
    const columnOf = name => own.columns.find(column => column.name === name) || from.columns.find(column => column.name === name);
    const one = isUnique(own, reference.columns) || (own !== from && isUnique(from, reference.columns));
    const optional = reference.columns.some(name => { const column = columnOf(name); return !!column && !column.notNull; });
    joined.push({from: from.id, to: to.id, columns: reference.columns, toColumns, name: reference.name, one, optional});
  }

  const shown = tables.filter(table => !table.partOf).map(({id, name, schema, columns, partitions}) => ({id, name, schema, columns, partitions}));
  if (!shown.length) throw new Error('There is no CREATE TABLE statement in this text');
  // One schema: tables go by their names alone
  const schemas = new Set(shown.map(table => table.schema || ''));
  if (schemas.size === 1) {
    const ids = new Map(shown.map(table => [table.id, table.name]));
    for (const table of shown) table.id = ids.get(table.id);
    for (const reference of joined) {
      reference.from = ids.get(reference.from);
      reference.to = ids.get(reference.to);
    }
  }
  return {tables: shown, references: joined, views: views.filter(Boolean).map(view => view.name)};
}

// The type as people write it: lower case, the long Postgres names short
const SHORT = [
  [/^character varying/, 'varchar'],
  [/^character\b/, 'char'],
  [/^timestamp\s*(\(\d+\))?\s+without time zone/, 'timestamp$1'],
  [/^timestamp\s*(\(\d+\))?\s+with time zone/, 'timestamptz$1'],
  [/^time\s*(\(\d+\))?\s+without time zone/, 'time$1'],
  [/^time\s*(\(\d+\))?\s+with time zone/, 'timetz$1'],
  [/^double precision/, 'double'],
  [/^(enum|set)\s*\(.*\)$/, '$1']
];

function typeText(tokens) {
  let text = '';
  for (const token of tokens) {
    const word = token.kind === 'name' && !token.quoted ? token.text.toLowerCase() : token.text;
    const tight = token.kind === 'mark' || /[(.[]$/.test(text) || text === '';
    text += (tight ? '' : ' ') + word;
  }
  text = text.replace(/\s*,\s*/g, ',').replace(/^[a-z_]+\./, '');
  for (const [pattern, short] of SHORT) text = text.replace(pattern, short);
  return text;
}
