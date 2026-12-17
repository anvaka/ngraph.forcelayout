// Links as one curve each, leaving their nodes level or upright: the view's 'curve' path
export default {
  id: 'curves',
  title: 'curves',
  author: 'modules/view',
  description: `
<p>Each link is one smooth curve that leaves its node level or upright, the way the other node
mostly lies, and comes into the other node the same way: an S between two nodes side by side.
The schema page drew its foreign keys this way before it had routes.</p>
<p>The GPU draws the curves from the nodes' places, so they cost nothing on the CPU and follow the
layout as it moves, on any graph. A curve does not know where the other nodes are, and curves that
share a gap run nearly side by side and cross at small angles, the crossings that are hardest to
read. The numbers under the graph count those as sharp.</p>`,
  tryGraphs: ['ALARM Bayesian network', 'Miserables', 'Countries'],
  params: [],
  attach({view}) {
    view.setDrawing({linkPath: 'curve'});
    return {};
  }
};
