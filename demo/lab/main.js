// The marks lab: draws one look module (looks/<name>.js) on its few nodes, so a look can be
// tried and screenshot (tools/render.mjs). See README.md. Without a look it lists the designs
// of the latest round; a look has a bar with the design's mockup and the critic's verdict
// (`bare` in the address leaves the bar out, as the render tool does).
//
// A look module exports:
//   nodes: [{id, data}]          the nodes to draw
//   links: [[fromId, toId, data]] the links between them (data, optional: the link's data)
//   look(node)                   makes the node's marks and returns its port
//   linkLook(link) (optional)    makes a link's marks and says where they go on it (linkMarks())
//   options (optional): {theme: 'dark' | 'light', background: '#rrggbb', nodeColor: node => 0xRRGGBBAA
//     (for ports without a color of their own), linkColor: 0xRRGGBBAA or link => that,
//     linkArrow: as the view takes it (true without it),
//     springLength, margin, view: {...} (more options of createView(), as given),
//     flow: the way links run, as ngraph.forcelayout.flow takes it: 'down', 'right', ... or
//       {direction, link, lean, strength}. On a screen held upright a flow to the right runs
//       down (and one to the left runs up), so the drawing takes the screen's long side, unless
//       the links leave their nodes sideways (every end of the nodes faces left or right),
//     marks: {...} (options of markNodes; its background is the page's unless they say)}
import {createScene} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../';
import addSizes from 'ngraph.forcelayout.sizes';
import addFlow from 'ngraph.forcelayout.flow';
import createView, {markNodes, nodeMarks, linkMarks, fitLayout} from 'ngraph.forcelayout.view';

// The looks, the designs' mockups and specs, and the critics' verdicts, bundled with the page
const LOOKS = byName(import.meta.glob('./looks/*.js'));
const MOCKUPS = byName(import.meta.glob('./designs/*.svg', {eager: true, query: '?url', import: 'default'}));
const TITLES = byName(import.meta.glob('./designs/*.json', {eager: true, import: 'title'}));
const DOMAINS = byName(import.meta.glob('./designs/*.json', {eager: true, import: 'domain'}));
const ROUNDS = import.meta.glob('./rounds/*/results.json', {eager: true, import: 'critique'});

const params = new URLSearchParams(location.search);
const name = params.get('look');
const status = window.labStatus = {state: 'loading', look: name};
const latest = latestRound();

if (!name) {
  showDesigns();
} else {
  if (!params.has('bare')) showBar(name);
  run().catch(error => {
    status.state = 'error';
    status.error = String((error && error.stack) || error);
    document.getElementById('error').textContent = status.error;
  });
}

