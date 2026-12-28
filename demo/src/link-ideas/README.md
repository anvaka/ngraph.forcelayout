# Ways to draw the links

Each folder here is one way to draw the links of a graph that you can try live in the demo: pick
it in the **Links** picker, under the layout idea. They are demo code, not part of the library,
and each one draws the links only through the view's public API: `view.setDrawing()` (`linkPath`,
`linkCorner`) or a view module (`view.use()`), as the routes module is.

The layout is the same whichever is picked, and the **on** box next to the picker turns the idea
off and on again, so the links can be compared on one drawing. Under the graph the demo measures
the links once the layout stops, the same way for every idea, and beside them the numbers of
straight links on the same drawing:

* **under nodes**: links that pass under a node that is not one of their ends (a line that only
  grazes a border does not count),
* **crossings**: places where two links cross, and how many of them are **sharp** (under 15°: two
  lines that meet at a small angle are easy to take for one),
* **bends a link**: corners and turns of routes and elbows (a curve has none),
* **length**: all the links together, as a share of the straight links' length.

They are measured on the picture of the drawing (`modules/view/picture`), which lays out every
link as the view does, from border to border, in 2D and for graphs of up to 5,000 links
(`src/lib/linkMeasures.js`). A router that emits the view's `'routes'` event (`{ms, routed,
skipped}`, as the routes module does) has its time shown too.

## Adding one

Create `demo/src/link-ideas/<id>/index.js`. Nothing else needs to change: `index.js` in this
folder finds it. Keep everything the idea needs inside its folder.

```js
export default {
  id: 'my-links',                // stable, used in the URL
  title: 'my links',             // shown in the picker as "Links: my links"
  author: 'who wrote it',
  // HTML shown by the picker's help (?) icon: what it does, what it costs, what to look for
  description: '<p>...</p>',
  // Graphs worth trying, as named in the graph picker (src/lib/getAvailableGraphs.js)
  tryGraphs: ['ALARM Bayesian network'],
  // Numbers the viewer can change, in Settings, as the layout ideas have them
  params: [{key: 'corner', label: 'Corner', value: 6, step: '1', help: '...'}],

  // Called for every new view (a graph is loaded), when the idea is picked or turned on, and when
  // a parameter changes. `view` draws the graph (modules/view), `graph` is the ngraph.graph.
  attach({view, graph, params}) {
    view.setDrawing({linkPath: 'elbow', linkCorner: params.corner});
    // or: let module = view.use(myRouter, {...});
    // (Code most visitors never need can load here, with import(), as patterns-first/ loads the
    // router: then dispose() must also stop what has not loaded yet.)
    return {
      // Optional: undo what outlives the idea. The demo puts the view's linkPath and
      // linkCorner back as they were before attach() in any case.
      dispose() {}
    };
  }
};
```
