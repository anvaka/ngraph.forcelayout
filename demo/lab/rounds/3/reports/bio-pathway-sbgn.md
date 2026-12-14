# bio-pathway-sbgn

Look: `demo/lab/looks/bio-pathway-sbgn.js` (60 lines of look and helpers). Renders: 2 (an overview, then a zoom on the
product). Scale: 1 scene unit = 10 px of the design.

## What I built

- **Macromolecule**: a 12 x 5.2 `box` (`corner: 1`, `#e8f0fe`, 0.15 `#1a237e` stroke) with its name in the middle.
- **Unit of information and state variables**: a `rect` or a `pill` put `around()` a 9.5 px text, with the design's
  "text + 8" or "text + 14" padding and a 1.6 height. The unit is pinned at `[0, 1]` of the body by its left middle,
  offset 0.8: it straddles the top border, its left edge 8 px in. A state variable is pinned at `[1, 1]` or `[1, 0]` by
  its right middle, offset -1.4: on the named border, its right edge 14 px in.
  - An empty value is grey.
  - A changed one is `#fff59d` and bold.
- **Complex**: a cut-corner box, which isn't a shape. I composed it:
  - two crossed filled rects;
  - four quarters of 2.4 diamonds at the corners (`sweep` of each corner's quadrant), whose stroke is the cut;
  - four thin rects for the straight sides.

  Its subunits are smaller macromolecules in a `stack('right')` pinned 1.2 in and 1.4 down from its top-left, and its
  name sits by its baseline 1.8 above the bottom. Its width comes from the number of subunits.
- **Process**: a white 1.6 square with a 0.15 `#333` stroke and two 1.2 stubs pinned to its left and right. Its port
  is a clear 4 x 1.6 rect that spans the stubs, so a level arc ends at a stub's outer end. An arc from above ends at the
  square's top.
- **Arcs**: `linkArrow` is a function of the link. Production gets `'to'`, a filled head; consumption and catalysis get none.

## What differs and why

- **Arc heads**: catalysis should end in an open circle. There is one head shape, so it has none. Stimulation (an
  open triangle) and inhibition (a bar) couldn't be drawn either.
- **The production head is hidden** in this layout. The arc comes into AKT1 from above and ends at the body's border,
  as the design asks ("arcs must stop at the body"), but there the "mt:prot" tag straddles the border. Every mark is
  drawn over every link, so the tag covers the head. There's no way to put a link over some of a node's marks.
- **Ports with a role**: substrates should come in at the left stub and products leave at the right one, whatever the
  layout. Links run along the line between middles, so the clear port only gets level arcs right. The force layout
  doesn't put the substrate left and the product right, so the arcs come in at angles. The catalysis arc should come
  in on a free side (top or bottom) and never at a stub. It does here only by chance.
- **Orthogonal arcs** are straight lines.
- **The complex** is a composite of 11 marks. Its port is a clear rect, so a head would end at the rect's corner
  rather than at the cut. This design has no head into the complex, so it doesn't show.

## What was hard

- The octagon: there's no cut-corner shape, and SBGN gives the cut corners meaning (complex vs macromolecule), so a
  rounded box would be wrong. Swept diamond quarters made it work, but it's 11 marks.
- Order: I first made the subunits before the octagon's marks, which would have drawn them under it. Drawing order is
  creation order, so the outline had to be made first, before I knew it would hold anything.
- Tags on borders were easy: `[x, y]` points of the body with a side anchor and an offset do exactly "centered on the
  border, n px in from the edge".
