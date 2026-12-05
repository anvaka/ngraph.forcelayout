// Nodes with a size: the sizes module (modules/sizes) on the demo's graphs. A node is a disc
// that grows with its number of links, or a box around its name, and the demo draws it at
// exactly that size.
import addSizes from 'ngraph.forcelayout.sizes';
import {nameOf, boxAround} from '../../lib/boxes.js';

export default {
  id: 'sizes',
  title: 'Nodes with sizes',
  author: 'modules/sizes',
  description: `
<p>The layout sees a node as a point. A node that is drawn has a size: a disc that grows with its
number of links, an icon, a name. Laid out as points, such nodes end up on top of each other, and
a link between two large nodes is mostly hidden behind them.</p>
<p>Here every node is a disc, as wide as <b>Node size</b> times the square root of its number of
links, or with <b>Names in boxes</b> 1 a box around its name. The layout makes room for it
(<code>modules/sizes</code>): a spring is measured from border to border, so a link is as long as
the part of it that shows; a larger node pushes the others harder; two nodes that overlap push
each other apart; and a spring that pulls eases off where its nodes are pressed into others. When
the layout settles, the nodes that still overlap are moved apart, so the drawing ends with
<b>Margin</b> of room between any two nodes.</p>
<p>Set <b>Layout knows sizes</b> to 0 to compare: the nodes are drawn at the same sizes, and the
layout places them as points, as it does without this idea. The drawing carries on from where it
is, so the nodes move into each other; 1 takes them apart again.</p>
<p>What it does not do: nothing keeps a link from running through a node that is not one of its
ends. A hub with more neighbors than fit around it overlaps them until the layout settles.</p>`,
  tryGraphs: ['Miserables', 'London Underground', 'Benchmark: communities', 'Benchmark: ba500', 'Barabasi-Albert (20k)'],
  params: [
    {
      key: 'size', label: 'Node size', value: 4, step: '0.5',
      help: 'Diameter of a node with one link, in the units of the spring length. A node with k links is √k times as wide. With names in boxes: the height of the letters.'
    },
    {
      key: 'names', label: 'Names in boxes', value: 0, step: '1',
      help: '0: a node is a disc that grows with its number of links. 1: a node is a box around its name (its id, when it has no name). In 3D nodes are always discs.'
    },
    {
      key: 'aware', label: 'Layout knows sizes', value: 1, step: '1',
      help: '1: the layout makes room for the nodes (this idea). 0: the nodes are drawn at the same sizes, and the layout places them as points.'
    },
    {
      key: 'margin', label: 'Margin', value: 1, step: '0.5',
      help: 'The room that any two nodes keep between them, in the units of the spring length.'
    },
    {
      key: 'ease', label: 'Springs ease off', value: 16, step: '1',
      help: 'How much a spring that pulls eases off when its nodes are pressed into others. 0 keeps the stock spring: hubs and dense groups then pull more nodes together than fit, and more is left to move apart at the end.'
    }
  ],
  finishLabel: 'Move overlapping nodes apart',

  attach({ layout, graph, params }) {
    const unit = Math.max(0, params.size);
    // Names are read level, on a flat drawing: in 3D the nodes are discs
    const named = params.names && layout.simulator.store.D === 2;
    const box = node => boxAround(nameOf(node), unit);
    const disc = node => unit * Math.sqrt(Math.max(1, linksOf(node)));
    // Read once per node: measuring a name is not free
    const sized = new Map();
    graph.forEachNode(node => { sized.set(node.id, named ? box(node) : disc(node)); });
    const sizeOf = node => sized.get(node.id) || (named ? box(node) : disc(node));
    const nodeSize = id => sizeOf(graph.getNode(id));
    if (!params.aware) return { nodeSize };

    const sizes = addSizes(layout, {
      size: sizeOf,
      margin: Math.max(0, params.margin),
      ease: Math.max(0, params.ease)
    });
    return {
      nodeSize,
      // What the module does by itself when the layout settles, for a drawing that was paused
      finish() { sizes.separate(); },
      dispose() { sizes.dispose(); }
    };
  }
};

function linksOf(node) {
  const links = node.links;
  if (!links) return 0;
  return links.size !== undefined ? links.size : links.length;
}
