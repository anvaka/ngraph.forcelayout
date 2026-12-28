# ngraph.forcelayout.view

This module draws the graph that an `ngraph.forcelayout` layout moves. It uses WebGL through
[w-gl](https://github.com/anvaka/w-gl), and it draws every graph in the
[demo](https://anvaka.github.io/ngraph.forcelayout/) and on the
[map of chess openings](https://anvaka.github.io/ngraph.forcelayout/chess.html).

Nodes are dots, boxes with their names in them, or pictures. Links are straight, curved or
right-angled lines of a fixed width on the screen or in the scene, with arrow heads if you want them. On top of that you can attach modules: labels,
hover, drag, select, tooltips, keyboard and screen reader navigation, search, and a camera that
keeps the whole drawing in view. They work the same with a mouse, a pen or a finger.

The module is not on npm yet. The [modules page](../README.md#how-to-use-them-today) says how to
install it today.

* [Usage](#usage): a page that draws a graph, then all options and methods
* What nodes and links look like: [boxes](#boxes), [shapes](#shapes), [links](#links), [arrows](#arrows),
  [curves](#curves)
* [Input](#input): the [camera](#camera), [gestures](#gestures),
  [what the user sees](#what-the-user-sees), [events](#events), [picking](#picking),
  [flags](#flags)
* [Light and dark](#light-and-dark) backgrounds
* [Modules](#modules): [style](#style), [pulse](#pulse), [names](#names), [icons](#icons),
  [labels](#labels), [hover](#hover), [drag](#drag), [select](#select), [inspect](#inspect),
  [navigate](#navigate), [search](#search), [fit](#fit), and
  [how to write your own](#writing-a-module)
* [Pictures without WebGL](#pictures-without-webgl): the same drawing as SVG, in Node too
* [How it stays fast](#how-it-stays-fast), [requirements](#requirements) and
  [what is not done yet](#not-done-yet)

## Usage

Here is a page that draws a small graph, with labels, hover, drag, selection, tooltips, keyboard
navigation and search. The fit module brings the drawing into view, and keeps it there until the
user moves the camera. Without it the camera stays where the scene put it, which is often far
from your graph.

``` js
import {createScene} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from 'ngraph.forcelayout';
import createView, {fitLayout, labelNodes, hoverNodes, dragNodes, selectNodes, inspectNodes, navigateNodes, searchNodes} from 'ngraph.forcelayout.view';

const graph = createGraph();
graph.addLink('Valjean', 'Javert');
graph.addLink('Valjean', 'Cosette');
graph.addLink('Cosette', 'Marius');

// No multisampling: the view smooths its own edges
const canvas = document.querySelector('canvas');
const scene = createScene(canvas, {wglContextOptions: {antialias: false}});
const layout = createLayout(graph);
const view = createView(scene, {graph, layout});
view.use(fitLayout);
view.use(labelNodes);
view.use(hoverNodes);
view.use(dragNodes);
const selection = view.use(selectNodes);
view.use(inspectNodes);
view.use(navigateNodes);
view.use(searchNodes);
view.on('tap', e => { if (e.node) console.log(e.node.id); });

function frame() {
  layout.step();          // the view asks the scene for a frame on every step
  requestAnimationFrame(frame);
}
frame();
```

The canvas should fill its box in the page (e.g. `width: 100%; height: 100%` in CSS). w-gl sizes
the drawing buffer to the canvas.

`createView(scene, options)` takes these options:

* `graph`, `layout` (required): the graph and the layout that positions it.
* `nodeColor` (`0x90f8fcff`): a color as `0xRRGGBBAA`, or `node => color`. A function that returns
  0 (or nothing) gives the default color for that node.
* `linkColor` (`0xffffff10`): a color, or `link => color`.
* `theme` (`'dark'`): `'dark'` or `'light'`, for the background the canvas has. The colors you didn't
  set follow it: nodes, links and highlights, label text, and the panels that modules put on the
  page (see [Light and dark](#light-and-dark)).
* `nodeSize`: a size, or `node => size`, in scene units. Default: `node.data.size`, or 1. A
  number is the diameter of a dot. `[width, height]` is the box a node takes, see
  [Boxes](#boxes).
* `nodeShape`: what is drawn in that room, a name or `node => name`: `'disc'`, `'pill'`,
  `'box'`, `'rect'`, `'ellipse'`, `'diamond'`, `'hexagon'` or `'triangle'`, see
  [Shapes](#shapes). Default: a number is a disc, and a pair is a box with round corners.
* `nodeCorner` (0.25): how round the corners of a `'box'` are, their radius as a share of its
  shorter side (0: square, 0.5: a pill), or `node => share`.
* `nodeMinSize` (0): the smallest diameter of the smallest node in CSS pixels, at any zoom, so
  nodes (and their colors) stay visible when a big graph is zoomed out. Bigger nodes keep their
  order: a node four times the size of the smallest is at least twice as wide. Picking still uses
  the node's own size.
* `nodeRoom` (0): where nodes crowd, no node is drawn wider than this share (e.g. 0.7) of the
  distance to its nearest neighbour that is at least as big, so the leaves around a hub or the core
  of a hairball don't merge into a solid disc, and small nodes give way to big ones. Hovered,
  selected and focused nodes keep their size. Rooms are measured on the CPU at most every 400 ms
  while the drawing moves, and once after it stops (about 30 ms at 100k nodes; see `room.js`).
* `fog` (1): in 3D, what is farther from the camera fades, down to this share of its alpha at the
  far side of the drawing (e.g. 0.3), so depth reads. 1: no fog.
* `blend` (`'normal'`): `'add'` lets links add their light, so where they crowd the drawing glows
  (on a dark background; nodes still cover the links under them). Highlights and layers blend
  normally.
* `linkWidth` (1): width of links. `linkDash` (null): `[on, off]` for dashed links. Each is one
  value or `link => value`, and a length is CSS pixels, as every size of the view is (a 2x
  screen draws a 1-pixel link 2 canvas pixels wide), or `{scene: n}`: scene units, which grow
  and shrink with the nodes (a lane on a map, passes between two players). See
  [Links](#links).
* `linkGap` (0): room between links and their nodes, in CSS pixels or `{scene: n}`.
* `linkEnd`: `(link, side) => name`, where a link ends at the node on its `side` (`'from'` or
  `'to'`): a shape of the node's [marks](#where-links-end) that has that end name, or null for
  the node itself.
* `linkPath` (null): how links bend, one or two points `[along, across]` they run through,
  `'curve'` or `'elbow'`, or `link => one of those` or `{through: [[x, y], ...]}` (points of the
  scene the link runs through: a route). Null: straight. `linkCorner` (6): the radius of an
  elbow's or a route's corners, CSS pixels or `{scene: n}`. See [Curves](#curves).
* `linkArrow`: which end of a link has an arrow head: `true` or `'to'`, `'from'`, `'both'`,
  `'none'`, or a function of the link that gives one of them. `linkArrowSize`: the length of a
  head, a length or `link => length`. See [Links](#links).
* `nodeLabel`: `node => text` that stands for a node in tooltips, search and announcements.
  Default: `data.label`, else `data.name`, else the id.
* `styles`: how flagged nodes and links look (see [Flags](#flags)).
* `camera`: camera input, see [Camera](#camera).
* `input`: gesture thresholds, see [Gestures](#gestures). `input: false` leaves the scene's own
  w-gl controls in place, and modules can't be used then.
* `reach`: how far from a node, in pixels, a pointer still picks it (see [Picking](#picking)).
* `occlusion` (true): what hides parts of the canvas, so the camera brings nodes out from under
  it (see [What the user sees](#what-the-user-sees)). `false`: only the canvas edges count. A
  function `(x, y) => boolean` says yourself whether a canvas point (CSS pixels) is hidden.

The view has these methods:

* `setLayout(layout)`: draw another layout of the same graph, e.g. after a reset or a change of
  dimensions.
* `setNodeColor(color)`, `setLinkColor(color)`: new colors (a value or a function).
  `getNodeColor()`: the node color as it was given (undefined: the theme's).
* `setNodeMinSize(pixels)`: a new `nodeMinSize`.
* `setDrawing({nodeSize, nodeShape, nodeCorner, linkWidth, linkDash, linkArrow, linkArrowSize,
  linkGap, linkEnd, linkPath, linkCorner, nodeRoom, fog, blend})`: new drawing options. `nodeShape: null` takes the shapes back
  to discs and boxes, and `linkArrow: null` takes the heads off the links. `getDrawing()`: those
  options as the view has them now, so a module that changes one can put it back, and a
  [picture](#pictures-without-webgl) can draw what the view draws.

An option the view doesn't take, or a value it can't use, is an error that names it and says
what it takes (`createView(): linkWidth is a width: CSS pixels, {scene: n}, or link => one of
those, not '2px'`). A function's answer is checked per node or link, when the view calls it.
* `hasBoxes()`: whether a node has a width and a height. `staysLevel()`: whether a node's
  outline has a way up (a node with sides, or a dot that is not a disc). `nodeExtent()`: the
  largest half width and half height of any node, `{x, y}` in scene units.
* `getStyles()`: the current `styles`.
* `setTheme(name)`, `getTheme()`: the theme, `'dark'` or `'light'` (see
  [Light and dark](#light-and-dark)).
* `invalidate()`: positions changed outside of a step, e.g. after `layout.setNodePosition()` or
  code that wrote `store.pos`.
* `refresh()`: call the color and size functions again, e.g. when the data they read changed.
* `use(module, options)`: attach a module. It returns the module's API (see [Modules](#modules)).
* `on(name, fn)`, `off(name, fn)`: listen to [events](#events).
* `pick(x, y, options)`: the node under a canvas point (see [Picking](#picking)).
* `flags`: per-node flags (see [Flags](#flags)).
* `setStyles(styles)`: new styles for flagged nodes.
* `toScreen(x, y, z)`: where a point of the scene is on the canvas, `{x, y, scale}` in CSS pixels
  (`scale`: pixels per unit of the scene there), or null behind the camera.
* `labelOf(node)`: the node's label (see `nodeLabel`).
* `reveal(node, {margin, animate})`: pan the camera so the node is in view, gliding unless the
  user prefers reduced motion. In view means inside the canvas and out from under what covers it,
  `margin` (0.15 of the smaller side) away from both.
* `visibleArea()`: the part of the canvas the user sees (see
  [What the user sees](#what-the-user-sees)).
* `getLayout()`, `getCamera()` (the camera that the view drives, see `orbit.js`: `turn()`,
  `panByAbsoluteOffset()`, `zoomToClientCoordinates()`, `redraw()` and more), `getModule(name)` (the
  API of an attached module, e.g. `getModule('labels')`).
* `getCameraOptions()`, `setCameraOptions(change)`: the [camera's](#camera) input options, e.g.
  `setCameraOptions({wheel: 'pan'})`.
* `dispose()`: detach the modules, give the scene its own camera controls back, stop listening
  to the graph and the layout, and free the GPU resources.

Only x, y and z are drawn. A layout in more dimensions shows its first three axes.

Besides `createView` (the default export), the module exports:

* the modules: `styleNodes`, `labelNodes`, `nameNodes`, `iconNodes`, `hoverNodes`, `dragNodes`,
  `selectNodes`, `inspectNodes`, `navigateNodes`, `searchNodes`, `pulseNodes`, `fitLayout`;
* the [flags](#flags): `HOVERED`, `SELECTED`, `DRAGGED`, `FOCUSED`, `NEIGHBOR`, `CUSTOM_1`,
  `CUSTOM_2`, and `FLAGS` with all of them;
* helpers that work without a view: `nameBox`, `themeOf`, `THEMES`, `PALETTE`, `OTHER`,
  `colorsOf`, `sizeByLinks`, `linkCrowding`, `readable`, `parseColor`, `describeNode`,
  `layoutBounds`, `findNodes`, `buildSearchIndex`, `placeLabels`, `computeImportance`,
  `rankRows`, `largestOpenRect`, `nearestInDirection`, `neighboursOf`, and the lower level
  `packPositions`, `collectNodes`, `collectEdges`, `isBox`, `textureRows`, `TEXTURE_WIDTH`,
  `SHAPES`, `KINDS`, `kindOf`, `shapeDistance`.

[Pictures](#pictures-without-webgl) come from `picture/index.js`: `toSVG`, `createPicture` and
`pictureToSVG`.

The first `getContext()` call on a canvas fixes its options. If you check for WebGL before
creating the scene (e.g. with w-gl's `isWebGLEnabled()`), check on a separate canvas.

## Boxes

A node whose `nodeSize` is `[width, height]` is a box: a rectangle with round corners, with its
sides along the layout's axes and its size in scene units, like a disc's diameter. The sizes
module ([modules/sizes](../sizes)) takes the same function, so one function tells the layout how
much room a node needs and the view how large to draw it:

``` js
import createLayout from 'ngraph.forcelayout';
import addSizes from 'ngraph.forcelayout.sizes';
import createView, {nameNodes, nameBox} from 'ngraph.forcelayout.view';

// A box around the node's name, for letters 4 units high
const size = node => nameBox(node.data.label, 4);

const layout = createLayout(graph);
addSizes(layout, {size, margin: 1});                 // the layout makes room for the boxes
const view = createView(scene, {graph, layout, nodeSize: size});
view.use(nameNodes);                                 // and the view writes the names in them
```

A graph may mix discs and boxes: the function answers per node. A box need not be drawn as
a rectangle: [`nodeShape`](#shapes) says what is drawn in its room. What holds for a box:

* **One shader.** A node's fragment measures its distance to the border of its shape, and a
  disc is a box with corners as round as half its side. Boxes cost what discs cost, and rings,
  halos and smoothed borders follow the border of any shape.
* **Picked as a box.** A point inside the box picks it, and the reach is measured from its
  border (see [Picking](#picking)). In 2D that is exact, in a turned view too. In 3D a box is
  taken as it would show from straight ahead.
* **It keeps its size.** A hovered or selected disc grows, but a box doesn't, because its size is
  the one the layout made room for. It gets its ring. `nodeMinSize` makes a box at least that
  many pixels on each side, and `nodeRoom` leaves boxes alone.
* **Links run under boxes.** The lit links of a highlighted node go over discs on their way, so
  a dot doesn't cut them. With boxes in the drawing they stay under every node, because a box
  holds text to read.
* **Level.** Boxes lie along the layout's axes, so the [fit](#fit) module doesn't turn a view
  that has boxes (or dots that are not discs). It takes back a turn it made before they came,
  and leaves room in the frame for half the widest and half the highest box.
* **In pictures too.** `createPicture()` and `toSVG()` take the same `nodeSize` and draw boxes
  with their names (see [Pictures without WebGL](#pictures-without-webgl)).

`nameBox(text, letters, {font, weight, pad, line, shape})` gives `[width, height]` of a box
around a name whose letters are `letters` high: `line` (1.6) letters high, with `pad` (0.6)
letters of room at each end. It measures with a canvas, and estimates where there is none
(Node), so a layout computed on a server has boxes of about the right size. With `shape` the
box is the one that shape needs for the name (see below).

## Shapes

The size of a node and its shape are chosen apart. `nodeSize` says how much room the node
takes, which is what the layout needs to know. `nodeShape` says what is drawn in that room:

``` js
const view = createView(scene, {
  graph, layout,
  nodeSize: node => node.data.size,            // 3, or [40, 12]
  nodeShape: node => node.data.kind === 'decision' ? 'diamond' : 'box'
});
view.setDrawing({nodeShape: 'ellipse'});       // one name for every node, at any time
```

| Name | Drawn in a room `[width, height]` | For a size that is one number |
|---|---|---|
| `'disc'` (`'circle'`) | an ellipse | a disc (the default) |
| `'pill'` | a box with ends as round as half its height | a disc |
| `'box'` | a box with corners round by `nodeCorner` (the default) | a square with round corners |
| `'rect'` (`'square'`, `'rectangle'`) | a rectangle | a square |
| `'ellipse'` | an ellipse | a disc |
| `'diamond'` (`'rhombus'`) | a diamond, its points in the middle of the sides | the same, in a square |
| `'hexagon'` | a hexagon with a point at its left and right | the same, in a square |
| `'triangle'` | a triangle that points up | the same, in a square |

A name that is not in the table leaves the default.

* **The size decides how a node behaves, the shape only how it looks.** A size that is one
  number is a dot: at least `nodeMinSize` pixels wide, no wider than its room where nodes
  crowd, larger when hovered, and picked as a disc. That holds for a dot of any shape, so a
  graph can show a category by shape (discs, diamonds, triangles) and lose nothing. A size
  with a width and a height is a box, as above, whatever is drawn in it.
* **The layout sees the room.** The sizes module makes room for a disc or for the box, not for
  the outline in it: a diamond is laid out as its box. For a dot that is not a disc, give the
  layout `[size, size]` when the corners must not touch a neighbour.
* **Picked by its outline.** A point in the corner of a diamond's box is not in the diamond.
  The reach is measured from the outline, and rings follow it.
* **A name takes a part of the shape.** In an ellipse, a diamond, a hexagon or a triangle the
  [names module](#names) writes the name where the shape is wide enough (low in a triangle).
  `nameBox(text, letters, {shape})` gives the larger box such a shape needs, so the letters
  are as high as in a plain box.
* **In pictures too.** `createPicture()` and `toSVG()` take the same `nodeShape` and write
  ellipses and polygons.

A shape is one function, the distance from a point to its border. `shapes.js` has it twice,
for the shader and for picking, with the shape's corners for a picture and the part of it a
name may take. A new shape is added there. Shapes are not registered at run time: the shader
is compiled once, with the shapes it knows.

## Links

Every link runs from the border of one node to the border of the other, whatever their shapes,
so a clear or see-through node shows no link inside it. Each link may have its own width, dashes
and heads:

``` js
const view = createView(scene, {graph, layout,
  linkWidth: link => ({scene: 0.2 * link.data.passes}),   // grows with the zoom, as the nodes do
  linkDash: link => (link.data.delayed ? [6, 4] : null),  // CSS pixels; or {scene: [on, off]}
  linkGap: 2                                              // 2 CSS pixels short of each node
});
```

* **A length is CSS pixels or scene units.** A number keeps its size on the screen at any zoom;
  `{scene: n}` is n units of the layout, so it grows and shrinks with the nodes. This goes for
  `linkWidth`, `linkDash`, `linkArrowSize` and `linkGap`.
* **One value, or one per link.** A function is called once per link when the view builds its
  buffers, as `linkColor` is. Without functions every link shares one look and the view keeps
  no buffer for it.
* **Dashes are counted along the screen** from where the line starts, after its head.

### Arrows

A link of the graph goes from `fromId` to `toId`. `linkArrow` says which of its ends gets an
arrow head:

``` js
const view = createView(scene, {graph, layout, linkArrow: true});      // every link points at its toId
view.setDrawing({linkArrow: link => link.data.mutual ? 'both' : 'to'}); // or by the link
```

| Value | Head |
|---|---|
| `true`, `'to'` | at `toId`, where the link points |
| `'from'` | at `fromId` |
| `'both'` | at both ends |
| `'none'`, `false`, `null` | none |

Anything else is an error that says what `linkArrow` takes.

* **A head touches the border.** A link looks for the borders of its two nodes along its own
  line, with the function the nodes are drawn with (see [Shapes](#shapes)), so a head touches a
  disc, a box, a diamond or a triangle alike, at the size the node has on the screen: the least
  size in pixels, the room where nodes crowd and the growth of a hovered dot are counted. The
  line stops where its head begins, so a see-through link is not darker under its head.
* **A head has its size as a link has its width:** `linkArrowSize` long (9 CSS pixels, or 4 link
  widths when that is more) and three quarters as wide.
* **Heads are drawn over what modules draw on nodes,** a badge or a name, so a link's direction
  shows where a badge sits on the border it points at. Lines stay under them.
* **Short links lose their heads.** A head is never longer than half of what shows of its link
  between the two nodes, and a head that would be no wider than the line is left out. A large
  graph seen from far away is drawn as lines, and the heads come as you zoom in.
* **It takes the link's color** and is lit and dimmed with it.
* **In pictures too.** `createPicture()` and `toSVG()` take `linkArrow`, `linkArrowSize`,
  `linkWidth`, `linkDash`, `linkGap` and `linkPath`: a link has its `heads` as triangles, its
  line from border to head, its `width`, its `dash`, and its `curve` when it bends.
* **Cost.** The view keeps a texture with a row per node (its size, shape and room), and draws
  the lines in one call and the heads of each end in one more. The border of a disc, a pill or a
  box is found in closed form; other shapes take sixteen halvings. With 50,000 nodes and 200,000
  links at random places on a 2560 by 1600 canvas (Apple M4 Max), a frame takes 0.9 ms of the GPU
  without heads and 1.7 ms with a head on every link, discs or boxes.

### Curves

`linkPath` bends links. A link runs through one or two points, each `[along, across]`: `along`
is a share of the way from its from node to its to node (between 0 and 1), and `across` a share
of that length to the left of that way (to the right when it is below 0):

``` js
view.setDrawing({
  // a link that has one back bows to its left, so the two don't cover each other
  linkPath: link => (graph.getLink(link.toId, link.fromId) ? [[0.5, 0.15]] : null)
});
// an S through two points: [[0.3, 0.12], [0.7, -0.12]]
```

* **One point makes an arc, two an S or a hook.** The link is one cubic curve through the
  points. Since the points are shares of the link, a curve keeps its shape as the layout moves
  the nodes, and the GPU bends it, at no cost to the CPU. A point on the line (`across` 0) keeps
  the link straight.
* **A curve leaves a node the way it bends,** cut at the node's border there, and its head
  points the way it comes in. This goes for [named ends](#where-links-end) too.
* **Widths, dashes, gaps, colors and marks follow the curve.** A [mark on a
  link](#marks-on-links) at `at` sits at that share of the curve, turned the way it runs there.
  Dashes are spread over the curve by its parameter, so where it bends hard they are a little
  uneven.
* **Cost.** While no link bends, every link is a quad. When one does, every link is a strip of 32
  pieces (a straight link folds the rest away), and a frame of 200,000 links that all bend takes
  2.9 ms of the GPU (4.1 ms with heads: a head on a curve is measured on the screen, so it is as
  long as asked where the curve bends hard into its node).
* Anything else is an error that says what `linkPath` takes, as with the other options.

`'curve'` and `'elbow'` follow the ways a link's ends face instead of points:

``` js
// A tree: right angles, round corners, and a curve for the link that is not part of it
view.setDrawing({linkPath: link => (link.data && link.data.extra ? 'curve' : 'elbow'), linkCorner: 8});
```

* **An end faces out of its node.** A [named end](#where-links-end) faces out of the side of
  the port it is on: a row's dot on the right faces right. An end without a side (the node
  itself, or a shape in the port's middle) faces the other end along the way the link mostly
  runs: out of the right side of a node when the other is more to the right than it is up or
  down.
* **`'curve'`** leaves and enters along those ways, as far out as half the way between its ends:
  an S between two rows that face each other, a U between two that face the same way.
* **`'elbow'`** runs in right angles with round corners of `linkCorner` (0: sharp). Its first
  turn is halfway between its ends, so the links from one node to a row of others share their
  first piece and their bend, as the lines of an org chart do. Ends that face the same way are
  joined around both; an end behind the other is reached by going out, past it, and back in.
  `at` on an elbow is a share of its length.
* **Ends are chosen as a pair.** Of the shapes of a name, a link takes the two nearest each
  other, and for a curve or an elbow, an end that faces away from the other costs as much again,
  so two tables one above the other are joined on one side. Of the two sides, it takes the one
  that keeps the link inside the drawing: in 2D, a pair costs more by how far the curve would
  reach past the box of the nodes. A curve or an elbow with up to 16 pairs tries them all; with
  more, and for other links, the pair is found in three rounds that change one end at a time.
* **Cost.** The shaders have the code for these paths only while some link takes one, so other
  links cost what they did. 200,000 elbows take 3.8 ms of the GPU a frame (5 ms with heads).
* Pictures draw them too: an elbow as lines and quadratic corners in the SVG.

A router (one that keeps links off nodes and apart from each other) gives each link a route of
its own: the points of the scene it turns at. `{through: points}` draws it:

``` js
// routes: Map of link => [[x, y], ...], the corners a router found (in the scene's units)
view.setDrawing({linkPath: link => ({through: routes.get(link) || []}), linkCorner: {scene: 0.6}});
```

The [routes module](../routes) is such a router, for the links of any graph: between the rows of
tables, and between nodes of any shape.

* **From end to end through the points.** A link leaves its from end for the first point, turns
  at each point with a round corner of `linkCorner` (smaller where a piece beside it is short),
  and comes from the last point to its to end. `corners` gives each corner its own radius, in
  scene units: `{through: points, corners: [0.6, 0, ...]}` (0: sharp, as where links join a line
  they share; null: `linkCorner`). Its ends are where they are now: when a node
  moves, the piece to its end leans until the route is found again. A route of no points runs
  straight from end to end.
* **Its ends are the ones nearest the route.** Of the shapes of an end name (a row's left and
  right ends), a link takes the one that costs least against its first point (its last, at its
  to end), as the way each faces counts: the end the router chose. An end that is a line along
  a side (a shape of width 0) is where the route meets it straight, as near as the line allows:
  a router may move a link off a row's middle to keep it apart from its neighbours.
* **A node with no end of its own is met straight.** Where a link ends at its node itself (no
  `linkEnd` shape) and its first point is level with the node's outline (a level line through
  the point meets the node), the link leaves the node there: from the outline's point on the
  side nearer the point, at the point's height. Where the point is over or under the node, the
  same at the point's x, on the top or the bottom. A point that is both (within the node's box)
  takes the way it is farther out, as a share of the node's half sides. Its last point and the
  to node likewise. Otherwise the link leaves the node toward the point, as any link does. So a
  router that brings a line in level or upright and ends it on a node's outline (as the routes
  module does, on a disc's curve as on a box's side) is drawn where it ended it. Pictures (SVG)
  follow the same rule.
* **A loop has a route.** A link from a node to itself is drawn along its route (the router
  takes it out by one side of the node and back by another), in the view and in pictures. A
  loop with no route is not drawn.
* **Up to 14 points** a link (MOST_THROUGH of links.js); past them the route goes straight to its
  end. Its corners share the 64 pieces it is drawn in, 6 each up to 9 corners, fewer past that.
* **Only as a function of the link.** One route for every link makes no sense, and is an error.
* Marks on the link (link marks) and pictures follow the route too. The points are in a texture
  that is uploaded when the links are built again (setDrawing()), not each frame.

What links don't do yet: there is one head shape, a link to its own node (a loop) is not drawn
unless it has a route (the routes module gives it one), the view by itself does not route links
around the nodes in their way (the routes module does), and links that end at one shape lie on
each other instead of taking the shapes of a name in turn. In 3D a link that runs into the depth is cut
by the node's size across the screen, which is only right for a round node, and an elbow turns
in the plane that faces the camera.

## Input

The view takes over camera input from the scene. Pointers (mouse, pen, touch), the wheel and keys
go through one input layer that the camera and the modules share, so they never fight over a
gesture:

* **It is all Pointer Events, and every rule follows the pointer at hand**: each event's
  `pointerType` decides its reach, drag distance and long press, never the kind of device. On a
  laptop with a touch screen, or a tablet with a pen and a mouse, each pointer behaves as what it is.
* **Every pointer has one owner**, decided when it goes down. Modules are asked in priority order
  whether they want it, with the node under it already picked. The camera takes the rest.
* **What lights up is what a press takes.** A press on a node (its dot as drawn, its label, or
  within the pointer's reach of the dot) takes that node, and the node lifts at once, before the
  pointer moves. Anywhere else the press moves the camera. A mouse or pen takes the node it lit.
  There are no hidden modes: no timing decides between moving a node and moving the camera.
* **Two fingers always pinch**, wherever they land. A finger that lands while another is down goes
  to the camera, and so does the other finger. A finger that holds a node (and has been down for
  `pinchTime`) keeps holding it: the camera borrows that finger for the pinch, the node stays where
  it is in the drawing, and when the other finger lifts, the first one drags the node on. A finger
  that went down a moment before is part of the pinch: what it lifted is let go.
* **A press stays undecided** until it moves past a small distance (then it is a drag for its
  owner) or lifts (then it is a tap). A long press of a finger or a pen is offered to every module
  while the press is undecided. A mouse has Shift and its other buttons instead, and a slow click
  is a click. Taps fire on release, at once: a double tap doesn't make single taps wait.
* **Every drag ends once**, with an end or a cancel: pointercancel, lost capture, leaving the
  window, a release outside the window, or Escape.

The camera is the view's own (`camera.js` drives it, `orbit.js` is the camera): it looks at a
pivot from a distance and may be turned any way, about the screen's two axes and about its line
of sight. It is a w-gl camera controller, put in place of the scene's map controls and their
listeners, and it works with w-gl 0.21 as is.

### Camera

A flat drawing is a map and a drawing with depth is an object in the hand:

| Input | 2D | 3D |
|---|---|---|
| Drag on the background, one finger | pans | turns the drawing about the screen's axes: what is under the pointer goes the way the pointer goes |
| Right or Alt drag | pans | pans |
| Middle drag | pans | pans |
| Two fingers | pan, and pinch to zoom about their centre | the same, and a twist rolls the drawing about their centre (after 25 px of arc) |
| Wheel | zooms about the pointer, a trackpad's two-finger scroll too (`camera: {wheel}`: 'zoom', 'pan' or 'auto') | the same |
| Trackpad pinch (Ctrl + wheel) | zooms, in finer steps | the same |
| Double tap | zooms in (not with Shift, Ctrl, Cmd or Alt) | the same |
| Two-finger tap | zooms out | the same |
| Arrows or WASD, + and − | pan and zoom, while held | the same |
| Q and E, R and F | | turn it, as a drag sideways and a drag up or down do, while held |

A graph has no up, so the camera keeps none: it turns about the screen's axes from wherever it
is, and a drawing that was turned upside down turns like any other.

Each gesture finds the point it works about when it begins:

* A turn is about the middle of the nodes that show (the middle one of their places on the
  screen and of their depths). What is in view stays in view while the drawing turns, also when
  a panel covers a part of the canvas and the drawing is beside it.
* A pan, a pinch or a scroll of a 3D drawing is about the nodes near the fingers (within a
  quarter of the canvas): the camera's pivot goes to their depth, and they follow the fingers
  exactly. Nothing moves on the screen when the pivot does.

Two fingers pan from their first move. They zoom once the distance between them has changed by
7%, and twist once they have turned 25 px of arc, so fingers that only carry the drawing along
don't change its size or roll it. What they did before that is left out, so nothing jumps.

In 3D nodes face the viewer: a disc stays round and a box stays level from every side, as they
are picked, and a link ends where it meets the node's border on the screen. In 2D nodes lie in
the layout's plane, so a view that the fit module turned turns them with it.

The user can't turn a 2D drawing, though the fit module may turn it to the screen's shape. When
a 3D layout is replaced by a 2D one (`setLayout()`), the camera turns back to how it saw the
drawing before it had depth, and looks at the drawing's plane again. Otherwise a turn left over
from 3D would stay, and the user would have no way to undo it. Turning works only where the scene
allows rotation.

The zoom of a double tap eases in, and a fling glides on (a pan and a turn alike), unless the user
prefers reduced motion. Eased zooms add up (`zoomToClientCoordinates(x, y, share, true)`): one that
starts while another is on its way takes over what that one still had to do, so two quick steps
get as far as two slow ones.

The camera keeps the drawing in reach (`limits.js`), so the user can't lose it:

* A zoom out stops when the drawing is half the size at which it would fill what shows.
* A zoom in stops when the smallest node is as large as what shows.
* A pan stops when the drawing's middle would leave what shows. Once the drawing is larger than
  that, it stops when the middle of what shows would leave the drawing's box.

"What shows" is the part of the canvas no panel covers, as last measured (see [What the user
sees](#what-the-user-sees)). A drawing with depth is taken as the ball around its box, so it
looks the same from every side, and a camera inside the ball has only the zoom-in limit.

The limits only stop a move. They never pull the camera. A camera that is already out of reach,
because the layout moved the drawing or a new graph came, stays where it is, and every move back
toward the drawing is allowed. Empty space inside the drawing's box, such as the gaps between a
tree's branches, is in reach: a rule that wanted a node on the screen would put walls inside
the drawing wherever a gap is wider than the screen. `camera: {limits: false}` lets the camera
go anywhere.

What a scroll does is the camera's `wheel` option:

* `'zoom'` (the default): every scroll zooms about the pointer, as on a map.
* `'pan'`: every scroll pans, as in a drawing tool, and a pinch or Cmd/Ctrl + wheel zooms.
* `'auto'`: a mouse wheel zooms and a trackpad's two-finger scroll pans. Browsers don't say which
  device scrolled, so a trackpad is told by its sideways movement: a scroll gesture (events less
  than 200 ms apart) that moves sideways pans from then on, and one that goes only up or down
  zooms.

A trackpad pinch zooms in all three, and the help card of the navigate module names the one in
use. `view.setCameraOptions({wheel: 'pan'})` changes it while the view runs, e.g. from a setting
of the page.

`camera` options, with their defaults:

* `wheel` (`'zoom'`): what a scroll does, see above.
* `rotate` (true): whether a 3D view turns. `'always'` lets a right or Alt drag and a twist turn a
  2D view too, and `false` never turns.
* `doubleTapZoom` (true), `twoFingerTapZoom` (true), `inertia` (true), `keys` (true).
* `limits` (true): keep the drawing in reach, see above.
* `rotateSpeed` (0.4): degrees the view turns for each pixel of a drag, in pixels of the page, so
  half a turn takes 450 px on any screen.
* `rotateArc` (25): pixels of arc that two fingers twist before the view rolls.

### Gestures

`input` options, with their defaults:

* `dragDistance` (`{mouse: 3, pen: 6, touch: 10}`): pixels a press moves before it is a drag.
* `doubleTapTime` (300 ms) and `doubleTapDistance` (`{mouse: 10, pen: 30, touch: 30}`).
* `longPressTime` (500 ms), and `longPressFor` (`{mouse: false, pen: true, touch: true}`): which
  pointers long-press.
* `twoFingerTapTime` (400 ms).
* `pinchTime` (250 ms): a finger down for less than this when another lands joins the pinch, and
  what it held is let go. One down longer keeps holding it through the pinch.

The canvas gets `touch-action: none` (so the browser leaves gestures to the view), no text
selection or iOS callout, and `tabindex="0"` so it takes keys after a press. Only keys a handler
uses are prevented, and Tab never is. The browser's context menu is off on the canvas. Held keys
are forgotten when the window loses focus. All of this is undone by `dispose()`.

### What the user sees

Part of the canvas may be hidden: a settings panel or a toolbar over it, or the part of a tall
canvas that is scrolled out of the window. The view finds out the way the browser routes a click:
a point of the canvas is visible when a click there would reach the canvas. The app doesn't have
to say anything, and whatever the page does next (a panel that opens, a window that shrinks) is
seen the next time.

The camera uses this when it brings a node into view (`reveal()`, so keyboard focus and search):
a node under the panel comes out, `margin` from the panel's edge as from the canvas's. Enter
starts on the labelled node nearest the middle of what shows.

Hit testing costs a few µs a point. `reveal()` first looks at 25 points around where the node
would go. Only when one of them is covered does it measure the whole visible area, on a grid of
about 1500 cells (30 px on a 1440 × 900 canvas, 3 to 12 ms). What covers the canvas changes almost
only when the visitor does something, so the area is kept until a click, a key, a resize, a
scroll or the end of a transition, and at most a second (the fit module's `fit()` and `zoomTo()`
measure anew: an app often calls them right after it changed the page). Labels use the same area: none goes
under the panel.

Elements marked `data-graph-overlay` don't count as covering (the view's tooltip, search box and
help card have it: they move with what they show), nor do elements with `pointer-events: none`.
Pass `occlusion: (x, y) => boolean` if the page can't be hit tested, such as an opaque element
that lets clicks through, or `occlusion: false`.

`view.visibleArea()` (and `ctx.visibleArea()`; `visibleArea(true)` measures now) returns the measured area: `isHidden(x, y)`,
`nearest(x, y, margin)` (the visible point nearest a canvas point, `margin` inside),
`center()` (the visible point farthest from covers and edges), `anyHidden`, and the grid (`cell`,
`cols`, `rows`, `hidden`).

### Events

`view.on(name, e => …)`. App listeners run before modules and the camera, and
`e.preventDefault()` stops them from reacting.

| Event | When | Extra fields |
|---|---|---|
| `tap` | a press lifted before it moved (left button, touch, pen) | `count`: 2 for the second of a double tap |
| `doubletap` | after the second `tap` | |
| `longpress` | a finger or pen, 500 ms without moving | |
| `contextmenu` | a right click, on release | |
| `hover` | the hovered node changed: the pointer rests on a node, or left it (hover module) | `previous` |
| `dragstart`, `drag`, `dragend` | a node drag (drag module) | `nodes`, `cancelled` on `dragend` |
| `select` | the selection is about to change (select module) | `nodes`, `added`, `removed` |

Every event has `node` (null on the background), `id`, `row`, `x` and `y` (CSS pixels on the
canvas), `clientX`, `clientY`, `pointerType`, the modifier keys and `originalEvent`. Pointer events
also have `scene` (the point of the scene on the plane z = 0), `button` and `hit` (below).

### Picking

`view.pick(x, y, {pointerType, width, reach, sticky, labels})` returns the node under a canvas
point, or null, as `{node, row, distance, inside, clear, gap, x, y, radius, label}`: `distance` in
pixels from the disc's edge (0 inside it), and the disc on the canvas (for a [box](#boxes): the
distance from its border, its middle, and half its shorter side). `clear` says the pick is
unambiguous: the point is on the disc, or the next nearest node is at least half the reach farther
(`gap` pixels).

The disc is the one drawn: at least `nodeMinSize` pixels wide (larger nodes by the square root of
their size, as the node shader draws them) and no wider than its room (`nodeRoom`). So the dot
that shows is the dot that picks, at any zoom. Flags that draw a node larger (hovered, selected)
don't count.

With the labels module, a label's text is part of its node: a point on a label picks its node
(`label: true`), unless it is on the inner half of a disc that shows through the text (a dot under
a letter doesn't take the word). A label in front (the pointed node's, see labels) wins over discs
too. A press on a label takes its node, as a press on its dot does. `labels: false` looks at the
discs only.

It works as a bubble cursor with a capped reach. A point inside a node's disc picks that node
(overlaps go to the node drawn last in 2D, the nearest one in 3D). Otherwise the node whose disc
edge is nearest wins, within `reach`: 8 px for a mouse, 10 for a pen, 16 for touch (or half the
finger's contact width, up to 32). The `sticky` node (the hovered one) reaches 4 px farther, so
hover doesn't flicker between neighbours. A press of a mouse or pen takes the node the hover
module lit, so what lights up is what a press takes.

Picking runs on the CPU from the layout's own positions, and only when asked. In 2D the point is
mapped to the plane of the graph and the positions are scanned there (0.27 ms per pick at 100k
nodes in the demo). In 3D every node is projected.

### Flags

Each node has a byte of flags, kept in the unused fourth float of the positions texture, so nodes
and links read them in their shaders with the fetch they already do.

``` js
import {SELECTED, FOCUSED} from 'ngraph.forcelayout.view';
view.flags.set(node.id, SELECTED, true);
view.flags.has(node.id, SELECTED);
view.flags.ids(SELECTED);
view.flags.clear(SELECTED);
```

`HOVERED`, `DRAGGED` and `FOCUSED` nodes are drawn larger in `pointedColor`, and `SELECTED` ones in
`selectedColor`. Links that touch any of them are lit. While anything is selected, the nodes next to
it (`NEIGHBOR`, set by the view) stay as they are and everything else fades to `dimAlpha`. Flagged
nodes and their links are drawn a second time after everything else (the nodes after the labels
too), so a highlight is never buried under faint links or other nodes' labels. Selected nodes
are drawn on top only while there are at most 1,000 of them. Past that, dimming the rest already
shows them. `CUSTOM_1` and `CUSTOM_2` are free for
modules and not styled.

`styles`, with their defaults: `pointedColor` (`0xffffffff`), `pointedScale` (1.5),
`pointedMinSize` (8 CSS pixels), `selectedColor` (`0xffc24bff`), `selectedScale` (1.25),
`selectedMinSize` (6), `litLinkAlpha` (0.8), `litLinkColor` (0: lit links keep their color),
`dimAlpha` (0.15). A color with alpha 0 keeps the
node's own color.

Rings: `pointedRing` and `selectedRing` (0: none) draw a ring around pointed and selected nodes
(`focusedRing`, when set, for focused ones: the keyboard's place, or where search went; a pointer
on a node still shows `pointedRing`),
`ringWidth` (2) CSS pixels wide, with a halo of `ringHalo` (`0x000000cc`; best the background's
color) `ringGap` (2) pixels wide between the node and its ring. A ring reads on a node of any color
and in any crowd, so with rings the fill colors can be 0, and nodes keep their own color (their
category). Labels leave room for the ring.

## Light and dark

The view draws on a dark background or on a light one. What differs is in one table (`THEMES` in
`theme.js`, exported): the default node and link colors, the fill and halo of highlighted nodes,
label text and its halo, and the colors of the tooltip, the search box, the help card and the
selection box.

``` js
view.use(styleNodes, {background: '#ffffff'});   // the style module picks the theme
style.update({background: '#0e1624'});           // and switches it later

createView(scene, {graph, layout, theme: 'light'});   // without the style module
view.setTheme('dark');
```

With the [style module](#style), its `background` is all there is to say: a background that
black text reads better on than white text is light (`themeOf(color)` is exported). Without it,
set the `theme` option, or call `setTheme()`, to match the color the page gives the canvas.

Colors the page set itself stay: `nodeColor`, `linkColor`, `styles`, a label `color`, a
tooltip `style`. Panels take the theme when they next show. Listeners of the view's `theme`
event (`{theme}`) hear of a change at once.

## Modules

Every module works the same with a mouse, a pen and a finger. Only the picking reach differs.
Where a mouse uses a key (Shift-drag for a box), a long press does the same for every pointer.

### style

`view.use(styleNodes, {colorBy, palette, linkColors, background, ...})`: colors and sizes from the
graph's data, kept readable while the layout and the camera move. One set of rules for any graph,
on a dark background or a light one:

* **Color from a category**: `colorBy`, a field of `node.data` (or `node => value`; default
  `group` when nodes have one). Categories take `PALETTE` (eight colors, exported) in order of
  size, the biggest first. Past it they share `OTHER`. `palette` (`{value: color}`) gives the
  data's own colors, and values that are colors (`'#e42313'`, `'red'`) are drawn as they are. Any
  color too close to `background` is moved away from it, to 3:1 against it (lightened on a dark
  background, darkened on a light one). Links inside a category take
  its color, links between categories stay neutral and fainter (`crossLinks`, 0.6). `linkColors`
  (`{value: color}` for `link.data`, or `'self'` when link.data is a color) colors links from the
  data instead. Nodes without a category are `color` (`'#90f8fc'`; `'#0b7a8a'` on a light
  background).
* **Size from links**: a leaf is `unit` × 0.5 scene units wide, a node with k links
  `unit` × 0.5 √k (`unit` 1; `sizeByLinks(unit)` is exported).
* **Link alpha from their ink**: at most every 300 ms the links are binned on a 32 × 32 grid over
  the drawing (each cell gets the length of link that crosses it; `linkCrowding()` is exported),
  and their alpha is set so the most crowded tenth of the cells gets `ink` (0.25; 0.35 on a light
  background, where dark links contrast less) of opacity, within `alpha` (`[0.05 / 255, 0.5]`). Below 1/255 a fixed share of the links is drawn
  at 1/255. A 200k-link hairball keeps its texture, while a sparse tree's links are bright, and so are
  the links of a graph of four nodes.
* **Nodes at least `minSize`** (3.5) CSS pixels wide, less where they crowd, and at most `room`
  (0.7) of the distance to their nearest neighbour as big (the view's `nodeRoom`).
* **Highlights** (`rings`, true): nodes keep their color and get a ring: white under the pointer,
  cyan when focused or found by search, amber when selected; lit links in one light color (on a
  light background: near black, dark cyan, dark amber, and dark lit links). While something is selected,
  the rest fades to `dim` (0.3), so the visitor still sees where the selection is.
* **`background`** (`'#0e1624'`, any CSS color): the scene's clear color, the rings' and the
  labels' halo. It also sets the view's theme, so a light background gets dark links, dark label
  text and light panels (see [Light and dark](#light-and-dark)).
* In 3D, `fog` (0.3) fades the far side of the drawing.

API: `legend()` (`{title, items: [{color, label, count}], more}`, or null when the colors are the
data's own or the categories are bare numbers), `colorOf(node)`, `linkAlpha()`, `nodeMinSize()`,
`update(options)` (read the data again, with new options when given: `update({background})`
switches between light and dark). `colorsOf(graph, options)` gives the same colors without a view.

### pulse

`view.use(pulseNodes, {on, color, radius, count, duration})`: rings that spread from a node and
fade, so the eye finds it in a big drawing. By default the node search goes to pulses
(`on: ['search']`); `start(node)` pulses any node. Two rings (`count`), 900 ms each
(`duration`), 300 ms apart, out to 64 px (`radius`). With `prefers-reduced-motion` nothing moves:
the node's ring (see Flags) shows where it is. `color` is by default the focused node's ring
color (without one: white on a dark theme, near black on a light one).

### names

`view.use(nameNodes, {text, font, weight, pad, line, dark, light, minPixels, fullPixels})`: the
name of a node, written in its box. Every node that is a [box](#boxes) gets its name in it
(in the part of it that its [shape](#shapes) leaves), as high as the box allows and lower when
the name is too wide, in dark or light ink (`dark`,
`light`), whichever reads on the node's color (on the highlight's color, when a style gives
flagged nodes one). Discs get no name here. The labels module names them, and leaves the nodes
named here alone.

* **Part of the node.** A name is placed in scene units from its node's middle, so it moves and
  grows with the node and the camera. The shader reads the node's position from the positions
  texture, as the nodes do, and nothing is computed per frame on the CPU.
* **Names come with the zoom.** Letters lower than `minPixels` (5) CSS pixels are not drawn, and
  the boxes alone show. They are at full strength from `fullPixels` (7).
* **One glyph atlas.** Each glyph is drawn once with the canvas 2D API, as a distance field, and
  serves every name at every size, sharp. The 269 station names of the London Underground need
  58 glyphs, and 20,000 numbered nodes need 10. The atlas starts at
  1024 x 1024 texels and doubles up to 4096 when an alphabet needs more.
* **No shaping.** A name is drawn glyph by glyph (a letter with its accents, or an emoji, is one
  glyph), with no kerning. Scripts that join their letters (Arabic, Devanagari) show them apart.
  `nameBox()` measures names the same way, so its boxes fit.

`text` is `node => string` (default: the view's `labelOf`), and `''` leaves a box without a name.
`font`, `weight`, `pad` and `line` are what `nameBox()` takes. API: `update(options)`,
`refresh()` (read the names again), `count()`, `has(node)`, `stats()` (`{names, glyphs, ms}`).

### icons

`view.use(iconNodes, {icon, size, tint, dark, light, minPixels, fullPixels, cell, maxCell, atlasSize})`:
a picture in each node.

``` js
import createView, {iconNodes} from 'ngraph.forcelayout.view';

const heart = '<svg viewBox="0 0 24 24"><path d="M12 20.5C5 15.5 2.5 12 2.5 8.5a5 5 0 0 1 9.5-2.2A5 5 0 0 1 21.5 8.5C21.5 12 19 15.5 12 20.5z"/></svg>';
view.use(iconNodes, {icon: node => node.data.kind === 'heart' ? heart : node.data.photo});
```

`icon(node)` (default: `node.data.icon`) gives what to draw, and the browser reads it: the
markup of an SVG, the URL of any image (SVG, PNG, a photo, a `data:` URL), or an image, a canvas
or an `ImageBitmap` the page has already. A node whose `icon` gives nothing (null or `''`) stays as it is. Nodes that give the
same source share one image.

A source may also be a function that draws the icon with a canvas 2D context, in a box at the
origin. It is called again whenever the icon is needed larger, so thousands of nodes can each
have a picture made from their data, with no image to load or keep:

```js
let draw = (context, width, height) => { /* fillRect, fillText, fill(path)... */ };
draw.aspect = 4 / 3;                       // width / height of the box; a square without it
view.use(iconNodes, {icon: node => draw});
```

Give a node the same function each time: the module knows an icon by its source.

* **Part of the node.** An icon lies in its node's plane, in the middle of the room the node's
  [shape](#shapes) leaves (the square inside a disc, the lower half of a triangle), and keeps
  its own proportions. `size` (0.85) is its share of that room. It moves, grows, dims and fades
  into the fog with its node, and nothing is computed per frame on the CPU. It stands upright on
  the screen when the view shows a flat drawing turned.
* **Icons come with the zoom.** Icons shorter than `minPixels` (6) CSS pixels are not drawn;
  they are at full strength from `fullPixels` (10).
* **One texture, drawn by the browser.** Every source is drawn into a square cell of one
  texture with the canvas 2D API, at the size it shows at (`cell`, 64 texels, at first). When
  the camera comes closer, the cells are drawn again, larger (up to `maxCell`, 256): an SVG is
  drawn from its shapes each time, so it stays sharp, and the view needs no SVG renderer of its
  own. The new texture is drawn a few cells per frame while the old one shows.
* **Many icons get fewer texels each.** A texture of `atlasSize` (2048) holds 64 icons at 256
  texels, 1,000 at 64 and 16,000 at 16. Past that the last ones are left out.
* **The icons the camera is close to are sharp all the same.** When the icons on the canvas
  show larger than their cells in the texture of all, those few are drawn again into a second
  texture, as large as they show (up to `maxCell`). Zooming into a dozen of 4,000 icons gives
  each of them 256 texels where the texture of all has 32. `stats()` counts them in `close`,
  with their cell in `closeCell`.
* **One ink, or the icon's colors.** `tint: null` (the default) draws an icon as it is.
  `tint: 'auto'` draws its shape in one ink, `dark` or `light`, whichever reads on the node's
  color, as the names module does: for pictograms. A number (`0xRRGGBBAA`) is the ink for all.
* **Costs nothing when it is not used.** A page that doesn't import `iconNodes` carries none of
  it (8 bytes of the view know of it). With it a page is 15.5 kB larger (5.7 kB gzipped).

What a source may be has three limits, all the browser's:

* An image from another site needs that site's permission (CORS headers), or WebGL may not read
  it.
  SVG markup, `data:` URLs and images of the page's own site have no such limit.
* An SVG must not point to other files (fonts, images, style sheets): a browser doesn't load
  them for an SVG it draws as an image.
* A source loads when a node first asks for it. Until then its node shows without an icon.

A source that can't be read is counted in `stats().failed` and listed by `failed()`. API:
`update(options)`, `refresh()` (read the icons again), `has(node)` (its icon is drawn),
`stats()` (`{icons, loading, failed, drawn, cell, width, height, close, closeCell}`), `failed()`.

A node that has its name written in it (the names module) has no room of its own for an icon
yet: give a node one or the other, or make it of [marks](#marks). Pictures of the drawing
(`createPicture()`, `toSVG()`) don't show icons yet.

### marks

`view.use(markNodes, {marks, links, background, halo, dark, light, minPixels, fullPixels, pictureMinPixels, pictureFullPixels, cell, maxCell, atlasSize})`:
nodes made of several marks, a shape, texts and pictures, placed against each other. This is a
prototype, and its API may change.

``` js
import createView, {markNodes, nodeMarks, shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';
import addSizes from 'ngraph.forcelayout.sizes';

// The icon in a disc, the name under it
const look = node => {
  let disc = shape('disc', {color: '#2f6fde'});
  around(disc, picture(node.data.icon, {size: 5, tint: 'auto'}), 1.6);
  pin(text(node.data.label, {size: 2.2}), disc, 'bottom', {gap: 0.7});
  return disc;
};
const marks = nodeMarks(look);
addSizes(layout, {size: marks.size, room: marks.room});
const view = createView(scene, {graph, layout});
view.use(markNodes, {marks});   // the view draws the ports as the marks say
```

A look is a function of a node. It makes the node's marks, places them with relations, and
returns its port: the shape the node's links end at. The marks are:

* `shape(kind, {size, color, stroke, sweep, corner, end})`: an outline of [shapes](#shapes). `size` is
  a number or `[width, height]`; without it a relation sizes the shape. A disc is round. `color`
  fills it; `0` (or `'#0000'`) leaves it clear.
  * `stroke: {width, color, dash}` draws a line along the outline, inside it, `width` scene units
    wide, in `color` (without it the node's color). `dash: [on, off]` cuts it into dashes, in scene
    units along the outline, stretched a little so they close evenly. A clear shape with a stroke
    is a ring, a dashed placeholder, a frame. A port's stroke frames what is in it: it is drawn
    over the marks of the port's layer that lie inside the port, and under those that cross its
    border (a badge) or lie outside it.
  * `sweep: [from, to]` draws only the part between two angles around the middle, in degrees
    clockwise from the top: an arc of a ring is a gauge or a segment of a story ring, a disc's is a
    pie slice. The stroke of a swept shape runs along its outline only, not along the two cut
    edges. A port takes a stroke but no sweep (the view draws it whole).
  * `corner` is the radius of a box's corners in scene units (a `'rect'` with one is a box);
    without it they take a quarter of the shorter side.
  * `end: name` lets links end at this shape instead of the port: the view's `linkEnd` says
    which end of a link goes where (see [Where links end](#where-links-end)).
  * A shape of no width or height draws nothing (a clear end at a point), and one thinner than
    a pixel fades with its thickness instead of inking a whole pixel.
* `text(value, {size, font, weight, color, ink, halo})`: one line. `size` is the font size in scene
  units. Its box is as wide as the text and 1.2 times as high, with the capitals in the middle: the
  baseline is half a capital's height under it. `textSize(value, options)` measures a text
  without making it; it takes the options of `text()`, so one object serves both. Without a `color` the text takes an `ink`: `'auto'` (the default),
  `'dark'` or `'light'`. `halo: false`: no halo over the background. For an italic,
  `weight: 'italic 400'`.
* `picture(source, {size, color, tint})`: what the [icons](#icons) module draws (an SVG, an image's
  URL, a function that draws), in a box of `size`, keeping its proportions. With a `color` it is
  drawn in that one color; without one, `tint` is `null` (its own colors), `'auto'`, `'dark'` or
  `'light'`.

Every mark also takes:

* `layer` (0): every mark of a lower layer is drawn before every mark of a higher one; in a layer,
  the order they were made in counts. The port is in layer 0, so a mark of layer -1 is under it
  wherever it was made: a function can add a shadow to any look.
* `minPixels`: below this size on the screen (CSS pixels: a text's font size, the longer side of a
  picture or a shape) the mark is not drawn, and it fades in up to 1.4 times that, or give
  `[from, full]`. A count that is only worth reading up close, or details that drop out of a card
  as it gets smaller. Without it texts and pictures take the module's thresholds below, and shapes
  are drawn at any size.
* `fadeWith`: another mark of the same look, made before this one: the mark fades out and in at
  the zoom that one does, by its thresholds (its own or the module's) scaled to this mark's size.
  A chip, a badge, a flag or a leader drops out with its text instead of staying as an empty
  box: `around(shape('pill', {fadeWith: words}), words)`.
* `name`: what errors call it.

A mark's `size` is its `[width, height]` in scene units. A shape that `around()` sizes has one
once the node is laid out: reading it before then is an error that says what to do instead.

A color is `0xRRGGBBAA` or a CSS color: `'#e42313'`, `'#e4231380'`, `'rgb(...)'`, `'rgba(...)'`,
or (in a browser) a name. A shape without a color has the node's color: the `nodeColor` of the
view. That goes for the port too, so a page may color nodes by their data and leave the looks
alone. An option that a mark doesn't take is an error that lists the ones it takes.

The relations are:

* `around(shape, content, pad)`: sizes the shape to the box around `content` (a mark or a list of
  them) with `pad` around it (a number, or `[across, up and down]`), and puts the content in the
  shape's middle. A size the shape was given is the least it takes: it grows to hold the content
  (a badge of a fixed size that a long count widens). A shape is sized by one `around()`. Returns
  the shape. Placing the shape places its content.
* `stack(direction, marks, {gap, align})`: puts marks one after another, `'down'`, `'up'`,
  `'right'` or `'left'`, lined up at their `'center'` (the default), `'start'` (left edges, or top
  edges in a row), `'end'`, or in a row `'baseline'`: texts of any size stand on one line, and a
  mark that is not a text stands on it with its bottom. The first stays where it is. Returns the
  group of them. An empty list is an empty point, so a list from the data may be empty. A `gap`
  below 0 overlaps the marks, as tight lines of text do.
* `pin(mark, target, where, {gap, anchor, offset, axis})`: puts a mark at `where` of the target:
  * `'center'`;
  * outside one of its sides (`'top'`, `'bottom'`, `'left'`, `'right'`), `gap` from it;
  * with its middle on a corner (`'top-right'`...), which on a shape is the point of its outline
    (a badge on a disc sits on the circle), `gap` further out on both axes;
  * inside (`'inside-top-left'`...), `gap` from the edges;
  * `[x, y]`, a point of the target's box as shares of its width from the left and its height
    from the bottom (y goes up here);
  * or `'baseline'`, the middle of the line its letters stand on (a group's: its first text's).

  `anchor` is the point of the mark that goes there, by the same names or `[x, y]` (without it:
  the side that faces the target, the same side inside, its own baseline on a baseline, the
  middle otherwise). An underline: `pin(rule, name, 'baseline', {anchor: 'top', offset: [0, -0.2]})`. `offset` is
  `[dx, dy]` in scene units, added last. `axis: 'x'` or `'y'` places the mark on that axis only,
  so another relation can place it on the other: x from one mark, y from another.
* `group(...marks)`: marks taken as one, placed by the first of them.

The rules come from Bluefish (Pollock et al., UIST 2024), which composes diagrams of relations
instead of a tree of containers:

* **A mark may be in any number of relations.** So pieces written apart compose: a function that
  takes any look and pins a badge to its port works on every look.
* **Each relation sets some coordinates, and only one relation sets each.** `pin()` sets a mark's
  x and y (or one of them), `around()` its content's x and y and its shape's size, `stack()` those
  of all marks but the first. A second relation that sets the same coordinate throws when it is
  made, and names both: `badge: its x is set by around(...) and by pin(...)`. What no relation
  sets is 0.
* **No solver.** Each relation runs once, when what it reads is known, so relations can be made in
  any order. Marks that are placed against each other in a circle throw, and so does a shape that
  nothing sizes.
* **Marks are drawn by layer, then in the order they were made,** whatever their kind, the port
  among them: a mark made after another is drawn over it, and one made before the port is drawn
  under the port (a glow). A shape that `around()` puts around marks of its layer is drawn under
  them.

`nodeMarks(look)` lays out each node once, when it is first asked for, and gives the layout and
the view the same answers: `size(node)` (the port's `[width, height]`), `shape(node)` (its
outline), `color(node)` and `corner(node)` (the port's own, if it has them), `room(node)` (the box
around all of the node's marks, from its position: the sizes module keeps other nodes out of it),
`of(node)` (every mark in the order they are drawn, placed from the port's middle) and
`refresh(node)` (lay it out again; all nodes without one). A mark that a look makes but doesn't
tie to the port, or a mark made outside the look (a mark belongs to one node), is an error that
names it and its node.

The module runs every node's and link's look when it is used, and again on `update()` and
`refresh()`, so a look that fails throws there and names the node or link it failed on. A node
or link added later whose look fails is drawn without marks (a node as a dot), its error goes to
the console once, and the rest are drawn.

* **Part of the node.** The module gives the view the ports' sizes, shapes, colors and corners,
  and the view draws each port as it draws any node, with its ring and the links that end at it.
  The module draws the other marks from the node's middle in scene units, so they move, grow and
  dim with the node, and nothing is computed per frame on the CPU.
* **Inks that read.** A text or a picture without a color of its own takes the ink that reads on
  what is drawn under its middle: the topmost shape whose outline holds it, mixed with the
  see-through ones over that, or a picture of one color. On the node's own color its ink follows
  the node's when the node is highlighted. Over the background it is in the theme's text color,
  with a halo of the background's color: give the module the page's `background` (the style
  module does), or the theme's is taken. `halo` sets another color for it, or `false` for none.
  Over a picture of its own colors (a photo) a text has no halo, and its ink reads on what is under
  the picture.
* **A mark picks its node.** A point on a node's name or badge is on the node, for `pick()`,
  hover, taps and drags. The labels module puts no label beside a node whose text marks read at
  the zoom (the largest of them reaches `fullPixels`): farther out, where they fade, the label
  comes, so a table drawn whole still has its name when its rows are gone. The fit module
  frames the marks too.
* **Texts and pictures come with the zoom**, as names and icons do: `minPixels` (5) and
  `fullPixels` (7) for texts, `pictureMinPixels` (6) and `pictureFullPixels` (10) for pictures,
  unless a mark has its own `minPixels`.
* **Cost.** For 10,000 nodes with an icon in a disc and a name under it, laying out the marks takes
  about 55 ms, and writing 136,000 glyphs and 10,000 pictures for the GPU about 30 ms; frames
  stay at 60 per second and a pick takes 0.3 ms. A page that uses the view without marks doesn't
  carry their code.

API: `update(options)`, `refresh()`, `has(node)` (it has a text), `reads(node, scale)` (its largest
text that fades with the module's thresholds reaches `fullPixels` at `scale` CSS pixels per layout
unit; the labels module names a node whose text doesn't read), `nameAt(node)` (where that text
is, `{x, y, t, width, height}` in scene units from the node's middle, for the label that takes
its place: `t` says how the label grows from it), `at(x, y)` (the node whose mark is at a canvas
point), `stats()` (`{nodes, shapes, texts, glyphs, pictures, layers, ms, atlas}`),
`readableScale()` (the zoom, in pixels per layout unit, at which most of the marks' text shows
whole: half of its characters or more reach `fullPixels`, so the names and rows decide it and
not a badge's digits; texts with `minPixels` of their own are left out).
Give it to the fit, and a drawing opens no smaller than its texts read:
`view.use(fitLayout, {leastScale: () => drawn.readableScale()})`.
`mostTextSize(laidOuts)` (exported) is the font size it reads, in scene units, from the nodes'
`marks.of(node)`: before there is a view, a layout can space its nodes by it (a spring of six
times the size of the text, say), so no look has to set a spring length.

Recipes:

* **A clear port.** `shape('box', {color: 0})`: links end at its outline and nothing shows, for a
  node whose body is drawn by other marks (a parallelogram as a picture).
* **A port placed by a relation.** The port may be pinned or stacked like any mark; the node's
  middle is the port's middle.
* **A shadow or a glow for any look.** `node => { let port = look(node); pin(shape('box',
  {size: port.size, color: '#0003', layer: -1}), port, 'center', {offset: [0.3, -0.3]}); return
  port; }` (for a port that a relation sizes, `around(shape(...), port, 0.5)` with `layer: -1`).
* **A badge on a border, one pin.** `pin(badge, card, [1, 1], {anchor: 'center', offset: [-0.5,
  0]})`: a point of the card, the badge's middle on it, moved a little.
* **Measure before making.** `textSize()`, or `nameBox(value, size, {font, weight, pad: 0, line:
  1.2})`, which gives the same box: for column widths, or to choose what to show.
* **One edge here, the baseline there.** A pin per axis: `pin(label, name, 'baseline', {axis:
  'y'})` and `pin(label, card, 'inside-left', {axis: 'x', gap: 1})`.
* **Against the box of several marks.** A group's box is the box around its marks, so
  `pin(badge, group(port, ...pieces), [1, 1])` puts the badge on the corner of all of them.
* **A port that holds a few marks.** `around(shape('rect', {color: 0}), [rule, row])`: a clear
  port as big as what it holds, for links to end at.
* **A triangle that points down.** A diamond's lower half: `shape('diamond', {sweep: [90,
  270]})`, in the lower half of the diamond's box.
* **A port that shows only where a link ends.** Give the node clear ends of size 0 on its border,
  `pin(shape('rect', {size: 0, color: 0, end: column}), row, 'left', {anchor: 'center'})`, and
  draw the port as a [mark on the link](#marks-on-links) at `at: 0` and `at: 1`:
  `{mark: shape('disc', {size: 0.8, stroke: {width: 0.2}}), at: 0}`. An end inside the node's
  box is hidden by it, because links are drawn under nodes: make the rows as wide as the box.
* **A head of its own color or shape.** `linkArrow: 'none'`, and the right half of a diamond at
  the to end, turned with the link, its tip on the border: `{mark: shape('diamond', {size: [2,
  0.9], sweep: [0, 180], color: '#c33'}), at: 1, offset: [-1, 0], turn: true}`.
* **Chevrons and crow's feet.** The stroke of a swept shape leaves its cut edges open, so a clear
  half diamond with a stroke is a chevron. At a link's from end, `{mark: shape('diamond', {size:
  [1.6, 1], color: 0, stroke: {width: 0.15}, sweep: [0, 180]}), at: 0, turn: true}` is a crow's
  foot: its toes spread into the node, and the link is the middle one.

#### Where links end

A link ends at the port, unless the view's `linkEnd` names a shape of the node for that end:

``` js
// A table: every row has a dot on each side, and both dots are the end of the row's column
const table = node => {
  let rows = node.data.columns.map(column => {
    let row = around(shape('rect', {size: [12, 0], color: 0}), text(column, {size: 1.4}), [0.8, 0.4]);
    pin(shape('disc', {size: 0.9, end: column}), row, 'left', {gap: -0.45});
    pin(shape('disc', {size: 0.9, end: column}), row, 'right', {gap: -0.45});
    return row;
  });
  return around(shape('box', {stroke: {width: 0.15}}), stack('down', rows), 0);
};
const view = createView(scene, {graph, layout,
  // graph.addLink('orders', 'users', {from: 'user_id', to: 'id'})
  linkEnd: (link, side) => link.data && link.data[side]   // side is 'from' or 'to'
});
view.use(markNodes, {marks: nodeMarks(table)});
```

* **A name may have several shapes.** The link takes the pair of ends nearest each other, chosen
  again in every frame as the layout moves: a row's left dot when the other table is on the left.
  Up to 16 shapes share a name. A [curve or an elbow](#curves) leaves an end the way it faces,
  out of its side of the port, and prefers ends that face each other.
* **The link stops at that shape's outline,** as it does at a node's, and its head touches it.
* **A shape that is a line is an edge to leave from anywhere.** A shape with one side 0, such
  as `shape('rect', {size: [0, 6], color: 0, end: 'out'})` pinned to a card's right side, ends a
  link at its point nearest the other end. Links that leave one edge for different nodes spread
  along it in the order of those nodes, and a link to a node right beside the edge leaves
  straight across.
* **`null` is the node itself,** so one end may be a row and the other a whole node.
* **A name the node doesn't have is an error** that lists the ends it has.

#### Marks on links

`links: linkMarks(look)` puts marks on links. The look is a function of a link: it makes marks
as a node's look does, and gives where they go, a mark or `{mark, at, offset, turn, clear, side,
straight}`, or a list of them (nothing, `null` or `[]`: no marks on that link):

``` js
const links = linkMarks(link => [
  // a name in the middle, along the link, never upside down
  {mark: around(shape('box', {color: '#fff'}), text(link.data.name, {size: 1.1}), 0.3), turn: 'readable'},
  // how many, just off the border at each end, above the line whichever way it runs
  {mark: text('N', {size: 1.2}), at: 0, offset: [0.6, 0.3], clear: true, side: 'up'},
  {mark: text('1', {size: 1.2}), at: 1, offset: [-0.6, 0.3], clear: true, side: 'up'},
  // a diamond that touches the from node, turned with the link
  {mark: shape('diamond', {size: [1.6, 1]}), at: 0, clear: true, turn: true}
]);
view.use(markNodes, {marks: nodeMarks(look), links});
```

* **`at`** (0.5): where on the part of the link that shows between its nodes' borders, from 0
  where it leaves its from node to 1 where it meets its to node. The marks of a link that ends
  at a [named shape](#where-links-end) measure from that shape's border. On a
  [curve](#curves) `at` is a share of the curve's parameter, on an elbow a share of its
  length, and along means the way it runs there.
* **`offset`** (`[0, 0]`): scene units along the link (toward its to node) and across it (to the
  left of that way), from there. On a curved link the way along follows the curve: the mark is
  that far along the curve itself and turns the way the curve runs there, so the bars of a key a
  little way from an end stay on a line that turns soon after its node.
* **`turn`** (false): false keeps the marks level, as a node's are. `true` turns them with the
  link, x along it from its from node to its to node. `'readable'` turns them along the link as
  it reads, left to right on the screen, so a text is never upside down; its `offset` goes along
  that way, and across it up.
* **`clear`** (false): `true` makes `offset` a gap from the mark's edge, not from its middle. The
  mark goes the way the offset goes, and as far again as its box reaches back toward the point;
  at an end (`at` 0 or 1) with no offset along, it goes into the link. So a word starts 20 px
  past a port, a label keeps 9 px off a line of any direction, and a head's tip touches its node,
  whatever their size. Its box is the box around the mark's group, so a disc on a slanted link
  is cleared by its corner: turn it with the link (`turn: true`) to clear it by its radius.
* **`side`** (`'left'`): where `offset`'s across goes: `'left'` of the way the link runs, or
  `'up'`, toward the mark's top (to the right of a line that runs straight up or down). A level
  word above a line, whichever way the line runs.
* **`straight`** (false): `true` puts the mark on the straight line between the link's nodes'
  middles, not on its path. Two links that bow apart (a loop of two nodes) have their middle
  there, where a loop's name goes.
* **They follow the link.** The shaders find where the link shows, as they do for the line, so
  the marks move with the layout at no cost to the CPU. They are drawn over the nodes' marks,
  as heads are, dim with their link when something is selected, and come to the top with it.
* **A shape without a color takes the link's.** A text over nothing takes the theme's text
  color with a halo; over a shape, an ink that reads on it.
* The marks are laid out from the middle of the mark given, or of the box around a group's
  marks. A link's marks are laid out once; `refresh()` lays them out again.

Not done yet: marks are flat (in 3D they lie in the node's plane, but a pick of a mark looks at
z = 0), a text is one line, a mark can't be turned or clipped by another (a link's marks turn
together), a pick doesn't find marks on links, a mark has no ring of its own when its node is
pointed at, and pictures of the drawing (`createPicture()`) don't show marks.
[`demo/src/marks/ROUNDS.md`](../../demo/src/marks/ROUNDS.md) tells what agents found when they
tested the API on designs made without it.

### labels

`view.use(labelNodes, {importance, max, tiers, font, color, halo, haloWidth, gap, every, fade, maxLength, clear, from, upTo})`:
node labels that stay put while the layout moves.

* **What gets a label.** Every node has a fixed importance, ranked once per graph change: its links
  (`importance: 'degree'`, the default), `'pagerank'`, a numeric field of `node.data` (its name),
  or `node => number`. A greedy pass places labels in that order beside their nodes, against a
  grid on the screen, and skips any that would overlap. The most important nodes are labelled
  first, and zooming in makes room for more, so the hierarchy comes from the ranking and the
  zoom. The top ranks get bigger text (`tiers`: the top 1% at 15 px, the top 10% at 13 px, the
  rest at 12 px). At most `max` labels (default: one per 3,500 square pixels, 30 to 400).
  A node with marks (`markNodes`) gets no label while its own text reads; when it is too small
  to read, the label takes the place of the node's name (its largest text) first, so a name is
  never taken for a neighbour's: it grows from the name the way the name sits in its node (from
  its left end for a name flush with the node's left side, from its middle for a centred one),
  and hides the small name under it, leaving the node's border and rules as they are. A table
  seen from far keeps its name where its title is. A node whose look has no text gets its label
  over its middle. A schema passes one tier (`tiers: [{size: 12, weight: 600}]`):
  its tables are not ranked.
* **Stable.** Placement runs again only every 250 ms (`every`) while the layout or the camera
  moves, and once more when they stop. Labels placed last time go first, on the side of their
  node they had. Selected nodes are always labelled, then the selection's neighbours. Labels fade
  in and out over 300 ms (`fade`), in the shader.
* **Hover never moves a label.** As on a map, where hover changes how things look and never where
  labels go (MapLibre's `feature-state` drives paint properties only), pointing places nothing
  again. The hovered node (the pointer rests on it, see hover), the focused node and dragged ones
  have their label in front, drawn last: where their own label is and at its size (a focused
  node's in the top tier), with a full-opacity halo that keeps its lit links out of the letters; or
  else on the side that covers the fewest others (big names last), on a plate of the halo's color. The labels under it stay where they are, behind it, and show again when it goes.
* **Labels are targets.** Pointing at or tapping a label's text is pointing at its node (see
  [Picking](#picking)), so the label you reach for is the one you get.
* **Out of the way.** No label goes where something covers the canvas (see "What the user
  sees" above), and nodes that are equally important get the same text size: on a grid, where
  every node is alike, labels spread over the whole drawing and none looks more important.
* **Cheap.** Between placements every label follows its node on the GPU: a label is a quad that
  keeps its node's row and its side, and the shader reads the node's position. A running layout
  costs the CPU nothing per frame for labels. A placement takes about 1 ms on 77 nodes and 3 ms at
  100k (the first one, which ranks every node, 20 and 60 ms).
* **Any script.** The text is the view's `labelOf(node)` (cut to `maxLength`, 40), drawn once per
  label with the canvas 2D API into an atlas at the device's pixel ratio, with a halo
  (`halo`, `haloWidth`) so it reads over nodes and links. Labels of dimmed nodes dim too.
* **Nodes that hold something to look at.** With `clear: 20`, no label goes over another node
  that is 20 CSS pixels wide or more on the screen: labels go between icons and names in boxes.
  With `upTo: 150`, a node wider than 150 pixels gets no label, for nodes that say what they
  are once they are large (a picture with a caption in it). With `from: 4`, a node narrower
  than 4 pixels gets none either: the far view names the large nodes, and the small ones get
  their names as the camera comes closer. All three are off (0) by default.

API: `update(options)`, `refresh()` (read the labels again), `get()` (the labelled nodes),
`boxes()` (the labels on the canvas now, in drawing order: `{node, x, y, width, height, alpha,
front}`), `stats()`.

### hover

`view.use(hoverNodes, {holdStill, rest, stillReach})`: the node a mouse or pen rests on (or on
its label) gets `HOVERED`, and `hover` fires. The cursor shows at once what a press would do
(grab, a box's crosshair, or a pointer over a node a tap would pick). Touch never hovers.

The pointer rests when it stayed within 3 px of a point (6 for a pen, which shakes in the air)
for 120 ms (`rest: {distance, time}`; `rest: false` hovers at once): Windows' hover rectangle
([TrackMouseEvent](https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-trackmouseevent))
and [hoverIntent](https://briancherne.github.io/jquery-hoverIntent/) work the same way, and 120 ms
is about the 0.1 s that still feels instant. So a pointer on its way to a label crosses other nodes
without lighting them, bringing their labels in front or opening their tooltips: nothing it passes
changes the picture. Leaving the hovered node puts it out at once.

The node is picked again after every frame in which the layout or the camera moved, since nodes
move under a still pointer. A still pointer keeps its node while the node stays within
`stillReach` (20 px) of it or the pointer is on its label, so it doesn't hop between neighbours.
`holdStill: true` pins the hovered node (it changes the physics, so it is off). API: `get()`.

### drag

`view.use(dragNodes, {pinOnDrop})`: moves nodes. The node is pinned while it moves and goes back
to the layout when dropped (`pinOnDrop: true` leaves it pinned; a node that was pinned stays
pinned). Dragging a selected node moves the whole selection. Escape puts the nodes back.

One rule for a mouse, a pen and a finger: a press on a node takes it, a press anywhere else moves
the camera. On a node means on its dot as drawn, on its label, or within the pointer's reach of the
dot (see [Picking](#picking)). Where several nodes are within reach the nearest takes the press,
and a mouse or pen takes the node it lit. The node lifts (`DRAGGED`: drawn larger, with a ring,
its label in front) the moment the press lands, so a finger sees what it holds before it moves,
and the hover cursor (`grab`) says it before a mouse presses. A press that lifts without moving is
a tap. To pan where nodes crowd, zoom in, use two fingers, or a right or middle drag.

The node keeps its offset from the pointer, and stays under it while the camera moves (keys,
inertia). A second finger pinches: the node stays where it is in the drawing, still held, and when
the second finger lifts, the first drags it on (see [Input](#input)). In 3D it moves on the plane
through it that faces the camera. It works with the layout on the CPU or on WebGPU (through
`setNodePosition()`), running or paused. API: `get()` (the nodes being dragged).

### select

`view.use(selectNodes, {box, copy})`: a tap selects a node. Shift adds, and Cmd or Ctrl toggles. A tap on
the background or Escape clears. A long press of a finger or pen on the background, then a drag, draws a box that
selects the nodes whose disc touches it (a ring shows when the long press takes). Shift-drag
draws one right away. With Shift, Cmd or Ctrl held the box adds to the selection. Fires `select`
before a change is kept. Cmd+C or Ctrl+C (any copy, the Edit menu's too) copies the selected
nodes as text when no text on the page is selected and no field has the keys: their labels, one
a line, or what `copy: nodes => text` returns (`copy: false` leaves copying to the page). It
fires `copy` (`{nodes, text}`) and says what it copied through the live region. API: `get()`,
`set(nodesOrIds)`, `clear()`, `has(nodeOrId)`.

### inspect

`view.use(inspectNodes, {content, hover, tap, delay, style, className})`: a tooltip with the node's id,
its number of links and the fields of `node.data` (`describeNode()`). Hovering a node (see hover)
shows it `delay` (280) ms later, about Windows' 400 ms
[hover time](https://learn.microsoft.com/en-us/windows/win32/api/winuser/ns-winuser-trackmouseevent)
from when the pointer stopped, since a card covers more than a label (once a card is open, the
next one opens at once). It stays while the pointer is on the node or on the tooltip, beside the
node but never over its label. A tap (mouse, pen or finger) keeps it open
until a tap elsewhere or Escape. It follows its node as the layout and the camera move, beside the
node (past the side of a node that is large on the screen) and inside the canvas. The wheel over it zooms the drawing, as it would without the tooltip,
unless the tooltip has more to scroll. `content(node)` returns text (never parsed as HTML), an element, or
null. Hover tooltips need the hover module. API: `show(node)`, `hide()`, `get()`.

### navigate

`view.use(navigateNodes, {pinOnDrop, help, announce, label})`: keyboard and screen-reader access. The
canvas is one tab stop (`role="application"`, described as a graph with its size, or by `label`), and Tab always
leaves it.

| Key | Does |
|---|---|
| Enter | focuses the selected node, the hovered one, or the labelled node nearest the middle of what shows; on a focused node it is a tap: it selects (Shift adds, Cmd/Ctrl toggles) and keeps the tooltip open |
| Arrows | move focus to the nearest node in that direction; with no node focused they move the camera |
| `]` and `[` | next and previous neighbour of the node the walk started from, strongest link first |
| Space | walks into the focused node: its neighbours are next |
| Backspace | back to where the walk came from |
| Shift+arrows | move the focused node 10 px a step (Alt: 1 px); releasing Shift drops it, as a drag ends |
| Escape | ends a move, then (after the tooltip and the selection) leaves the nodes |
| `?` | lists the keys |

A polite live region says where focus went: the label, the number of links, whether the node is
selected or pinned, and its place among the neighbours being walked ("Neighbour 2 of 10 of
Grantaire, link weight 3"). The camera keeps the focused node in view, and the tooltip follows
focus. The focus ring (`FOCUSED`) shows only while the canvas has keyboard focus, and the keys
act only while it shows: a click on a node moves the keyboard's place there, so Enter continues
from it, while the arrows still move the camera. Fires `focus` ({node, previous, reason}). A
move fires `dragstart`, `drag` and `dragend` with `pointerType: 'keyboard'`. API: `focus(node)`,
`get()`, `clear()`, `announce(text)`.

### search

`view.use(searchNodes, {limit, key, placeholder, label, text, detail, style})`: `/` on the canvas opens a
search box (an ARIA combobox, named `label` for screen readers). Typing lists the best matches: a
node that is named exactly so, then labels that start with the text, then labels with a word that
does, then labels that contain it, then ids, and nodes with more links first. Case, accents and
punctuation don't count: "caro kann" finds "Caro-Kann", "grunfeld" finds "Grünfeld". `text(node)`
gives more of a node to look in, after its label (a string or several: a description, the moves
of a chess opening; a node comes first when one of them is exactly what was typed), and
`detail(node, query)` what a match shows beside its label in place of its number of links (the
part of `text` that matched, say: a table found by a column's name shows the column). `style` is
CSS for the box after the theme's, for a page whose look differs. A label that
doesn't fit its row wraps, since names often differ at their ends, and the detail then goes under
it. The list shows `limit` matches (8) and scrolls when they don't fit. How many matched is
shown under the list when some are left out or none matched, and is otherwise for screen readers
only. Up and Down choose, Enter
or a click goes to the node: it is tapped (so selected, with the select module), and with
navigate it gets keyboard focus too. The camera brings it into view. With fit, listen to `search`
and call `fit.zoomTo(e.node)` to bring it close (the demo does). The box goes where the canvas
shows, and again after the window resizes. On a touch screen (the main pointer is coarse) it is
as wide as the screen allows, its rows are 44 pixels high and its text 16 pixels (iOS zooms the
page into a field with smaller text), and the list ends above a soft keyboard. Escape gives the
keys back to the canvas. A query scans every node: about 2.4 ms at 100k nodes (18 ms at 1M),
after an index built in about 60 ms when the box first opens. Fires `search` ({node, query}).
API: `open(text, under)` (`under`: an element, such as the page's own Find button, that the box opens
below), `close()`, `find(text)`.

### fit

`view.use(fitLayout, options)`: the camera keeps the whole drawing in view, inside the part of the
canvas that nothing covers (see [What the user sees](#what-the-user-sees)), until the user moves
it.

* The bulk of the drawing is framed, so a few far pieces don't shrink the rest to a dot.
* With labels on, the outermost nodes get room for their labels.
* A 3D layout seen from straight above is tilted once, so its depth shows.
* While the fit follows, a new layout is fitted at once.
* A settled 2D drawing turns to the long side of the screen. It doesn't turn while the visitor
  points at a node (a resting pointer, a focus or a selection), or while nodes are
  [boxes](#boxes), which stay level.
* A free area that is too small, such as the strip above a soft keyboard, doesn't move the
  camera. Neither does a free area that grows a little without making the drawing bigger (a line
  of a phone's panel folding away), so the labels stay where they are.
* While a node is dragged the camera holds still, so the drawing doesn't shrink under the hand
  that moves it. It catches up when the node is let go. When the layout had settled before the
  node was taken, the drag is the visitor arranging the drawing by hand: the fit stops following,
  as after a pan, and the camera stays where it is.
* When the user prefers reduced motion, the camera snaps instead of gliding.

Options, with their defaults:

* `padding` (24): pixels between the drawing and the edges of what shows.
* `labelRoom` (`{x: 60, y: 12}`): more pixels at the sides, and at the top and bottom, while
  labels are on.
* `maxScale` (12): the closest the fit comes, in pixels per layout unit, so a graph of a few
  nodes isn't blown up.
* `leastScale` (0: none): the farthest the fit goes, in pixels per layout unit, or a function
  that gives it. A drawing that would show smaller is framed at its middle at this zoom, and the
  rest is a pan away: three tables side by side on a phone open at a size their rows read at,
  where fitting them whole made their texts fade out. markNodes' `readableScale()` gives it.
  Leave it out for a large graph, whose overview is what the fit is for.
* `focus` (null): where a drawing that `leastScale` keeps larger than the frame is framed, instead
  of its middle: a node's id, `[x, y]`, or a function that gives one. The frame shows it as near
  its middle as the drawing's edges allow, so no part of the screen past them is empty: a tree of
  dependencies opens with its package at the top. (Only while the camera looks straight down
  without a roll.)
* `ease` (0.08): the share of the way to the target the camera goes each frame when it moves in.
  Moving out is immediate, so the drawing is never cut off.
* `bulk` (0.01) and `bulkSlack` (2): frame the box that leaves out `bulk` of the nodes at each
  end of each axis, unless the box of all nodes is at most `bulkSlack` times larger. A branch
  that reaches out stays in the frame, and pieces thrown far away don't.
* `tilt` (`{theta: 0.6, phi: 0.5}`): how the camera leans the first time it fits a 3D layout,
  in radians from straight above and around the vertical axis. `null` keeps it as it is.
* `orient` (1.25) and `orientTime` (400 ms): a settled 2D drawing turns to the long side of what
  shows when that makes it at least this much larger by area. `false` never turns. While nodes
  are boxes the view stays level, so their names read level: turn the layout itself with
  [`sizes.turn()`](../sizes#usage) instead.
* `minRoom` (120): pixels the free area needs each way before the fit moves into it.
* `key` (`'0'`): the key on the canvas that fits again. `null`: none.
* `follow` (true): whether the fit follows the drawing from the start.

The fit module has these methods:

* `fit()`: back to the whole drawing, following it again. The `key` does the same.
* `follow(on)`, `following()`, and `on(fn)`, which calls `fn(following)` when that changes.
* `zoomTo(node, {linkPixels, nodePixels, exact, enough, duration})`: bring a node close, so its
  links are about `linkPixels` (40) long. With `nodePixels` the node itself is that many pixels
  wide, for nodes that hold something to read. It only comes closer, unless `exact` is set: then
  it also moves out from a node that shows larger, so going from node to node shows each at the
  same size. With `enough`, say 0.6, a node that already shows whole at that share of the size
  asked for stays where it is, and the call returns false. This is for a node the user has just
  pointed at.

`fit()` and `zoomTo()` measure what shows of the canvas anew, so they see a panel that the app
opened just before the call.

The glide of `zoomTo()` is straight to a node that is near. To one that is screens away the
camera moves out until both places show, goes across and comes in (`flight.js`, the path of van
Wijk and Nuij), so the visitor sees where the new place is from the old one and not a streak.
`duration` (450 ms) is the time of a glide no longer than a screen and a half. A longer one
takes longer in proportion, up to three times. The glide ends where it is as soon as the user
moves the camera: a pan, a pinch or the wheel wins.

### Writing a module

A module is an object with `attach(ctx, options)`, which returns the module's API (or nothing).
`view.use()` returns that API with a `dispose()` that also removes everything registered through
`ctx`:

``` js
const pinOnDoubleTap = {
  name: 'pin',
  attach(ctx) {
    ctx.input.add({
      priority: 10,
      doubletap(e) {
        if (!e.node) return false;
        ctx.layout.pinNode(e.node, !ctx.layout.isNodePinned(e.node));
        return true; // the camera doesn't zoom
      }
    });
  }
};
view.use(pinOnDoubleTap);
```

`ctx` has `view`, `scene`, `graph`, `layout`, `flags`, `pick()`, `nodesInRect()`, `toScreen()`,
`fromScreen(x, y, through)`, `screenPositions()` (every node on the canvas, one pass), `labelOf()`,
`reveal()`, `visibleArea()`, `emit(name, fields)`, `on(name, fn)`, `onFrame(fn)` (runs inside every frame, before
flags go to the GPU), `onCamera(fn)`, `setCursor(value, priority)`, `provide(name, api)` and
`get(name)` (APIs modules share: navigate provides `focus` and `announce`), `gl` and `instancing`,
`addLayer({order, draw(frame), dispose()})` (draw after the nodes, as labels do; `frame` has the
positions texture, `nodes` (the view's buffers of rows, shapes and rooms), `mvp`, `drawContext`,
`style` and `time`), `animate()` (ask for the next frame
too, while a fade runs), and `input`:

* `input.add(handler)`: a handler is an object with any of `priority` (lower is asked first),
  `press(p)` (claim this pointer? it must not change anything: it is also asked for the cursor),
  `down`, `dragstart` (return false to pass the pointer on), `drag`, `dragend`, `up`, `cancel`,
  `longpress` (return true to take the pointer), `tap`, `doubletap`, `contextmenu`, `twofingertap`
  (return true to stop the others), `hover(point)`, `wheel`, `key`, `keyup`, `blur`, and `cursor`.
* `input.cancel(pointerId)`, `input.dragging()`, `input.busy()`, `input.hoverPoint()`.
* `input.tap(node, fields)`: a tap that comes from somewhere else than a pointer (navigate's
  Enter): the app and every module see it as a tap.

A pointer `p` has `id`, `pointerType`, `button`, `x`, `y` (now), `downX`, `downY`, `clientX`,
`clientY`, the modifier keys, `hit` and `node` (picked at the press, once, when first asked) and
`event`.

## Pictures without WebGL

`picture/` draws one still frame of a graph as SVG. It needs no WebGL, no w-gl and no page, so it
runs in Node: for a figure in a paper or a slide, a thumbnail made on a server, or a page whose
browser has no WebGL.

``` js
import {toSVG} from 'ngraph.forcelayout/modules/view/picture/index.js';

for (let i = 0; i < 300; ++i) layout.step();
let svg = toSVG(graph, layout, {
  width: 1200, height: 800,
  style: {colorBy: 'team', background: '#ffffff'},   // the style module's options
  labels: true                                        // or the labels module's options
});
```

The picture follows the view's rules, so it looks like the view's drawing: colors, node sizes
and link opacity as the [style module](#style) sets them (light and dark), nodes that give way
where they crowd, and [labels](#labels) ranked by importance and placed beside their nodes
without overlap. Nodes that are [boxes](#boxes) are rectangles with their names in them, and the
frame holds them. It has no highlights and no fog, and links add up where they cross, as on the
canvas (each is its own path).

`layout` is anything with `getNodePosition(id)`, or a function `node => {x, y, z}`.

| Option | Default | |
|---|---|---|
| `width`, `height` | 1200, 800 | The picture's size in pixels |
| `fit` | `true` | The whole drawing, scaled to the picture with `padding` (24) pixels around it. `false`: as `project` puts it; what falls outside is left out |
| `project` | from above | `(x, y, z) => {x, y, scale}` or null: where a point of the layout is in the picture, and how many pixels a unit is there. With a view, its camera: `(x, y, z) => view.toScreen(x, y, z)` |
| `style` | `{}` | Options of the style module: `colorBy`, `palette`, `linkColors`, `color`, `background`, `unit`, `ink`, `alpha`, `crossLinks`, `minSize`, `room`, `linkWidth` |
| `nodeColor`, `linkColor`, `nodeSize` | the style's | `0xRRGGBBAA` or a function of the node or link; `nodeSize` is a diameter in layout units or `[width, height]` for a [box](#boxes), or `node => one of these`, as in the view |
| `nodeShape` | | The shape of each node, a name or `node => name`, as in the [view](#shapes) |
| `nodeCorner` | 0.25 | How round a box's corners are, as in the view |
| `linkArrow`, `linkArrowSize` | none, 9 | Which end of a link has an [arrow head](#arrows), and a head's length, as in the view |
| `linkWidth`, `linkDash`, `linkGap` | the style's, none, 0 | As in the view ([Links](#links)); a scene unit is as many pixels as it is in the link's middle |
| `linkPath` | null | How links bend, as in the view ([Curves](#curves)); the SVG draws a link that bends as a cubic, and an elbow or a route as lines and corners. A route leaves its nodes' borders toward its first and last points (a picture has no named ends) |
| `names` | `true` | The names in the boxes, as the [names module](#names) writes them, or its options (`text`, `font`, `weight`, `pad`, `line`, `dark`, `light`). `false`: boxes without names |
| `background` | the style's | `false`: a see-through picture (colors still suit the style's background) |
| `labels` | `false` | `true`, or options of the labels module: `importance`, `max`, `tiers`, `text`, `font`, `padding`, `spacing`, `gap`, `haloWidth`, `maxLength` |
| `nodeLabel` | label, name or id | `node => text` |
| `measure` | an estimate | `(text, font) => width` in pixels. Node has no fonts to ask, so label widths are estimated (a little wide); a page can measure with a canvas for a tighter fit |
| `title`, `precision` | none, 1 | The SVG's `<title>`, and the decimals of its coordinates |

Without a page, colors are `#rrggbb` or `#rgb` (names such as `'white'` need a browser to parse).

`createPicture(graph, layout, options)` returns what `toSVG` draws, in pixels, for another
drawer (a 2D canvas, a PDF): `{width, height, background, theme, linkWidth, font, links: [{x1,
y1, x2, y2, color, opacity, link, heads, width, dash, curve}], nodes: [{x, y, radius, color, opacity, node}], labels: [{x,
y, anchor, text, size, weight, color, halo, haloOpacity, haloWidth, node, box}]}`.
`pictureToSVG(picture, {precision, title})` writes it (`precision`: decimals of coordinates, 1).

A 74,000-node graph takes about 0.2 s and 5.5 MB of SVG. Most of that is one path per link.

## How it stays fast

The view is built so that drawing stays cheap at hundreds of thousands of nodes:

* **Positions are a texture.** Each frame copies the first three axes of the layout's
  `simulator.store.pos` into a float texture in one loop, and uploads it once. Nodes and links
  read their positions there, so a link is just the two rows it joins, and the CPU never touches
  it after it is built.
* **Frames are drawn only when something changed:** a layout step (its `'step'` event, also fired
  once per readback when the layout runs on WebGPU), a camera move, or a method such as
  `invalidate()`. A paused layout costs nothing.
* **Colors and sizes are read once**, when the view builds its buffers, not on every frame.
* **Edges are smoothed in the shaders, not by multisampling.** Links fade over half a pixel on
  each side, and nodes fade at their round edge (in 3D in two passes, so an edge never hides a node
  behind it). This is why the [usage](#usage) example creates the scene with `antialias: false`.
  With multisampling, every blended link fragment is written to every sample. On a 100k-node graph at pixel ratio 2, that made a frame about 2.5
  times slower and looked no better.

Node `i` of the drawing is body `i` of the layout (row `i` of `simulator.store`). When the graph
changes, the view drops removed rows (`simulator.applyEdits()`) and rebuilds at the next frame;
it also rebuilds on the simulator's `'topology'` event.

## Requirements

WebGL 1 with `ANGLE_instanced_arrays`, `OES_texture_float` and texture reads in vertex shaders
(all common). Smooth node edges also use `OES_standard_derivatives`, and without it they are
hard. `createView()` throws an Error that names what is missing. The view draws up to 2048 × the
maximum texture size nodes (16M on most GPUs).

`w-gl` is a peer dependency: the view adds itself to your scene as a w-gl element, so both must
use the same copy of w-gl (the demo's `vite.config.js` dedupes it).

## Not done yet

Names on more than one line and shaped text (Arabic, Devanagari) in boxes, links that loop back
to their node, links routed around nodes, shapes of your own at run time, an icon beside a name
in one box, an image that fills its node (cut by the node's outline), icons in pictures, a shape
that turns with the view, group (cluster) labels over the node labels, zoom ranges fixed once the layout settles (so
zooming in never removes a label), picking links, cooperative gestures
for graphs embedded in a scrolling page, and a 2D canvas drawer for pictures (the fallback where
WebGL is missing; `createPicture()` already gives it what to draw).
