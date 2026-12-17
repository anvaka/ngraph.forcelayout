// Draws a database schema. Every table is a box of its columns, and every foreign key is a link
// from its column to the column it points at. The page opens on Sakila, the sample database of a
// DVD rental store, and draws any schema whose CREATE TABLE statements a visitor pastes or drops.
// sql.js reads the SQL, look.js draws a table, and this file lays the tables out and shows them.
// modules/README.md says which part of the library does what here.
import {createScene, isWebGLEnabled} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../../';
import addSizes from 'ngraph.forcelayout.sizes';
import {routeLinks} from 'ngraph.forcelayout.routes';
import createView, {markNodes, nodeMarks, mostTextSize, fitLayout, hoverNodes, selectNodes, navigateNodes, labelNodes, dragNodes, searchNodes, searchable, linkMarks} from 'ngraph.forcelayout.view';
import {readSchema} from './sql.js';
import {tableLook, keyLook, PAPER} from './look.js';
import sakila from './sakila.sql?raw';

// Spacing is measured in sizes of the rows' text. A link shows about three of them between its
// tables, and tables keep 3.6 apart: room for the end marks of two keys that face each other
// across the gap (each reaches 1.7 from its row), so each mark sits on a straight piece of its
// link. The layout's larger charges for larger nodes are left out because they keep the
// proportions a drawing has with points, which for a few large tables puts a screen between
// them. People who draw schemas put tables close.
const SPRING = 3;
const MARGIN = 3.6;
// The size in CSS pixels of the rows' text when the schema opens, a little smaller than a page's
// text.
const READ = 11;
const MOST_TABLES = 600;
// The layout steps until it settles. Sakila settles in about 5,000 steps.
const MOST_STEPS = 10000;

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
const legend = document.getElementById('legend');
const skipped = document.getElementById('skipped');
const skippedList = document.getElementById('skipped-list');
const note = document.getElementById('note');
let current = null;
let noteTimer = 0;

// The legend is open where there is room for it beside the drawing, and folded on a phone
if (matchMedia('(max-width: 600px)').matches) legend.open = false;
if (/Mac|iPhone|iPad/.test(navigator.platform)) document.getElementById('copying').textContent = 'Select a table and press ⌘C to copy its SQL.';
// Set when the visitor asks to see the whole schema, even if its rows are then too small to read.
let whole = false;

const SAKILA = {
  title: 'Sakila',
  page: 'Sakila schema',
  about: 'The sample database of a DVD rental store. ',
  credit: true
};

// With ?profile the page loads a profiler first (src/profile.js), which times the WebGL calls of
// everything after it and shows where the time went; the page marks its steps for it
let profile = {mark() {}, done() {}};
const profiling = new URLSearchParams(location.search).has('profile');
(profiling ? import('../profile.js').then(loaded => { profile = loaded.profile; }) : Promise.resolve()).then(() => sized(canvasHolder)).then(() => {
  if (!isWebGLEnabled(document.createElement('canvas'))) {
    document.body.classList.add('no-webgl');
  } else {
    show(sakila, SAKILA);
  }
});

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
  profile.mark('read');
  draw(schema, source);
  return null;
}

