# Add-on modules

These modules work with `ngraph.forcelayout`, but they are not part of it. Each folder is its
own package. None of them ships inside the `ngraph.forcelayout` npm package, and none is on npm
yet.

| Folder | Package name | What it does |
|---|---|---|
| [view](view) | `ngraph.forcelayout.view` | Draws the graph that a layout moves, with WebGL ([w-gl](https://github.com/anvaka/w-gl)). Hover, drag, select, labels, search and keyboard navigation come with it. |
| [sizes](sizes) | `ngraph.forcelayout.sizes` | Gives nodes a size (a disc, a box, a name). Links are measured from border to border, and no two nodes overlap once the layout settles. |
| [gpu](gpu) | `ngraph.forcelayout.gpu` | Runs a layout on WebGPU. `plan()` tells what it can't run yet. |
| [flow](flow) | `ngraph.forcelayout.flow` | Makes links point one way: trees and org charts grow down, a process runs from left to right. |
| [pivot](pivot) | `ngraph.forcelayout.pivot` | Places nodes before the first step, so that distances on the screen follow graph distances and the layout only needs to polish. |
| [gridfield](gridfield) | `ngraph.forcelayout.gridfield` | Measures how crowded the bodies are on a grid, and gives each body two columns that formulas can read. |

## How to use them today

Until the modules are on npm, install the library from GitHub at a commit, and import a module by
its path. This is what [VivaGraph](https://github.com/anvaka/VivaGraphJS) does:

``` json
"dependencies": {
  "ngraph.forcelayout": "https://codeload.github.com/anvaka/ngraph.forcelayout/tar.gz/<commit>",
  "w-gl": "^0.21.1"
}
```

``` js
import createLayout from 'ngraph.forcelayout';
import createView from 'ngraph.forcelayout/modules/view/index.js';
import addSizes from 'ngraph.forcelayout/modules/sizes/index.js';
```

The view needs `w-gl` next to it. The other modules need nothing else, and the gpu module needs a
browser with WebGPU.

The examples in each module's README import it by its package name, e.g.
`import createView from 'ngraph.forcelayout.view'`. That works once a module is published, or
today with an alias in your bundler. The [demo](../demo) does it this way (see
`demo/vite.config.js`). It draws every graph with view, uses sizes for the chess openings map, and
shows pivot and gpu in its "Add-ons" section. Two of its ideas, ru-4 and v1-6, import gridfield by
its path.
