// node --test src/schema/sql.test.mjs (from demo/)
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readSchema} from './sql.js';

const columns = table => table.columns.map(column => `${column.primary ? '*' : ''}${column.name} ${column.type}`);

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
