// node --test src/schema/sql.test.mjs (from demo/)
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readSchema} from './sql.js';

// node:sqlite comes with Node 22.5 and later, behind a flag before 22.13. Without it the tests
// that compare readSchema with SQLite are skipped
let DatabaseSync = null;
try {
  ({DatabaseSync} = await import('node:sqlite'));
} catch {
  // Those tests say why they are skipped
}

const columns = table => table.columns.map(column => `${column.primary ? '*' : ''}${column.name} ${column.type}`);
const keys = references => references.map(r => `${r.from}.${r.columns} -> ${r.to}.${r.toColumns}`);

test('Postgres, as pg_dump writes it: keys added after the tables, functions passed over', () => {
  const {tables, references, views} = readSchema(`
    -- a comment; with a semicolon
    CREATE TYPE mpaa_rating AS ENUM ('G', 'PG');
    CREATE TABLE public.language (
        language_id integer DEFAULT nextval('language_language_id_seq'::regclass) NOT NULL,
        name character(20) NOT NULL,
        last_update timestamp without time zone DEFAULT now() NOT NULL
    );
    CREATE TABLE public.film (
        film_id integer NOT NULL,
        title character varying(255) NOT NULL,
        language_id integer NOT NULL,
        original_language_id integer,
        rental_rate numeric(4,2) DEFAULT 4.99 NOT NULL,
        rating public.mpaa_rating DEFAULT 'G'::public.mpaa_rating,
        special_features text[]
    );
    CREATE FUNCTION f() RETURNS void AS $$
      BEGIN CREATE TEMPORARY TABLE tmp (id int PRIMARY KEY); END;
    $$ LANGUAGE plpgsql;
    CREATE VIEW film_list AS SELECT film.title FROM film;
    ALTER TABLE ONLY public.language ADD CONSTRAINT language_pkey PRIMARY KEY (language_id);
    ALTER TABLE ONLY public.film ADD CONSTRAINT film_pkey PRIMARY KEY (film_id);
    ALTER TABLE ONLY public.film
        ADD CONSTRAINT film_language_id_fkey FOREIGN KEY (language_id) REFERENCES public.language(language_id) ON UPDATE CASCADE;
    ALTER TABLE ONLY public.film
        ADD CONSTRAINT film_original_language_id_fkey FOREIGN KEY (original_language_id) REFERENCES public.language(language_id);
  `);
  assert.deepEqual(tables.map(table => table.id), ['language', 'film']);
  assert.deepEqual(columns(tables[1]), ['*film_id integer', 'title varchar(255)', 'language_id integer', 'original_language_id integer', 'rental_rate numeric(4,2)', 'rating mpaa_rating', 'special_features text[]']);
  assert.deepEqual(columns(tables[0]), ['*language_id integer', 'name char(20)', 'last_update timestamp']);
  assert.deepEqual(references.map(r => `${r.from}.${r.columns} -> ${r.to}.${r.toColumns}`), [
    'film.language_id -> language.language_id',
    'film.original_language_id -> language.language_id'
  ]);
  assert.deepEqual(views, ['film_list']);
});

test('MySQL, as mysqldump writes it: backquotes, keys in the table, options after it', () => {
  const {tables, references} = readSchema(`
    /*!40101 SET NAMES utf8 */;
    DROP TABLE IF EXISTS \`city\`;
    CREATE TABLE \`country\` (
      \`country_id\` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
      \`country\` VARCHAR(50) NOT NULL,
      PRIMARY KEY  (\`country_id\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    CREATE TABLE \`city\` (
      \`city_id\` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
      \`city\` VARCHAR(50) CHARACTER SET utf8mb4 NOT NULL COMMENT 'the city\\'s name',
      \`country_id\` SMALLINT UNSIGNED NOT NULL,
      \`rating\` ENUM('G','PG','PG-13') DEFAULT 'G',
      PRIMARY KEY  (\`city_id\`),
      KEY \`idx_fk_country_id\` (\`country_id\`),
      CONSTRAINT \`fk_city_country\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\` (\`country_id\`) ON DELETE RESTRICT
    ) ENGINE=InnoDB;
  `);
  assert.deepEqual(tables.map(table => table.id), ['country', 'city']);
  assert.deepEqual(columns(tables[1]), ['*city_id smallint unsigned', 'city varchar(50)', 'country_id smallint unsigned', 'rating enum']);
  assert.deepEqual(references, [{from: 'city', to: 'country', columns: ['country_id'], toColumns: ['country_id'], name: 'fk_city_country', one: false, optional: false}]);
});

