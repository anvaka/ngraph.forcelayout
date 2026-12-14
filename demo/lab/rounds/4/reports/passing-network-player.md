# passing-network-player

Look: `demo/lab/looks/passing-network-player.js`. Render: `demo/lab/renders/passing-network-player.png`.
2 renders (the second zoomed in on Tanaka to check whether lanes run over or under the label). About 59
lines of code, not counting the sample data.

## What I built

- **Kit disc:** the port, with radius 6 + 2.1 √touches px, in the kit colour, with a 2 px white stroke
  (dashed for a player who came on as a substitute). The shirt number is centred in it at 0.78 r,
  weight 800, with the `auto` ink, so a light kit gets dark digits.
- **Player-of-the-match ring:** a clear disc with a 2 px #f5c542 stroke, 4.5 px out from the edge.
- **Rating chip:** a box with its band's colour and a 1.5 px stroke in the background colour, centred
  at (0.78 r, -0.72 r). The text is dark on the yellow band.
- **Captain armband:** a yellow box with "C", its middle on the disc's left edge.
- **Label line:** a baseline `stack` of the name (12.5 px, 650), the position (9.5 px, #8fb09b) and
  each event: a pictogram (ball, tilted card, sub arrow as small SVGs) and its minute. The line is
  pinned by its baseline 9 px above the disc and centred as one line. Texts over the pitch get the
  module's halo in the background colour.
- **Links:** width 1 + 0.3 × passes px and head 5 + 0.9 × width px, both in scene units. The colour
  is #f4f7f2 with alpha 0.4 + 0.022 × passes. The gap at each end is 4.5 px. Pairs with fewer than
  3 passes are dropped.

## What differs, and why

- **Lanes are slight arcs, not parallel straight lines.** The design offsets each direction 4.5 px to
  the right of the A→B line. `linkPath` can only bend a link by a share of its length, so each link
  bows 5% to its right and the two directions of a pair separate.
- **Heads are drawn over node marks**, as the docs say, so where a lane comes in from above, its head
  lies on the name label (Tanaka's "AM", Lindqvist's line). The design keeps labels over the lanes.
  The lines themselves do go under the labels, whose halo cuts them, as in the design.
- **Head proportions are fixed.** The design's head is width + 5 px wide; the view's is always 3/4 of
  its length.
- **One gap for both ends** (the design has 4 px at the start and 5 px at the tip).
- **No letter spacing** on the position.
- The pitch markings and the legend line belong to the chart, so they are left out.

## What was hard

Nothing much. Different gaps along the label line (4 px after the name, 6 px before the events, 5 px
between events, 1.5 px between an icon and its minute) needed nested stacks, and they compose without
trouble.
