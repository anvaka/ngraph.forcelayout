// A database schema: every table a box of its columns, every foreign key a link from its column
// to the column it points at. It opens on Sakila, the sample database of a DVD rental store, and
// draws any schema whose CREATE TABLE statements a visitor pastes or drops on the page.
//
// Each part of the library does one thing here:
// - the look (look.js) builds a table from marks, and gives each joined column an end on both
//   sides (modules/view, marks);
// - the layout keeps whole tables apart, not their middles (modules/sizes), turns the drawing to
//   the screen's shape and packs the parts that no key joins;
// - links leave a column from the side that faces the other table and curve into the column they
//   point at (linkEnd, linkPath);
// - the camera opens no smaller than the rows read, on the table most keys meet (fit).
import {createScene, isWebGLEnabled} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../../';
import addSizes from 'ngraph.forcelayout.sizes';
import createView, {markNodes, nodeMarks, mostTextSize, fitLayout, hoverNodes, selectNodes, navigateNodes} from 'ngraph.forcelayout.view';
import {readSchema} from './sql.js';
import {tableLook, PAPER} from './look.js';
import sakila from './sakila.sql?raw';

// Spacing in sizes of the rows' text: a link shows about three of them between its tables, and
// tables keep one and a half apart. The layout's larger charges for larger nodes are left out:
// they keep the proportions a drawing has with points, which for a few large tables means a
// screen between them, where a person drawing a schema puts tables close
const SPRING = 3;
const MARGIN = 1.5;
// The size in CSS pixels that the rows' text has when the schema opens: comfortable to read, a
// little smaller than a page's text
const READ = 11;
const MOST_TABLES = 600;

const status = {state: 'loading'};
window.schemaStatus = status;
const canvasHolder = document.getElementById('drawing');
const title = document.getElementById('title');
const counts = document.getElementById('counts');
const about = document.getElementById('about');
const dialog = document.getElementById('own');
const sqlInput = document.getElementById('sql');
const problem = document.getElementById('problem');
const credit = document.getElementById('credit');
let current = null;
// The visitor asked to see the whole schema, smaller than its rows read
let whole = false;

const SAKILA = {
  title: 'Sakila',
  about: 'the sample database of a DVD rental store, in jOOQ’s Postgres version',
  credit: true
};

if (!isWebGLEnabled(document.createElement('canvas'))) {
  document.body.classList.add('no-webgl');
} else {
  show(sakila, SAKILA);
}

function show(sql, source) {
  let schema;
  try {
    schema = readSchema(sql);
    if (schema.tables.length > MOST_TABLES) throw new Error(`This schema has ${schema.tables.length} tables; the page draws up to ${MOST_TABLES}`);
  } catch (error) {
    status.state = 'error';
    status.error = error.message;
    return error;
  }
  draw(schema, source);
  return null;
}

function draw(schema, source) {
  status.state = 'loading';
  const qualified = new Set(schema.tables.map(table => table.schema || '')).size > 1;
  const graph = createGraph({multigraph: true});
  const joined = new Map(schema.tables.map(table => [table.id, new Set()]));
  for (const reference of schema.references) {
    joined.get(reference.from).add(reference.columns[0]);
    joined.get(reference.to).add(reference.toColumns[0]);
  }
  for (const table of schema.tables) graph.addNode(table.id, {...table, joined: joined.get(table.id), qualified, label: table.name});
  for (const reference of schema.references) {
    graph.addLink(reference.from, reference.to, {from: reference.columns[0], to: reference.toColumns[0], name: reference.name});
  }

  const marks = nodeMarks(tableLook);
  const laidOuts = [];
  graph.forEachNode(node => { laidOuts.push(marks.of(node)); });
  const em = mostTextSize(laidOuts) || 1;
  const layout = createLayout(graph, {springLength: SPRING * em});
  const sizes = addSizes(layout, {size: marks.size, room: marks.room, margin: MARGIN * em, separate: false, charge: false});
  let steps = 0;
  while (steps < 3000 && !layout.step()) steps += 1;
  sizes.separate();
  const canvas = freshCanvas();
  const frame = [canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight];
  sizes.turn(frame);
  sizes.pack(frame);

  const scene = createScene(canvas, {wglContextOptions: {antialias: false}});
  scene.setClearColor(1, 1, 1, 1);
  const view = createView(scene, {
    graph, layout,
    theme: 'light',
    linkColor: 0x1f2328b3,
    linkWidth: 1.25,
    linkArrow: 'to',
    linkArrowSize: {scene: 0.9},
    linkPath: 'curve',
    // A link leaves the row of its foreign key and reaches the row of the key it points at
    linkEnd: (link, side) => link.data[side],
    nodeLabel: node => node.data.name,
    // A table that is pointed at or chosen keeps its paper and gets a ring: a fill would hide its
    // rows. Choosing one lights its keys and the tables they join, and fades the rest
    styles: {
      pointedColor: 0, selectedColor: 0, pointedScale: 1, selectedScale: 1,
      pointedRing: 0x8c959fff, selectedRing: 0x0969daff, ringHalo: 0xffffffff
    }
  });
  const drawn = view.use(markNodes, {marks, background: PAPER});
  view.use(hoverNodes);
  view.use(selectNodes, {box: false});
  view.use(navigateNodes, {label: `The tables of ${source.title} and the foreign keys between them`});
  // (rows at a size they read, unless the visitor asks for the whole schema: on a phone it opens
  // on the table that most keys meet, and the rest is a pan away)
  const fit = view.use(fitLayout, {leastScale: () => (whole ? 0 : Math.max(READ / em, drawn.readableScale())), maxScale: READ / em, focus: busiest(schema)});
  whole = false;
  fit.fit();
  current = {scene, view, fit};
  Object.assign(window, {view, layout, sizes, marks, graph, fit});

  title.textContent = source.title;
  counts.textContent = describe(schema);
  about.textContent = source.about ? `, ${source.about}` : '';
  credit.hidden = !source.credit;
  document.title = `${source.title}: tables and foreign keys`;
  Object.assign(status, {
    state: 'ready',
    tables: schema.tables.length,
    references: schema.references.length,
    em,
    steps,
    overlaps: sizes.overlaps(),
    ...spacing(graph, layout, marks, em)
  });
}

