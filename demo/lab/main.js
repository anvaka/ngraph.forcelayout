// The marks lab: draws one look module (looks/<name>.js) on its few nodes, so a look can be
// tried and screenshot (tools/render.mjs). See README.md.
//
// A look module exports:
//   nodes: [{id, data}]          the nodes to draw
//   links: [[fromId, toId]]      the links between them
//   look(node)                   makes the node's marks and returns its port
//   options (optional): {theme: 'dark' | 'light', background: '#rrggbb', nodeColor: node => 0xRRGGBBAA,
//     linkColor: 0xRRGGBBAA, linkArrow: true | false, springLength, margin,
//     view: {...} (more options of createView(), as given), marks: {...} (options of markNodes)}
import {createScene} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../';
import addSizes from 'ngraph.forcelayout.sizes';
import createView, {markNodes, nodeMarks, fitLayout} from 'ngraph.forcelayout.view';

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
  for (const [from, to] of mod.links || []) graph.addLink(from, to);

  // Every node is laid out first, so an error names its node
  const marks = nodeMarks(mod.look);
  const laid = {};
  graph.forEachNode(node => {
    try {
      const one = marks.of(node);
      laid[node.id] = {
        port: one.port,
        room: one.room.map(round),
        marks: one.marks.map(m => ({type: m.type, name: m.name, x: round(m.x), y: round(m.y), width: round(m.width), height: round(m.height)}))
      };
    } catch (error) {
      throw new Error(`Node ${node.id}: ${error.message}`, {cause: error});
    }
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
  const viewOptions = {graph, layout, theme: dark ? 'dark' : 'light', linkArrow: options.linkArrow === undefined ? true : options.linkArrow, nodeSize: marks.size, nodeShape: marks.shape};
  if (options.nodeColor) viewOptions.nodeColor = options.nodeColor;
  if (options.linkColor) viewOptions.linkColor = options.linkColor;
  Object.assign(viewOptions, options.view);
  const view = createView(scene, viewOptions);
  const drawn = view.use(markNodes, {...options.marks, marks});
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
    fit.zoomTo(graph.getNode(focus), {instant: true});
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
