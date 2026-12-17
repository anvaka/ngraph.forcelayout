// Reads a database's tables, their columns and the foreign keys that join them from SQL: the
// CREATE TABLE, CREATE VIRTUAL TABLE, ALTER TABLE and CREATE INDEX statements that pg_dump,
// mysqldump, SQLite's .schema and schema tools write. Everything else (functions, triggers,
// inserts) is passed over, and views are only named.
//
// readSchema(text) gives {tables, references, views, notDrawn}:
// - a table is {id, name, schema, columns, partitions, shadows, virtual, sql}, and a column
//   {name, type, primary, notNull};
// - a reference is {from, to, columns, toColumns, name, one, optional}: table `from` holds
//   `columns`, which point at `toColumns` of table `to` (its primary key when the SQL doesn't
//   name them). It is `one` when no two rows of `from` may share those columns, and `optional`
//   when one of them may be null;
// - a table that inherits another's columns (INHERITS, PARTITION OF) is not a table of its own:
//   it is in its parent's `partitions`, and its references are its parent's;
// - a virtual table (CREATE VIRTUAL TABLE docs USING fts5(title, body)) has its module's name in
//   `virtual`, which is null for other tables, and the columns that its arguments name. The
//   tables that SQLite makes to keep its data (docs_data, docs_idx and so on) are not tables of
//   their own either: they are in its `shadows`;
// - a table's `sql` is the text of the statements that make it, as the input has them: its
//   CREATE statement, then the ALTER TABLE and CREATE INDEX statements on it;
// - `notDrawn` is what the text has but the drawing does not show, in the order of the text:
//   {text, why}, where `text` is a statement's first words or a key (posts.user_id → users).

const QUOTES = {'"': '"', '`': '`', '[': ']'};

