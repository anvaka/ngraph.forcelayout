// Right angles, patterns first: the routes module with its `patterns` option (an experiment,
// modules/routes/router/patterns.js). (The router is loaded when these links are picked.)
export default {
  id: 'patterns-first',
  title: 'right angles, patterns first',
  author: 'modules/routes',
  description: `<p>The same right angles as <b>right angles around nodes</b>, found a faster way.
Most links of a graph laid out by forces need no search: their nodes see each other along a
straight line, around one corner (an L) or two (a Z), with room around every other node. Each link
tries those shapes first, which takes about the same time for every link whatever the graph's
size. Only the links no shape fits are searched, the slow way. Chip routers have worked like this
for decades (pattern routing).</p>
<p>Lines found apart from each other may share a track: links that leave a node by the same side,
or come into one. They are then ordered by where they turn off the track, so they do not cross
there, and spread across it. Lines into one node on one track stay one line, with a dot where each
joins it.</p>
<p>The line under the graph says how many links each way routed and how long it took. Compare
with <b>right angles around nodes</b> on the same graph: the time, and the numbers.
<b>Most links</b> counts only the links searched.</p>`,
  tryGraphs: ['London Underground', 'Countries', 'Mammals (WordNet)', 'ALARM Bayesian network', 'Miserables'],
  params: [
    {key: 'most', label: 'Most links', value: 400, step: '50', help: 'The most links searched (the ones no pattern fits). The others stay straight.'}
  ],
  attach({view, params}) {
    let routes = null, gone = false;
    import('ngraph.forcelayout.routes').then(({routeLinks}) => {
      if (!gone) routes = view.use(routeLinks, {most: params.most, patterns: true});
    });
    return {
      dispose() {
        gone = true;
        if (routes) routes.dispose();
      }
    };
  }
};
