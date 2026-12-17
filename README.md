# ngraph.forcelayout 

[![build status](https://github.com/anvaka/ngraph.forcelayout/actions/workflows/tests.yaml/badge.svg)](https://github.com/anvaka/ngraph.forcelayout/actions/workflows/tests.yaml)

This is a [force directed](http://en.wikipedia.org/wiki/Force-directed_graph_drawing) graph layout algorithm, 
that works in any dimension (2D, 3D, and above).

You can see it in action in the [live demo](https://anvaka.github.io/ngraph.forcelayout/). It lays
out real graphs right in your browser, on the CPU or with the WebGPU add-on, and you can drop your
own `.dot` or `.json` file there. I also made a
[map of chess openings](https://anvaka.github.io/ngraph.forcelayout/chess.html) with it: 3,866 named
openings, and each node is a board. The
[schema page](https://anvaka.github.io/ngraph.forcelayout/schema.html) draws a database from its
SQL, each table a box of its columns and each foreign key a link from row to row; paste your own
`CREATE TABLE` statements there.

The library uses quad tree to speed up computation of long-distance forces.

This repository is part of [ngraph family](https://github.com/anvaka/ngraph), and operates on 
[`ngraph.graph`](https://github.com/anvaka/ngraph.graph) data structure.

The layout only computes positions. To draw the graph you can use any renderer you like, or the
[view module](modules/view) from this repository. There are a few more [add-on modules](modules)
here: node sizes, nodes made of marks, links that point one way, a WebGPU engine and a good first
placement. They are not on npm yet, and the
[modules page](modules) says how to use them today.

# API

All force directed algorithms are iterative. We need to perform multiple iterations of an algorithm, 
before graph starts looking good:

``` js
// graph is an instance of `ngraph.graph` object.
var createLayout = require('ngraph.forcelayout');
var layout = createLayout(graph);
for (var i = 0; i < ITERATIONS_COUNT; ++i) {
  layout.step();
}

// now we can ask layout where each node/link is best positioned:
graph.forEachNode(function(node) {
  console.log(layout.getNodePosition(node.id));
  // Node position is pair of x,y coordinates:
  // {x: ... , y: ... }
});

graph.forEachLink(function(link) {
  console.log(layout.getLinkPosition(link.id));
  // link position is a pair of two positions:
  // {
  //   from: {x: ..., y: ...},
  //   to: {x: ..., y: ...}
  // }
});
```

If you'd like to perform graph layout in space with more than two dimensions, just add one
argument to this line:

``` js
let layout = createLayout(graph, {dimensions: 3}); // 3D layout
let nodePosition = layout.getNodePosition(nodeId); // has {x, y, z} attributes
```

Even higher dimensions are not a problem for this library:

``` js
let layout = createLayout(graph, {dimensions: 6}); // 6D layout
// Every layout with more than 3 dimensions, say N, gets additional attributes:
// c4, c5, ... cN
let nodePosition = layout.getNodePosition(nodeId); // has {x, y, z, c4, c5, c6} 
```

Note: Higher dimensionality comes at exponential cost of memory for every added
dimension. See a performance section below for more details.

## When is the layout done?

You don't have to guess how many iterations to run. `step()` returns `true` once the layout has
settled, and the layout fires `'stable'` when that changes:

``` js
let steps = 0;
while (!layout.step() && steps < 10000) steps++; // keep a budget for the slowest graphs
layout.getStability(); // {stable: true, reason: 'still', step: 900, stillness: 0.0011, noise: 106}
layout.on('stable', isStable => console.log('stable:', isStable));
```

How does it know? Every 100 steps the layout checks how far a sample of 1,000 nodes moved. There
are two ways to be done:

* `'still'`: 95% of the nodes moved less than 0.2% of the drawing's size over the last 100 steps.
  That is 2 px of a drawing shown 1000 px wide.
* `'noise'`: the nodes moved no further over the last 400 steps than over the last 100. Whatever
  still moves is jitter, not progress.

Both are measured in sizes of the drawing, so they work the same for any spring length, graph
size or dimension. Pinned nodes are left out. If you move a node with `setNodePosition()`, or
change the graph or a setting, the layout wakes up, and `step()` returns `false` until it settles
again.

You can tune it with the `stable` setting:

``` js
let layout = createLayout(graph, {
  stable: {window: 100, stillness: 0.002, noise: 5, hold: 3, sample: 1000} // the defaults
});
```

## Node position and object reuse

Recently immutability became a ruling principle of javascript world. This library
doesn't follow the rules, and results of `getNodePosition()`/`getLinkPosition()` will be
always the same for the same node. This is true:

``` js
layout.getNodePosition(1) === layout.getNodePosition(1);
```

Reason for this is performance. If you are interested in storing positions
somewhere else, you can do it and they still will be updated after each force
directed layout iteration.

## "Pin" node and initial position

Sometimes it's desirable to tell layout algorithm not to move certain nodes.
This can be done with `pinNode()` method:

``` js
var nodeToPin = graph.getNode(nodeId);
layout.pinNode(nodeToPin, true); // now layout will not move this node
```

If you want to check whether node is pinned or not you can use `isNodePinned()`
method. Here is an example how to toggle node pinning, without knowing it's
original state:

``` js
var node = graph.getNode(nodeId);
layout.pinNode(node, !layout.isNodePinned(node)); // toggle it
```

What if you still want to move your node according to some external factor (e.g.
you have initial positions, or user drags pinned node)? To do this, call
`setNodePosition()` method:

``` js
layout.setNodePosition(nodeId, x, y);
```

## Monitoring changes

Like many other algorithms in `ngraph` family, force layout monitors graph changes
via [graph events](https://github.com/anvaka/ngraph.graph#listening-to-events).
It keeps layout up to date whenever graph changes:

``` js
var graph = require('ngraph.graph')(); // empty graph
var layout = require('ngraph.forcelayout')(graph); // layout of empty graph

graph.addLink(1, 2); // create node 1 and 2, and make link between them
layout.getNodePosition(1); // returns position.
```

If you want to stop monitoring graph events, call `dispose()` method:

``` js
layout.dispose();
```

## Physics Simulator

Simulator calculates forces acting on each body and then deduces their position via Newton's law.
There are three major forces in the system:

1. Spring force keeps connected nodes together via [Hooke's law](http://en.wikipedia.org/wiki/Hooke's_law)
2. Each body repels each other via [Coulomb's law](http://en.wikipedia.org/wiki/Coulomb's_law)
3. The drag force slows the entire simulation down, helping with convergence.

Body forces are calculated in `n*lg(n)` time with help of Barnes-Hut algorithm implemented with quadtree.

``` js
// Configure
var physicsSettings = {
  timeStep: 0.5,
  dimensions: 2,
  gravity: -12,
  theta: 0.8,
  springLength: 10,
  springCoefficient: 0.8,
  dragCoefficient: 0.9,
  maxVelocity: 4,
  integrator: 'euler',
  nbody: 'quadtree',
};

// pass it as second argument to layout:
var layout = require('ngraph.forcelayout')(graph, physicsSettings);
```

### Faster layouts

A step moves a body by at most `timeStep * maxVelocity`. Since v3.4 the default `maxVelocity` is 4
(before that it was fixed at 1), so layouts settle in fewer steps. If you need exactly the same
layouts as older versions gave you, pass `maxVelocity: 1`.

Two more settings make large graphs converge several times faster. They are off by default:

``` js
var layout = require('ngraph.forcelayout')(graph, {
  // FIRE integrator: keeps momentum while the layout improves, and stops the
  // system when it overshoots. Ignores `dragCoefficient`.
  integrator: 'fire',
  // Dual tree traversal: pairs of tree cells interact with each other, instead
  // of every body walking the tree. 5-10x faster repulsion on large graphs, with
  // about the same accuracy for the same `theta`.
  nbody: 'dualtree',
});
```

Note: on graphs with several separate pieces, the pieces drift apart faster with these settings.

You can change all three while the layout runs, e.g. `layout.simulator.nbody('dualtree')`.

You can get current physics simulator from layout by checking `layout.simulator`
property. This is a read only property. 

## Changing the physics

Sometimes the stock forces are not what you need. Maybe nodes should be pulled to the center, or
links should get stiffer when they stretch. You don't have to copy the library for that: every
step of the simulator runs a list of named stages, and you can add, replace or remove them.

``` js
layout.simulator.stages();
// ['clear', 'repulsion', 'drag', 'springs', 'integrate']
```

* `clear` sets all forces to zero.
* `repulsion` makes every pair of nodes push apart.
* `drag` slows bodies down. The FIRE integrator skips it.
* `springs` pulls linked nodes together.
* `integrate` moves the bodies.

Numbers of all bodies are kept in flat arrays, so new physics works in any number of dimensions
without knowing axis names. Here is a pull towards the origin:

``` js
var simulator = layout.simulator;

// A pull towards the origin. Axis k of body i is pos[i * D + k].
simulator.addStage('pullToCenter', function (store) {
  var pos = store.pos, force = store.force, D = store.D;
  for (var i = 0; i < store.n * D; ++i) force[i] -= 0.01 * pos[i];
});
```

New stages run just before `integrate`. Pass `{ before: name }` or `{ after: name }` to put them
somewhere else. For example, `{ after: 'integrate' }` moves bodies after they were integrated.

* `replaceStage(name, fn)` swaps a stage in place.
* `removeStage(name)` removes it.
* `getStage(name)` returns its function, e.g. to wrap the built in springs.

### The store

The store keeps the numbers in columns:

* `pos`, `velocity` and `force` have `D` numbers per body.
* `mass`, `pinned` and `degree` (how many springs a body has) have one number per body.

You can add your own columns with `store.define(name, Float64Array)`. They grow and shrink with
the bodies. When bodies or springs are added or removed, the simulator fires `'topology'` before
the next step, or right away if you call `simulator.applyEdits()`. After that
`simulator.bodies[i]` is the body of row `i`, and `body.id` is its node id.

`simulator.unit()` is a length to measure your ideas in. It is the spring length, but never 0.

Forces are divided by the mass when bodies move. If a body should respond slowly without pushing
others harder, call `simulator.inertia('column')`: forces are then divided by that column instead.

### Stages that run on some steps only

Any stage can take a `when` in its options. It is an expression of `step` and the settings, or a
function of the step context. This one runs a stage every 25 steps:

``` js
simulator.addStage('every25', fn, { when: 'step - floor(step / 25) * 25 == 0' });
```

A `when` is tested once per step. Stages with the same text share the answer, as long as the text
reads no params of their own.

### Host steps

If your JavaScript needs data in the middle of a step, make it a host step. It runs at its place
among the stages. Engines that keep their own copy of the numbers (a GPU, a worker) hand over the
columns it names, on the steps where `when` holds:

``` js
simulator.addHostStep('measure', {
  when: 'step == 300', reads: ['pos'], writes: [],
  run: function (simulator) { /* reads simulator.store.pos */ }
});
```

### Changing settings and columns

Change settings through their setters: `simulator.springLength(20)`, `simulator.nbody('dualtree')`
and so on. Setters fire `'settings'`:

``` js
simulator.on('settings', function (key, value) { /* ... */ });
```

You can also write `simulator.settings.springLength = 20` directly, and the next steps on the CPU
will use it. But no event fires, so `'settings'` listeners don't see the change, and neither do
engines that keep their own copy of the numbers.

Columns work the same way. Every column has a version, `store.versions[name]`, that grows when the
column changes. Setters bump it for you: `body.mass`, `body.isPinned`, `spring.length`,
`spring.coefficient`, and positions and velocities written through a body
(`layout.setNodePosition()`, `body.setPosition()`, `body.pos.x = ...`). If your code writes a
column's array directly, call `store.changed(name)` so that such engines see it.

### Repulsion law

Two nodes push each other with `gravity * charge1 * charge2 * F(r)`. By default
`F(r) = 1/r^2`. The law can be any expression of the distance `r`:

``` js
var layout = createLayout(graph, {
  // A push that fades out past 3 spring lengths. Parameters are read every step.
  repulsionLaw: {
    force: 'exp(-r / L) / r^2',
    params: { L: function (context) { return 3 * context.unit(); } },
    // optional: pairs (and tree cells) farther apart than this are skipped
    range: 'L * 8'
  }
});
// or, while the layout runs:
layout.simulator.repulsionLaw('r^(1 - D)'); // how charges push in D dimensions
```

The expression is compiled into both the quad tree and the dual tree, so a new law keeps all
speed-ups. The dual tree also needs the law's derivative, and the library derives it for you. A
law is written in the [formula language](#formulas) below. Besides `r` and its parameters it can
use:

* conditions: `r < L ? 1 / r^2 : 0`
* named values: `'u = r / L; exp(-u) / r^2'`
* the built in values, and lookup tables: `tables: { T: { from, to, values } }`

You can pass JS functions too, as `functions: { name: { value: fn, derivative: fn } }`, but then
the law stays on the CPU.

Note: a law that fades fast leaves mostly the pushes of near nodes, and the trees approximate
those less well. In 3D, `theta: 0.5` gives such a law the accuracy that 1/r^2 has at the default
0.8.

Charges are masses by default. To push with something else, give the layout a `nodeCharge`
function, or set `repulsionCharge` to the name of a body column. A body also feels the push of
others with its charge, unless `repulsionSensitivity` names another column. So a body with charge
0 and sensitivity 1 is pushed by everyone, pushes nobody, and costs the quad tree nothing.

### Rules for close pairs

Some forces only act between close nodes, like contact or personal space. These are pair rules.
The simulator finds close pairs with one grid that all rules share, in any dimension:

``` js
simulator.addPairRule('personalSpace', {
  radius: function (context) { return context.unit(); },
  // returns s; the force s * (pos_i - pos_j) is added to i, the opposite one to j
  rule: function (i, j, r, store) { return 0.5 * (1 / r - 1 / simulator.unit()); }
});
```

With `symmetric: false` the rule is asked for both `(i, j)` and `(j, i)`, and it only moves the
first body.

Two bodies on the same spot get `r = 0`. Then `s` is the size of their push along an axis picked
from `i` and `j`. A rule that divides by `r`, like the one above, gives no finite `s` there and
leaves them alone.

If a stage needs neighbor queries of its own, `simulator.neighbors(cellSize)` gives it the grid.
Pair rules are JavaScript, so only the CPU runs them. [Pair formulas](#formulas) do the same on
every engine.

### Formulas

Most new physics is "for every node (or every link, or every close pair), do this arithmetic".
If you write that arithmetic as a formula, the simulator owns the loop and compiles the formula
into it. Then it costs only what its arithmetic costs, it works in any dimension, and other
engines can run the same text (`plan()` below tells which ones):

``` js
// A pull of every node towards the center of mass
simulator.addSum('total', { formula: 'mass' });
simulator.addSum('weighted', { formula: 'mass * pos' });
simulator.addNodeFormula('pullToCenter', {
  formula: 'force += -k * mass * (pos - weighted / total)',
  params: { k: 0.01 }
});

// Springs that stiffen when stretched past 3 spring lengths, in place of the stock springs
simulator.addLinkFormula('stiffSprings', {
  replace: 'springs',
  formula: 'stretch = max(0, r - length) / (3 * length); pull = coefficient * (r - length) * (1 + stretch^2)'
});

// Close nodes push apart, and count how crowded they are this step
simulator.store.define('crowd');
simulator.addPairFormula('personalSpace', {
  radius: 'h',
  params: { h: function (context) { return context.unit(); } },
  startAtZero: ['crowd'],
  formula: 'w = 1 - r / h; crowd_i += w; crowd_j += w; push = 2 * w'
});
```

A formula is a list of statements separated by `;`. A statement assigns a named value
(`w = ...`), a column, or the stage's output. This is what a formula knows:

* Numbers, `+ - * / ^`, comparisons, `&& || !`, and `c ? a : b` (also `select(c, a, b)`).
* The functions `exp`, `log`, `sqrt`, `abs`, `sign`, `floor`, `ceil`, `round`, `tanh`, `sin`,
  `cos`, `min`, `max`, `pow` and `clamp(x, lo, hi)`.
* Vectors. Columns of `D` numbers (`pos`, `velocity`, `force`) are vectors: they add, subtract,
  multiply or divide by numbers, and `*=` scales them. `dot(a, b)`, `length(a)` and `axis(k)`
  (the unit vector along axis `k`) work on them.
* Its `params`, its lookup `tables`, and the results of sums.
* The built in values `D`, `pi`, `n` (the number of bodies), `step` (steps done), `dt` and
  `unit`, and the settings `springLength`, `springCoefficient`, `gravity`, `dragCoefficient`,
  `theta`, `timeStep` and `maxVelocity`.

Params are numbers, or functions that are read once per step. Such a function gets the step
context, not the simulator: `iteration()`, `settings` (read only), a getter for every setting
(`springLength()`, `gravity()`, ...), `unit()`, and `store.n`, `store.D`. It has no columns or
positions, because other engines call it for steps they queue. Data goes through formulas, sums
and host steps.

What a write means depends on its operator, and it is the same on every engine. `x = v` replaces
the value. `x += v` and `x -= v` add onto the value `x` had when the stage started. Formulas
never move bodies: `pos` is read only, and only `integrate` and host steps move them.

Here are the kinds of formulas:

* `addNodeFormula(name, options)` runs for every body. It reads and assigns the body's columns by
  name.
* `addLinkFormula(name, options)` runs for every link. It reads the distance `r`, the link's
  `length` and `coefficient` (the settings when the link has none), its own columns
  (`springStore.define()`), and the columns of its ends as `mass_i` (from) and `mass_j` (to). It
  sets `pull`, which pulls the ends together (a negative `pull` pushes them apart).
  * The stock springs are `pull = coefficient * (r - length)`. With `replace: 'springs'` that
    formula gives exactly the stock numbers, random nudges of links of length 0 included, at the
    stock springs' speed.
  * A link formula can also set its link's own spring with `coefficient = ...` and
    `length = ...`. The springs then use them. `coefficient <= 0` and `length < 0` still mean
    the settings.
  * A link formula that sets no `pull` adds no force and costs only its arithmetic.
* `addPairFormula(name, options)` runs for every pair closer than `radius` (a number, an
  expression of the params, or a function). It reads `r` and the columns of both bodies, and sets
  `push`.
  * With `symmetric: false` it runs for `(i, j)` and `(j, i)`, and pushes only `i`.
  * Bodies on the same spot have no direction to push along. Such a pair pushes nothing and adds
    nothing up.
  * It replaces a pair rule and is faster: the pass takes about 0.7x the time of the same pair
    rule.
  * The CPU finds the pairs with one grid of cells `radius` wide. If your module knows a faster
    way to find its pairs, give it as `run(store, simulator)`. The CPU then runs that function,
    and every other engine runs the formula, so the two have to compute the same forces.
* Link and pair formulas can add into body columns (`crowd_i += ...`, `force_j += ...`). They add
  onto what the column holds. A column listed in the stage's `startAtZero` starts each pass at 0
  instead, so later formulas read what this pass added up (`pos`, `velocity` and `force` can't be
  listed there). `plan()` warns about a column that only grows. Such a formula can't read a
  column it adds into, because it would see a partial sum: read it in a later stage.
* `addSum(name, options)` adds up a formula over all bodies, or over links with
  `over: 'links'`. With `reduce: 'min'` or `'max'` it takes the smallest or the largest value
  instead. With `group: 'column'` it keeps one result per group id, and formulas read that as
  `name[group]`. Place sums before the formulas that read them.
* `addRepulsion(name, { law, charge, sensitivity })` adds another tree pass with its own law and
  columns, e.g. a short push between leaves only.
  * Passes next to each other and to `repulsion` walk one quad tree with a charge each, so a pass
    costs a fraction of a walk of its own. A pass that is gated with `when`, or kept apart by
    another stage, walks alone.
  * `nbody: 'dualtree'` does not apply to such a walk. It is always a quad tree walk, several
    times slower than a stock dual tree step, and `plan()` warns about it.
  * Each charge acts from its own centre in a tree cell, so it should not be negative. With
    `centroid: 'shared'` it acts from the centre of the walk's first charge, which is faster and
    lets it be signed.
  * `program()` lists each tree stage's walk in `args.walk`.

All of them take `before`, `after` or `replace`, as stages do, and `when`. `removeStage(name)`
removes them, and a replaced stage comes back.

### Describing a step for other engines

`simulator.program()` describes the whole step as plain data: the settings, the columns and who
writes them, and every stage in order with its shape, formula, what it reads and writes and how,
its params and options. Engines compile from it.

* Functions appear as `{kind: 'host'}`.
* `simulator.stageValues(name, context)` gives a stage's numbers for a step: params, radius,
  `when`, the built in values it reads, and a law's values.
* `simulator.programVersion()` tells when the structure changed, without building the
  description.
* A stage of an add-on module describes itself with
  `addStage(name, run, { describe: { shape: 'grid', ... } })`, and
  `values: function (context) { ... }` gives its numbers for a step.

`simulator.plan(backend)` tells which stages an engine can run, and why not. The WebGPU module in
[modules/gpu](modules/gpu) gives a backend for it (`createWebGPUBackend()`), and runs a layout
with `runOnGpu(layout, backend)`. JS stages and pair rules run on the CPU only.

## Space occupied by graph

Finally, it's often desirable to know how much space does our graph occupy. To
quickly get bounding box use `getGraphRect()` method:

``` js
var rect = layout.getGraphRect();
// rect.min_x, rect.min_y - left top coordinates of the bounding box
// rect.max_x, rect.max_y - right bottom coordinates of the bounding box
```

## Manipulating bodies

This is advanced technique to get to internal state of the simulator. If you need
to get a node position use regular `layout.getNodePosition(nodeId)` described
above.

In some cases you really need to manipulate physic attributes on a body level.
To get to a single body by node id:

``` js
var graph = createGraph();
graph.addLink(1, 2);

// Get body that represents node 1:
var body = layout.getBody(1);
assert(
  typeof body.pos.x === 'number' &&
  typeof body.pos.y === 'number', 'Body has position');
assert(body.mass, 'Body has mass');
```

To iterate over all bodies at once:

``` js
layout.forEachBody(function(body, nodeId) {
  assert(
    typeof body.pos.x === 'number' &&
    typeof body.pos.y === 'number', 'Body has position');
  assert(graph.getNode(nodeId), 'NodeId is coming from the graph');
});
```

# Section about performance

This library is focused on performance of physical simulation. We use quad tree data structure
in 2D space to approximate long distance forces, and reduce amount of required computations.

When layout is performed in higher dimensions we use analogues tree data structure. By design
such tree requires to store `2^dimensions_count` child nodes on each node. In practice, performing
layout in 6 dimensional space on a graph with a few thousand nodes yields decent performance
on modern mac book (graph can be both rendered and layed out at 60FPS rate).

Additionally, the vector algebra is optimized by a ad-hoc code generation. Essentially this means
that upon first load of the library, we check the dimension of the space where you want to perform
layout, and generate all required data structure to run fast in this space. 

The code generation happens only once when dimension is requested. Any subsequent layouts in the same
space would reuse generated codes. It is pretty fast and cool.

# install

With [npm](https://npmjs.org) do:

```
npm install ngraph.forcelayout
```

Or download from CDN:

``` html
<script src='https://unpkg.com/ngraph.forcelayout@4.0.0/dist/ngraph.forcelayout.min.js'></script>
```

If you download from CDN the library will be available under `ngraphCreateLayout` global name.

# license

MIT

# Feedback?

I'd totally love it! Please email me, open issue here, [tweet](https://twitter.com/anvaka) to me,
or join discussion [on gitter](https://gitter.im/anvaka/VivaGraphJS).

If you love this library, please consider sponsoring it at https://github.com/sponsors/anvaka or at
https://www.patreon.com/anvaka