async function run() {
  // (a look written after the page was served is not in LOOKS yet)
  const mod = await (LOOKS.has(name) ? LOOKS.get(name)() : import(/* @vite-ignore */ new URL(`./looks/${name}.js?t=${performance.now()}`, import.meta.url).href));
  if (typeof mod.look !== 'function') throw new Error(`looks/${name}.js exports no look(node)`);
  const options = mod.options || {};
  const graph = createGraph();
  for (const node of mod.nodes || []) graph.addNode(node.id, node.data);
  for (const [from, to, data] of mod.links || []) graph.addLink(from, to, data);

  // Every node is laid out first (an error names its node). Its marks are listed in the order
  // they are drawn: the first `under` of them under the port
  const marks = nodeMarks(mod.look);
  const laid = {};
  graph.forEachNode(node => {
    const one = marks.of(node);
    laid[node.id] = {
      port: one.port,
      room: one.room.map(round),
      under: one.under,
      marks: one.marks.map(m => ({type: m.type, name: m.name, x: round(m.x), y: round(m.y), width: round(m.width), height: round(m.height)}))
    };
  });

  const layout = createLayout(graph, {springLength: options.springLength || 10});
  const sizes = addSizes(layout, {size: marks.size, room: marks.room, margin: options.margin === undefined ? 2 : options.margin, separate: false});
  if (options.flow) addFlow(layout, flowFor(options.flow, graph, marks));
  let steps = 0;
  while (steps < 4000 && !layout.step()) steps += 1;
  sizes.separate();
  // A layout has no up: turn the drawing to the shape of the canvas (a look with a flow was
  // already laid out along the canvas's long side)
  const frame = document.getElementById('cnv');
  if (!options.flow) sizes.turn([frame.clientWidth || innerWidth, frame.clientHeight || innerHeight]);

  const dark = options.theme !== 'light';
  const background = options.background || (dark ? '#0e1624' : '#ffffff');
  document.body.style.background = background;
  const canvas = document.getElementById('cnv');
  const scene = createScene(canvas, {wglContextOptions: {antialias: false}});
  const rgb = [1, 3, 5].map(i => parseInt(background.slice(i, i + 2), 16) / 255);
  scene.setClearColor(rgb[0], rgb[1], rgb[2], 1);
  const viewOptions = {graph, layout, theme: dark ? 'dark' : 'light', linkArrow: options.linkArrow === undefined ? true : options.linkArrow};
  if (options.nodeColor) viewOptions.nodeColor = options.nodeColor;
  if (options.linkColor) viewOptions.linkColor = options.linkColor;
  Object.assign(viewOptions, options.view);
  const view = createView(scene, viewOptions);
  if (mod.linkLook !== undefined && typeof mod.linkLook !== 'function') throw new Error(`looks/${name}.js exports a linkLook that is not a function of a link`);
  const links = mod.linkLook ? linkMarks(mod.linkLook) : null;
  const drawn = view.use(markNodes, {background, ...options.marks, marks, links});
  // (no smaller than the marks' texts read: on a phone a drawing wider than the screen opens at
  // its middle, and the rest is a pan away)
  const fit = view.use(fitLayout, {leastScale: () => drawn.readableScale()});
  Object.assign(window, {view, layout, sizes, marks, graph, fit});
  fit.fit();

  // Until every picture has loaded and is drawn
  for (let i = 0; i < 200; ++i) {
    await new Promise(resolve => requestAnimationFrame(resolve));
    const atlas = drawn.stats().atlas;
    if (!atlas.loading && atlas.drawn + atlas.failed >= atlas.icons) break;
  }
  const focus = params.get('node');
  if (focus && graph.getNode(focus)) {
    // The node at the middle, with all its marks in 80% of the canvas: its port as wide as it
    // is at that zoom
    const node = graph.getNode(focus);
    const [x0, y0, x1, y1] = marks.room(node);
    const rect = canvas.getBoundingClientRect();
    const perUnit = 0.8 * Math.min(rect.width / (2 * Math.max(-x0, x1)), rect.height / (2 * Math.max(-y0, y1)));
    fit.zoomTo(node, {nodePixels: marks.size(node)[0] * perUnit, exact: true, duration: 0});
    await new Promise(resolve => setTimeout(resolve, 1200));
  }
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const stats = drawn.stats();
  Object.assign(status, {
    state: 'ready',
    steps,
    overlaps: sizes.overlaps(),
    drawn: {shapes: stats.shapes, texts: stats.texts, glyphs: stats.glyphs, pictures: stats.pictures, picturesFailed: drawn.stats().atlas.failed},
    nodes: laid
  });
}

function round(value) {
  return Math.round(value * 100) / 100;
}

