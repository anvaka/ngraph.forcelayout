# bayes-belief-bars

Look: `demo/lab/looks/bayes-belief-bars.js`. Render: `demo/lab/renders/bayes-belief-bars.png`. 1 render, 41 lines of look and helpers.

## What I built

- **Box:** the port is a box in the outline colour, as high as the data needs (26 + 18 × states + 8). A fill box inside it is inset by the stroke width (1, or 1.5 when observed).
- **Header:** the header must be round only at the top. It is a box with round corners, plus a square strip of the same colour over its lower corners. On nodes without evidence a 1 px rect under it is the divider.
- **Placing marks:** a helper `at(mark, x, y, anchor)` turns the mockup's coordinates (from the top-left corner, y down) into `pin(mark, box, [x / W, 1 - y / H], {anchor})`. Each mark goes where the mockup has it:
  - the title, left-anchored at x 10;
  - the eye picture;
  - per state: the name (left at x 10), the percentage (right-anchored at x 96), the bar track and its fill (left at x 104), and the change marker (centred at x 179).
- **Evidence:** the header turns blue with white text and an eye pictogram, and the outline turns blue at 1.5 px. The observed state is bold with a blue bar, and the other states are grey. Change markers are hidden.
- **Links:** they are aimed centre to centre, cut at the box borders, and have a head at the child, as the spec says.

## How it differs from the design

- **The down marker is a picture.** The `triangle` shape only points up, so the up marker is a shape and the down marker is a small SVG picture.
- **Fonts:** the monospace digits are whatever `ui-monospace, SFMono-Regular, Menlo, monospace` resolves to in Chrome. They are close to the mockup's.
- **Layout:** the force layout does not put parents above children.

## What was hard

Nothing blocked me; it was right on the first render. Copying a mockup's coordinates works well with `pin` to a point of the box plus an `anchor`, once you flip y. These still take workarounds:

- **Columns:** the natural build, a column of rows made with `stack`, does not line up columns, such as numbers right-aligned at one x. Every mark is placed against the box instead.
- **Corners:** a box can't round only some of its corners.
- **Strokes:** there is no stroke, so the outline is two boxes.
- **Triangles:** a triangle can't point down.
- **Link width:** `linkWidth` is in device pixels, so it is multiplied by `devicePixelRatio`.