test('SQLite: keys on the column, a reference to the primary key without naming it', () => {
  const {tables, references} = readSchema(`
    CREATE TABLE "artist" ("artist_id" INTEGER PRIMARY KEY AUTOINCREMENT, "name" TEXT);
    CREATE TABLE album (album_id INTEGER PRIMARY KEY, title TEXT NOT NULL, artist_id INTEGER REFERENCES artist);
    CREATE INDEX album_artist ON album (artist_id);
  `);
  assert.deepEqual(columns(tables[0]), ['*artist_id integer', 'name text']);
  assert.equal(tables[1].columns[1].notNull, true);
  assert.deepEqual(references.map(r => `${r.from}.${r.columns} -> ${r.to}.${r.toColumns}`), ['album.artist_id -> artist.artist_id']);
});

test('Tables that inherit a parent are its partitions, and their references are its own', () => {
  const {tables, references} = readSchema(`
    CREATE TABLE customer (customer_id int PRIMARY KEY);
    CREATE TABLE payment (payment_id int PRIMARY KEY, customer_id int REFERENCES customer (customer_id));
    CREATE TABLE payment_p1 (CONSTRAINT c CHECK (true)) INHERITS (payment);
    CREATE TABLE payment_p2 PARTITION OF payment FOR VALUES FROM (1) TO (2);
    ALTER TABLE ONLY payment_p1 ADD CONSTRAINT p1_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);
  `);
  assert.deepEqual(tables.map(table => table.id), ['customer', 'payment']);
  assert.deepEqual(tables[1].partitions, ['payment_p1', 'payment_p2']);
  assert.equal(references.length, 1);
});

test('Schemas: tables keep theirs when there are several; ALTER TABLE adds columns', () => {
  const {tables, references} = readSchema(`
    CREATE TABLE sales.orders (id int PRIMARY KEY, user_id int);
    CREATE TABLE auth.users (id int PRIMARY KEY);
    ALTER TABLE sales.orders ADD COLUMN note text, ADD CONSTRAINT o_u FOREIGN KEY (user_id) REFERENCES auth.users;
  `);
  assert.deepEqual(tables.map(table => table.id), ['sales.orders', 'auth.users']);
  assert.deepEqual(columns(tables[0]), ['*id int', 'user_id int', 'note text']);
  assert.deepEqual(references.map(r => `${r.from} -> ${r.to}.${r.toColumns}`), ['sales.orders -> auth.users.id']);
});

test('A key without a name, and a table that points at itself', () => {
  const {references} = readSchema(`
    CREATE TABLE employee (id INT PRIMARY KEY, manager_id INT, CONSTRAINT FOREIGN KEY (manager_id) REFERENCES employee (id));
  `);
  assert.deepEqual(references, [{from: 'employee', to: 'employee', columns: ['manager_id'], toColumns: ['id'], name: null, one: false, optional: true}]);
});

test('A key that is unique points one to one; a key that may be null is optional', () => {
  const {references} = readSchema(`
    CREATE TABLE person (id int PRIMARY KEY);
    CREATE TABLE passport (id int PRIMARY KEY, person_id int NOT NULL UNIQUE REFERENCES person (id));
    CREATE TABLE badge (id int PRIMARY KEY, person_id int, UNIQUE KEY one_badge (person_id), FOREIGN KEY (person_id) REFERENCES person (id));
    CREATE TABLE profile (person_id int PRIMARY KEY REFERENCES person (id));
    CREATE TABLE visit (id int PRIMARY KEY, person_id int NOT NULL REFERENCES person (id));
    CREATE TABLE store (id int PRIMARY KEY, manager_id int NOT NULL);
    ALTER TABLE ONLY store ADD CONSTRAINT store_manager FOREIGN KEY (manager_id) REFERENCES person (id);
    CREATE UNIQUE INDEX one_manager ON public.store USING btree (manager_id);
  `);
  assert.deepEqual(references.map(r => `${r.from} ${r.one ? 'one' : 'many'} ${r.optional ? 'optional' : 'required'}`),
    ['passport one required', 'badge one optional', 'profile one required', 'visit many required', 'store one required']);
});

test('Columns named like the words that start an index are columns', () => {
  const {tables} = readSchema(`
    CREATE TABLE settings (id int PRIMARY KEY, key varchar(50) NOT NULL, value text, period int, index int,
      fulltext tsvector, spatial geometry, KEY by_key (key), INDEX USING btree (value), FULLTEXT KEY (value),
      UNIQUE KEY one_key (key(10)));
  `);
  assert.deepEqual(tables[0].columns.map(column => column.name), ['id', 'key', 'value', 'period', 'index', 'fulltext', 'spatial']);
});

test('Text without tables is an error that says so', () => {
  assert.throws(() => readSchema('SELECT 1;'), /no CREATE TABLE/);
});

