# ngraph.forcelayout.routes

Routes the links between the rows of boxes, such as foreign keys between the columns of a
schema's tables. A link leaves its row straight out of the table's left or right side, runs in
right angles around the other tables, and comes straight into the row it points at. Lines do not
lie on top of each other, and they cross at right angles. The links that point at one row with
the same end marks join one line on the way to it, with a dot where each joins. When a table
moves, the links are routed again, starting from where they were, so the links the move did not
touch stay put.

``` js
import createView, {markNodes, dragNodes} from 'ngraph.forcelayout.view';
import {routeLinks} from 'ngraph.forcelayout.routes';

let view = createView(scene, {graph, layout, linkEnd: (link, side) => link.data[side]});
view.use(markNodes, {marks});   // each row has an end on its left and right sides
view.use(dragNodes);
view.use(routeLinks, {kind: link => (link.data.optional ? 'optional' : 'required')});
```

The [schema page](../../demo/schema.html) draws Sakila this way.

## With the view: `routeLinks`

A view module. It reads the nodes' boxes from the view, and where each link ends from the view's
`linkEnd` and the [marks](../view#where-links-end) of its nodes. It gives each link its route with
the view's `linkPath: {through: points, corners: radii}`, so the GPU draws the lines, the marks
on the links follow them, and pictures (SVG) draw them too.

* **What is routed.** A link whose two ends are named ends of nodes with boxes, where the end has
  a shape on the node's left or right side (facing left or right). Every node is in the way, a
  dot as the square around it. Other links are drawn as `otherwise` says.
* **Where an end may be.** An end shape that is a line along the side (a `rect` of width 0, as
  tall as the band a link may leave in) lets the router move a link's end off the row's middle
  by up to half its height, to keep lines apart. The view meets it there with a straight stub.
* **When it routes.** After it is attached, and whenever the nodes move or change (a drag, a
  layout step, new sizes). It routes at most a third of the time: after a routing that took t
  ms, the next waits 2t. Nothing is routed when no box and no end moved.

Options:

- `kind`: `link => string`. Links into one row join one line only when their kinds are the same,
  that is when their marks at that row look alike. Default: all the same.
- `otherwise`: the `linkPath` of links that are not routed (null: straight).
- `dot`: the radius of the dots where links join (0.3 scene units; 0: none). A dot has the color
  of its links.

Events: `'routes'` (`{ms, routed, junctions}`) after each routing.

API: `route()` routes now, `through(link)` gives the link's points (null: not routed),
`junctions()` the dots (`[{x, y, links}]`, y up as in the view), `dispose()`.

## Without the view: `route(scene, options)`

``` js
import {route, createRouter} from 'ngraph.forcelayout.routes';

let result = route({
  tables: [{id: 'film', x: 0, y: 0, width: 14, height: 20, rows: [{name: 'film_id', y: -7.2}]}, ...],
  links: [{id: 'a', from: {table: 'inventory', row: 'film_id'}, to: {table: 'film', row: 'film_id'}, kind: 'required'}, ...]
});
```

The scene's y runs down. A table is its middle, width and height; a row is its middle's y, and
may say how far off its middle a link may leave it (`band`; default 0.58). Tables and links that
are not valid are left out, and the router never throws.

The result:

- `lines[link.id]`: `[[x, y], [x, y, r], ..., [x, y]]`: the two ends (on the tables' sides) and
  each corner with its radius (0 at a join, where the corner is sharp).
- `routes[link.id]`: the same as SVG path commands (M, L, Q).
- `junctions`: `[{x, y, links}]`, where links join a line they share, and which links meet there.
- `radius`: the radius corners ask for (0.6).

`createRouter()` gives a router that keeps its grid between calls (one per drawing). Pass the
last result as `previous` while a table is dragged: the links the move cannot have touched keep
their routes, and the others prefer theirs. Without `previous` the result depends only on the
scene, not on the order of its tables and links. The result keeps what `previous` needs in a
property JSON leaves out, so a result sent to a worker and back loses it.

## How it works

As a chip router routes wires. A grid of pitch 0.6 (a third of a row) is laid over the drawing,
with two layers: level runs on one, upright runs on the other, so two lines can never lie on top
of each other unseen, and every crossing is a right angle. Tables are blockages, row ends are
pins, end marks and dots are kept clear, and all keys that point at one row with the same marks
are one net, routed as a tree. Every rule of a good drawing is a price on a step of the grid.
The nets negotiate for the gaps between tables (PathFinder): crowded cells get dearer until no
cell is shared. Pairs of links that still cross twice are rerouted together. Last, every run
moves into the middle of the room around it without changing what crosses what. See
[router/IDEA.md](router/IDEA.md) for the rules, the prices and why.

## Costs

* **Time.** Sakila (15 tables, 22 keys) routes in 6 to 7 ms in a browser, and again as fast
  during a drag. Scenes of tables piled on each other took up to 146 ms (90th percentile) in
  tests.
* **Size.** 16 kB minified and gzipped (18 kB with `routeLinks`).

## What it does not do yet

* Ends on the top or bottom of a box, and ends that are not rows of a box.
* Tables closer than about 3.4 leave no room for both end marks of two keys that face each
  other: a mark then sits on a corner. The schema page keeps tables 3.6 apart.
* A kept route may drift by up to 0.06 between calls with `previous`, and a detour may stay
  after its reason has moved, until a call without `previous`.
* Dots are drawn in the color the links have, not the one they light up with on hover.
