# transit-station

Look: `looks/transit-station.js`. Render: `renders/transit-station.png`. 4 renders (one of them
zoomed). About 49 lines for the look and its helpers.

## What I built

Scale: 1 unit = 1 px of the mockup.

- **Stop (Harbour St).** The port is a clear 8-unit disc (`color: 0`), so the route passes
  through it. The tick is four diamonds of the line's colour along the data's `tickDirection`.
  A diamond with equal sides is a square turned 45°, so diamonds placed along a diagonal sweep
  a 5 × 12 bar with square ends. The name is pinned 6 px past the tick's tip.
- **Ring (Museum).** The port is a dark disc of 21, with a white disc of 15 over it.
- **Capsule (Central).** A dark pill with a white pill over it. Its length comes from the number
  of lines: (n - 1) × 12 + 22, plus the stroke. The name and the step-free badge are stacked in
  a row and pinned above the capsule, with the baseline 11 px over its top. The badge is a blue
  box `around()` a white wheelchair SVG.
- **Bullet (Kingsbridge).** The port is a disc in the background colour (the 2.5 px outline),
  with the blue disc and the letter on it. The route runs under the port, so it stops visibly
  at the bullet's edge, as in the mockup. The name is pinned 31 px under the middle.
- **Links.** Each takes its line's colour from the spec's `link_data`. With no arrows they run
  through the stations' middles, under the markers, as the mockup wants.

## What differs, and why

- **Orientation.** No marker can be oriented by the line it sits on. The tick follows
  `tickDirection` from the data, but the force layout ran this line in that same direction, so
  the tick lies along the line instead of across it. The capsule is always upright, whatever
  angle the parallel lines take. A mark cannot know where its node's links go.
- **Museum's label.** It is horizontal, at the ring's lower left. Texts cannot be rotated, so
  the -45° label is not possible.
- **Link width.** Links are 12 screen pixels at any zoom, while the stations are in scene units.
  I spread the map (`springLength` 280) so that it renders at about 1.5 px per unit, and set 12
  px to match the mockup's 8 px routes against 21 px rings. At any other zoom the proportion is
  wrong.
- **Parallel routes and bends.** Through Central, the red and blue routes should be offset 6 px
  on each side, and routes should bend at 45° and 90°. Both are impossible: links are single
  straight lines between node middles.
- **The green line.** It is not in the sample graph, so Museum shows no crossing.

## What was hard

- **The tick.** Getting a 45° bar with square ends out of shapes that cannot turn needed the
  diamond-sweep trick.
- **Scale.** Matching the route width to the markers needed tuning `springLength` and
  `linkWidth` against the fit's zoom. That cannot be done reliably in general.
- **Draw order.** A text made before the port goes under the port (the status shows
  `under: 1`). That is harmless here, but easy to do by accident.
