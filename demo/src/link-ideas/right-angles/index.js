// Links in right angles around the nodes: the routes module (modules/routes) on the demo's graphs.
// (The router is loaded when these links are picked: most visits never pick them.)

export default {
  id: 'right-angles',
  title: 'right angles around nodes',
  author: 'modules/routes',
  description: `
<p>The routes module lays a fine grid over the drawing and finds each link's cheapest way through
it, where a bend, a crossing and a step next to a node cost more. Links that want the same cells
take turns until no two share one, so lines never lie on top of each other, and every crossing is
at a right angle. Links into one node join one line, with a dot where each joins.</p>
<p>It was made for boxes whose links leave from a given place, as the foreign keys of a database
schema do (<a href="schema.html">schema.html</a>). On a graph laid out by forces, linked nodes are
already near each other, and the right angles cost bends and detours: compare the numbers under
the graph with those of straight links.</p>
<p>Routing takes time that grows faster than the graph: about 0.3 s for 150 links and 0.8 s for
300 on a fast laptop, more on a phone. It runs on the page's main thread, so the page stops while
it routes. While the nodes move it routes only what takes less than 30 ms, and it routes the
rest once they have kept still a while. A graph with more links than <b>Most
links</b> keeps straight links. The library stops at 150; this page lets you go further.</p>
<p>Use it with <b>Nodes with sizes</b> (a layout idea), so that nodes are boxes and discs with room
between them.</p>`,
  tryGraphs: ['ALARM Bayesian network', 'London Underground', 'Countries', 'Benchmark: binTree8'],
  params: [
    {key: 'most', label: 'Most links', value: 400, step: '50', help: 'A graph with more links than this keeps straight links: its first routing alone would stop the page for long. The library stops at 150.'}
  ],
  attach({view, params}) {
    let routes = null, gone = false;
    import('ngraph.forcelayout.routes').then(({routeLinks}) => {
      if (!gone) routes = view.use(routeLinks, {most: params.most});
    });
    return {
      dispose() {
        gone = true;
        if (routes) routes.dispose();
      }
    };
  }
};