function draw(schema, source) {
  status.state = 'loading';
  note.textContent = '';
  const qualified = new Set(schema.tables.map(table => table.schema || '')).size > 1;
  const graph = createGraph({multigraph: true});
  const joined = new Map(schema.tables.map(table => [table.id, new Set()]));
  for (const reference of schema.references) {
    joined.get(reference.from).add(reference.columns[0]);
    joined.get(reference.to).add(reference.toColumns[0]);
  }
  for (const table of schema.tables) graph.addNode(table.id, {...table, joined: joined.get(table.id), qualified, label: table.name});
  for (const reference of schema.references) {
    graph.addLink(reference.from, reference.to, {from: reference.columns[0], to: reference.toColumns[0], name: reference.name, one: reference.one, optional: reference.optional});
  }

  const marks = nodeMarks(tableLook);
  const laidOuts = [];
  graph.forEachNode(node => { laidOuts.push(marks.of(node)); });
  const em = mostTextSize(laidOuts) || 1;
  const layout = createLayout(graph, {springLength: SPRING * em});
  const sizes = addSizes(layout, {size: marks.size, room: marks.room, margin: MARGIN * em, separate: false, charge: false});
  let steps = 0;
  const started = performance.now();
  profile.mark('measured');
  while (steps < MOST_STEPS && !layout.step()) steps += 1;
  profile.mark('laid out');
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
    // A link leaves the row of its foreign key and reaches the row of the key it points at
    linkEnd: (link, side) => link.data[side],
    nodeLabel: node => node.data.name,
    // A table that is pointed at or chosen keeps its paper and gets a ring: a fill would hide its
    // rows. Choosing one lights its keys and the tables they join, and fades the rest
    styles: {
      pointedColor: 0, selectedColor: 0, pointedScale: 1, selectedScale: 1,
      pointedRing: 0x59636eff, selectedRing: 0x0969daff, ringHalo: 0xffffffff
    }
  });
  profile.mark('view');
  const drawn = view.use(markNodes, {marks, links: linkMarks(keyLook), background: PAPER});
  // Far out, where a table's own name is too small to read, a label writes it over the table.
  // All in one size: a schema has no tables more important than others
  view.use(labelNodes, {clear: 1, tiers: [{size: 12, weight: 600}]});
  view.use(hoverNodes);
  // A table moves where it is dragged and stays there: the layout has stopped
  view.use(dragNodes);
  // Links run around the tables in right angles, apart from each other, and the keys that point at
  // one row join one line on the way to it when their marks there are the same (a dot where they
  // join). They are routed again as tables move
  const routes = view.use(routeLinks, {kind: link => (link.data.optional ? 'optional' : 'required')});
  // Copying a selected table copies its SQL, as the text had it
  view.use(selectNodes, {box: false, copy: nodes => nodes.map(node => node.data.sql).join('\n\n')});
  view.on('copy', event => {
    const names = event.nodes.map(node => node.data.name);
    say(names.length === 1 ? `Copied the SQL of ${names[0]}` : `Copied the SQL of ${names.length} tables`);
  });
  view.use(navigateNodes, {label: `The tables of ${source.title} and the foreign keys between them`});
  // Rows open at a size that reads unless the visitor asked for the whole schema. A schema larger
  // than the screen opens on the table most keys meet, and the rest is a pan away.
  const fit = view.use(fitLayout, {leastScale: () => (whole ? 0 : Math.max(READ / em, drawn.readableScale())), maxScale: READ / em, focus: busiest(schema)});
  const search = view.use(searchNodes, {
    label: 'Find a table',
    placeholder: 'A table or a column',
    text: node => node.data.columns.map(column => column.name),
    detail: columnFound,
    style: 'box-shadow:none;border-color:#1f2328;'
  });
  view.on('search', event => { if (event.node) fit.zoomTo(event.node); });
  whole = false;
  fit.fit();
  profile.mark('modules');
  current = {scene, view, fit, search};
  Object.assign(window, {view, layout, sizes, marks, graph, fit, routes});

  title.textContent = source.title;
  // What the SQL had that the drawing leaves out, and why: a link to the list
  const left = schema.notDrawn || [];
  counts.textContent = describe(schema) + (left.length ? ';' : '');
  skipped.hidden = !left.length;
  skipped.textContent = `${left.length} not drawn`;
  const items = document.getElementById('skipped-items');
  items.textContent = '';
  for (const {text, why} of left) {
    const item = document.createElement('li');
    const code = document.createElement('code');
    code.textContent = text;
    item.append(code, `: ${why}`);
    items.append(item);
  }
  about.textContent = source.about || '';
  credit.hidden = !source.credit;
  document.title = source.page || source.title;
  Object.assign(status, {
    state: 'ready',
    tables: schema.tables.length,
    references: schema.references.length,
    em,
    steps,
    layoutMs: Math.round(performance.now() - started),
    overlaps: sizes.overlaps(),
    ...spacing(graph, layout, marks, em)
  });
  profile.done();
}

// Reports how far apart the tables came, for the page's tests: the median length that shows of a
// link, in sizes of the rows' text, and the share of the drawing's box that tables cover.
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

// A table that search found by one of its columns shows that column's name beside its own
function columnFound(node, query) {
  const wanted = searchable(query);
  if (!wanted || searchable(node.data.name).includes(wanted)) return '';
  const column = node.data.columns.find(one => searchable(one.name).includes(wanted));
  return column ? column.name : '';
}

// The table that the most foreign keys meet. A schema too large for the screen opens there.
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
  return `${tables}, ${keys}`;
}

// The drawing is turned and packed to the shape of the screen, so it waits until the screen has
// one: a browser may start a page before its tab has a size (a link opened from another app),
// and a frame of no size has no shape
function sized(element) {
  const ready = () => element.clientWidth > 0 && element.clientHeight > 0;
  if (ready()) return Promise.resolve();
  return new Promise(resolve => {
    const observer = new ResizeObserver(() => {
      if (!ready()) return;
      observer.disconnect();
      // (a profile shows when a page had to wait)
      profile.mark('sized');
      resolve();
    });
    observer.observe(element);
  });
}

function freshCanvas() {
  if (current) {
    current.view.dispose();
    current.scene.dispose();
  }
  // (the legend and the note stay)
  for (const child of [...canvasHolder.children]) if (child !== legend && child !== note) child.remove();
  const canvas = document.createElement('canvas');
  canvas.id = 'cnv';
  canvasHolder.prepend(canvas);
  return canvas;
}

// A short note over the drawing that goes by itself
function say(text) {
  note.textContent = text;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => { note.textContent = ''; }, 2500);
}

// The visitor's own SQL is read in this browser and sent nowhere.
document.getElementById('open-own').addEventListener('click', () => {
  problem.textContent = '';
  dialog.showModal();
  sqlInput.focus();
});
document.getElementById('cancel').addEventListener('click', () => dialog.close());
skipped.addEventListener('click', () => skippedList.showModal());
document.getElementById('skipped-close').addEventListener('click', () => skippedList.close());
document.getElementById('find').addEventListener('click', event => {
  if (current) current.search.open('', event.currentTarget);
});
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
    problem.textContent = `${error.message}.`;
    if (!dialog.open) dialog.showModal();
    return;
  }
  dialog.close();
}

