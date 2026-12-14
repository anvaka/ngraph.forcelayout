# infra-monitor-ring

Look: `demo/lab/looks/infra-monitor-ring.js`. 2 renders. Fidelity: close (the node is faithful; the links are not).

## What I built

Everything is written in the design's pixels and scaled by 0.25 (the CPU ring is about 18 units across).

- **Port:** a clear disc with a radius of 40 px (47 px when critical), so links end just outside the CPU ring, or outside the halo.
- **Halo:** for a critical node, a disc at 10% opacity and a thin ring at 45%.
- **CPU track:** a clear disc with a 5 px stroke.
- **CPU arc:** the same ring with `sweep: [0, 360 * cpu]`. The design's round caps are two 5 px discs, pinned at the two ends of the arc with offsets worked out with sin and cos.
- **Core disc:** a disc with a 1 px stroke, `around()` the pictogram. The pictogram is an SVG in black, coloured by the picture's `color`.
- **Alert badge:** a disc whose 2 px stroke is in the background colour, `around()` the count. It is pinned `'top-right'` on the track with a gap of -1.1 px, which puts it at (24, 24) as in the design.
- **Host and metrics lines:** the host is pinned to the port by its baseline (`anchor: 'baseline'`, offset -54 or -58 px). The metrics line is pinned to the host's `'baseline'`, 15 px lower.

Text halos come for free: where a link passes behind a label, the label's halo hides it.

## What differs and why

- **Link width:** every link is 2.5 px. `linkWidth` is one number for all links, and the design varies it from 1.5 to 4 px by requests per second.
- **Arrowheads:** they take the link's colour. The design gives them a lighter colour (#5b7a99, #c4524e).
- **Link labels:** the pills with "2.4k rps" and "4.1% 5xx" are missing, because links carry no marks.
- **Arc caps:** they are dots placed by hand. A sweep has no round caps.

## What was hard

Very little. Sizing a ring by the middle of its line takes `2r + width`, because a stroke is drawn inside the outline while SVG centres it. Placing the caps needs trigonometry in the look, because nothing pins a mark at an angle on a circle.