test('Sakila (Postgres): 15 tables, payments in 6 partitions', () => {
  const {tables, references, views} = readSchema(readFileSync(new URL('./sakila.sql', import.meta.url), 'utf8'));
  assert.equal(tables.length, 15);
  assert.deepEqual(tables.find(table => table.id === 'payment').partitions.length, 6);
  assert.ok(references.length >= 20, `${references.length} references`);
  assert.ok(views.length >= 7);
  for (const table of tables) assert.ok(table.columns.some(column => column.primary), `${table.id} has a primary key`);
  assert.ok(tables.find(table => table.id === 'film').columns.some(column => column.name === 'fulltext'));
  // A store has one manager, who manages one store; a film may have no original language
  assert.ok(references.find(r => r.from === 'store' && r.columns[0] === 'manager_staff_id').one);
  assert.ok(references.find(r => r.columns[0] === 'original_language_id').optional);
  assert.ok(!references.find(r => r.columns[0] === 'language_id').optional);
});

test('A name in single quotes is a name where SQLite expects one; other strings stay strings', () => {
  const {tables, references} = readSchema(`
    CREATE TABLE 'users' ('id' INTEGER PRIMARY KEY, 'it''s' TEXT DEFAULT 'users', kind enum('a','b') COMMENT 'the kind');
    CREATE TABLE IF NOT EXISTS 'posts' (
      'id' INTEGER,
      'user_id' INTEGER REFERENCES 'users'('id'),
      'editor_id' INTEGER,
      title TEXT DEFAULT 'posts' CHECK (title <> 'users'),
      PRIMARY KEY('id'),
      FOREIGN KEY ('editor_id') REFERENCES 'users'('id')
    );
    ALTER TABLE 'posts' ADD COLUMN 'note' TEXT;
    CREATE UNIQUE INDEX 'one_per_user' ON 'posts' ('user_id');
  `);
  assert.deepEqual(tables.map(table => table.id), ['users', 'posts']);
  assert.deepEqual(columns(tables[0]), ['*id integer', "it's text", 'kind enum']);
  assert.deepEqual(columns(tables[1]), ['*id integer', 'user_id integer', 'editor_id integer', 'title text', 'note text']);
  assert.deepEqual(references.map(r => `${r.from}.${r.columns} -> ${r.to}.${r.toColumns} ${r.one ? 'one' : 'many'}`),
    ['posts.user_id -> users.id one', 'posts.editor_id -> users.id many']);
});

test('Names that differ only in case are the same name', () => {
  const {tables, references} = readSchema(`
    CREATE TABLE Orders (ID INTEGER, placed TEXT, PRIMARY KEY (id));
    CREATE TABLE lines (order_id INTEGER UNIQUE, FOREIGN KEY (Order_ID) REFERENCES ORDERS);
  `);
  assert.deepEqual(columns(tables[0]), ['*ID integer', 'placed text']);
  // The key names the columns as their tables do, so that a link finds its rows
  assert.deepEqual(references.map(r => `${r.from}.${r.columns} -> ${r.to}.${r.toColumns} ${r.one ? 'one' : 'many'}`),
    ['lines.order_id -> Orders.ID one']);
});

test('A key that names no columns points at the primary key in the order the key gives', () => {
  const {references} = readSchema(`
    CREATE TABLE regions (country TEXT, code TEXT, PRIMARY KEY (code, country));
    CREATE TABLE stores (id INTEGER PRIMARY KEY, region TEXT, country TEXT, FOREIGN KEY (region, country) REFERENCES regions);
  `);
  assert.deepEqual(keys(references), ['stores.region,country -> regions.code,country']);
});

test('What an ALTER COLUMN adds is not a column; an ADD after other words is read', () => {
  const {tables, references} = readSchema(`
    CREATE TABLE public.customers (id integer NOT NULL, name text);
    ALTER TABLE public.customers ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
        SEQUENCE NAME public.customers_id_seq START WITH 1 INCREMENT BY 1
    );
    CREATE TABLE [dbo].[orders] ([id] INT NOT NULL PRIMARY KEY, [customer_id] INT NOT NULL);
    ALTER TABLE [dbo].[orders]  WITH CHECK ADD  CONSTRAINT [fk_customer] FOREIGN KEY([customer_id]) REFERENCES public.customers ([id]);
  `);
  assert.deepEqual(columns(tables[0]), ['id integer', 'name text']);
  assert.deepEqual(references.map(r => `${r.from}.${r.columns} -> ${r.to}.${r.toColumns}`), ['dbo.orders.customer_id -> public.customers.id']);
});

