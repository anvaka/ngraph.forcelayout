// Links in right angles that do not look where the other nodes are: the view's 'elbow' path
export default {
  id: 'elbows',
  title: 'elbows',
  author: 'modules/view',
  description: `
<p>Each link leaves its node the way the other node mostly lies, turns halfway, and comes into
the other node: right angles with round corners, as in an org chart. Links from one node to a row
of others share their first piece and their turn.</p>
<p>The GPU draws the elbows from the nodes' places, so they cost nothing on the CPU and follow the
layout as it moves, on any graph: 200,000 elbows take 3.8 ms of the GPU a frame. But an elbow does
not know where the other nodes are, and runs under any node in its way.</p>
<p>It reads well for a tree drawn in layers. On a layout made by forces, look at how many links
now pass under nodes, and how long they are.</p>`,
  tryGraphs: ['Mammals (WordNet)', 'Chess openings', 'Benchmark: binTree8', 'London Underground'],
  params: [
    {key: 'corner', label: 'Corner', value: 6, step: '1', help: 'The radius of a turn, in pixels on the screen. 0: sharp corners.'}
  ],
  attach({view, params}) {
    view.setDrawing({linkPath: 'elbow', linkCorner: Math.max(0, params.corner)});
    return {};
  }
};
