// Nodes with a size: the sizes module (modules/sizes) on the demo's graphs. A node is a box
// around its name when the graph has names, and a disc that grows with its number of links
// otherwise. One function gives the size to the layout (modules/sizes) and to the drawing
// (modules/view draws a box for [width, height] and writes the node's name in it). What is
// drawn in that room is the view's `nodeShape`: a box, a pill, an ellipse, or a shape by what the
// node is. "Nodes are" chooses the room and the shape together, so each of its choices shows.
import addSizes from 'ngraph.forcelayout.sizes';
import {nameBox} from 'ngraph.forcelayout.view';
import {hasNames} from '../../lib/look.js';

export default {
  id: 'sizes',
  title: 'Nodes with sizes',
  author: 'modules/sizes',
  description: `
<p>The layout sees a node as a point. A node that is drawn has a size: a name, an icon, a disc
that grows with its number of links. Laid out as points, such nodes end up on top of each other,
and a link between two large nodes is mostly hidden behind them.</p>
<p>Here a node is a box around its name when the graph has names, and otherwise a disc as wide as
<b>Node size</b> times the square root of its number of links. The layout makes room for it
(<code>modules/sizes</code>): a spring is measured from border to border, so a link is as long as
the part of it that shows; a larger node pushes the others harder; and two nodes that overlap
push each other apart, softly. When the layout settles, the nodes that still overlap are moved
apart, so the drawing ends with <b>Margin</b> of room between any two nodes.</p>
<p>Set <b>Layout knows sizes</b> to <b>no</b> to compare: the nodes are drawn at the same sizes,
and the layout places them as points, as it does without this idea. The drawing carries on from
where it is, so the nodes move into each other; <b>yes</b> takes them apart again.</p>
<p>What it does not do: in a dense group nodes overlap while the layout runs, and move apart
only when it settles. Nothing keeps a link from running through a node that is not one of its
ends.</p>`,
  tryGraphs: ['London Underground', 'Miserables', 'Countries', 'Benchmark: communities', 'Benchmark: ba500', 'Barabasi-Albert (20k)'],
  params: [
    {
      key: 'shape', label: 'Nodes are', value: 0,
      options: [
        {value: 0, label: 'auto'}, {value: 1, label: 'discs'}, {value: 2, label: 'names in boxes'},
        {value: 3, label: 'names in pills'}, {value: 4, label: 'names in ovals'}, {value: 5, label: 'shapes by data'}
      ],
      help: 'auto: a box around the name when the graph has names and at most 5,000 nodes, a disc otherwise. discs: a disc that grows with the number of links, with the node\'s icon in it when the data has icons (ALARM Bayesian network). names in boxes, pills or ovals: that shape around the name (the id, when there is no name); the shape is the view\'s nodeShape. shapes by data: sized as auto, and each node gets a shape by what it is. London Underground: an interchange is a pill and a station of one line a rectangle, so the color says the line and the shape says where to change. Other graphs have no such field, and get a shape by the number of links: 1 an ellipse, 2 a diamond, 3 to 5 a box, 6 to 9 a hexagon, more a pill.',
      // A name is read level, on a flat drawing
      note: ({params, dimensions}) => dimensions !== 2 && params.shape !== 1 ? 'In 3D a node does not hold its name: it is sized as a disc.' : ''
    },
    {
      key: 'aware', label: 'Layout knows sizes', value: 1,
      options: [{value: 1, label: 'yes'}, {value: 0, label: 'no'}],
      help: 'yes: the layout makes room for the nodes (this idea). no: the nodes are drawn at the same sizes, and the layout places them as points.'
    },
    {
      key: 'size', label: 'Node size', value: 4, step: '0.5',
      help: 'In the units of the spring length: the height of the letters of a name, or the diameter of a disc with one link (a disc with k links is √k times as wide).'
    },
    {
      key: 'margin', label: 'Margin', value: 1, step: '0.5',
      help: 'The room that any two nodes keep between them, in the units of the spring length.'
    }
  ],
  finishLabel: 'Move overlapping nodes apart',

  attach({ layout, graph, params }) {
    const unit = Math.max(0, params.size);
    const look = LOOKS[params.shape] || LOOKS[0];
    // Names are read level, on a flat drawing: in 3D the nodes are discs
    const boxes = look.names === undefined ? hasNames(graph) && graph.getNodesCount() <= MOST_NAMES : look.names;
    const named = boxes && layout.simulator.store.D === 2;
    // The shape of each node, and nothing when every node is a box or a disc
    const shapeOf = look.shape === 'data' ? shapeByData(graph) : look.shape ? () => look.shape : null;
    const box = node => nameBox(nameOf(node), unit, {shape: shapeOf ? shapeOf(node) : 'box'});
    const disc = node => unit * Math.sqrt(Math.max(1, linksOf(node)));
    // Read once per node: measuring a name is not free
    const sized = new Map();
    graph.forEachNode(node => { sized.set(node.id, named ? box(node) : disc(node)); });
    const sizeOf = node => sized.get(node.id) || (named ? box(node) : disc(node));
    const nodeSize = id => sizeOf(graph.getNode(id));
    const nodeShape = shapeOf && (id => shapeOf(graph.getNode(id)));
    if (!params.aware) return { nodeSize, nodeShape };

    const sizes = addSizes(layout, {
      size: sizeOf,
      margin: Math.max(0, params.margin)
    });
    return {
      nodeSize,
      nodeShape,
      // What the module does by itself when the layout settles, for a drawing that was paused
      finish() { sizes.separate(); },
      dispose() { sizes.dispose(); }
    };
  }
};

// A drawing of more boxes than this is read by its shape, not its names: larger graphs get
// discs, unless names are asked for
const MOST_NAMES = 5000;

// "Nodes are", by the choice's value. `names`: whether a node is the box of its name (auto when
// it is not said). `shape`: what the view draws in a node's room (its nodeShape), 'data' for a
// shape by what the node is; without it a disc is a disc and a box is a box.
const LOOKS = [
  {},
  {names: false},
  {names: true},
  {names: true, shape: 'pill'},
  {names: true, shape: 'ellipse'},
  {shape: 'data'}
];

// "data": a shape by what a node is, for the graphs whose nodes say it in a field
const BY_FIELD = [
  // London Underground. The Tube map draws an interchange as a ring and other stations as ticks
  {field: 'line', shapes: {interchange: 'pill'}, other: 'rect'}
];

function shapeByData(graph) {
  let seen = 0, rule = null;
  graph.forEachNode(node => {
    seen += 1;
    rule = BY_FIELD.find(candidate => node.data && node.data[candidate.field] !== undefined) || null;
    return !!rule || seen >= 50;
  });
  if (rule) return node => (node.data && rule.shapes[node.data[rule.field]]) || rule.other;
  // No such field: by the number of links
  return node => {
    const links = linksOf(node);
    return links <= 1 ? 'ellipse' : links === 2 ? 'diamond' : links <= 5 ? 'box' : links <= 9 ? 'hexagon' : 'pill';
  };
}

// The name a node shows: its label, its name, or its id (as the view's labels do)
function nameOf(node) {
  const data = node.data;
  if (data && typeof data.label === 'string' && data.label) return data.label;
  if (data && typeof data.name === 'string' && data.name) return data.name;
  return String(node.id);
}

function linksOf(node) {
  const links = node.links;
  if (!links) return 0;
  return links.size !== undefined ? links.size : links.length;
}
