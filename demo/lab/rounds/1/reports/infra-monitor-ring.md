# infra-monitor-ring

Look: `demo/lab/looks/infra-monitor-ring.js`. Renders: 1. Fidelity: close.

## What I built

- The port is a disc of radius 40 (46 on a critical node, its glow). Links stop there, as in the
  design (40 / 47). Its color is the background's, or the glow's, through `nodeColor`.
- Rings are concentric discs pinned to the port, biggest first:
  - the halo ring (critical only),
  - the CPU track,
  - a background-colored gap,
  - the core disc's 1px stroke,
  - the core fill.
- The CPU arc is a canvas draw-function picture: an arc from 12 o'clock with round caps, any
  value from 0 to 1. This is a small chart, which is what pictures are for.
- The kind pictograms are SVG pictures in their own colors.
- The alert badge has two parts:
  - a background-colored disc, pinned to the track's `'top-right'` with a negative gap so its
    middle lands at (+24, +24);
  - `around(disc, number)` on top of it, with a fixed size.

  The number's ink comes out dark on amber and white on red, as in the design.
- The host and metrics lines are pinned under the track and stacked.

## What differs and why

- **No per-text color.** The metrics line is in the theme's text color, not grey #8b98a9 or
  red #ff7b72.
- **Every link is the lab's single width.** The design's 1.5 to 4px by traffic isn't possible.
  Arrowheads take the link's color, and the pill labels on links are missing (links have no
  marks).
- **The arc picture has a hole cut in it under the badge** (canvas `destination-out`).
  Pictures are always drawn over every shape, so without the hole the arc covers the badge disc.
  The picture has to know where the badge sits.

## What was hard

- **There is no stroke, ring or arc mark.** One node takes 4 to 6 stacked discs.
- **Transparency had to be worked out by hand.** The design's see-through layers (a glow at 10%,
  a ring at 45% over it) became opaque colors I blended myself. A see-through disc stacked over
  another blends with that disc, not with the background.
- **The 1:30 position on the ring has no relation.** I computed a gap from a corner on the
  outline: 24 - 35.5/√2.
