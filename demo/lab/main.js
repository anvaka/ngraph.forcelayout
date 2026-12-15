// The lab: real graphs read from files in common formats (data/), drawn by looks (looks/), and the
// visitor's own file drawn the same way. See README.md.
//
//   ?data=<id>      a graph of data/index.js, with the look it names
//   &look=<name>    another look that fits it (looks/<name>.js)
//   &flow=<way>     links that point down, up, right or left, or none
//   &node=<id>      opens on that node
//   &bare           without the bar (for screenshots)
// Without data the page lists the graphs. A file opened or dropped on the page is read here, in
// the browser, and drawn the same way; window.labOpen([{name, text}]) does the same.
//
// A look module exports:
//   title, about                 its name, and what it shows
//   fields                       the fields it reads (see fields.js)
//   look(node)                   makes the node's marks and returns its port. node.data has the
//                                fields, `color` (the category field's color) and `degree`
//                                ({in, out}: the node's links)
//   linkLook(link) (optional)    makes a link's marks (linkMarks()); link.data is the file's
//   options (optional): {theme: 'dark' | 'light', background: '#rrggbb', linkColor, linkArrow,
//     flow: the way links point ('down', ...), view: {...more options of createView()},
//     marks: {...options of markNodes}}
// The spacing of the layout comes from the size of the text: no look sets it.
import {createScene} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../';
import addSizes from 'ngraph.forcelayout.sizes';
import addFlow from 'ngraph.forcelayout.flow';
import createView, {markNodes, nodeMarks, linkMarks, fitLayout, mostTextSize, colorsOf, hoverNodes, inspectNodes} from 'ngraph.forcelayout.view';
import {readGraph, FORMATS, EXTENSIONS} from './read/index.js';
import {describe, matchFields, missing, fieldsOf, shown, RESERVED} from './fields.js';
import {DATASETS} from './data/index.js';

const LOOKS = byName(import.meta.glob('./looks/*.js', {eager: true}));
const FILES = byName(import.meta.glob('./data/*.{json,dot,gexf,graphml,csv}', {query: '?raw', import: 'default'}), true);
const FLOWS = ['none', 'down', 'right', 'up', 'left'];
// The layout's spacing, in the size of most of the text: the length of a link between two
// cards, and the room around a card
const SPRING = 6, MARGIN = 1;
// More nodes than this are too many cards to read
const MOST_NODES = 3000;

const params = new URLSearchParams(location.search);
const status = window.labStatus = {state: 'loading'};
let current = null;

window.labOpen = files => open(files.map(file => ({name: file.name, text: file.text})));
acceptDrops();

if (params.has('data')) {
  const dataset = DATASETS.find(one => one.id === params.get('data'));
  if (!dataset) fail(new Error(`No graph is called ${params.get('data')}: see data/index.js`));
  else loadDataset(dataset).catch(fail);
} else {
  showGallery();
}

async function loadDataset(dataset) {
  const load = FILES.get(dataset.file);
  if (!load) throw new Error(`data/${dataset.file} is missing`);
  const model = readGraph([{name: dataset.file, text: await load()}]);
  const look = params.get('look') || dataset.look;
  const own = LOOKS.get(look) && LOOKS.get(look).options;
  const flow = params.get('flow') || dataset.flow || (own && own.flow);
  show({model, dataset, look, flow, picked: {}});
}

async function open(files) {
  status.state = 'loading';
  let model;
  try {
    model = readGraph(files);
  } catch (error) {
    fail(error);
    return;
  }
  const names = files.map(file => file.name).filter(Boolean).join(' and ') || 'Your file';
  // The look that fits best: the first that is not the card, else the card
  const fitting = looksFor(model);
  const look = fitting.find(name => name !== 'card') || 'card';
  document.documentElement.classList.remove('gallery');
  history.replaceState(null, '', location.pathname);
  show({model, dataset: {title: model.title || names, file: names, own: true}, look, flow: LOOKS.get(look).options && LOOKS.get(look).options.flow, picked: {}});
}