test('A virtual table has its module, and the columns that its arguments name', () => {
  const {tables} = readSchema(`
    CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT, body TEXT);
    CREATE VIRTUAL TABLE IF NOT EXISTS post_search USING FTS5(title UNINDEXED, 'body', tokenize = 'porter unicode61', content='posts', prefix='2 3');
    CREATE VIRTUAL TABLE places USING rtree(id, min_x, max_x, +name TEXT, +kind);
    CREATE VIRTUAL TABLE notes USING fts4(title, "text", tokenize porter, notindexed=title);
    CREATE VIRTUAL TABLE files USING csv(filename='files.csv', header=YES);
    CREATE VIRTUAL TABLE words USING spellfix1;
  `);
  const shape = table => `${table.name} ${table.virtual}: ${table.columns.map(column => (column.name + ' ' + column.type).trim()).join(', ')}`;
  assert.deepEqual(tables.map(shape), [
    'posts null: id integer, title text, body text',
    'post_search fts5: title unindexed, body',
    'places rtree: id, min_x, max_x, name text, kind',
    'notes fts4: title, text',
    'files csv: ',
    'words spellfix1: '
  ]);
  const [docs] = readSchema('CREATE VIRTUAL TABLE main.docs USING fts5(body)').tables;
  assert.deepEqual([docs.schema, docs.name, docs.virtual, docs.shadows, docs.partitions], ['main', 'docs', 'fts5', [], []]);
});

test('The tables that keep a virtual table\'s data are its shadows, as SQLite\'s .schema prints them', () => {
  // The output of sqlite3's .schema, as it is
  const {tables, references, notDrawn} = readSchema(`CREATE TABLE posts(id INTEGER PRIMARY KEY, body TEXT);
CREATE VIRTUAL TABLE post_search USING fts5(body, content='posts', content_rowid='id')
/* post_search(body) */;
CREATE TABLE IF NOT EXISTS 'post_search_data'(id INTEGER PRIMARY KEY, block BLOB);
CREATE TABLE IF NOT EXISTS 'post_search_idx'(segid, term, pgno, PRIMARY KEY(segid, term)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS 'post_search_docsize'(id INTEGER PRIMARY KEY, sz BLOB);
CREATE TABLE IF NOT EXISTS 'post_search_config'(k PRIMARY KEY, v) WITHOUT ROWID;
CREATE VIRTUAL TABLE notes USING fts4(title, text)
/* notes(title,text) */;
CREATE TABLE IF NOT EXISTS 'notes_content'(docid INTEGER PRIMARY KEY, 'c0title', 'c1text');
CREATE TABLE IF NOT EXISTS 'notes_segments'(blockid INTEGER PRIMARY KEY, block BLOB);
CREATE TABLE IF NOT EXISTS 'notes_segdir'(level INTEGER,idx INTEGER,start_block INTEGER,leaves_end_block INTEGER,end_block INTEGER,root BLOB,PRIMARY KEY(level, idx));
CREATE TABLE IF NOT EXISTS 'notes_docsize'(docid INTEGER PRIMARY KEY, size BLOB);
CREATE TABLE IF NOT EXISTS 'notes_stat'(id INTEGER PRIMARY KEY, value BLOB);
CREATE VIRTUAL TABLE places USING rtree(id, minx, maxx, +name)
/* places(id,minx,maxx,name) */;
CREATE TABLE IF NOT EXISTS "places_rowid"(rowid INTEGER PRIMARY KEY,nodeno,a0);
CREATE TABLE IF NOT EXISTS "places_node"(nodeno INTEGER PRIMARY KEY,data);
CREATE TABLE IF NOT EXISTS "places_parent"(nodeno INTEGER PRIMARY KEY,parentnode);
CREATE TABLE post_search_node(id INTEGER PRIMARY KEY, block_id INTEGER REFERENCES post_search_data(id));
`);
  assert.deepEqual(tables.map(table => `${table.name}: ${table.shadows.join(', ')}`), [
    'posts: ',
    'post_search: post_search_data, post_search_idx, post_search_docsize, post_search_config',
    'notes: notes_content, notes_segments, notes_segdir, notes_docsize, notes_stat',
    'places: places_rowid, places_node, places_parent',
    // fts5 keeps no table named _node: this one is the schema's own
    'post_search_node: '
  ]);
  assert.deepEqual(tables.find(table => table.name === 'post_search').columns.map(column => column.name), ['body']);
  assert.deepEqual(tables.find(table => table.name === 'places').columns.map(column => column.name), ['id', 'minx', 'maxx', 'name']);
  assert.deepEqual(references, []);
  assert.deepEqual(notDrawn, [{text: 'post_search_node.block_id → post_search_data', why: 'post_search_data keeps the data of the virtual table post_search'}]);
});

