# ngraph.forcelayout.routes

Routes links in right angles around the nodes, such as foreign keys between the columns of a
schema's tables, or the links of any graph the view draws. A link leaves its end straight out
of a side of its node, runs in right angles around the other nodes, and comes straight into the
end it points at. An end may be a row of a box (a named end, on a side the row allows), or the
node itself: then the router chooses where on the node's outline the link meets it, on any of
its four sides. Every shape the view draws is in the way by its own outline, so the corners of
a disc's box are open room. Lines do not lie on top of each other, and they cross at right
angles. The links that point at one end with the same end marks join one line on the way to it,
with a dot where each joins. When a node moves, the links are routed again, starting from where
they were, so the links the move did not touch stay put.

``` js
import createView, {markNodes, dragNodes} from 'ngraph.forcelayout.view';
import {routeLinks} from 'ngraph.forcelayout.routes';

let view = createView(scene, {graph, layout, linkEnd: (link, side) => link.data[side]});
view.use(markNodes, {marks});   // each row has an end on its left and right sides
view.use(dragNodes);
view.use(routeLinks, {kind: link => (link.data.optional ? 'optional' : 'required')});
```

The [schema page](../../demo/schema.html) draws Sakila this way. Any graph routes with no more
than this:

``` js
let view = createView(scene, {graph, layout, nodeShape: 'disc'});
view.use(routeLinks);           // links meet the discs wherever the router finds best
```

## With the view: `routeLinks`

