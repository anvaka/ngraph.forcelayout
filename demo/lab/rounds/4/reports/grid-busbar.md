# grid-busbar

Look: `demo/lab/looks/grid-busbar.js`. 3 renders (one of them a `--node` zoom). About 158 lines
without the sample data.

## What I built

0.1 scene units per design pixel.

- **Busbar.** The bar is the port, with its length from its ports. Behind it is the halo: the
  voltage colour at 12%, or for an alarm amber at 10% with a dashed amber stroke. The name and
  the reading are right-aligned on the bar's centre line. The amber alarm triangle has its "!"
  cut out with two marks in the background colour. Each port is a stub and a breaker square:
  solid when closed, hollow in the voltage colour when open, hollow amber when tripped, with
  its OPEN or TRIP tag.
- **Breakers as link ends.** A breaker whose link is in the graph is a named end (`end:` the
  neighbour's id), so the link leaves the square's outline.
- **Ports to equipment outside the excerpt.** They have a line that fades out, the flow
  chevron, the MW reading and the far end's name. A dead line is grey.
- **Generator.** A disc with a 2 px stroke and a sine picture, two lines of text and the
  output bar.
- **Transformer.** Two winding circles 18 px apart, each a named end ('hv', 'lv'), so the HV
  link meets the upper circle and the LV link the lower one. Beside them are the text and the
  loading bar, amber at 78%, with its percentage.
- **Links.** 2 px in the voltage colour of their kV and no heads. A chevron turned with the
  link sits on its middle, and the MW reading lies level beside it.

## What differs and why

- **The links are straight and diagonal.** There is no orthogonal routing. Together with the
  force layout (the generator ended up to the right of its bus), the drawing loses the
  single-line diagram's vertical structure. The generator's link crosses the bus's own L-214
  line, and the "61 MW" reading lands on "L-219 · KELSO".
- **Port order.** The spec orders ports by the x of their neighbour so that links don't cross.
  A look is laid out once and doesn't know where the neighbours are. The ports follow the
  data's order, at least 90 px apart, and wider where two far-end names on one face would touch
  (render 3).
- **The fade is stepped.** A shape has one colour, so the line to outside equipment is 8 rects
  of falling alpha.
- **Labels in link axes.** A link mark's offset is along and across the link, so the MW reading
  is "left of the flow". That is right of a downward link, as in the design, but left of an
  upward one.
- **No dot grid.** The background is the flat colour.
- **Chevrons are pictures.** There is one head shape, a filled triangle, so the open chevrons
  are small SVG pictures, turned with the link.

## What was hard

- The overlapping windings: a stack's `gap` can't be negative, so the lower circle is pinned
  to the upper one with an offset.
- Everything else went the first time. `linkEnd` with named ends is exactly what a busbar
  needs, and pins with `axis` give "right-aligned, baseline 3 px below the centre line" in two
  lines.