// The looks whose required fields the file has
function looksFor(model) {
  const described = describe(model.nodes, model.attributes.node);
  return [...LOOKS.keys()].filter(name => !missing(LOOKS.get(name).fields, matchFields(LOOKS.get(name).fields, described)).length);
}

function show(state) {
  document.getElementById('error').textContent = '';
  if (!params.has('bare')) showBar(state);
  draw(state).catch(fail);
}

async function draw(state) {
  status.state = 'loading';
  const {model} = state;
  const mod = LOOKS.get(state.look);
  if (!mod) throw new Error(`No look is called ${state.look}: the looks are ${[...LOOKS.keys()].join(', ')}`);
  if (model.nodes.length > MOST_NODES) throw new Error(`This graph has ${model.nodes.length.toLocaleString('en-US')} nodes. The lab draws up to ${MOST_NODES.toLocaleString('en-US')} as cards`);
  const fields = mod.fields || {};
  for (const name of RESERVED) if (fields[name]) throw new Error(`looks/${state.look}.js: a field may not be called ${name}`);
  const described = describe(model.nodes, model.attributes.node);
  const match = matchFields(fields, described, state.picked);
  const lacking = missing(fields, match);
  if (lacking.length) throw new Error(`The ${mod.title || state.look} look needs ${lacking.join(' and ')}, and this graph's nodes have ${model.attributes.node.join(', ') || 'no attributes'}`);
  state.match = match;
  const options = mod.options || {};
  const dark = options.theme !== 'light';
  const background = options.background || (dark ? '#0e1624' : '#ffffff');

  const graph = createGraph();
  const degree = new Map(model.nodes.map(node => [node.id, {in: 0, out: 0}]));
  for (const link of model.links) {
    degree.get(link.from).out += 1;
    degree.get(link.to).in += 1;
  }
  const raw = new Map();
  for (const node of model.nodes) {
    raw.set(node.id, node);
    graph.addNode(node.id, {...fieldsOf(fields, match, node), degree: degree.get(node.id)});
  }
  for (const link of model.links) graph.addLink(link.from, link.to, link.data);
  // The category field's colors, the largest category first (the view's palette)
  const category = Object.keys(fields).find(field => fields[field].kind === 'category' && match[field]);
  state.legend = null;
  if (category) {
    const colors = colorsOf(graph, {colorBy: node => node.data[category], background});
    graph.forEachNode(node => {
      const value = node.data[category];
      if (value !== undefined && value !== null && value !== '') node.data.color = '#' + (colors.nodeColor(node) >>> 8).toString(16).padStart(6, '0');
    });
    state.legend = colors.legend;
  }
  if (!params.has('bare')) showPanel(state);

  // Every node is laid out first (an error names its node)
  const marks = nodeMarks(mod.look);
  const laidOuts = [];
  const laid = {};
  graph.forEachNode(node => {
    const one = marks.of(node);
    laidOuts.push(one);
    laid[node.id] = {port: one.port, room: one.room.map(round)};
  });
  const em = mostTextSize(laidOuts) || 1;
  const layout = createLayout(graph, {springLength: SPRING * em});
  const sizes = addSizes(layout, {size: marks.size, room: marks.room, margin: MARGIN * em, separate: false});
  const flow = state.flow && state.flow !== 'none' ? state.flow : null;
  if (flow) addFlow(layout, {direction: flow});
  let steps = 0;
  while (steps < 4000 && !layout.step()) steps += 1;
  sizes.separate();
  const canvas = freshCanvas();
  const frame = [canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight];
  // A layout has no up: turn the drawing to the shape of the canvas (a flow has its own up).
  // Parts that no link joins drift apart: bring them together in the canvas's shape
  if (!flow) sizes.turn(frame);
  sizes.pack(frame);

  document.body.style.background = background;
  const scene = createScene(canvas, {wglContextOptions: {antialias: false}});
  const rgb = [1, 3, 5].map(i => parseInt(background.slice(i, i + 2), 16) / 255);
  scene.setClearColor(rgb[0], rgb[1], rgb[2], 1);
  const viewOptions = {graph, layout, theme: dark ? 'dark' : 'light'};
  viewOptions.linkArrow = model.directed ? (options.linkArrow === undefined ? 'to' : options.linkArrow) : 'none';
  if (options.linkColor) viewOptions.linkColor = options.linkColor;
  Object.assign(viewOptions, options.view);
  const view = createView(scene, viewOptions);
  const links = mod.linkLook ? linkMarks(mod.linkLook) : null;
  const drawn = view.use(markNodes, {background, ...options.marks, marks, links});
  view.use(hoverNodes);
  // A tap on a node shows everything the file says about it
  view.use(inspectNodes, {content: node => detailOf(raw.get(node.id), node.data.degree)});
  // (no smaller than the cards' text reads: on a phone a large drawing opens at its middle, and
  // the rest is a pan away)
  const fit = view.use(fitLayout, {leastScale: () => drawn.readableScale(), focus: focusOf(model, state.dataset.focus)});
  current = {scene, view};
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
    // The node at the middle, with all its marks in 80% of the canvas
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
    look: state.look,
    flow: flow || 'none',
    fields: match,
    nodes: model.nodes.length,
    links: model.links.length,
    em: round(em),
    steps,
    overlaps: sizes.overlaps(),
    drawn: {shapes: stats.shapes, texts: stats.texts, glyphs: stats.glyphs, pictures: stats.pictures, picturesFailed: stats.atlas.failed},
    laid
  });
}

