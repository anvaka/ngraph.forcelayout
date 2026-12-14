# flowchart-shapes

Look: `demo/lab/looks/flowchart-shapes.js` (49 lines of look and helpers). Renders: 2 (an overview, then a zoom on the
parallelogram). Scale: 1 scene unit = 10 px of the design.

## What I built

- **Terminal**: a 16 x 4 `pill`. **Process**: an 18 x 5.6 `box` with `corner: 0.4`. **Decision**: a 15 x 9 `diamond`.
  Each has a 0.15 stroke in its color.
- **I/O parallelogram**: there's no such shape, so I built it from marks:
  - a 14 x 5 `rect` for the body;
  - two quarters of 4 x 10 diamonds (`sweep: [270, 360]` at the bottom-left, `[90, 180]` at the top-right) for the
    slanted ends, whose stroke is the slanted side;
  - two 16 x 0.15 rects for the top and bottom sides.

  Its port is a clear 16 x 5 `rect`, so its left and right sides are the middles of the slanted sides, and level
  links end there, as the design's W and E ports say.
- **Labels**: centered, or with a detail line placed by baselines (`anchor: 'baseline'` with offsets from the port's
  middle). The envelope is an SVG picture in a `stack('right')` with the label. The row is placed by its label's baseline.
- **Step badge**: a 2.2 disc with a white 0.2 stroke and the number, pinned at `[0, 1]` of the port. That is the
  top-left of the bounding box, outside the diamond and the parallelogram, as the design wants. For the parallelogram
  it's offset by 1, because its port is narrower than its bounding box.
- **Selection**: a dashed clear `rect` 1.2 larger than the bounding box, and four handles pinned to the port's `top`,
  `right`, `bottom` and `left` with `anchor: 'center'`. On the diamond they land on its corners, and on the
  parallelogram on its slanted sides' middles.

## What differs and why

- **Links** go straight from border to border along the line between the middles. The design names ports (N, E, S, W)
  per link and routes orthogonally: the W-to-W loop goes out 55 px and comes back. There are no link ports or routing.
- **The "Yes" / "No" link labels** are missing: links carry no marks. I didn't pin them to the decision node instead,
  because the laid-out links don't leave from E and W, so they would label nothing.
- **The arrowhead** is the link's color (`#607d8b`); the design's is darker (`#455a64`).
- **The dot-grid background** is missing: the page has one background color.
- **The parallelogram's outline is a composite.** At its corners the thin rects have square ends, so zoomed far in the
  joins show a notch (1 px or less at normal size). A link that comes in steeply near a top-left or bottom-right
  corner can end on the clear port in the empty triangle outside the drawn shape: the port is a rect, not the parallelogram.
- With the force layout, start's arrow ends at Validate's top-left corner, under badge 1, so it's hidden. Marks are
  drawn over links, and a badge on the port's corner can cover a head.

## What was hard

- The parallelogram: finding that a swept quarter of a diamond is a right triangle whose stroke is just its slanted
  side took some reading of the shader. It works, but it's six marks for one outline, and the joins aren't mitered.
- The rest went smoothly: `[0, 1]` for "the bounding box's corner" and side pins with `anchor: 'center'` for handles
  are exactly what this design needs.