test('What is read but not drawn is listed, in the order of the text', () => {
  const {tables, notDrawn} = readSchema(`
    CREATE TEMPORARY TABLE scratch ( -- for the import
      id int);
    CREATE TABLE users (id INTEGER PRIMARY KEY);
    CREATE TABLE top_users AS SELECT * FROM users WHERE id < 10;
    CREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users, author_id INTEGER REFERENCES authors (id),
      scratch_id INTEGER REFERENCES scratch);
    CREATE TABLE ( broken );
    CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
    CREATE TABLE sqlite_sequence(name,seq);
    ALTER TABLE comments ADD COLUMN body TEXT, ADD COLUMN title TEXT;
    CREATE TABLE tags (id INTEGER PRIMARY KEY, kind TEXT, FOREIGN KEY (id, kind) REFERENCES kinds);
    CREATE GLOBAL TEMPORARY TABLE IF NOT EXISTS t2 (a int) ON COMMIT DELETE ROWS;
    CREATE TABLE wide AS SELECT a_very_long_column_name, another_very_long_column_name, a_third_one FROM users;
    CREATE VIEW names AS SELECT name FROM users;
  `);
  assert.deepEqual(tables.map(table => table.name), ['users', 'posts', 'tags']);
  assert.deepEqual(notDrawn, [
    {text: 'CREATE TEMPORARY TABLE scratch ( id int)', why: 'a temporary table'},
    {text: 'CREATE TABLE top_users AS SELECT * FROM users WHERE id < 10', why: 'a table made from a query has no columns to show'},
    {text: 'posts.author_id → authors', why: 'there is no table authors in the text'},
    {text: 'posts.scratch_id → scratch', why: 'the table scratch is not drawn'},
    {text: 'CREATE TABLE ( broken )', why: 'its name could not be read'},
    {text: 'CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)', why: 'an earlier statement makes a table of this name'},
    {text: 'CREATE TABLE sqlite_sequence(name,seq)', why: 'SQLite keeps this table for itself'},
    {text: 'ALTER TABLE comments ADD COLUMN body TEXT, ADD COLUMN title TEXT', why: 'there is no table comments in the text'},
    {text: 'tags.(id, kind) → kinds', why: 'there is no table kinds in the text'},
    {text: 'CREATE GLOBAL TEMPORARY TABLE IF NOT EXISTS t2 (a int) ON COMMIT DELETE ROWS', why: 'a temporary table'},
    {text: 'CREATE TABLE wide AS SELECT a_very_long_column_name, …', why: 'a table made from a query has no columns to show'}
  ]);
  assert.throws(() => readSchema('CREATE TEMP TABLE x (a int);'), /no table to draw.*a temporary table/);
});

test('A table\'s sql is the text of its statements: what makes it, what changes it, its indexes', () => {
  const users = 'CREATE TABLE users (\n  id INTEGER PRIMARY KEY, -- their key; the one\n  email TEXT\n);';
  const posts = 'CREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER);';
  const addName = 'ALTER TABLE "users" ADD COLUMN name TEXT DEFAULT \'a;b\';';
  const oneEmail = 'CREATE UNIQUE INDEX users_email ON users (email);';
  const byUser = 'CREATE INDEX posts_user ON posts (user_id);';
  const payment = 'CREATE TABLE payment (id int PRIMARY KEY);';
  const search = 'CREATE VIRTUAL TABLE post_search USING fts5(body)\n/* post_search(body) */;';
  const byName = 'CREATE INDEX users_name ON users (name)';
  // (who owns a table is not part of it)
  const owner = 'ALTER TABLE public.posts OWNER TO postgres;';
  const {tables} = readSchema([
    '-- The people', users, posts, owner, addName, oneEmail, byUser, payment,
    'CREATE TABLE payment_p1 PARTITION OF payment FOR VALUES FROM (1) TO (2);',
    'CREATE INDEX payment_p1_id ON payment_p1 (id);',
    search,
    "CREATE TABLE IF NOT EXISTS 'post_search_data'(id INTEGER PRIMARY KEY, block BLOB);",
    byName
  ].join('\n'));
  const sql = name => tables.find(table => table.name === name).sql;
  assert.equal(sql('users'), [users, addName, oneEmail, byName].join('\n'));
  assert.equal(sql('posts'), [posts, byUser].join('\n'));
  assert.equal(sql('payment'), payment);
  assert.equal(sql('post_search'), search);
});

