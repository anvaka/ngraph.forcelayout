# pedigree-individual

Look: `looks/pedigree-individual.js` (37 lines of look code). 2 renders.

## What I built

The port is the symbol, 44 px at 0.25 unit per px: a `rect` for male, a `disc` for female, a `diamond` for unknown. It is clear, with the 2 px outline as its stroke. Under it (layer -1) are:

- a white shape of the same kind;
- the condition fills: the same kind again, split with `sweep`. One condition fills it, two use [180, 360] and [0, 180] for left and right, and three or four use quadrants from the top left. A sweep on a rect gives exact halves and quadrants, so the fills are clipped to the symbol with no extra work.

Over the symbol:

- the carrier dot, white when the symbol is filled;
- the deceased slash;
- the proband arrow, pinned at the symbol's `bottom-left` corner point with its tip as anchor and a 3 px gap along the diagonal, with the bold `P` pinned to its tail.

Under the symbol, the id's baseline is 24 px under the symbol's bottom (`pin(id, symbol, 'bottom', {anchor: 'baseline', gap})`). Each detail line goes 14 px below the one before (`pin(line, prev, 'baseline', {offset: [0, -14px]})`); empty fields make no line. The union node is a tiny clear disc.

## What differs and why

- **The slash and the arrow are SVG pictures.** Both are lines at 45 degrees, and no mark draws a line or turns a shape. That counts as a gap in the API: outlines drawn in a picture.
- **The links are straight, from middle to middle.** The design wants orthogonal lines: a partner line from the side midpoint, a sibship line, and drops into the top centre of each child. The force layout also doesn't put generations in rows, so the drawing is a cross through the union instead of a family tree.
- **The key and the generation numerals are left out.** They belong to the diagram, not to a node, and the marks API only makes node marks.

## What was hard

Getting the outline over the fills. The port's stroke is drawn just over the port, so fills made after the port cover it. The answer was a clear port with the fills on layer -1 under it. The first font, Georgia, has old-style digits, so I changed it to Times.