// Where a drawing too large for the screen opens: the node the graph names, else the node that
// reaches the most others along its links (the package a tree grows from), or in a graph whose
// links have no direction, the node with the most links
function focusOf(model, named) {
  if (named !== undefined && model.nodes.some(node => node.id === named)) return named;
  const out = new Map(model.nodes.map(node => [node.id, []]));
  const inDegree = new Map(model.nodes.map(node => [node.id, 0]));
  for (const link of model.links) {
    out.get(link.from).push(link.to);
    inDegree.set(link.to, inDegree.get(link.to) + 1);
    if (!model.directed) {
      out.get(link.to).push(link.from);
      inDegree.set(link.from, inDegree.get(link.from) + 1);
    }
  }
  const degree = id => out.get(id).length + (model.directed ? inDegree.get(id) : 0);
  const byDegree = model.nodes.map(node => node.id).sort((a, b) => degree(b) - degree(a));
  if (!model.directed) return byDegree[0];
  // (from the nodes nothing points at, or from the 200 with the most links when every node is
  // pointed at)
  const sources = byDegree.filter(id => inDegree.get(id) === 0);
  let best = null, most = -1;
  for (const start of (sources.length ? sources : byDegree).slice(0, 200)) {
    const seen = new Set([start]);
    const queue = [start];
    while (queue.length) {
      for (const next of out.get(queue.pop())) {
        if (seen.has(next)) continue;
        seen.add(next);
        queue.push(next);
      }
    }
    if (seen.size > most) {
      most = seen.size;
      best = start;
    }
  }
  return best;
}

// A new canvas for each drawing: the old one's scene and view go with it
function freshCanvas() {
  if (current) {
    current.view.dispose();
    current.scene.dispose();
    current = null;
  }
  const old = document.getElementById('cnv');
  const canvas = document.createElement('canvas');
  canvas.id = 'cnv';
  old.replaceWith(canvas);
  return canvas;
}

function detailOf(node, degree) {
  const box = element('div', {class: 'detail'});
  box.append(element('strong', {}, node.id));
  const list = element('dl', {});
  for (const [name, value] of Object.entries(node.data)) {
    if (value === undefined || value === null || value === '' || typeof value === 'object') continue;
    list.append(element('dt', {}, name), element('dd', {}, shown(value)));
  }
  list.append(element('dt', {}, 'links'), element('dd', {}, `${degree.in} in, ${degree.out} out`));
  box.append(list);
  return box;
}