// The designs that have a look, each with its mockup, linked to its look
function showDesigns() {
  // (on the root: the window scrolls by its overflow)
  document.documentElement.classList.add('gallery');
  status.state = 'ready';
  const list = document.getElementById('gallery');
  const ids = [...LOOKS.keys()].filter(id => TITLES.has(id)).sort((a, b) => TITLES.get(a).localeCompare(TITLES.get(b)));
  const h1 = element('h1', {}, latest ? `Marks lab, round ${latest.number}` : 'Marks lab');
  const intro = element('p', {class: 'intro'}, 'A designer who never saw the library drew each of these graphs. Developers then rebuilt them with its marks API, and a critic compared the two. Open one to see the rebuild live; the mockup is one tap away.');
  const cards = element('div', {class: 'cards'});
  for (const id of ids) {
    const card = element('a', {class: 'card', href: `?look=${encodeURIComponent(id)}`});
    if (MOCKUPS.has(id)) card.append(element('img', {src: MOCKUPS.get(id), alt: '', loading: 'lazy'}));
    const label = element('div', {class: 'name'}, element('span', {}, TITLES.get(id)));
    const verdict = verdictOf(id);
    if (verdict) label.append(element('span', {class: 'verdict ' + verdict.fidelity_verdict}, verdict.fidelity_verdict));
    card.append(element('div', {class: 'text'}, label, element('div', {class: 'domain'}, DOMAINS.get(id) || '')));
    cards.append(card);
  }
  list.append(h1, intro, cards);
}

// Back to the designs, the design's name and verdict, and its mockup with the critic's notes
function showBar(id) {
  const design = id.replace(/--critic$/, '');
  document.body.classList.add('with-bar');
  document.title = (TITLES.get(design) || id) + ' · Marks lab';
  const bar = document.getElementById('bar');
  bar.append(element('a', {href: '?', 'aria-label': 'All designs'}, '‹ All'));
  bar.append(element('span', {class: 'title'}, (TITLES.get(design) || id) + (design !== id ? ' (the critic\'s version)' : '')));
  const verdict = verdictOf(design);
  if (verdict && design === id) bar.append(element('span', {class: 'verdict ' + verdict.fidelity_verdict}, verdict.fidelity_verdict));
  if (!MOCKUPS.has(design)) return;
  const panel = document.getElementById('mockup');
  const button = element('button', {type: 'button', 'aria-pressed': 'false', 'aria-controls': 'mockup'}, 'Mockup');
  button.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    button.setAttribute('aria-pressed', String(open));
  });
  bar.append(button);
  panel.append(element('img', {src: MOCKUPS.get(design), alt: 'The designer\'s mockup'}));
  const notes = element('div', {class: 'notes'});
  if (verdict) {
    notes.append(element('p', {}, `The critic's verdict: ${verdict.fidelity_verdict}, ease of use ${verdict.ease_of_use} of 5.`));
    notes.append(element('p', {}, verdict.comments));
  }
  if (design === id && LOOKS.has(id + '--critic')) notes.append(element('p', {}, element('a', {href: `?look=${encodeURIComponent(id + '--critic')}`}, 'The critic\'s own version')));
  panel.append(notes);
}

function latestRound() {
  const rounds = Object.entries(ROUNDS).map(([path, critique]) => ({number: Number(path.split('/')[2]), critique}));
  rounds.sort((a, b) => b.number - a.number);
  return rounds[0];
}

function verdictOf(id) {
  return latest && latest.critique.per_look.find(look => look.id === id);
}

function byName(modules) {
  return new Map(Object.entries(modules).map(([path, value]) => [path.slice(path.lastIndexOf('/') + 1).replace(/\.\w+$/, ''), value]));
}

function element(tag, attributes, ...children) {
  const node = document.createElement(tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  node.append(...children);
  return node;
}

// The flow a look asks for, turned to the screen's long side: a flow across a screen that is
// taller than wide runs down it instead (left to right becomes top to bottom). Not when the
// links leave their nodes sideways, at ends that all face left or right (the rows of a table,
// the ends of an underline): a link that left sideways for a node below would turn down and
// curl back into its end
function flowFor(flow, graph, marks) {
  const given = typeof flow === 'string' ? {direction: flow} : {...flow};
  const upright = innerHeight > innerWidth;
  const turned = {right: 'down', left: 'up'};
  const faces = [];
  graph.forEachNode(node => {
    const ends = marks.of(node).ends;
    for (const name in ends) ends[name].forEach(end => faces.push(end.facing));
  });
  const sideways = faces.length > 0 && faces.every(([x, y]) => x !== 0 && y === 0);
  if (upright && !sideways && turned[given.direction]) given.direction = turned[given.direction];
  return given;
}
