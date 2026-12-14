# dep-package

Look: `demo/lab/looks/dep-package.js` (69 lines without the sample data, three small SVG pictograms included). 2 renders. The second was the same file run again by mistake, with no change. Scale: 1 scene unit = 10 px.

## What I built

- **Card**: the port is a `box` 210 x 64, corner 8. Fill and stroke vary by kind: direct, vulnerable (red 1.2 px), transitive (background fill, dashed 5/4 stroke) and root. The root also gets a 3 px ring at 35% opacity, 3 px outside, on layer -1.
- **Row 1**: the cube is an SVG picture centred at (19, 20). The name is monospace 700, placed by two pins: its left edge 32 px in, and its baseline 24.5 px from the top via `anchor: 'baseline'`. The version chip is a pill around its text (text + 14 px), 10 px from the right and 12 px from the top.
- **Row 2**: fact chips are a `stack('right')` of pills (text + 16 px) from x 12. The update chip is a pill around an up-arrow pictogram and the version, right-aligned.
- **Vulnerability badge**: a pill around the shield and the text, with a 2 px stroke in the background colour as its outline. It is pinned with its middle on the top border, 4 px in from the right.
- **Links** start at a tiny clear shape at the middle of the dependent's bottom edge (`end: 'out'`) and end at one at the middle of the dependency's top edge (`end: 'in'`). Width is 1.5 px, the head 8 px, dashed 5/4 to the transitive package, red at 75% opacity on the vulnerable path. The range sits in a pill (a link mark) at the middle.

## What differs, and why

- **No S-curves.** The spec asks for a cubic with vertical tangents at both ends. `linkPath` points are shares along and across a link's own chord, fixed per link. A tangent can't be tied to a direction of the drawing (down out of the bottom edge, down into the top edge), and the sign of the S depends on where the nodes land. The links are straight between the two end points.
- **Head colour.** The heads should be #6e7681 on a #484f58 line, and the red path's head opaque on a 75% line. A head takes the link's colour, so the heads are in the line's colour.
- **Head proportions**: 8 x 7 in the spec; the view makes heads 3/4 as wide as long.
- **Layout**: the force layout put react-dom above the root and scheduler above react-dom. The bottom-to-top links therefore run under the cards: the line shows between a card's top and the other card's bottom, and the head sits on the dependency's top edge. The marks did what the spec says. A hierarchical layout is outside this API.

## What was hard

- Strokes lie inside the outline and SVG strokes straddle it, so every ring needed arithmetic: the root's glow (219 x 73, corner 11.5) and the badge's 2 px dark outline.
- `'inside-top-right'` takes one gap for both axes; the spec has 10 px from the right and 12 px from the top, so I added an offset.
- Ends at a point need a small invisible shape. That is easy once known.
