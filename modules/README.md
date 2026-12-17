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
| [routes](routes) | `ngraph.forcelayout.routes` | Routes links between the rows of boxes (a schema's tables) in right angles, around the boxes and apart from each other, and routes them again as boxes move. |
| [gridfield](gridfield) | `ngraph.forcelayout.gridfield` | Measures how crowded the bodies are on a grid, and gives each body two columns that formulas can read. |

## Nodes that are things

A graph whose nodes hold something to read, such as a table's columns or an icon with its name,
needs every stage to know each node's size and shape, and the parts a link may end at. The
[schema page](../demo/schema.html) ([live](https://anvaka.github.io/ngraph.forcelayout/schema.html))
uses each stage once:

```mermaid
flowchart LR
  look["A look builds each node from marks<br/>placed by relations (view)"]
  layout["The layout keeps whole nodes apart<br/>(sizes; flow gives it a direction)"]
  links["Links end at a part of a node<br/>and leave it the way it faces (view)"]
  routes["Links run around the nodes,<br/>apart from each other (routes)"]
  camera["The camera opens where<br/>the text reads (view: fit)"]
  look -- "each node's size and room" --> layout
  look -- "named ends: a row's sides" --> links
  layout -- "each node's box" --> routes
  links -- "where each link may end" --> routes
  routes --> camera
```

| Stage | Where | On the schema page |
|---|---|---|
| A look builds a node from shapes, texts and pictures, placed by `around`, `stack` and `pin` | view: [marks](view#marks) | A table: its name over a rule, a row per column, primary keys underlined |
| The layout keeps whole nodes apart, with links measured from border to border | [sizes](sizes) | Tables never overlap, and a link shows about three rows' height between them |
| A settled drawing turns to the screen's shape, and parts no link joins are packed | sizes: `turn()`, `pack()` | A table no key joins sits beside the rest, not a screen away |
| Links end at named parts of a node, and curves and elbows leave them the way they face | view: [where links end](view#where-links-end), [curves](view#curves) | A foreign key ends on a side of its row |
| Links run in right angles around the nodes, apart from each other; links into one part join one line | [routes](routes), view: `linkPath: {through}` | A foreign key leaves its row on the side the router finds best and runs around the tables to the row it points at; keys into one row join with a dot. A drag routes them again |
| Links point one way | [flow](flow) | (not used: a schema has no up) |
| The camera opens no smaller than the text reads, on a focus | view: [fit](view#fit) | Rows open at 11 px, on the table most keys meet |
| A tap chooses a node, lights its links and neighbours, fades the rest | view: [select](view#select), [flags](view#flags) | A ring around the table, and the tables its keys join |

[`demo/src/marks/ROUNDS.md`](../demo/src/marks/ROUNDS.md) tells what agents found when they tested these parts on designs made
without them, and what the library gained from each round.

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
`demo/vite.config.js`). It draws every graph with view, uses sizes for the chess openings map and
the schema page, and shows pivot and gpu in its "Add-ons" section. Two of its ideas, ru-4 and v1-6, import gridfield by
its path.
