# ngraph.forcelayout.sizes

This module gives the nodes of an `ngraph.forcelayout` layout a size. The layout sees a node as a
point. With this module a node is a disc or a box around its position (a name, an icon, a disc that grows with the
number of links), and the layout makes room for it:

1. A link is as long as the part of it that shows between its two nodes: the length of a spring
   is measured from border to border, along the link.
2. A larger node pushes the others harder, so that a layout of large nodes keeps the proportions
   that the same layout has with points.
3. Two nodes that overlap push each other apart, the harder the deeper they overlap. The push is
   soft: while the layout untangles, nodes can still pass through each other, and in a dense
   group, where many springs pull against it, nodes still overlap while the layout runs.
4. When the layout has settled, the nodes that still overlap are moved apart until none does.
   This is what makes a drawing free of overlaps.

## Usage

``` js
import createLayout from 'ngraph.forcelayout';
import addSizes from 'ngraph.forcelayout.sizes';

const layout = createLayout(graph);
const sizes = addSizes(layout, {
  // A number is the diameter of a disc, an array has the sides of a box (one per dimension),
  // and nothing is a point. It gets the node of the graph.
  size: node => [node.data.width, node.data.height],
  margin: 2
});

while (!layout.step());
// No two nodes are closer than the margin now.
sizes.overlaps(); // 0
```

Sizes are in layout units, the units of `springLength`, and so are the positions. The spring
length is now the part of a link that shows: with names that are 80 wide and a `springLength` of
30, two linked names side by side are 110 apart. A box has its sides along the axes.

The module places nodes, but it draws nothing. [modules/view](../view) draws them at the same
sizes when it gets the same function: a number is a disc there too, and `[width, height]` is a
box, with the node's name in it if you add the view's names module. The view can draw any outline
in that room (`nodeShape`: a box, a pill, an ellipse, a diamond...), and the layout makes room
for the disc or the box around it.

``` js
import createView, {nameNodes, nameBox} from 'ngraph.forcelayout.view';

const size = node => nameBox(node.data.label, 4); // a box around the name, letters 4 units high
addSizes(layout, {size});
const view = createView(scene, {graph, layout, nodeSize: size});
view.use(nameNodes);
```

`addSizes(layout, options)` takes these options:

* `size(node)`: the size of a node, see above. It is read for every node when the module is
  added, when the graph changes, and when `refresh()` is called.
* `margin` (1): the room that any two nodes keep between them.
* `stiffness` (1): how hard two nodes that overlap push apart, in spring coefficients per unit
  of overlap. 0 leaves the push out. A push much stiffer than a spring makes nodes that touch
  several others shake, see below.
* `separate` (true): move the nodes that still overlap apart when the layout settles (on its
  `'stable'` event). With `false`, call `separate()` yourself.
* `spread` (true): when the module is added and the positions are closer together than the nodes
  can ever be with their sizes, spread them out about their center, until the nodes take at most
  half of the room. A layout of points that gets sizes starts from the right scale then.
* `springs`, `charge` (true): `false` leaves out the springs between borders (1 above), or the
  larger charges (2).
* `room(node)`: the box that no other node may cover, when that is more than the node's size:
  `[lowest x, lowest y, highest x, highest y]` from the node's position (in 3D
  `[x0, y0, z0, x1, y1, z1]`), or nothing for the node's size. A disc with its name under it
  has a room as wide as the name and as high as both, below the disc's middle. The springs still
  end at the border of the node's size, where the links end, and the push, `separate()` and
  `spread()` keep the rooms apart, along the line between the middles of the rooms. The view's
  `nodeMarks()` gives a node's room from the marks it is made of.
* `pairs` (`'auto'`): how the CPU finds the nodes that are close, for the push. The push is a
  pair formula either way, so another engine (WebGPU) runs it whatever this says, and the
  layout stays on that engine.
  * `'grid'`: the simulator's grid, with cells as large as the largest node.
  * `'levels'`: nodes are sorted into levels by their size, each level with a grid of its own.
    A small node next to a large one then costs a look into a few cells, not a walk over all
    small nodes around the large one. A node is pushed by 48 partners at most, so the cost
    stays bounded where nodes are on top of each other.
  * `'auto'`: the grid while no node is more than twice as large as another, the levels
    otherwise.

It returns an object with these methods:

* `separate({ maxSweeps })`: moves the nodes that overlap, or are closer than the margin, until
  none is. Returns `{sweeps, overlaps}`: how many times it went over the pairs, and how many
  pairs still overlap (0, unless `maxSweeps`, 1000 by default, was not enough, or two pinned
  nodes overlap). Pinned nodes stay where they are.
