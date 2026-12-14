# bio-pathway-sbgn

Look: `demo/lab/looks/bio-pathway-sbgn.js`. Render: `demo/lab/renders/bio-pathway-sbgn.png`. 2 renders, 61 lines of look and helpers.

## What I built

- **Macromolecule:**
  - The body is an outlined box. `outlined()` makes a shape of the stroke colour that is the size plus the stroke width, and a fill shape the size minus it, with the corner radius adjusted by half the stroke.
  - The label sits at the centre.
  - The unit of information is an outlined rect around its text, and each state variable an outlined pill around its own. Each is placed by two pins on single axes:
    - x: `inside-left` or `inside-right` with the inset as the gap;
    - y: `top` or `bottom` with `anchor: 'center'`, so its middle sits on the border.
  - A changed state variable is yellow and bold, and an empty one has grey text.
- **Process:** the port is a clear 40 × 17.5 rect that spans the two stubs. Links that come from the left or the right end at the stubs' outer ends, and a link from above ends at the square. Inside it are the two stub rects and an outlined square.
- **Complex:**
  - The port is a clear rect, sized in JS from the number of subunits.
  - The octagon is an SVG picture.
  - Each subunit is a smaller outlined macromolecule. They go in a `stack('right')` pinned at `inside-top-left`.
  - The name is pinned at `inside-bottom`, on the baseline the spec gives.
- **Links:** only production links have a head (a filled triangle).

## How it differs from the design

- **Fixed ports:** the process node's ports have no fixed role. Links end where the straight line from the centre meets the port, and the force layout does not keep substrates on the left and products on the right. In the render the production link leaves from the bottom of the square.
- **Catalysis head:** the catalysis link has no open-circle head, because there is one head shape. It looks like a consumption link.
- **Straight links:** links are straight, where the design's are orthogonal.
- **The octagon is a picture.** There is no octagon or cut-corner shape. That is an outline drawn in a picture, which counts as a gap in the API.

## What was hard

- **Text over a picture (library behaviour):** in render 1 the complex's name had a white halo on the lavender fill. Ink only looks at shapes under a text, so a text over a picture is taken to be over the background. I put a fill-coloured rect under it.
- **Sizing the complex:** it should be `around()` its subunits, but a picture's size is fixed when it is made. So the octagon's size is computed in JS from the subunit count.
- **Half-stroke arithmetic:** a stroke is centred on the outline. So to keep the decorations centred on the true border, every inset gets a 0.6 or 0.75 correction.
- **Measuring text:** a text can't be measured before it is made, and a made but unused mark is an error. So the subunits' 11 px vs 12 px label size is a rule on the number of characters.
- **Link width:** `linkWidth` is in device pixels, so it is multiplied by `devicePixelRatio`.
