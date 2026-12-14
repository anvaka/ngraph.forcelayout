# transit-station

Look: `demo/lab/looks/transit-station.js`. Renders: 1. Fidelity: partial (the markers are close;
the routes, the rotation and the orientation along the lines are not possible).

## What I built

- **Ports.** Every port is clear (`nodeColor` with alpha 0), and `linkArrow` is false, so routes
  run through the station's middle, under the marker, as in the design.
- **Stop.** A tick 12px by 5px at 45°, as an SVG picture whose box ends at the tip. It is pinned
  to the port's corner with a gap, so its base is on the station.
- **Interchanges.** Rings are a dark disc or pill under a white one: a 3px stroke. The capsule's
  length comes from the number of lines.
- **Terminus.** A blue disc over a background-colored disc (the 2.5px outline). The letter is
  pinned in the middle and comes out white.
- **Step-free badge.** `around(box, wheelchair picture)`, in a `stack('right')` with the name,
  pinned above the capsule.
- **Labels by `labelSide`.**
  - `top` and `bottom` use `pin()`.
  - For `right` (the tick) and `bottom-left` (the ring), the name has to start at a point, not
    be centred on a side. I pinned an empty `text('')` at the corner as an invisible point, then
    put the name beside it with `stack(..., {align})`.

## What differs and why

- **Routes are 2px straight lines,** not the design's 8px. There are no 45° bends, the lines
  through Central aren't offset by 6px, and routes don't continue past the end stations. The lab
  passes no link width, and the view has no per-link width, bends or attach offsets.
- **Museum's label isn't rotated -45°.** No mark rotates, so it hangs down-left of the ring
  instead.
- **The tick and the capsule don't follow the actual line.** The tick should be perpendicular to
  the line, and the capsule's long axis perpendicular to the parallel lines. Both come from the
  data. A look can't know the directions of its node's links, and the force layout's lines run
  at any angle.
- **The tick is drawn in a picture.** A plain bar that the API can't rotate.

## What was hard

- **Placing a label at a point.** I wanted "the name's bottom-left corner at the tick's tip".
  `pin()` centres a mark on a side or a corner, so I needed the empty-text anchor.
- **Putting the tick on the station.** Its picture had to be pinned against the corner on the
  port's outline (4/√2 out), with the rest made up by the gap.