* `overlaps()`: the number of pairs that overlap or are closer than the margin.
* `refresh()`: reads the sizes of all nodes again, after they changed.
* `spread()`: see the option. Returns how many times farther apart the nodes are now.
* `turn(frame, { gain })`: turns the drawing about its middle to the angle at which it shows
  largest in a frame of that shape (`width / height`, or `[width, height]`), and separates the
  nodes again. A force layout has no up, so a drawing that settled wide stands up on a phone held
  upright. Only the positions turn: boxes and rooms stay level, so names still read, and a
  settled layout stays settled, because springs and repulsion don't change with a turn. It turns
  only when that shows the drawing at least `gain` (1.1) times larger, and not in 3D (the camera
  can turn there) or with pinned nodes. Returns the angle in radians. A layout whose links point
  one way ([flow](../flow)) doesn't need it: give the flow the screen's long side instead.

  ``` js
  while (!layout.step());
  sizes.turn([canvas.clientWidth, canvas.clientHeight]);
  ```
* `pack(frame, { gap })`: brings together the parts of the graph that no link joins (its
  connected components). A force layout pushes them apart without end, so the files of a code
  base whose folders don't import each other settle as islands a screen apart. Each part moves as
  a whole and keeps its shape. They go in rows, the tallest first, left to right and top to
  bottom, `gap` apart (the layout's spring length), in the row width that shows them largest in a
  frame of that shape (`width / height`, or `[width, height]`; 1 without it). Not in 3D or with
  pinned nodes. Returns the number of parts it packed, 0 when it moved nothing.

  ``` js
  while (!layout.step());
  sizes.turn([canvas.clientWidth, canvas.clientHeight]);
  sizes.pack([canvas.clientWidth, canvas.clientHeight]);
  ```
* `pairs()`: `'grid'` or `'levels'`, the form of the push now.
* `dispose()`: takes the module out of the layout.

## How it works

The springs, the charges and the push are formulas of the simulator:

* `sizeSprings` replaces `springs`. The stock spring is `pull = coefficient * (r - length)`. Here
  `r` is shortened by the way from each center to its border along the link. For a disc that is
  its radius, for a box `r` times the least, over the axes, of half a side divided by the
  distance along that axis.
* `sizeCharge` runs before `repulsion` and sets the column that the repulsion reads:
  `charge * ((unit + side) / unit)^1.5`, where `side` is the mean side of the node. A layout that
  is L times larger needs L^3 times the repulsion to keep its shape (springs grow with L, the push
  of two charges falls with L^2), so each of two charges gets L^1.5.
* `sizePush` pushes two nodes that overlap along the line between their centers, by
  `stiffness * springCoefficient` times how much farther apart the centers have to be in that
  direction. A disc next to a box counts as the box around it.

The module adds body columns `sizeHalf` (half of every side, D numbers), `sizeRound` (1 for a
disc), `sizeSide` and `sizeCharge`. With rooms it adds `roomHalf` (half of every side of the
room), `roomShift` (where the room's middle is from the node's position) and `roomRound` (1 when
the room is the node's disc), and the push is the same formula between the rooms.

`separate()` works in sweeps. Nodes that overlap, directly or through others, are a clump. A
clump of three or more grows about its center, along each axis by what its pairs need on
average: that keeps its arrangement, where pairs that are deep in each other and part all the
way would jump over their neighbors. A row of 500 boxes that each overlap three neighbors on both
sides has room after 5 sweeps, in the same order. Pairs that are left part by the shortest way,
half of it each. That leaves a long tail of pairs that overlap by very little (every move makes
another pair touch), so when no pair has to be more than 3% farther apart, the whole layout grows
by that, which makes no new overlaps and ends it.

## How small and how large a node can be

The module sets no limit of its own. A size is any finite number that is not negative, and
anything else throws. What limits sizes is how the layout moves nodes. The numbers below are
from a grid of 900 nodes and a random tree of 900 nodes on the CPU, with the default settings
(a spring length of 10), unless they say otherwise.

* **Small.** A size of 0, or no size, is a point that still keeps the margin. Discs of 0.000001
  lay out as points do.
* **Large against the spring length.** A node moves at most `timeStep * maxVelocity` units in a
  step (2 by default), so larger nodes need more steps: the grid settles in 1,701 steps with
  discs of 4, in 2,801 with discs of 40 and in 13,101 with discs of 400.
* **A drawing wider than about 100,000 units stops before it is laid out.** The layout counts
  as settled when its nodes move less than 0.2% of the drawing's width in 100 steps, and a node
  moves at most 200 units in 100 steps. With discs of 4,000 the grid is 256,000 wide, and the
  layout fires `'stable'` after 201 steps with the nodes where they started. Nothing warns
  about it. Sizes in the hundreds are safe on graphs of this size. Divide larger ones by a
  constant, and multiply the positions back.
* **One node much larger than the others.** It works, and it needs more steps: the grid with a
  corner node of 400 among nodes of 4 settles in 1,601 steps, with one of 4,000 in 3,801 and
  with one of 40,000 in 28,501, without overlaps. Sizes spread evenly between 1 and 1,000 on
  the tree settle in 8,301 steps without overlaps.
  * On the CPU a step costs the same whatever the largest node is (the levels): a tree of 20,000
    nodes runs 33 to 35 steps a second with a root of 4, of 400 or of 4,000.
  * On WebGPU the push runs over one grid with cells as large as the largest node, so one large
    node slows every step. The tree of 20,000 nodes runs 1,202 steps a second with a root of 4,
    943 with a root of 400 and 116 with a root of 4,000. A tree of 74,000 nodes runs 28 steps a
    second with a root of 400 and 13 with a root of 4,000, where the CPU does 7 (first 12
    seconds from random positions, Apple M4 Max).
* **Boxes far from square.** Boxes of 1,000 by 1 on the tree settle in 25,101 steps without
  overlaps.

## What it costs

Measured in 2D on the CPU, with the dual tree (`nbody: 'dualtree'`), on an Apple M4 Max:

| Graph | Sizes | A step with points | A step with sizes | Pairs that overlap | `separate()` at the end |
|---|---|---|---|---|---|
| Grid, 10,000 nodes | boxes by degree (one level) | 1.4 ms | 2.4 ms | 0 | nothing to do |
| Grid, 10,000 nodes | names, 13 to 47 wide and 7 high | 1.4 ms | 3.6 ms | 0 | nothing to do |
| 10,000 nodes with hubs | boxes by degree, 6 to 70 wide | 2.0 ms | 7.9 ms | 63,071 | 195 sweeps, 0.6 s |
| 10,000 nodes with hubs | names | 2.0 ms | 9.6 ms | 85,523 | 1,000 sweeps, 3.2 s, 4,723 pairs left |
| Grid, 100,000 nodes | names | 15 ms | 46 ms | 22,064 | 975 sweeps, 24 s |
| 100,000 nodes with hubs | boxes by degree | 22 ms | 81 ms | 541,968 | 237 sweeps, 8.2 s |

On WebGPU (`modules/gpu`) the whole step runs on the GPU, the push included. WordNet's 74,241
nouns, as discs that grow with their links, run 600 steps a second there (the demo's cap) and
settle in 17 s. The CPU does 33 steps a second on the same graph.

The graph with hubs has two links per new node, attached by the number of links (a few nodes
get hundreds). The layouts of 10,000 nodes were stopped after 1,500 steps and those of 100,000
after 400, before they settled, so `separate()` had more to do than it would at the end. The
push is most of the extra cost of a step, and it costs more the more pairs overlap: around the
hubs every node overlaps a dozen others while the layout runs.

## What does not work

* Nodes of a dense group overlap while the layout runs, and move apart only at the end. On a
  graph of 360 nodes in groups with 1,505 links, 466 pairs overlap when the layout settles, and
  `separate()` moves a node 1.4 spring lengths on average. Nothing that was tried against it
  held up:
  * A stiffer push. The integrator's step is as long as the springs allow, and a node in a
    crowd touches several others at once: with ten spring coefficients such nodes overshoot on
    every step. On that graph a node then moves 0.94 units per step for good, against 0.07 with
    the default and 0.04 without sizes, and about as many pairs overlap.
  * Springs that pull less by how deep their nodes overlap (the first version of this module had
    it, as `ease`). It left a quarter of the pairs on that graph, but one unit of overlap took
    most of the pull of all springs of a hub away: the neighbors flew out, the pull came back, and on Les
    Misérables the nodes moved 0.8 units per step without end. With the overlap averaged over
    a hundred steps nothing shakes and a quarter to a half of the pairs are left, but the layout
    drifts instead and takes up to four times the steps to settle. With an easing that only
    grows it settles, nearly free of overlaps, in a drawing three times as large (London
    Underground with names): what overlapped while the layout untangled stays eased.
  * Springs that get longer slowly while their nodes overlap. Nothing shakes, and the layout
    blows up instead (dozens of times the room on a mesh): the nodes cannot move apart as fast
    as the springs grow.
  * Springs of a node as long as the ring that its neighbors need to stand side by side: a tenth
    fewer overlaps on a graph with hubs, and a larger drawing that is no better.
  * Moving nodes that overlap apart on every step, as hard contact: nodes can no longer pass
    through each other while the layout untangles (four times the crossings on dense graphs).
    Doing it only between nodes that have slowed down, or only after the layout has settled, did
    not remove the overlaps of a dense group: one pass per step does not hold against its
    springs.
* `separate()` stops after 1,000 sweeps (`maxSweeps`), and that is not enough where very many
  wide boxes are on one spot: on 10,000 nodes with hubs and names as boxes it left 4,723 pairs
  of 85,523. `overlaps()` says what is left.
* Nothing keeps a link from running through a node that is not one of its two ends.
* Steps that run after the layout has settled pull the nodes back into each other: the nodes are
  moved apart once, when the layout fires `'stable'`, and the springs of a dense group are still
  shorter than its nodes need. Stop stepping when `layout.step()` returns true, as the loop above
  does, or call `separate()` again. A view that draws on the layout's steps has to draw once
  more after it (`view.invalidate()` in `modules/view`).

This module is part of the [ngraph.forcelayout](../..) repository. It is not on npm yet, and the
[modules page](../README.md#how-to-use-them-today) says how to use it today.
