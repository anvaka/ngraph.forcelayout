# passing-network-player

Look: `demo/lab/looks/passing-network-player.js`. Render: `demo/lab/renders/passing-network-player.png`.
Renders: 2. Scale: 1 scene unit = 2 px of the mockup (discs are 20 to 26 units across).

## What I built

- **Port.** A clear disc of radius r + 4.5 px, so lanes start and end 4 to 5 px outside the kit
  disc, as specified.
- **Kit disc.** Radius r + 1 px with a 2 px white stroke, so the white edge is centred on r.
- **Shirt number.** At the disc's `center`, 0.78 r high, with `ink: 'auto'`: white on the red kit,
  dark on a light kit.
- **Player of the match.** A clear disc with a 2 px gold stroke at r + 4.5 px.
- **Rating chip.** A box with a 1.5 px stroke in the background colour, so it reads as cut out of
  the disc. It sits at the spec's exact offset (0.78 r, -0.72 r), with the band colour and ink
  chosen from the rating.
- **Captain's armband.** `pin(band, kit, 'left', {anchor: 'center'})`: the band's middle on the
  disc's left edge.
- **Label line.** The name and position in a baseline stack. Each event is a picture (ball, card
  tilted 10°, sub arrow) stacked with its minute and centred on the minute's capitals. The groups
  are baseline-stacked after the position with gaps of 4, 6 and 4 px. The line is pinned to the
  kit's `'top'` with `anchor: 'baseline'` and an 8 px gap, which puts the baseline 9 px above the
  disc exactly as the spec says. That pin is the nicest thing in the API.
- **Lane opacity.** Opacity follows the passes (0.4 + 0.022 × passes) through a `linkColor`
  function. The harness gives links no data, so it reads a table in the module.

## What differs, and why

- **No lanes.** The two directions of a pair are drawn on top of each other, so a pair reads as
  one line with a head at each end. The design offsets each direction 4.5 px to its right. A link
  can't be offset.
- **One width.** All links are one width (8 CSS px, picked to look right at the render's zoom).
  The design has 1 + 0.3 × passes px. `linkWidth` is a single number in screen pixels, not a
  function of the link, and not in scene units.
- **Head shape.** Heads use the view's fixed 0.75 width-to-length ratio, not
  (w + 5) / (5 + 0.9 w).
- **Letter spacing.** The position text has no 0.4 px letter spacing; a text has no spacing
  option.
- **Halo width.** The text halo is the module's, not 3.5 px.
- **No pitch.** The background can only be a colour, so there are no mowing stripes or pitch
  lines. The design's notes say a force layout may drop them.
- **Lanes under the label.** The layout brought lanes into Tanaka from above, through his label
  line. The label is drawn over them with a dark halo, as the design asks, but they still show
  between the words.

## What was hard

- **Gaps on the label line.** Different gaps between the name, the position and the events took
  three nested stacks, because a stack has one gap.
- **Link width.** It had to be tuned by eye for the render's zoom, because it doesn't scale with
  the scene.
- **Positioning.** The rest went smoothly: every placement in the spec maps onto one pin.
