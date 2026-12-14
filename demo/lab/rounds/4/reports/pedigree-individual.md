# pedigree-individual

Look: `demo/lab/looks/pedigree-individual.js`. 1 render. About 52 lines without the sample data.

## What I built

0.25 scene units per design pixel, so a symbol is 11 units.

- **Symbol.** Square, circle or diamond by sex: white, with a 2 px outline as the port's stroke.
- **Condition fills.** These are shapes of the symbol's own kind, cut with `sweep`: whole for
  one condition, halves for two, quadrants clockwise from the top left for three or four. The
  sweep works the same on a square, a circle and a diamond. The port's stroke frames them, so
  the outline stays on top.
- **The rest of the symbol.** The carrier dot is white on a fill. The deceased slash overshoots
  10 px at each end. The proband arrow's tip is 3 px off the lower-left outline (a corner pin
  with a gap), with the "P" past its tail.
- **Text.** The id sits 24 px under the symbol, then a line every 14 px, baseline to baseline:
  age, one line per onset, and the test result in monospace. Missing fields leave no gap.
- **Union node.** A tiny clear port.
- **Links.** 1.6 px, #1d1d1b, no heads. Partner links end at the middle of the symbol's side
  that faces the union (two shapes share one end name), and child links at the middle of the
  child's top.

## What differs and why

- **The links are not orthogonal.** The partner line, the drop from the union, the sibship line
  and the drops into each child are straight diagonals. There is no orthogonal routing, the
  force layout doesn't put generations in rows, and a T-junction through the union can't be
  one polyline. The ends are where the notation puts them, but the lines run differently.
- **The slash and the arrow are pictures.** Marks are level, and there is no line or segment
  mark and no rotation. These are lines drawn inside a picture, which counts as a gap in the
  API.
- **Links have butt caps.** There is no cap option for links.
- **Not drawn.** The generation numerals and the key are drawing furniture, not nodes.

## What was hard

- Baseline-to-baseline spacing (every 14 px) takes one pin per line, against the line before.
  `stack('down')` spaces boxes, not baselines.
- Otherwise it was direct. `sweep` makes the condition split one line per condition, for every
  shape.