// The bar over a drawing: back to the list, the graph's name, the panel of its look and data,
// and a button to open a file
function showBar(state) {
  const bar = document.getElementById('bar');
  bar.textContent = '';
  document.body.classList.add('with-bar');
  document.title = state.dataset.title + ' · Graph lab';
  bar.append(element('a', {href: '?', 'aria-label': 'All graphs'}, '‹ All'));
  bar.append(element('span', {class: 'title'}, state.dataset.title));
  const panel = document.getElementById('panel');
  const button = element('button', {type: 'button', 'aria-expanded': 'false', 'aria-controls': 'panel'}, 'Look and data');
  button.addEventListener('click', () => {
    const opened = panel.classList.toggle('open');
    button.setAttribute('aria-expanded', String(opened));
  });
  bar.append(button, openButton('Open file'));
}

// The look, its fields, the colors' legend and where the data comes from
function showPanel(state) {
  const panel = document.getElementById('panel');
  panel.textContent = '';
  const {model, dataset} = state;
  const fitting = looksFor(model);
  const redraw = () => {
    if (!dataset.own) {
      const query = new URLSearchParams(location.search);
      query.set('look', state.look);
      query.set('flow', state.flow || 'none');
      history.replaceState(null, '', '?' + query);
    }
    draw(state).catch(fail);
  };

  panel.append(element('h2', {}, 'Look'));
  const lookSelect = element('select', {'aria-label': 'Look'});
  for (const name of fitting) lookSelect.append(option(name, LOOKS.get(name).title || name, name === state.look));
  lookSelect.addEventListener('change', () => {
    state.look = lookSelect.value;
    state.picked = {};
    const own = LOOKS.get(state.look).options;
    if (own && own.flow) state.flow = own.flow;
    redraw();
  });
  panel.append(labelled('', lookSelect), element('p', {class: 'hint'}, LOOKS.get(state.look).about || ''));
  const flowSelect = element('select', {'aria-label': 'Links point'});
  for (const way of FLOWS) flowSelect.append(option(way, way === 'none' ? 'any way' : way, way === (state.flow || 'none')));
  flowSelect.addEventListener('change', () => {
    state.flow = flowSelect.value;
    redraw();
  });
  panel.append(labelled('Links point', flowSelect));

  panel.append(element('h2', {}, 'Fields'));
  const fields = LOOKS.get(state.look).fields || {};
  const names = model.attributes.node;
  for (const [field, spec] of Object.entries(fields)) {
    const slots = spec.many ? spec.many : 1;
    for (let i = 0; i < slots; ++i) {
      const taken = spec.many ? state.match[field][i] : state.match[field];
      const select = element('select', {'aria-label': spec.many ? `${spec.about}, ${i + 1}` : spec.about});
      select.append(option('', spec.fallback === 'id' ? 'the node\'s id' : 'none', !taken));
      for (const name of names) select.append(option(name, name, name === taken));
      select.addEventListener('change', () => {
        if (spec.many) {
          const list = state.match[field].slice();
          list[i] = select.value;
          state.picked = {...state.picked, [field]: list.filter(Boolean)};
        } else {
          state.picked = {...state.picked, [field]: select.value};
        }
        redraw();
      });
      panel.append(labelled(spec.many && i > 0 ? '' : spec.about + (spec.required ? ' (needed)' : ''), select));
    }
  }

  if (state.legend) {
    panel.append(element('h2', {}, `Colors: ${state.legend.title}`));
    const list = element('ul', {class: 'legend'});
    for (const item of state.legend.items) {
      list.append(element('li', {}, element('span', {class: 'swatch', style: `background:${item.color}`}), `${item.label} (${item.count})`));
    }
    if (state.legend.more) list.append(element('li', {}, element('span', {class: 'swatch', style: `background:${state.legend.more.color}`}), `${state.legend.more.count} more groups (${state.legend.more.nodes})`));
    panel.append(list);
  }

  panel.append(element('h2', {}, 'Data'));
  const facts = element('dl', {});
  const add = (term, value) => value && facts.append(element('dt', {}, term), element('dd', {}, value));
  add('Graph', `${model.nodes.length.toLocaleString('en-US')} nodes, ${model.links.length.toLocaleString('en-US')} links, ${model.directed ? 'directed' : 'undirected'}`);
  add('Format', model.format);
  add('File', dataset.file);
  if (dataset.own) {
    add('Where it is', 'Read in this browser. The file was not sent anywhere.');
  } else {
    add('About', dataset.about);
    add('Source', dataset.source);
    add('Licence', dataset.licence);
    add('Made by', dataset.made);
  }
  panel.append(facts);
  panel.append(element('h2', {}, 'Your own graph'));
  if (dataset.yours) panel.append(element('p', {class: 'hint'}, dataset.yours));
  panel.append(element('p', {class: 'hint'}, `${FORMATS}. The file is read in this browser and not sent anywhere.`), openButton('Open a graph file'));
}

