# flowchart-shapes

Look: `demo/lab/looks/flowchart-shapes.js`. Render: `demo/lab/renders/flowchart-shapes.png`. 2 renders.
About 68 lines of code, not counting the sample data.

## What I built

- **Shapes by kind:**
  - terminal: a `pill`, 160 × 40.
  - process: a `rect` with a 4 px corner.
  - decision: a `diamond`, 150 × 90.
  - io: a parallelogram. It is not among the shapes, so the port is a clear rect and the outline is
    an SVG picture.

  Each has a 1.5 px stroke in its colour and a fill.
- **Texts:** the label (600, 13 px; 12.5 px in the diamond) and the detail line are pinned by their
  baselines from the middle, 3 px above and 13 px below it. With an icon, the envelope picture and the
  label form a baseline `stack` that is centred as one row.
- **Step badge:** a disc with a 2 px white stroke around the number, pinned at `[0, 1]` (the corner of
  the box). `'top-left'` would put it on the diamond's outline instead.
- **Ports:** four end shapes named N, E, S and W at the middles of the box's sides, 10 px in on the
  parallelogram's slanted sides. They are white discs with a blue stroke when the node is selected,
  and 1 px clear discs otherwise. `linkEnd` reads `fromPort` and `toPort` from the link data, so every
  link leaves and enters at its named port.
- **Selection box:** a clear rect 12 px larger than the node, with a 1 px blue dashed stroke.
- **Links:** #607d8b, 1.5 px, 8 px heads. "Yes" and "No" sit on a white rounded box, as a link mark at
  `at: 0`, 36 or 28 px along the link and 9.5 px to the side.

## What differs, and why

- **No orthogonal routing.** Links are straight between their ports, and the W-to-W link is a large
  two-point curve instead of a bracket that goes 55 px out to the left. `linkPath` points are shares
  of the chord. They can't say "leave S downward" or "run vertically", so a link can't leave a port
  along the port's direction.
- **The layout runs left to right, not top down.** The S-to-N links therefore run almost along the
  nodes' top and bottom borders. Nothing a look can say asks the layout for a flow direction.
- **Heads take the line's colour.** The design's heads are darker (#455a64) than the line (#607d8b).
- **The parallelogram is a picture**, as the recipe in the docs suggests. That is a missing shape,
  not a solution.
- **There is no dot grid** behind the drawing: the page has only a clear colour.
- **Selection is a data field.** Marks are laid out once from data, so the ports and the dashed box
  can't follow the view's SELECTED flag when the user selects a node.

## What was hard

- Getting the badge onto the box corner rather than the outline needed the `[x, y]` form of `pin`.
  The docs explain this.
- Ports that show only when selected must still exist as end shapes on every node. I used 1 px clear
  discs, because there is no invisible end point.
