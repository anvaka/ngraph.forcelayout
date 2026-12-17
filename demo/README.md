# ngraph.forcelayout demo

This folder contains a demo of the `ngraph.forcelayout` package.

If you drop any `.dot` file into the browser window the demo will attempt to visualize it.

There is a second page, `chess.html` (the code is in `src/chess/`). It is a map of 3,866 named
chess openings. Every node is a board with the position after the opening's moves, drawn by code
from the moves, with the name under it. The page shows a layout that knows the size of its nodes,
and a picture in each node. The pieces are Colin M.L. Burnett's set from Wikimedia Commons, in
`public/pieces/cburnett`, used under the BSD licence (see `LICENSE.txt` in that folder).

When you select an opening, a panel shows the line that leads to it and the lines that continue
it, so you can step along them. On a small screen the panel is a sheet at the bottom (or a column
at the left when the phone lies on its side). It has no board of its own there: you read the
board on the map, the line is one row of moves, and the lines that continue it scroll.

On a phone, a tap on a board that is at least as wide as a fingertip (44 pixels), or on a name
beside a board, opens it. A tap on smaller boards brings the map four times closer about the
finger, so you can go from the whole map to one opening with taps alone. A double tap does what a
tap does where a tap does something, and zooms in elsewhere.

The map's layout is computed ahead of time, so the page shows it at once.
`node demo/src/chess/bake.mjs` runs the layout the page would run and writes
`public/graphs/data/chess-openings.layout.json`. Run it again after the openings or
`src/chess/shape.js` change. Without the file the page runs the layout itself.

A third page, `marks.html` (the code is in `src/marks/`), shows nodes made of several marks: a
shape, texts and pictures, placed by the relations of the view's marks module. It has five looks
on two small graphs, a network of what makes a city flood (icons drawn for the page) and a tree
of 18 chess openings, and shows the code of the chosen look. `?look=` names the look in the
address (`icon`, `pill`, `lines`, `badge`, `card`).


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
* [modules/view](../modules/view) draws the graph. It reads positions straight from the layout and
  draws only when the layout steps or the camera moves.
* [modules/sizes](../modules/sizes) gives the chess boards their size in the layout.
* [w-gl](https://github.com/anvaka/w-gl) - super duper obscure (and fast) WebGL renderer.
* vue.js powered UI and dev tools.

## Thanks!

* Stay tuned for updates: https://twitter.com/anvaka
* If you like my work and would like to support it - https://www.patreon.com/anvaka