// How far apart the tables came, in sizes of the rows' text: the median length that shows of a
// link, and the share of the drawing's box that tables cover
function spacing(graph, layout, marks, em) {
  const toBorder = (size, dx, dy) => {
    const length = Math.hypot(dx, dy) || 1;
    return Math.min(size[0] / 2 / (Math.abs(dx) / length || 1e-9), size[1] / 2 / (Math.abs(dy) / length || 1e-9));
  };
  const gaps = [];
  graph.forEachLink(link => {
    const a = layout.getNodePosition(link.fromId), b = layout.getNodePosition(link.toId);
    const dx = b.x - a.x, dy = b.y - a.y;
    gaps.push((Math.hypot(dx, dy) - toBorder(marks.size(graph.getNode(link.fromId)), dx, dy) - toBorder(marks.size(graph.getNode(link.toId)), dx, dy)) / em);
  });
  gaps.sort((a, b) => a - b);
  const box = layout.getGraphRect();
  let covered = 0;
  graph.forEachNode(node => { const [w, h] = marks.size(node); covered += w * h; });
  return {linkGap: Math.round(gaps[gaps.length >> 1] * 10) / 10, covered: Math.round(100 * covered / ((box.max_x - box.min_x) * (box.max_y - box.min_y))) + '%'};
}

// The table that the most foreign keys meet, where a schema too large for the screen opens
function busiest(schema) {
  const count = new Map(schema.tables.map(table => [table.id, 0]));
  for (const {from, to} of schema.references) {
    count.set(from, count.get(from) + 1);
    count.set(to, count.get(to) + 1);
  }
  return [...count].sort((a, b) => b[1] - a[1])[0][0];
}

function describe(schema) {
  const tables = `${schema.tables.length} ${schema.tables.length === 1 ? 'table' : 'tables'}`;
  const keys = `${schema.references.length} foreign ${schema.references.length === 1 ? 'key' : 'keys'}`;
  return `${tables} and ${keys}`;
}

function freshCanvas() {
  if (current) {
    current.view.dispose();
    current.scene.dispose();
  }
  canvasHolder.textContent = '';
  const canvas = document.createElement('canvas');
  canvas.id = 'cnv';
  canvasHolder.appendChild(canvas);
  return canvas;
}

// A visitor's own schema: pasted, opened or dropped. It is read here and goes nowhere else
document.getElementById('open-own').addEventListener('click', () => {
  problem.textContent = '';
  dialog.showModal();
  sqlInput.focus();
});
document.getElementById('cancel').addEventListener('click', () => dialog.close());
document.getElementById('whole').addEventListener('click', () => {
  whole = true;
  if (current) current.fit.fit();
});
document.getElementById('own-form').addEventListener('submit', event => {
  event.preventDefault();
  drawOwn(sqlInput.value, 'Your schema');
});
document.getElementById('file').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (file) drawOwn(await file.text(), file.name);
  event.target.value = '';
});
addEventListener('dragover', event => {
  event.preventDefault();
  document.body.classList.add('dropping');
});
addEventListener('dragleave', event => {
  if (!event.relatedTarget) document.body.classList.remove('dropping');
});
addEventListener('drop', async event => {
  event.preventDefault();
  document.body.classList.remove('dropping');
  const file = event.dataTransfer.files[0];
  if (file) drawOwn(await file.text(), file.name);
});

function drawOwn(sql, name) {
  const error = show(sql, {title: name.replace(/\.sql$/i, ''), about: ''});
  if (error) {
    problem.textContent = `${error.message}. The page reads CREATE TABLE and ALTER TABLE statements, as pg_dump --schema-only, mysqldump --no-data and SQLite's .schema write them.`;
    if (!dialog.open) dialog.showModal();
    return;
  }
  dialog.close();
}

