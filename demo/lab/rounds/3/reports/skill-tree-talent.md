# skill-tree-talent

Look: `demo/lab/looks/skill-tree-talent.js`. 2 renders. Fidelity: partial (every element is there, but the medallion is turned 90°, gradients are flat and the links are plain).

## What I built

Everything is in the design's pixels, scaled by 0.25 (a medallion is 21 units across).

- **Medallion (the port):** the view's `hexagon` with a 3 px frame stroke and a flat fill.
- **Inner frame:** a clear hexagon with a 1 px stroke. To size a hexagon by the middle of its line, the outline is `r + width / √3`.
- **Keystone:**
  - Two more frames, at 47 px and 42 px.
  - Six spikes, each a narrow sweep (±1.4°) of a clear disc with an 8 px stroke, which covers 57 to 65 px from the centre.
- **Maxed glow:** three clear hexagons with 3.5 px strokes at 30%, 18% and 8%, made before the port so they are drawn under it.
- **Available state:**
  - A dashed hexagon ring at 49 px (`dash: [4, 4]`, 85%).
  - A learn badge: a disc with a cut-out stroke and a plus made of two pills, pinned at `[0.75, 1]`, the upper-right vertex.
- **Locked state:** a lock badge (a disc with a stroke, around a padlock picture), pinned at `[0.5, 0]`.
- **Pictograms:** SVG strings with their own linear gradients (pictorial content), 5 px above the centre.
- **Rank pips:** filled or stroked diamonds in a `stack('right')`, 25 px below the centre.
- **Name plate:** a box `around()` the name, pinned under the medallion.
- **Rank or requirement line:** pinned by its baseline 14 px under the plate (`pin(more, plate, 'bottom', {gap, anchor: 'baseline'})`). The module's halo in the background colour gives the 3 px halo the design asks for.

## What differs and why

- **Orientation:** the view's hexagon has its points at the left and right, and a mark can't be turned, so the medallion is flat-topped and 84 × 73 instead of 73 × 84. This moves three things:
  - The learn badge sits on the vertex 30° from the top instead of 60°.
  - The lock sits in the middle of the flat bottom side instead of on a bottom vertex.
  - A keystone gets spikes on all six vertices (there is no bottom vertex to keep free for the lock).
- **Gradients:** the medallion's radial gradient is a flat #211a33 (#16131f when locked), and the page's radial background is a flat #16121f. Shapes have no gradients.
- **Glow:** three hard-edged bands instead of a blur. The spec allows this approximation.
- **Spikes:** their ends are square, and they widen slightly outwards, because a sweep is cut along radii.
- **Letter spacing:** made with hair spaces (U+200A) between the letters, since a text has no letter spacing.
- **Links:**
  - One width (3 px) and a colour by the child's state.
  - The active link's under-glow and highlight, the dashed locked links and the chevron at the midpoint are not possible.
  - Arrowheads are off, because the design has none, so the direction is not shown at all.

## What was hard

- Choosing between the flat-top hexagon and drawing a pointy-top one in an SVG picture. I kept the view's hexagon so that the frames, the dashed ring, the glow and where links meet the outline all stay marks.
- Finding a vertex: it is share arithmetic (`[0.75, 1]`), because a pin can't name a vertex.
