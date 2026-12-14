# flowchart-shapes

Look: `demo/lab/looks/flowchart-shapes.js` (about 56 lines without the sample data). One render.

## What I built

One design pixel is 0.1 scene units. The `outlined(kind, size, fill, stroke, width)` helper
builds a stroked outline from two shapes: the port in the stroke colour, and the fill shape
pinned to its centre. For a pill or a box, the fill is inset by the stroke width and the corner
radius changes with it. For the diamond, both shapes are scaled from the design size so the
stroke is 1.5 px wide along the slanted sides too: the half-diagonals grow by
`(width/2) * hypot(a, b) / (a*b)`.

- The label is pinned to the port's centre, with an offset so its baseline is 3 px above the
  middle when there is a detail line. The detail line sits 16 px under the label's baseline.
  The `io` node's envelope and label form a `stack('right', ..., {gap: 6px})` centred as one
  row.
- The step badge is a white disc with a coloured disc over it and the number in the middle.
  It is pinned at the point `[0, 1]` of the port's box: the corner of the bounding box, not the
  outline, as the spec asks.
- When selected, the node gets four ringed discs pinned to `top/right/bottom/left` with anchor
  `center`, which on the diamond are its points. The dashed selection box is made before the
  port, so it is drawn under it.

## What differs, and why

- **No parallelogram shape.** The `io` outline (fill and stroke) is an SVG picture over a
  transparent rect port. That is an outline drawn in a picture, so it counts as a gap. Its port
  is the rect, so links and rings follow the box, not the slant.
- **No dashed stroke.** The selection box is an SVG picture too.
- **Links don't use named ports.** A link ends at the port's border along the line to the
  other node's centre. So there are no N/E/S/W ends, and the badges (drawn over links) hide two
  of the arrowheads.
- **No orthogonal routing.** Links are straight.
- **Links carry no labels.** The "Yes" and "No" labels are missing.
- **The two opposite links overlap.** `ok → validate` and `validate → ok` are drawn as one line
  with a head at each end.
- **Arrowheads take the link's colour.** `#455a64` heads on `#607d8b` lines are not possible.
- **No dot-grid background.** Only a background colour is available.
- **The layout is a force layout.** The flow isn't top to bottom.

## What was hard

Nothing in the node itself. The diamond's stroke needed a little geometry, and anyone who wants
a stroked diamond has to work it out the same way. The marks API composed everything else on the
first try. The gaps are in what a shape can be (parallelogram, stroke, dash) and in links.
