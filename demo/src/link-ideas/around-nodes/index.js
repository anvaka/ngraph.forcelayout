// Straight links that bend around the nodes in their way: the routes module's bendLinks (an
// experiment, modules/routes/bends.js). (It is loaded when these links are picked.)
export default {
  id: 'around-nodes',
  title: 'straight, bent around nodes',
  author: 'modules/routes',
  description: `<p>Most links of a graph laid out by forces pass under no node, and stay straight. A
link that does pass under one takes the shortest way around it, like a string pulled tight
between its two nodes. Links that turn at the same corner are spread apart there.</p>
<p>A straight link under a node can be read as two links that end there. Compare the links
<b>under nodes</b> below the graph, and how little the other numbers change. The work grows with
the links that are blocked, not with the graph.</p>
<p>A link stays under a node where the way around has more than three turns or is half as
long again as the link, or where nodes overlap.</p>`,
  tryGraphs: ['Countries', 'London Underground', 'Miserables', 'Mammals (WordNet)', 'ALARM Bayesian network'],
  params: [],
  attach({view}) {
    let bends = null, gone = false;
    import('ngraph.forcelayout.routes').then(({bendLinks}) => {
      if (!gone) bends = view.use(bendLinks);
    });
    return {
      dispose() {
        gone = true;
        if (bends) bends.dispose();
      }
    };
  }
};