// The list of graphs, and a way to open your own
function showGallery() {
  document.documentElement.classList.add('gallery');
  const list = document.getElementById('gallery');
  list.append(element('h1', {}, 'Graphs from real data'));
  list.append(element('p', {class: 'intro'}, 'Each graph here is real data in a file of a common format. Looks draw a graph from the fields its file has: the same look draws any file with those fields, and none is drawn by hand. Tap a node to see everything its file says about it.'));
  const yours = element('section', {class: 'yours'});
  yours.append(element('h2', {}, 'Draw your own graph'));
  yours.append(element('p', {}, `Open a file or drop it on this page: ${FORMATS}. A CSV table of nodes can come with its table of links. The file is read in this browser and not sent anywhere.`));
  yours.append(openButton('Open a graph file'));
  list.append(yours);
  const cards = element('div', {class: 'cards'});
  for (const dataset of DATASETS) {
    const card = element('a', {class: 'card', href: `?data=${encodeURIComponent(dataset.id)}`});
    card.append(element('h3', {}, dataset.title));
    card.append(element('p', {}, dataset.about));
    card.append(element('p', {class: 'source'}, dataset.source));
    cards.append(card);
  }
  list.append(element('h2', {}, 'Graphs'), cards);
  status.state = 'ready';
}

function openButton(label) {
  const input = element('input', {type: 'file', multiple: '', accept: EXTENSIONS, hidden: ''});
  const button = element('button', {type: 'button', class: 'open'}, label);
  button.addEventListener('click', () => input.click());
  input.addEventListener('change', async () => {
    const files = await Promise.all([...input.files].map(async file => ({name: file.name, text: await file.text()})));
    if (files.length) open(files);
    input.value = '';
  });
  const wrap = element('span', {class: 'open-wrap'});
  wrap.append(button, input);
  return wrap;
}

function acceptDrops() {
  const hint = document.getElementById('drop');
  let depth = 0;
  const hasFiles = event => event.dataTransfer && [...event.dataTransfer.types].includes('Files');
  addEventListener('dragenter', event => {
    if (!hasFiles(event)) return;
    depth += 1;
    hint.classList.add('shown');
  });
  addEventListener('dragleave', () => {
    depth = Math.max(0, depth - 1);
    if (!depth) hint.classList.remove('shown');
  });
  addEventListener('dragover', event => {
    if (hasFiles(event)) event.preventDefault();
  });
  addEventListener('drop', async event => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    depth = 0;
    hint.classList.remove('shown');
    const files = await Promise.all([...event.dataTransfer.files].map(async file => ({name: file.name, text: await file.text()})));
    if (files.length) open(files);
  });
}

function fail(error) {
  status.state = 'error';
  status.error = String((error && error.message) || error);
  document.getElementById('error').textContent = status.error;
  console.error(error);
}

function labelled(text, control) {
  const label = element('label', {class: 'field'});
  if (text) label.append(element('span', {}, text));
  label.append(control);
  return label;
}

function option(value, text, selected) {
  const node = element('option', {value}, text);
  if (selected) node.selected = true;
  return node;
}

function round(value) {
  return Math.round(value * 100) / 100;
}

function byName(modules, withExtension) {
  return new Map(Object.entries(modules).map(([path, value]) => {
    const file = path.slice(path.lastIndexOf('/') + 1);
    return [withExtension ? file : file.replace(/\.\w+$/, ''), value];
  }));
}

function element(tag, attributes, ...children) {
  const node = document.createElement(tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  node.append(...children);
  return node;
}
