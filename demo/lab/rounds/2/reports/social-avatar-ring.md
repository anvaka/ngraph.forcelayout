# social-avatar-ring

Look: `demo/lab/looks/social-avatar-ring.js` (35 lines of look and helpers). 2 renders.

## What I built

- The port is a white disc 4 px outside the story ring (or outside the photo when there is no
  ring), so links stop where the spec says. It doubles as a halo on the white background.
- The photo is a `picture()`. The sample data's "portrait image" is filled with the mockup's
  illustrations as SVG strings, each with its own circular clipPath. Its radius follows
  1.5 + 6.4 * log10(followers).
- The story ring is a `picture()` too: an SVG built from the data. It has one arc per story with
  10 degree gaps, clockwise from 12 o'clock, round caps, one user-space gradient across the whole
  ring for unseen stories, #c7c9d1 for seen ones, and a thinner stroke when all are seen. A live
  profile gets one gradient ring.
- With no ring, the 1 px #e3e5ea outline is a disc 1 px larger than the photo, under it.
- The LIVE tag is a box around the text, inside a white box around that (the 2 px outline). It
  is pinned to the ring's bottom with an offset.
- The name row is `stack('right', [name, rosette])`, with the verified rosette as an SVG
  picture. Centre alignment puts the rosette on the caps' middle.
- The column is `stack('down', [name row, handle, chip])`. It is pinned under
  `group(photo, ring, LIVE tag)`, so the first baseline sits about 17 px below whichever of them
  reaches lowest. The followers chip is a pill `around()` the text.
- `linkArrow` is a function: no heads on mutual follows, a head at the followed account on
  one-way follows.

## What differs

- **Drawing the ring as a picture is a workaround.** Shapes have no stroke, no arc and no
  gradient, so I drew an outline inside a picture.
- **Photos are clipped by their own SVG.** A real photo URL could not be clipped to a circle:
  pictures have no clip.
- **"LIVE" has no letter-spacing (0.6).** Texts have no tracking option.
- **Link width is one number for all links** (2 px). The spec wants 1.5 to 2.5 px by
  interactions.
- **The arrowhead is the link's colour,** #cfd9de, where the spec has #a9b4bc.
- **Links run through the label stacks.** They end only at the port, and the force layout
  sometimes brings a link in from below. The Jonas to Mei link crosses Mei's name and ends
  beside the LIVE tag. The texts' halo keeps the names readable.

## What was hard

Working out the baselines. A text's box is 1.2 em with its caps in the middle, while the spec
gives baseline-to-baseline distances. I had to convert each one into a stack gap by hand, using
a guess for the cap height.

The first render had the LIVE tag too narrow. That was my own padding, fixed in render 2.