// Words, quoted names, strings, numbers and single characters, each with where it starts and
// ends in the text; comments are dropped, and a dollar-quoted body (a Postgres function) is one
// string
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
      const end = Math.min(j + 1, n);
      tokens.push({kind: 'string', text: text.slice(i, end), start: i, end});
      i = end;
    } else if (c === '$' && /^\$[A-Za-z_]*\$/.test(text.slice(i, i + 64))) {
      const tag = text.slice(i, text.indexOf('$', i + 1) + 1);
      const close = text.indexOf(tag, i + tag.length);
      const end = close < 0 ? n : close + tag.length;
      tokens.push({kind: 'string', text: tag, start: i, end});
      i = end;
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
      const end = Math.min(j + 1, n);
      tokens.push({kind: 'name', text: name, quoted: true, start: i, end});
      i = end;
    } else if (/[A-Za-z_0-9\u0080-￿]/.test(c)) {
      let j = i + 1;
      while (j < n && /[A-Za-z_0-9$\u0080-￿]/.test(text[j])) j += 1;
      tokens.push({kind: 'name', text: text.slice(i, j), start: i, end: j});
      i = j;
    } else {
      tokens.push({kind: 'mark', text: c, start: i, end: i + 1});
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

// The name that a token gives where a name is expected, or null. SQLite takes a string in single
// quotes there, and its .schema writes the tables of a full-text index that way:
// CREATE TABLE 'docs_data'(...)
function nameOf(token) {
  if (!token) return null;
  if (token.kind === 'name') return token.text;
  if (token.kind === 'string' && token.text[0] === "'") return token.text.slice(1, -1).replace(/''/g, "'");
  return null;
}

// Names in SQL do not depend on case (Postgres keeps the case of a quoted name, but no schema
// has both "Users" and users)
const same = (a, b) => a === b || a.toLowerCase() === b.toLowerCase();

// Statements end at a ';' outside brackets (MySQL's DELIMITER lines wrap procedures, whose inner
// statements are passed over as any other that is not about tables). Each statement keeps its
// text, from its first word to its ';'
function statements(tokens, text) {
  const all = [];
  let current = [];
  let depth = 0;
  const end = last => all.push({tokens: current, start: current[0].start, sql: text.slice(current[0].start, last.end)});
  for (const token of tokens) {
    if (isMark(token, '(')) depth += 1;
    if (isMark(token, ')')) depth = Math.max(0, depth - 1);
    if (isMark(token, ';') && depth === 0) {
      if (current.length) end(token);
      current = [];
    } else {
      current.push(token);
    }
  }
  if (current.length) end(current[current.length - 1]);
  return all;
}

// The first words of a statement on one line of about 80 characters, without its comments
function brief(tokens, text) {
  let line = '';
  for (let i = 0; i < tokens.length; i++) {
    const word = text.slice(tokens[i].start, tokens[i].end).replace(/\s+/g, ' ');
    const gap = i > 0 && tokens[i - 1].end < tokens[i].start ? ' ' : '';
    if (line.length + gap.length + word.length > 80) return (line || word.slice(0, 80)) + ' …';
    line += gap + word;
  }
  return line;
}

// The tokens split at the commas outside brackets
function split(tokens) {
  const items = [];
  let item = [];
  let depth = 0;
  for (const token of tokens) {
    if (isMark(token, '(')) depth += 1;
    if (isMark(token, ')')) depth -= 1;
    if (isMark(token, ',') && depth === 0) {
      items.push(item);
      item = [];
    } else {
      item.push(token);
    }
  }
  if (item.length) items.push(item);
  return items;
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
    // The tokens that are left
    rest() {
      const rest = tokens.slice(at);
      at = tokens.length;
      return rest;
    },
    // A name, maybe with its schema: "public"."film" or sakila.film
    name() {
      const parts = [];
      do {
        const name = nameOf(tokens[at]);
        if (name === null) break;
        parts.push(name);
        at += 1;
      } while (isMark(tokens[at], '.') && (at += 1));
      return parts.length ? {name: parts[parts.length - 1], schema: parts.length > 1 ? parts[parts.length - 2] : null} : null;
    },
    // The tokens between this '(' and its ')', split at the commas between them
    list() {
      if (!isMark(tokens[at], '(')) return null;
      const start = at;
      let depth = 0;
      while (at < tokens.length) {
        const token = tokens[at++];
        if (isMark(token, '(')) depth += 1;
        if (isMark(token, ')')) depth -= 1;
        if (depth === 0) break;
      }
      return split(tokens.slice(start + 1, depth === 0 ? at - 1 : at));
    },
    // A list of names: (film_id, actor_id)
    names() {
      const items = api.list();
      return items ? items.map(item => nameOf(item[0])).filter(Boolean) : null;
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
// The tables that SQLite's modules make to keep a virtual table's data: docs_data, docs_idx and
// so on for CREATE VIRTUAL TABLE docs USING fts5(...). These are the names SQLite documents
const SHADOWS = {
  fts3: ['content', 'segments', 'segdir', 'docsize', 'stat'],
  fts4: ['content', 'segments', 'segdir', 'docsize', 'stat'],
  fts5: ['data', 'idx', 'content', 'docsize', 'config'],
  rtree: ['node', 'parent', 'rowid'],
  rtree_i32: ['node', 'parent', 'rowid'],
  geopoly: ['node', 'parent', 'rowid']
};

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

// Whether an item of a table's list has '=' outside its brackets: the arguments of a virtual
// table that are options (tokenize = 'porter', content='posts') rather than columns
function hasEquals(item) {
  let depth = 0;
  for (const token of item) {
    if (isMark(token, '(')) depth += 1;
    if (isMark(token, ')')) depth -= 1;
    if (isMark(token, '=') && depth === 0) return true;
  }
  return false;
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
  // ALTER TABLE and CREATE INDEX statements, which are part of their table's sql
  const later = [];
  // What is read but not drawn, with where it is in the text
  const notDrawn = [];
  // The tables that the text makes but that are not drawn
  const skipped = [];

  const keyOf = (name, schema) => (schema ? schema + '.' : '') + name;
  const tableOf = ref => byKey.get(keyOf(ref.name, ref.schema)) ||
    (!ref.schema ? tables.find(table => table.name === ref.name) : byKey.get(ref.name)) ||
    tables.find(table => same(table.name, ref.name) && (!ref.schema || !table.schema || same(table.schema, ref.schema)));
  // Why a table that a statement names is not there to draw
  const missing = ref => {
    const name = keyOf(ref.name, ref.schema);
    return skipped.some(other => same(other.name, ref.name)) ? `the table ${name} is not drawn` : `there is no table ${name} in the text`;
  };

  for (const statement of statements(tokenize(text), text)) {
    const s = cursor(statement.tokens);
    const skip = (why, ref) => {
      notDrawn.push({at: statement.start, text: brief(statement.tokens, text), why});
      if (ref) skipped.push(ref);
    };
    if (s.take('CREATE')) {
      s.take('OR', 'REPLACE');
      if (s.take('GLOBAL') || s.take('LOCAL') || is(s.peek(), 'TEMPORARY') || is(s.peek(), 'TEMP')) {
        s.take('TEMPORARY') || s.take('TEMP');
        s.take('UNLOGGED');
        if (s.take('TABLE')) skip('a temporary table', (s.take('IF', 'NOT', 'EXISTS'), s.name()));
        continue;
      }
      s.take('UNLOGGED') || s.take('FOREIGN');
      if (s.take('VIRTUAL')) s.take('TABLE') && readTable(s, statement, skip, true);
      else if (s.take('MATERIALIZED')) s.take('VIEW') && views.push(s.name());
      else if (s.take('VIEW')) views.push((s.take('IF', 'NOT', 'EXISTS'), s.name()));
      else if (s.take('TABLE')) readTable(s, statement, skip, false);
      else {
        const unique = s.take('UNIQUE');
        s.take('CLUSTERED') || s.take('NONCLUSTERED') || s.take('FULLTEXT') || s.take('SPATIAL');
        if (s.take('INDEX')) readIndex(s, statement, unique);
      }
    } else if (s.take('ALTER', 'TABLE')) {
      s.take('ONLY') || s.take('IF', 'EXISTS');
      s.take('ONLY');
      const ref = s.name();
      if (!ref) continue;
      const commands = split(s.rest());
      // A table's SQL has what shapes it (columns, keys, defaults), not who owns it or how it is
      // kept: pg_dump's OWNER TO after every table is left out
      if (commands.some(command => !command.length || !ASIDE.has(command[0].text.toUpperCase()))) later.push({ref, sql: statement.sql});
      // One ALTER may do several things: ADD ..., ADD ..., ALTER COLUMN ... An ADD may come
      // after other words (SQL Server's WITH CHECK ADD CONSTRAINT), but what an ALTER COLUMN
      // adds is not a column (Postgres' ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY)
      let reported = false;
      for (const command of commands) {
        const add = command.findIndex(token => is(token, 'ADD'));
        if (add < 0 || is(command[0], 'ALTER')) continue;
        const item = command.slice(add + 1);
        if (isConstraint(item)) {
          readConstraint(item, ref);
          continue;
        }
        // ADD [COLUMN] [IF NOT EXISTS] name type
        let start = is(item[0], 'COLUMN') ? 1 : 0;
        if (is(item[start], 'IF') && is(item[start + 1], 'NOT') && is(item[start + 2], 'EXISTS')) start += 3;
        if (item.length <= start) continue;
        const table = tableOf(ref);
        if (table) readColumn(table, ref, item.slice(start));
        else if (!reported) {
          skip(missing(ref));
          reported = true;
        }
      }
    }
  }

  // CREATE [VIRTUAL] TABLE [IF NOT EXISTS] name ...
  function readTable(s, statement, skip, virtual) {
    s.take('IF', 'NOT', 'EXISTS');
    const ref = s.name();
    if (!ref) return skip('its name could not be read');
    // SQLite keeps its own tables in the schema, and .schema prints them: sqlite_sequence for
    // AUTOINCREMENT, sqlite_stat1 after ANALYZE. No other table may have a name like these
    if (/^sqlite_/i.test(ref.name)) return skip('SQLite keeps this table for itself', ref);
    const key = keyOf(ref.name, ref.schema);
    if (byKey.has(key)) return skip('an earlier statement makes a table of this name');
    const table = {id: key, name: ref.name, schema: ref.schema, columns: [], partitions: [], shadows: [],
      virtual: null, parent: null, key: null, create: statement.sql, later: []};
    if (virtual) {
      if (!s.take('USING') || nameOf(s.peek()) === null) return skip('the module that makes it could not be read', ref);
      table.virtual = nameOf(s.next()).toLowerCase();
      readArguments(table, s.list() || []);
    } else {
      if (s.take('PARTITION', 'OF')) table.parent = s.name();
      const items = s.list();
      if (!items && !table.parent) {
        return skip(is(s.peek(), 'AS') ? 'a table made from a query has no columns to show' : 'its columns could not be read', ref);
      }
      for (const item of items || []) {
        if (isConstraint(item)) readConstraint(item, ref);
        else readColumn(table, ref, item);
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
    }
    byKey.set(key, table);
    tables.push(table);
  }

  // A virtual table's arguments are up to its module. Those that start with a name and have no
  // '=' are columns, and what follows the name is said about the column (fts5's title
  // UNINDEXED); the others are options (tokenize = 'porter', content='posts'). An R-tree's
  // auxiliary columns start with '+', and FTS3 and FTS4 take tokenize without '=' too
  function readArguments(table, args) {
    for (const arg of args) {
      if (hasEquals(arg) || is(arg[0], 'TOKENIZE')) continue;
      const at = isMark(arg[0], '+') ? 1 : 0;
      const name = nameOf(arg[at]);
      if (name !== null) table.columns.push({name, type: typeText(arg.slice(at + 1)), primary: false, notNull: false});
    }
  }

  function readColumn(table, ref, item) {
    const c = cursor(item);
    const name = nameOf(c.next());
    if (name === null) return;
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
        if (to) references.push({from: ref, to, columns: [name], toColumns: c.names(), name: null, at: item[0].start});
      } else {
        c.next();
      }
    }
  }

  function readConstraint(item, ref) {
    const c = cursor(item);
    let name = null;
    // (MySQL lets the name out: CONSTRAINT FOREIGN KEY ...)
    if (c.take('CONSTRAINT') && !['PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK'].some(word => is(c.peek(), word))) name = nameOf(c.next());
    if (c.take('PRIMARY', 'KEY')) {
      c.take('CLUSTERED') || c.take('NONCLUSTERED');
      primaries.push({ref, columns: c.names() || []});
    } else if (c.take('FOREIGN', 'KEY')) {
      if (c.peek() && c.peek().kind === 'name') c.next();   // MySQL: FOREIGN KEY name (column)
      const columns = c.names() || [];
      if (!c.take('REFERENCES')) return;
      const to = c.name();
      if (to && columns.length) references.push({from: ref, to, columns, toColumns: c.names(), name, at: item[0].start});
    } else if (c.take('UNIQUE')) {
      c.take('KEY') || c.take('INDEX');
      if (c.peek() && c.peek().kind === 'name' && !is(c.peek(), 'USING')) c.next();   // its name
      if (c.take('USING')) c.next();
      uniques.push({ref, columns: c.names() || []});
    }
  }

  // CREATE [UNIQUE] INDEX [CONCURRENTLY] [IF NOT EXISTS] [name] ON [ONLY] table [USING method] (columns)
  function readIndex(s, statement, unique) {
    s.take('CONCURRENTLY');
    s.take('IF', 'NOT', 'EXISTS');
    if (!is(s.peek(), 'ON')) s.name();
    if (!s.take('ON')) return;
    s.take('ONLY');
    const ref = s.name();
    if (!ref) return;
    later.push({ref, sql: statement.sql});
    if (s.take('USING')) s.next();
    const columns = s.names();
    if (unique && columns && columns.length) uniques.push({ref, columns});
  }

  // Keys that statements after a table gave it. A table's key keeps the order that its PRIMARY
  // KEY (...) gives, which is the order of the columns that a reference without them points at
  for (const {ref, columns} of primaries) {
    const table = tableOf(ref);
    if (!table) continue;
    const key = columns.map(name => table.columns.find(column => same(column.name, name))).filter(Boolean);
    for (const column of key) {
      column.primary = true;
      column.notNull = true;
    }
    if (key.length) table.key = key.map(column => column.name);
  }
  const primaryOf = table => table.key || table.columns.filter(column => column.primary).map(column => column.name);

  const sameSet = (a, b) => a.length === b.length && a.every(name => b.some(other => same(name, other)));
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
    return [primaryOf(table), ...(uniqueSets.get(table) || [])].some(key => key.length > 0 && sameSet(key, columns));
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
  // So are the tables that keep a virtual table's data, but they are not drawn at all: they are
  // how the module stores the table, not what the schema's author made
  for (const table of tables) {
    if (table.virtual || table.partOf) continue;
    const owner = tables.find(other => other.virtual && other.schema === table.schema &&
      (SHADOWS[other.virtual] || []).some(suffix => same(table.name, other.name + '_' + suffix)));
    if (owner) {
      owner.shadows.push(table.name);
      table.shadowOf = owner;
    }
  }
  const drawn = table => table && (table.partOf || table);

  // References between drawn tables, once each, with the columns they point at
  const seen = new Set();
  const joined = [];
  const keyText = ({from, to, columns}) => {
    const named = columns.length > 1 ? `(${columns.join(', ')})` : columns[0];
    return `${keyOf(from.name, from.schema)}.${named} → ${keyOf(to.name, to.schema)}`;
  };
  for (const reference of references) {
    const own = tableOf(reference.from);
    const target = tableOf(reference.to);
    const from = drawn(own);
    const to = drawn(target);
    const shadow = [own, target].find(table => table && table.shadowOf);
    if (!from || !to || shadow) {
      const why = !from ? missing(reference.from) : !to ? missing(reference.to) :
        `${shadow.name} keeps the data of the virtual table ${shadow.shadowOf.name}`;
      notDrawn.push({at: reference.at, text: keyText(reference), why});
      continue;
    }
    // The columns go by the names their tables give them, which a key may write in another case
    const columnOf = name => own.columns.find(column => same(column.name, name)) || from.columns.find(column => same(column.name, name));
    const columns = reference.columns.map(name => (columnOf(name) || {name}).name);
    let toColumns = reference.toColumns;
    if (!toColumns || !toColumns.length) toColumns = primaryOf(to);
    if (!toColumns.length) toColumns = columns;
    toColumns = toColumns.map(name => (to.columns.find(column => same(column.name, name)) || {name}).name);
    const key = [from.id, columns.join(), to.id, toColumns.join()].join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    // One row at most points at each row it points at (a unique key), and the key may be null
    const one = isUnique(own, columns) || (own !== from && isUnique(from, columns));
    const optional = columns.some(name => { const column = columnOf(name); return !!column && !column.notNull; });
    joined.push({from: from.id, to: to.id, columns, toColumns, name: reference.name, one, optional});
  }

  // A table's statements: what makes it, then what changes it and its indexes
  for (const {ref, sql} of later) {
    const table = tableOf(ref);
    if (table) table.later.push(sql);
  }

  const shown = tables.filter(table => !table.partOf && !table.shadowOf).map(table => ({
    id: table.id, name: table.name, schema: table.schema, columns: table.columns, partitions: table.partitions,
    shadows: table.shadows, virtual: table.virtual, sql: [table.create, ...table.later].join('\n')
  }));
  const unseen = notDrawn.sort((a, b) => a.at - b.at).map(({text, why}) => ({text, why}));
  if (!shown.length) {
    throw new Error(unseen.length
      ? `There is no table to draw in this text (${unseen[0].text}: ${unseen[0].why})`
      : 'There is no CREATE TABLE statement in this text');
  }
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
  return {tables: shown, references: joined, views: views.filter(Boolean).map(view => view.name), notDrawn: unseen};
}

// What an ALTER TABLE command starts with when it changes who owns the table or how it is kept,
// not what it holds
const ASIDE = new Set(['OWNER', 'SET', 'RESET', 'ENABLE', 'DISABLE', 'REPLICA', 'CLUSTER', 'FORCE', 'NO']);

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