A view module. It reads the nodes as the view draws them (their boxes, shapes and corners), and
where each link ends from the view's `linkEnd` and the [marks](../view#where-links-end) of its
nodes. It gives each link its route with the view's `linkPath: {through: points, corners:
radii}`, so the GPU draws the lines, the marks on the links follow them, and pictures (SVG)
draw them too.

* **What is routed.** Every link whose two nodes are on the scene (a node with a size): links
  between boxes or dots, with named ends or none, links from a node back to itself (a loop goes
  out by one side and comes back by another), and several links between one pair (each its own
  line). Every node is in the way by the outline it is drawn with, a dot by its shape in the
  square around it. Links the router could not route are drawn as `otherwise` says.
* **Named ends.** A link end that names an end shape of its node (`linkEnd`) leaves the side
  that shape faces, straight out, at the shape's place: a shape on a box's left or right side
  is a row as a schema has it, one on its top or bottom is the same turned a quarter. A shape
  that faces aslant takes the side nearest its way (a level one between two evenly); one that
  faces no way, the side it is on. An end with shapes on several sides (a row's port on its
  left and on its right) may leave by any of them.
* **Free ends.** A link end with no end shape ends wherever on its node's outline the router
  finds best, on any of the four sides, within the part of the outline that faces that way. The
  links that leave one side are spread along it, about its middle, and a line comes into the
  outline level or upright. The view meets the outline where the line comes in (its end rule
  for routes, see the view's README), so the line touches a disc's curve, not its box.
* **Where an end may be.** An end shape that is a line along the side (a `rect` of width 0, as
  tall as the band a link may leave in) lets the router move a link's end off the row's middle
  by up to half its height, to keep lines apart. The view meets it there with a straight stub.
* **Trunks.** Links into one end (a row, or a node's free end) join one line when `kind` gives
  them the same kind.
* **When it routes.** After it is attached, and whenever the nodes move or change (a drag, a
  layout step, new sizes). It routes at most a third of the time: after a routing that took t
  ms, the next waits 2t. Nothing is routed when no box and no end moved.
* **Large graphs.** Routing takes time that grows faster than the graph (see Costs). A routing
  while the nodes may move, the first one too (a layout may have just begun, its nodes on top of
  each other), is given up past 30 ms. A routing slower than that is not repeated while the
  nodes keep moving: it waits until they have kept still for twice its time, or a drag ends, and
  meanwhile the links whose nodes moved are drawn as `otherwise`. A graph of more than `most` links (150) is not routed at all: its first
  routing alone would hold the page for a quarter of a second or more.

Options:

- `kind`: `link => string`. Links into one row join one line only when their kinds are the same,
  that is when their marks at that row look alike. Default: all the same.
- `otherwise`: the `linkPath` of links that are not routed (null: straight).
- `dot`: the radius of the dots where links join (0.3 scene units; 0: none). A dot has the color
  of its links.
- `most`: the most links it routes (150). A graph with more is drawn as `otherwise`.
- `patterns`: an experiment, off by default (see [Patterns first](#patterns-first-an-experiment)).
  A link that a straight line, an L or a Z fits takes it without a search, and `most` counts
  only the links searched. While the nodes move only patterns are routed; once they have kept
  still for 150 ms the search goes on in slices of 30 ms, a frame apart, so the page never
  waits for it.

Events: `'routes'` (`{ms, routed, junctions, skipped}`) after each routing; `skipped` counts
the links left as `otherwise` because there are more than `most`. With `patterns` it also has
`patterns` and `searched` (how many links each way routed), `waiting` (links the search has not
reached yet; `late` is then true and the search goes on), and `patternMs`, `searchMs` and
`nudgeMs` (the time of each step; `searchMs` over all the `slices` since the search last
finished).

API: `route()` routes now, `through(link)` gives the link's points (null: not routed),
`junctions()` the dots (`[{x, y, links}]`, y up as in the view), `dispose()` (the links are drawn
as they were before the module came: their `linkPath` and `linkCorner` are put back).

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

The same scene takes nodes of any shape and ends on any side:

``` js
route({
  tables: [
    {id: 'a', x: 0, y: 0, width: 4, height: 4, shape: 'disc', rows: []},
    {id: 'b', x: 12, y: 8, width: 8, height: 4, shape: 'box', corner: 0.5,
     rows: [{name: 'in', x: 11, sides: ['top']}]}
  ],
  links: [
    {id: 'free', from: {table: 'a'}, to: {table: 'b', row: 'in'}},
    {id: 'loop', from: {table: 'a'}, to: {table: 'a'}}
  ]
});
```

- A table's `shape` is one of the view's: `disc`, `pill`, `box`, `rect`, `ellipse`, `diamond`,
  `hexagon`, `triangle` (the default is `rect`, the table a schema has). `corner` is the radius
  of a box's corners in scene units; a disc's and a pill's are half the shorter side, and the
  other shapes have none. A table with a shape the view does not have is left out.
- A row's `sides` are the sides a link may leave it by: `left`, `right`, `top`, `bottom`
  (default `['left', 'right']`). A row on the left or right has a `y`, one on the top or bottom
  an `x` (one on both has both).
- A link end with no `row` is a free end: it ends wherever on its table's outline the router
  finds best. `side` (a side's name, or a list) narrows the sides an end may use. A link from a
  table to itself is a loop.

The result:

- `lines[link.id]`: `[[x, y], [x, y, r], ..., [x, y]]`: the two ends (on the tables' outlines)
  and each corner with its radius (0 at a join, where the corner is sharp). The first and the
  last piece are level or upright, straight out of the side the end is on.
- `routes[link.id]`: the same as SVG path commands (M, L, Q).
- `junctions`: `[{x, y, links}]`, where links join a line they share, and which links meet there.
- `radius`: the radius corners ask for (0.6).
- `unrouted`: the ids of links the router found no route for. They still have a plain S-curve
  in `lines` and `routes`; `routeLinks` draws them as `otherwise`.

`createRouter()` gives a router that keeps its grid between calls (one per drawing). Pass the
last result as `previous` while a table is dragged: the links the move cannot have touched keep
their routes, and the others prefer theirs. Without `previous` the result depends only on the
scene, not on the order of its tables and links. The result keeps what `previous` needs in a
property JSON leaves out, so a result sent to a worker and back loses it. With `deadline` (a time
as `performance.now()` gives it) a routing that runs past it is given up, and the call returns
null: a page whose nodes may still move routes only what it can afford to. With `patterns: true`
(and `most`) the router routes [patterns first](#patterns-first-an-experiment): past the deadline
it returns what it has, with `late` set, and a call with that result as `previous` goes on where
it stopped.

## How it works

As a chip router routes wires. A grid of pitch 0.6 (a third of a row) is laid over the drawing,
with two layers: level runs on one, upright runs on the other, so two lines can never lie on top
of each other unseen, and every crossing is a right angle. Tables are blockages by their
outlines, row ends are pins (a free end is a pin on every track of each side), end marks and
dots are kept clear, and all keys that point at one row with the same marks are one net, routed
as a tree. Every rule of a good drawing is a price on a step of the grid.
The nets negotiate for the gaps between tables (PathFinder): crowded cells get dearer until no
cell is shared. Pairs of links that still cross twice are rerouted together. Last, every run
moves into the middle of the room around it without changing what crosses what. See
[router/IDEA.md](router/IDEA.md) for the rules, the prices and why.

## Costs

* **Time.** Sakila (15 tables, 22 keys) routes in about 10 ms from scratch in Chrome on the
  schema page (the same as before nodes of any shape), and in 2 to 3 ms during a drag. Scenes
  of tables piled on each other took up to 146 ms (90th percentile) in tests. Plain graphs
  (discs laid out by the force layout, 1.5 links a node) take longer, as a free end has many
  ways in and the lines are many:

  | nodes | links | from scratch | again, nothing moved |
  | --- | --- | --- | --- |
  | 20 | 26 | 26 ms | 4 ms |
  | 50 | 72 | 84 ms | 12 ms |
  | 100 | 149 | 258 ms | 75 ms |
  | 200 | 299 | 842 ms | 366 ms |

  Hence the rules for large graphs above: a slow routing waits for the nodes to keep still,
  and more than 150 links are not routed.
* **Size.** 21 kB minified and gzipped (23 kB with `routeLinks`), with the outlines of the
  view's shapes it reads; 16 kB (18 kB) for boxes alone, before.

## Straight links that bend: `bendLinks` (an experiment)

Right angles suit small diagrams. On a larger graph straight links are easier to follow, except
where one passes under a node: it then reads as two links that end there. `bendLinks`
(`bends.js`) keeps links straight and bends only those:

``` js
import {bendLinks} from 'ngraph.forcelayout.routes';
view.use(bendLinks);
```

A blocked link takes the shortest way around, like a string pulled tight between its nodes, and
links that turn at one corner are spread apart there. The way is looked for only among the nodes
the link meets, so the work grows with the blocked links, not with the graph. A link stays
straight, under the node, where the way around has more than three turns or is half as long
again as the link, or where nodes overlap. Loops and links with named ends are not touched.

The demo's graphs with sized nodes, in Chrome on a laptop:

| graph | links | bent | time | under nodes, straight → bent | crossings, straight → bent |
| --- | --- | --- | --- | --- | --- |
| ALARM | 46 | 2 | 1 ms | 2 → 0 | 4 → 6 |
| London Underground | 312 | 9 | 1 ms | 9 → 0 | 7 → 12 |
| Countries | 331 | 46 | 1 ms | 45 → 4 | 65 → 126 |
| Miserables | 254 | 109 | 5 ms | 126 → 24 | 479 → 846 |
| Mammals | 1,165 | 251 | 11 ms | 262 → 29 | 32 → 167 |

Some of the crossings it adds were there before, hidden under the nodes.

Event: `'routes'` (`{ms, bent, left, links}`; `left`: links still under a node). API:
`through(link)` (the points it turns at, null: straight), `dispose()`. Without the view,
`findBends(nodes, links)` gives `{bends, left, radius}`.

## Patterns first (an experiment)

Most links of a drawing laid out by forces need no search. On the demo's graphs with sized
nodes, 97% of London Underground's 312 links, 90% of Countries' and 83% of Mammals' already
have a straight line, an L or a Z that keeps clear of every other node. Chip routers try such
shapes before their maze search (pattern routing), and `patterns` does the same
(`router/patterns.js`):

1. Each link tries a straight line where its nodes face each other (slid along where they do past
   a node in the way), else an L that leaves by the
   long way first, else a Z through the gap between them. A try is a look into a grid of the
   nodes, so it costs about the same for every link, whatever the size of the graph.
2. The links no shape fits are searched, each on its own, with only the nodes along its two Ls.
   A link whose nodes have not moved since the last routing keeps its line.
3. Lines that share a track, or run nearly on one (links that leave a node by the same side, or come into one) are
   ordered by where they turn off it, so they do not cross there, and spread across it, as
   libavoid nudges them. Lines into one node on one track stay one line, with a dot where each
   joins it.

Plain graphs, as in the table above, in Node:

| nodes | links | the search alone | patterns first | by patterns |
| --- | --- | --- | --- | --- |
| 100 | 149 | 331 ms | 6 ms | 140 |
| 200 | 299 | 1,167 ms | 30 ms | 259 |
| 500 | 749 | | 316 ms | 471 |
| 1,000 | 1,499 | | 1.6 s | 577 |

The demo's graphs with sized nodes, in Chrome on a laptop. With patterns the search's time is
spread over slices of about 30 ms, so the page never stopped for more than 71 ms; the search
alone holds it for the whole time:

| graph | links | the search alone | patterns first: by patterns, searched (time, slices) |
| --- | --- | --- | --- |
| ALARM | 46 | 226 ms | 45, 1 (23 ms, 1) |
| London Underground | 312 | 992 ms | 310, 2 (44 ms, 2) |
| Countries | 331 | 1.7 s | 309, 22 (174 ms, 6) |
| Miserables | 254 | 6.3 s | 164, 90 (892 ms, 30) |
| Mammals | 1,165 | not routed | 989, 176 (2.3 s, 72) |

The patterns took 1 ms on each of them.

What it gives up: the search keeps lines one cell apart everywhere and negotiates for narrow
gaps; patterns and lines searched one at a time are kept apart only where they share a track.
On Countries 170 lines cross where the search alone has 144, and on Miserables 1,086 against
1,269 (straight links: 65 and 479).

## What it does not do yet

* Routing in a worker, so a large graph is routed without holding the page.
* Nodes that overlap, or nearly touch, can leave a link with no route: a named end on a top or
  bottom right in front of a node that may end anywhere, or on it (16 of about 5000 routings of
  a link in random scenes crowded so that nodes overlap). Such a link is drawn as `otherwise`.
* A free end is placed about the middle of its side, which can move the line's first run off
  the track the router chose, up to a little into a small node beside it. In 8 plain graphs of
  100 nodes, 1 of 1192 lines cuts 0.14 into a disc of radius 0.5 this way.
* The router's lengths (the grid's pitch, the stub, the marks) are in scene units made for a
  schema's rows (1.8 high). A graph whose nodes are much smaller or larger than that routes on
  a grid too fine or too coarse for it.
* Tables closer than about 3.4 leave no room for both end marks of two keys that face each
  other: a mark then sits on a corner. The schema page keeps tables 3.6 apart.
* A kept route may drift by up to 0.06 between calls with `previous`, and a detour may stay
  after its reason has moved, until a call without `previous`.
* Dots are drawn in the color the links have, not the one they light up with on hover.
