# bio-pathway-sbgn

Look: `demo/lab/looks/bio-pathway-sbgn.js` (85 lines without the sample data). 3 renders. Scale: 1 scene unit = 5 px.

## What I built

- **Macromolecule**: the port is a `box` (120 x 52, corner 10, fill and stroke from the spec) with the name in its middle. The unit of information is a square `rect` around its text. It is pinned at `[0, 1]` of the body with `anchor: [0, 0.5]`, so it straddles the top border 8 px in. State variables are pills pinned the same way at `[1, 1]` or `[1, 0]`, 14 px in from the right. The empty value and the changed state get their own ink, fill and weight. This all went in on the first try.
- **Complex**: a `rect` port sized by `around()` a column (the row of subunit glyphs, then the name), padded 12/14 px. That gives 150 x 96 and lets it grow with its subunits. The subunits are boxes with a minimum size, and their label size is picked with `textSize()`.
- **Process**: a 16 px `rect` port with two stub rects pinned to its left and right. Each stub's outer end carries a tiny disc with `end: 'left'` / `end: 'right'`. Consumption ends at `left` and production starts at `right`, whatever the layout does.
- **Modulation arcs** end on one of the free sides. Two thin clear rects along the top and bottom edges share the end name `free`, so a catalysis arc ends at whichever is nearer and never at a stub. The open catalysis circle is a link mark: a white disc with a stroke at `at: 1`, `offset: [-r, 0]`, so its edge touches the square.
- **Links**: 1.5 px in scene units, #333. The production head is a filled triangle 10 px long; the other arcs have none.

## What differs, and why

- **The complex's cut corners.** There is no octagon or cut-corner shape. I drew a quarter of a diamond on each corner (`sweep` of 90 degrees), filled with the background and stroked, so its outline is the cut edge. Where its swept edges meet the rect's edges, the smoothing leaves a seam. I moved the diamonds 0.4 px out, which hides the seam at the default zoom, but close up there are tiny ticks at the cut vertices. The covers are the background colour, so on anything but a plain background they would show. Links end at the rect, not at the octagon.
- **Head proportions**: a head is 3/4 as wide as it is long (7.5 px instead of 8). Negligible.
- **Layout**: the force layout does not keep substrates left and products right of a horizontal process, so the production arc leaves the right stub and turns down. The ports are honoured; their orientation in the drawing is the layout's job, not something the marks can say.

## What was hard

- Building the octagon. I had to work out the sweep angles (clockwise from 12 o'clock), the draw order (corner covers cross the port's border, so they go over its stroke), and the seam. The seam comes from smoothing in screen pixels, so no offset in scene units fixes it at every zoom.
- An end at a point (a stub tip, the middle of a side) has to be a small invisible shape. It works, and "nearest shape with the same name" is a good general mechanism for "one of the free sides".
