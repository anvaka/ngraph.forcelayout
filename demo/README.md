# ngraph.forcelayout demo

This folder contains a demo of the `ngraph.forcelayout` package.

If you drop any `.dot` file into the browser window the demo will attempt to visualize it.

A second page, `chess.html` (`src/chess/`), is a map of 3,866 named chess openings: every node
is a board with the position after the opening's moves, drawn by code from the moves, with the
name under it. It shows a layout that knows the size of its nodes and a picture in each node.
An opening that is selected fills a panel with the line that leads to it and the lines that
continue it, each a step to take. On a small screen the panel is a sheet at the bottom (a column
at the left when a phone lies on its side) without a board of its own: the board on the map is
the one that is read, the line is one row of moves, and the lines that continue it are what
scrolls. A finger opens a board that is at least as wide as a fingertip (44 pixels), or a name
beside a board; a tap on smaller boards brings the map four times closer about the finger, so
taps alone go from the whole map to one opening. Two quick taps do what one does where one does
something, and zoom in beside the boards.

The map's layout is computed ahead of time, so the page shows it at once:
`node demo/src/chess/bake.mjs` runs the layout the page would run and writes
`public/graphs/data/chess-openings.layout.json`. Run it again after the openings or
`src/chess/shape.js` change; without the file the page runs the layout itself.


### Compiles and hot-reloads for development

```
npm start
```

This should render a simple graph and you can do some basic layout. You can drop `.dot` files into it
to load new graphs.

### Compiles and minifies for production

```
npm run build
```

### Deploy

The demo always bundles the library from the same commit (see `vite.config.js`).

* Every push to `main` publishes it to https://anvaka.github.io/ngraph.forcelayout/
  (`.github/workflows/deploy.yml`).
* Every pull request gets a preview at
  `https://anvaka.github.io/ngraph.forcelayout/pr-preview/pr-<number>/`, linked in a PR comment
  and removed when the PR closes (`.github/workflows/preview.yml`).

## What's inside?

* [ngraph.graph](https://github.com/anvaka/ngraph.graph) as a graph data structure
* [ngraph.forcelayout](https://github.com/anvaka/ngraph.forcelayout) for the basic graph layout
* Add-ons from [modules](../modules), shown in the "Add-ons" section: pivot start and a WebGPU
  layout. They are not part of ngraph.forcelayout.
* [modules/view](../modules/view) draws the graph: it reads positions straight from the layout and
  draws only when the layout steps or the camera moves.
* [w-gl](https://github.com/anvaka/w-gl) - super duper obscure (and fast) WebGL renderer.
* vue.js powered UI and dev tools.

## Thanks!

* Stay tuned for updates: https://twitter.com/anvaka
* If you like my work and would like to support it - https://www.patreon.com/anvaka