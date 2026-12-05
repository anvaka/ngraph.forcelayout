# ngraph.forcelayout.sizes

Nodes with a size, for `ngraph.forcelayout`. The layout sees a node as a point. With this module
a node is a disc or a box around its position (a name, an icon, a disc that grows with the
number of links), and the layout makes room for it:

1. A link is as long as the part of it that shows between its two nodes: the length of a spring
   is measured from border to border, along the link.
2. A larger node pushes the others harder, so that a layout of large nodes keeps the proportions
   that the same layout has with points.
3. Two nodes that overlap push each other apart, the harder the deeper they overlap. The push is
   soft: while the layout untangles, nodes can still pass through each other.
4. A spring that pulls two nodes together eases off when they are pressed into other nodes, so
   the many links of a hub or of a dense group do not pull more nodes next to each other than fit
   there.
5. When the layout has settled, the nodes that still overlap are moved apart until none does.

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

Options:

* `size(node)`: the size of a node, see above. It is read for every node when the module is
  added, when the graph changes, and when `refresh()` is called.
* `margin` (1): the room that any two nodes keep between them.
* `stiffness` (10): how hard two nodes that overlap push apart, in spring coefficients per unit
  of overlap. 0 leaves the push out. Much more than the default makes close nodes jitter: the
  integrator takes steps that are too long for a stiffer push.
* `ease` (16): how much a pulling spring eases off when its nodes are pressed into others: its
  pull is divided by `1 + ease * crowd`, where `crowd` is how deep its two nodes are in the nodes
  they overlap, in spring lengths. 0 keeps the stock spring.
* `separate` (true): move the nodes that still overlap apart when the layout settles (on its
  `'stable'` event). With `false`, call `separate()` yourself.
* `spread` (true): when the module is added and the positions are closer together than the nodes
  can ever be with their sizes, spread them out about their center, until the nodes take at most
  half of the room. A layout of points that gets sizes starts from the right scale then.
* `springs`, `charge` (true): `false` leaves out the springs between borders (1 and 4 above), or
  the larger charges (2).
* `pairs` (`'auto'`): how the push finds nodes that are close.
  * `'grid'`: a pair formula over the simulator's grid, with cells as large as the largest
    node. It runs on every engine that runs formulas.
  * `'levels'`: a JavaScript stage that sorts nodes into levels by their size, each level with
    a grid of its own. A small node next to a large one then costs a look into a few cells,
    not a walk over all small nodes around the large one. Only the CPU runs it. A node is pushed
    by 48 partners at most, so the cost stays bounded where nodes are on top of each other.
  * `'auto'`: the grid while no node is more than twice as large as another, the levels
    otherwise.

It returns:

* `separate({ maxSweeps })`: moves the nodes that overlap, or are closer than the margin, until
  none is. Returns `{sweeps, overlaps}`: how many times it went over the pairs, and how many
  pairs still overlap (0, unless `maxSweeps`, 1000 by default, was not enough, or two pinned
  nodes overlap). Pinned nodes stay where they are.
* `overlaps()`: the number of pairs that overlap or are closer than the margin.
* `refresh()`: reads the sizes of all nodes again, after they changed.
* `spread()`: see the option. Returns how many times farther apart the nodes are now.
* `pairs()`: `'grid'` or `'levels'`, the form of the push now.
* `dispose()`: takes the module out of the layout.

## How it works

The springs, the charges and (with `pairs: 'grid'`) the push are formulas of the simulator:

* `sizeSprings` replaces `springs`. The stock spring is `pull = coefficient * (r - length)`; here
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
disc), `sizeSide`, `sizeCharge` and `sizeCrowd`.

`separate()` works in sweeps. Nodes that overlap, directly or through others, are a clump. A
clump of three or more grows about its center, along each axis by what its pairs need on
average: that keeps its arrangement, where pairs that are deep in each other and part all the
way would jump over their neighbors. A row of 500 boxes that each overlap three neighbors on both
sides has room after 5 sweeps, in the same order. Pairs that are left part by the shortest way,
half of it each. That leaves a long tail of pairs that overlap by very little (every move makes
another pair touch), so when no pair has to be more than 3% farther apart, the whole layout grows
by that, which makes no new overlaps and ends it.

## What it costs

Measured in 2D on the CPU, with the dual tree (`nbody: 'dualtree'`), on an Apple M4 Max:

| Graph | Sizes | A step with points | A step with sizes | `separate()` at the end |
|---|---|---|---|---|
| Grid, 10,000 nodes | boxes by degree (one level) | 1.4 ms | 2.4 ms | nothing overlapped |
| Grid, 10,000 nodes | names, 13 to 47 wide and 7 high | 1.4 ms | 3.2 ms | nothing overlapped |
| 10,000 nodes with hubs | boxes by degree, 6 to 70 wide | 1.9 ms | 4.8 ms | 168 sweeps, 0.4 s |
| Grid, 100,000 nodes | names | 16 ms | 44 ms | 97 sweeps, 2.4 s |
| 100,000 nodes with hubs | boxes by degree | 21 ms | 68 ms | 244 sweeps, 8.5 s |

The graph with hubs has two links per new node, attached by the number of links (a few nodes
get hundreds). At 100,000 nodes the layouts were stopped after 400 steps, before they settled,
so `separate()` had more to do than it would at the end. The push over levels is most of the
extra cost of a step: it looks into a table of cells for every node, in any number of dimensions.

## What does not work

* Moving nodes that overlap apart on every step, as hard contact, makes layouts worse: nodes
  can no longer pass through each other while the layout untangles (four times the crossings on
  dense graphs). Doing it only between nodes that have slowed down, or only after the layout has
  settled, does not remove the overlaps of a dense group: one pass per step does not hold against
  its springs.
* Nothing keeps a link from running through a node that is not one of its two ends.
* A hub with more neighbors than fit on a ring around it still ends the run with overlaps
  (about half as many with `ease`); `separate()` removes them.
* Steps that run after the layout has settled pull the nodes back into each other: the nodes are
  moved apart once, when the layout fires `'stable'`, and the springs of a dense group are still
  shorter than its nodes need. Stop stepping when `layout.step()` returns true, as the loop above
  does, or call `separate()` again. A view that draws on the layout's steps has to draw once
  more after it (`view.invalidate()` in `modules/view`).

Part of the [ngraph.forcelayout](../..) repository. Not published to npm yet.
