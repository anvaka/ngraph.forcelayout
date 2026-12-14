# pedigree-individual

Look: `demo/lab/looks/pedigree-individual.js` (46 lines of look and helpers). 3 renders, one of
them a diagnostic.

## What I built

- **Symbol.** The port is the outline: a 46 px rect, disc or diamond in #1d1d1b. The fill is
  the same shape at 42 px on top, white or the single condition's colour.
- **Two or more conditions.** On a square they are rect marks (halves or quadrants, clockwise
  from top-left), pinned by offsets from the centre. On a circle or diamond they would need a
  clip, so they are an SVG picture of the parts clipped to the shape. That path is coded but not
  in the sample data.
- **Carrier dot.** A 13 px disc, white on a condition fill.
- **Deceased slash.** An SVG picture, 64 x 64, with a corner-to-corner line drawn over
  everything.
- **Proband arrow.** An SVG picture (shaft and head). It is pinned at the port's `bottom-left`
  corner, which on a disc is the point of the circle at 225 degrees, with `anchor: 'top-right'`
  (its tip) and a 3 px offset outward. The "P" is pinned at the arrow's `bottom-left`, 6 px
  further left.
- **Text block.** The id (serif bold 12) and the detail lines (serif 11; monospace 10.5 for the
  test) are a `stack('down')` that leaves out empty fields. It is pinned under the port so the
  first baseline sits about 24 px below the symbol.
- **Union node.** A 0.5-unit disc of colour 0 (clear).
- **Links.** No arrows, #1d1d1b, 1.6 px.

## What differs

- **Links are straight diagonals** from middle to middle through the union point. The notation
  needs orthogonal links: partner lines leaving the symbol's side horizontally, a drop from the
  union, a sibship line and drops into each child's top. The view draws only straight links.
- **No generation rows.** The force layout doesn't put generations on rows (I, II). That is
  outside the look.
- **The slash and the arrow are pictures.** There is no line mark and shapes can't be rotated,
  so lines are drawn inside pictures. That is a workaround, not a solution.
- **No greyscale hatching.** Pictures could do it; shapes can't.
- **The key and generation numerals are not drawn.** They belong to the diagram, not to a node.

## What was hard

- **Seams.** Two rects that meet edge to edge show a hairline of the white fill between them,
  because each shape's border is smoothed. The fix was to overlap the parts by half a pixel at
  edges they share (render 2).
- **A speck from the atlas.** A faint 1 x 3 px grey speck appeared at the top-left corner of the
  arrow picture's box. A diagnostic render without the slash picture made it go away: the
  slash's line reaches the top-right corner of its own cell, and it bleeds into the arrow's
  cell. That is a library bug, see results.
