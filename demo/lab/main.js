// The marks lab: draws one look module (looks/<name>.js) on its few nodes, so a look can be
// tried and screenshot (tools/render.mjs). See README.md.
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
//     marks: {...} (options of markNodes; its background is the page's unless they say)}
import {createScene} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../';
import addSizes from 'ngraph.forcelayout.sizes';
import createView, {markNodes, nodeMarks, linkMarks, fitLayout} from 'ngraph.forcelayout.view';

const params = new URLSearchParams(location.search);
const name = params.get('look');
const status = window.labStatus = {state: 'loading', look: name};

run().catch(error => {
  status.state = 'error';
  status.error = String((error && error.stack) || error);
  document.getElementById('error').textContent = status.error;
});

async function run() {
  if (!name) throw new Error('Give a look: index.html?look=<name of a file in looks/>');
  const mod = await import(/* @vite-ignore */ new URL(`./looks/${name}.js?t=${performance.now()}`, import.meta.url).href);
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
  let steps = 0;
  while (steps < 4000 && !layout.step()) steps += 1;
  sizes.separate();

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
  const fit = view.use(fitLayout);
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
