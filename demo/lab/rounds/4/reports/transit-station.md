# transit-station

Look: `looks/transit-station.js` (49 lines of look, helpers, link look and link options). 3 renders: the full view, a zoom on Harbour St (to check the tick), and the full view after moving the tick to the upper side of the line.

## What I built

Scale: 1 unit = 2 px, so a ring is 10.5 units wide and a route is 4.

- **Stop**: a clear disc port, 4 units. The tick is a link mark on its link: a `'rect'` 2.5 along by 6 across, at `at: 0`, offset 3 across, with `turn: 'readable'`. So it stands perpendicular to the line, on the side that is up on the screen. `tickDirection` `'up-…'` or `'down-…'` picks the side.
- **Interchange where lines cross**: a white disc with a 1.5 `#1a1a1a` stroke inside it. Its outer size matches the SVG's ring, whose stroke is centred on the radius.
- **Interchange of parallel lines**: a white `'pill'` with the same stroke. It is 11.5 wide and (lines − 1) · 6 + 12.5 long.
- **Terminus**: a disc in the line's colour with a 1.25 stroke in the background's colour, and its letter. It carries `end: <line>`, so the route stops at its edge.
- **Routes run through the stations.** Every station has a zero-size shape named after each of its lines, at its middle, or ±3 units apart at a capsule. `linkEnd: link => link.data.line`. A link ends at the middle of a zero-size shape, so routes reach the centres and the markers cover them.
- **Routes** are `{scene: 4}` wide, in `link.data.color`, with no heads.
- **Labels** follow `labelSide`: right, top, bottom, or bottom-left. Stops are 400 weight, interchanges and termini 700. Central's label is a row of the name and the step-free badge, which is a blue `'box'` with corner 1.25 and a wheelchair SVG picture.

## What differs and why

- **Straight routes.** Routes run straight from station to station at any angle, not at 0/45/90 degrees with mitred bends. The bends in the data are absolute coordinates the force layout cannot use, and `linkPath` can bend a link through at most two points, as a smooth curve.
- **The capsule and the offsets of parallel lines are fixed vertical.** They should turn so the capsule lies across the lines and each line runs through it. A node's marks cannot be turned by the direction of its links. In the render, the red and blue lines enter the capsule from below and from the right.
- **Museum's label is level, not at −45°.** Texts cannot be turned. It sits at the ring's bottom-left.
- **The tick and the label can disagree.** The tick is a link mark, so it is perpendicular to the line, and its side follows the link. The label is a node mark placed by `labelSide`. In the render the tick points left and the label is on the right. Neither side can be chosen from the other at look time.
- **Harbour St ends the red line.** Harbour St is the end of its only link, so the red line stops at the stop, and half of the tick hangs past the line's end. In the mockup the line goes on off the map. The green line has no stations, so it is not in the graph and not drawn.
- **No joins at stations.** Two links meet as square ends at a station's middle. The markers hide this at Central and Museum.

## What was hard

- **The tick belongs to the stop but has to be the link's mark,** because only a link knows the line's direction. So the look and the link look are split. A stop with two links would also get two ticks unless the link look picks one.
- **Lines through the middle.** A zero-size end shape at the middle, one per line, works well and is general. The same mechanism with ±3 offsets gives parallel lines, but only along a fixed axis.
- Getting the sizes right took a moment: the SVG centres its strokes on the outline, and the marks draw them inside.
