# passing-network-player

Look: `demo/lab/looks/passing-network-player.js`. Render: `demo/lab/renders/passing-network-player.png`. 3 renders, 53 lines of look and helpers.

## What I built

- **Port and discs:**
  - The port is a clear disc 5 px outside the kit disc, so arrowheads stop 5 px out.
  - The player-of-the-match ring is a gold disc with a disc of the background colour over it.
  - The kit disc is a white disc (the 2 px stroke) under a kit-coloured disc. Its radius is 6 + 2.1 √touches.
  - The shirt number is centred, at 0.78 r and weight 800.
- **Rating chip and armband:** each is a box in the background colour around a box in the band colour, around a text. They are pinned at offsets from the centre: (0.78 r, 0.72 r) and 1 px outside the left edge.
- **Label line:**
  - The position is pinned to the right of the name, offset so the two texts share a baseline. The two are taken as one with `group`.
  - Each event is a `stack('right')` of a pictogram picture (ball, card or arrow) and its minute.
  - The whole line is a `stack('right')`, pinned on top of the rim so the name's baseline is 9 px above the disc.
- **Links:** colour #f4f7f2, with an alpha from the number of passes.

## How it differs from the design

- **Lanes:** the two directions of a pair are not drawn as side-by-side lanes. Both run centre to centre on the same line, so a pair shows as one line with a head at each end.
- **Link width:** every link has one width (4.5 px). In the design the width shows passes (2.5 to 8.2 px).
- **Arrowhead size:** heads have one size, and are always three quarters as wide as long. In the design a head grows with its line.
- **Link ends:** a link starts 5 px outside its source as well, where the design has 4.
- **Name halo:** the labels' halo is the theme's navy, thin, where the design has a 3.5 px halo in the pitch colour. The position label has no letter spacing.
- **Pictograms:** the tilted card and the arrows are pictures, which is fine for pictograms.
- **Not attempted:** the dashed stroke for substitutes (not in the sample data) has no counterpart, because there is no stroke.

## What was hard

- **Baselines:** in render 1 the label line was too high, from a sign error in the baseline arithmetic, and "CB" sat lower than the name. `stack` aligns the edges of boxes, not baselines, so texts of 12.5 px and 9.5 px need a `pin` with a computed offset.
- **Arrowheads:** in render 2 the heads were hard to see on 4.5 px links. The head size had to go up to 12 to get a head about 9 px wide.
- **Padding pictures:** pictures that touch the edges of their viewBox bleed into their neighbours in the atlas, so the pictograms get a unit of padding. That changes the gaps in the stack.
- **Link width:** `linkWidth` is in device pixels, so it is multiplied by `devicePixelRatio`.
