# flowchart-shapes

Look: `demo/lab/looks/flowchart-shapes.js`. Renders: 2. Fidelity: partial (the nodes are close;
the design's named ports and orthogonal links are not possible).

## What I built

- The port is the step's outline at the design's size: a pill (stadium), a rect, a diamond, or a
  rect for the I/O step. It is drawn clear (`nodeColor` 0xffffff00).
- The 1.5px stroke is the stroke's color with the fill's color over it, both pinned to the port.
  For the diamond I computed the outward offset by hand.
- The I/O parallelogram is an SVG picture over the clear rect port, because there is no such
  shape.
- The label and detail are a `stack('down')`, pinned to the port's middle. The envelope icon and
  the label are a `stack('right')`.
- The step badge sits on the box's top-left corner even where that is outside the outline:
  `pin(outline, port, 'inside-top-left', {gap: -radius})`, with `ink: 'light'` for the number.
- The selected decision has 4 port handles, each a disc over a disc pinned to a side with a
  negative gap. Its selection box is four 1px bars.

## What differs and why

- **Links aim at the centre and end at the outline.** The design's named ports
  (N/E/S/W, fromPort/toPort), orthogonal routing, the W-to-W loop and the Yes/No labels can't
  be done. The two links between `ok` and `validate` overlap as one line.
- **I/O links end at the box, not the slanted sides.** The parallelogram is only a picture, so
  links stop at the rect around it, and the E/W sides are 10px off.
- **The selection box is solid, not dashed.** Render 1 drew it as a blue rect with a white rect
  inside. Links run under every mark, so the white rect hid the heads that end at the diamond.
  Four bars fixed that.
- **The process rect has square corners** (the design's are 4px). A `'box'` mark's corner is a
  share of its side set for the whole module (0.25, so 14px).
- **Labels are in the dark ink**, not each kind's dark shade (no per-text color). The page has no
  dot grid.

## What was hard

- **Getting the box's corner, not the outline's.** I first tried
  `pin(badge, group(port), 'top-left')`. It drops the badge silently: `layOut()` returns no
  marks, because nothing is reached from the port through a group that holds it.
  `'inside-top-left'` with a negative gap works, but it is a trick.
- **Making a port clear.** A clear port needs a color that isn't 0, since 0 means "the
  default".
