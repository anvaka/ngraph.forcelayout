# ngraph.forcelayout.flow

This module makes the links of an `ngraph.forcelayout` layout point one way. A force layout has
no up: a tree comes out with its root anywhere, and the steps of a flowchart lie every way around
each other. With this module trees and org charts grow down, a process runs from left to right,
and a flowchart's steps follow one another.

## Usage

``` js
import createLayout from 'ngraph.forcelayout';
import addFlow from 'ngraph.forcelayout.flow';

const layout = createLayout(graph);
const flow = addFlow(layout, {
  direction: 'down',
  // the link back to the loop's start points the other way
  link: link => (link.data.back ? -1 : 1)
});
while (!layout.step());
```

`addFlow(layout, options)` takes these options:

* `direction` ('down'): the way a link runs from its from node to its to node: `'down'`, `'up'`,
  `'right'`, `'left'`, or a vector such as `[1, -1]` (`[x, y, z]` in 3D). Down is toward smaller
  y, which [the view](../view) draws lower on the screen.
* `lean` (25): how many degrees a link may lean away from the direction before it is turned.
* `strength` (1): how hard a link is turned, in spring coefficients.
* `link(link)`: how a link follows the flow: `1` (or `true`) the way of the direction, `-1` the
  other way, `0` (or `false`) not at all. Without it every link follows.

It returns:

* `setDirection(direction)`: turns the flow, for example to the long side of a screen that was
  turned. A layout that had settled runs again.
* `refresh()`: reads `link(link)` again for every link.
* `dispose()`: takes the force out of the layout.

## How it works

Every link with a weight is a magnetic spring (Sugiyama and Misue, 1995) with room to lean. While
a link leans less than `lean` away from the direction, nothing happens. Past that, its to node is
pushed along the direction and its from node against it, by how far the to node falls short of
where it would be at that angle. The springs and the repulsion still place the nodes: the
children of one node spread out side by side under it.

It is one link formula of the simulator, so it works in any number of dimensions, with the
[sizes](../sizes) module, and on every engine that runs formulas.

* **Cycles can't all point one way.** A link back to the start of a loop pulls the other way
  and bends the loop. Give it `-1` (it then points back, as a loop's last link does in a
  flowchart) or `0`.
* **What was tried.** Turning every link toward the direction however little it leans (`lean`
  0) lines up the children of a node in a column under it, and a tree gets five times taller
  than wide. With 60 degrees of lean, links still run halfway sideways.