// What SQLite makes of a schema and what readSchema makes of it, both as lines of text that say
// the same things in the same words, so that a difference shows as a line:
//   table posts / virtual table post_search
//   posts.user_id not null integer      (a column: key, not null or nothing, then its type)
//   key posts.(user_id) → users.(id) many
//   shadow post_search_data
// Where the two mean different things, only what they agree on is compared:
// - a type, without case and spaces: SQLite keeps them as the schema writes them, and readSchema
//   writes types in lower case without spaces around brackets and commas. A virtual table's
//   types are left out: SQLite gives an R-tree's columns types of its own, and drops fts5's
//   UNINDEXED, which readSchema keeps as the column's type;
// - whether a column of a primary key may be null: readSchema takes a key as never null, but
//   SQLite says notnull only when the schema says NOT NULL (or the table is WITHOUT ROWID);
// - names in keys, without case: SQLite gives a key's columns by the names its table declares,
//   but the table and columns it points at as the key writes them;
// - generated columns are columns to readSchema, and PRAGMA table_info leaves them out, so
//   SQLite's columns come from PRAGMA table_xinfo, without the hidden columns of virtual tables.
const lower = (a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0;
const sameName = (a, b) => a.toLowerCase() === b.toLowerCase();
const columnLine = (table, column, virtual) => `${table}.${column.name}` +
  (column.primary ? ' key' : column.notNull ? ' not null' : '') + (virtual ? '' : ' ' + column.type.toLowerCase().replace(/\s+/g, ''));
const keyLine = (from, columns, to, toColumns, one) =>
  `key ${from}.(${columns.join(', ')}) → ${to}.(${toColumns.join(', ')}) ${one ? 'one' : 'many'}`.toLowerCase();

function sqliteSees(db, shadows) {
  const list = db.prepare('PRAGMA table_list').all().filter(table => table.schema === 'main' && !/^sqlite_/i.test(table.name));
  const drawn = list.filter(table => table.type === 'table' || table.type === 'virtual').map(table => table.name).sort(lower);
  const virtual = new Set(list.filter(table => table.type === 'virtual').map(table => table.name));
  // (hidden is 1 for a virtual table's hidden columns, 2 and 3 for generated columns)
  const columnsOf = name => db.prepare('SELECT * FROM pragma_table_xinfo(?)').all(name).filter(column => column.hidden !== 1);
  const primaryOf = name => columnsOf(name).filter(column => column.pk > 0).sort((a, b) => a.pk - b.pk).map(column => column.name);
  const uniqueSets = name => [primaryOf(name), ...db.prepare('SELECT * FROM pragma_index_list(?)').all(name)
    .filter(index => index.unique && !index.partial)
    .map(index => db.prepare('SELECT * FROM pragma_index_info(?)').all(index.name).map(column => column.name))];
  const lines = [];
  for (const name of drawn) {
    lines.push(`${virtual.has(name) ? 'virtual table' : 'table'} ${name}`);
    for (const column of columnsOf(name)) {
      lines.push(columnLine(name, {name: column.name, type: column.type, primary: column.pk > 0, notNull: !!column.notnull}, virtual.has(name)));
    }
  }
  const keys = [];
  for (const name of drawn) {
    const rows = db.prepare('SELECT * FROM pragma_foreign_key_list(?)').all(name);
    for (const id of new Set(rows.map(row => row.id))) {
      const key = rows.filter(row => row.id === id).sort((a, b) => a.seq - b.seq);
      const to = drawn.find(other => sameName(other, key[0].table)) || key[0].table;
      const columns = key.map(row => row.from);
      // A key that names no columns points at its table's primary key, in that key's order
      const toColumns = key.some(row => row.to === null) ? primaryOf(to) : key.map(row => row.to);
      const one = uniqueSets(name).some(set => set.length === columns.length && set.every(column => columns.some(other => sameName(column, other))));
      keys.push(keyLine(name, columns, to, toColumns, one));
    }
  }
  const shadowLines = shadows ? list.filter(table => table.type === 'shadow').map(table => `shadow ${table.name}`).sort(lower) : [];
  return [...lines, ...keys.sort(), ...shadowLines];
}

function readerSees(schema, shadows) {
  const nameOf = new Map(schema.tables.map(table => [table.id, table.name]));
  const lines = [];
  for (const table of [...schema.tables].sort((a, b) => lower(a.name, b.name))) {
    lines.push(`${table.virtual ? 'virtual table' : 'table'} ${table.name}`);
    for (const column of table.columns) lines.push(columnLine(table.name, column, !!table.virtual));
  }
  const keys = schema.references.map(r => keyLine(nameOf.get(r.from), r.columns, nameOf.get(r.to), r.toColumns, r.one));
  const shadowLines = shadows ? schema.tables.flatMap(table => table.shadows).map(name => `shadow ${name}`).sort(lower) : [];
  return [...lines, ...keys.sort(), ...shadowLines];
}

// readSchema on a text sees what SQLite sees, says why it leaves out what it leaves out, and
// each table's sql makes that table in SQLite on its own
function compareWithSqlite(text, db, {shadows, notDrawn}) {
  const schema = readSchema(text);
  assert.deepEqual(readerSees(schema, shadows), sqliteSees(db, shadows));
  assert.deepEqual(schema.notDrawn.map(item => item.why), notDrawn);
  for (const table of schema.tables) {
    const alone = new DatabaseSync(':memory:');
    try {
      alone.exec(table.sql);
    } catch (error) {
      assert.fail(`The sql of ${table.name} does not run in SQLite: ${error.message}\n${table.sql}`);
    }
    const made = alone.prepare('PRAGMA table_list').all().filter(other => other.schema === 'main').map(other => other.name);
    assert.ok(made.some(name => sameName(name, table.name)), `the sql of ${table.name} makes ${made.join(', ')}`);
    alone.close();
  }
}

// Whether this SQLite has a module for virtual tables
function hasModule(module) {
  const probes = {fts5: 'fts5(x)', fts4: 'fts4(x)', rtree: 'rtree(id, x0, x1)'};
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`CREATE VIRTUAL TABLE probe USING ${probes[module]}`);
    return true;
  } catch {
    return false;
  } finally {
    db.close();
  }
}

const SQLITE_SCHEMAS = [{
  title: 'every way to quote a name, IF NOT EXISTS, keys on columns and on the table, a self reference',
  sql: `
    -- Every way SQLite lets a name be quoted
    CREATE TABLE "users" (
      "id" INTEGER PRIMARY KEY AUTOINCREMENT,
      \`email\` VARCHAR(255) NOT NULL UNIQUE,
      [display name] TEXT,  /* a name with a space */
      'created_at' DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS 'posts' (
      'id' INTEGER PRIMARY KEY,
      'user_id' INTEGER NOT NULL REFERENCES 'users'('id') ON DELETE CASCADE,
      \`title\` TEXT DEFAULT 'untitled',
      [body] TEXT CHECK (length([body]) > 0),
      status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published'))
    );
    CREATE TABLE IF NOT EXISTS [comments] (
      [id] INTEGER PRIMARY KEY,
      [post_id] INTEGER NOT NULL,
      [author_id] INTEGER,
      [reply_to] INTEGER REFERENCES [comments],  -- a self reference
      FOREIGN KEY ([post_id]) REFERENCES [posts] ([id]) ON DELETE CASCADE,
      CONSTRAINT 'by_author' FOREIGN KEY ('author_id') REFERENCES 'users'
    );
    CREATE TABLE \`profiles\` (\`user_id\` INTEGER PRIMARY KEY REFERENCES \`users\` (\`id\`), \`bio\` TEXT);
    CREATE TABLE "it's ""quoted""" ('it''s' TEXT, "x""y" INTEGER REFERENCES 'users');
    ALTER TABLE posts ADD COLUMN editor_id INTEGER REFERENCES users(id);
    ALTER TABLE 'posts' ADD 'slug' TEXT;
    CREATE UNIQUE INDEX 'posts_by_slug' ON 'posts'('slug');
    CREATE UNIQUE INDEX IF NOT EXISTS one_title ON posts (user_id, title);
    CREATE TEMP TABLE drafts (id INTEGER PRIMARY KEY, body TEXT);
  `
}, {
  title: 'composite primary and foreign keys, WITHOUT ROWID, STRICT, generated columns, names in other cases',
  sql: `
    CREATE TABLE countries (code TEXT PRIMARY KEY, name TEXT NOT NULL) WITHOUT ROWID;
    CREATE TABLE regions (
      country TEXT NOT NULL REFERENCES countries (code),
      code TEXT NOT NULL,
      name TEXT,
      PRIMARY KEY (code, country)  -- not in the order of the columns
    ) WITHOUT ROWID;
    CREATE TABLE Stores (
      ID INTEGER NOT NULL,
      Country TEXT,
      Region TEXT,
      opened TEXT,
      CONSTRAINT stores_pk PRIMARY KEY (id),
      CONSTRAINT stores_region FOREIGN KEY (region, country) REFERENCES REGIONS
    ) STRICT;
    CREATE TABLE film_actor (
      actor_id INTEGER NOT NULL REFERENCES actor (actor_id) ON UPDATE CASCADE,
      film_id INTEGER NOT NULL REFERENCES film,
      last_update TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (actor_id, film_id)
    );
    CREATE TABLE actor (actor_id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT);
    CREATE TABLE film (film_id INTEGER PRIMARY KEY DESC, title TEXT NOT NULL, rental_rate DECIMAL(4, 2) NOT NULL DEFAULT 4.99);
    CREATE TABLE "Line Items" (
      "Order Id" INTEGER,
      line INTEGER,
      quantity INTEGER NOT NULL DEFAULT 1,
      price NUMERIC(10,2),
      total REAL GENERATED ALWAYS AS (quantity * price) STORED,
      note AS (quantity || ' x ' || price),
      PRIMARY KEY ("Order Id", line),
      FOREIGN KEY ("Order Id") REFERENCES Orders (ID) ON DELETE CASCADE
    );
    CREATE TABLE orders (id INTEGER, store_id INTEGER REFERENCES stores, placed TEXT, CONSTRAINT orders_pk PRIMARY KEY (ID));
    CREATE TABLE employees (
      id INTEGER PRIMARY KEY,
      manager_id INTEGER REFERENCES employees (id),
      store_id INTEGER UNIQUE REFERENCES Stores (ID),
      store_region TEXT,
      store_country TEXT,
      FOREIGN KEY (store_region, store_country) REFERENCES regions (code, country) DEFERRABLE INITIALLY DEFERRED
    );
  `
}, {
  title: 'comments everywhere, a schema name, types of several words, views and triggers passed over',
  sql: `
    /* A schema with comments in many places; -- and ; inside them */
    CREATE TABLE main.authors ( -- the people who write; all of them
      author_id INTEGER /* its key */ PRIMARY KEY,
      name TEXT NOT NULL COLLATE NOCASE,
      born UNSIGNED BIG INT,
      bio
    );
    create table if not exists books(
      book_id integer primary key asc,
      author_id integer not null constraint written_by references authors on delete set null,
      isbn varchar ( 13 ) unique,
      price numeric(8,2) default 0.0,
      key text,  -- a column named like a word that starts an index
      "index" integer,
      "order" text
    );
    CREATE INDEX books_by_author ON books (author_id);
    CREATE TABLE "a;b" (id INTEGER PRIMARY KEY, note TEXT DEFAULT 'a;b', book_id INTEGER REFERENCES books -- a key
    );
    CREATE VIEW authors_books AS SELECT * FROM authors JOIN books USING (author_id);
    CREATE TRIGGER books_touch AFTER UPDATE ON books BEGIN UPDATE books SET price = price WHERE book_id = NEW.book_id; END;
  `
}, {
  title: 'fts5 full-text indexes',
  module: 'fts5',
  sql: `
    CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT, body TEXT);
    CREATE VIRTUAL TABLE post_search USING fts5(title UNINDEXED, body, content='posts', content_rowid='id', tokenize = 'porter unicode61');
    CREATE VIRTUAL TABLE IF NOT EXISTS 'tags' USING FTS5("name", [kind], prefix='2 3');
  `
}, {
  title: 'fts4 and fts3 full-text indexes',
  module: 'fts4',
  sql: `
    CREATE TABLE notes_meta (note_id INTEGER PRIMARY KEY, created TEXT);
    CREATE VIRTUAL TABLE notes USING fts4(title, 'text', tokenize porter, notindexed=title);
    CREATE VIRTUAL TABLE mail USING fts3(subject, body, tokenize=simple);
  `
}, {
  title: 'R-tree indexes',
  module: 'rtree',
  sql: `
    CREATE VIRTUAL TABLE places USING rtree(id, min_x, max_x, min_y, max_y, +name TEXT, +kind);
    CREATE VIRTUAL TABLE IF NOT EXISTS boxes USING rtree_i32(id, x0, x1);
    CREATE TABLE visits (id INTEGER PRIMARY KEY, place_id INTEGER REFERENCES places (id), seen TEXT);
  `
}];

for (const {title, module, sql} of SQLITE_SCHEMAS) {
  const skip = !DatabaseSync ? 'node:sqlite cannot be imported here' : module && !hasModule(module) ? `this SQLite has no ${module}` : false;
  test(`Against SQLite: ${title}`, {skip}, () => {
    const db = new DatabaseSync(':memory:');
    db.exec(sql);
    // As written: SQLite keeps temporary tables in a schema of their own
    const temporary = db.prepare('PRAGMA table_list').all().filter(table => table.schema === 'temp' && !/^sqlite_/i.test(table.name));
    compareWithSqlite(sql, db, {shadows: false, notDrawn: temporary.map(() => 'a temporary table')});
    // As SQLite keeps it, which is what .schema prints: with its own tables and the shadow tables
    const kept = db.prepare('SELECT name, sql FROM sqlite_schema WHERE sql IS NOT NULL').all();
    const own = kept.filter(row => /^sqlite_/i.test(row.name));
    compareWithSqlite(kept.map(row => row.sql).join(';\n'), db, {shadows: true, notDrawn: own.map(() => 'SQLite keeps this table for itself')});
    db.close();
  });
}
