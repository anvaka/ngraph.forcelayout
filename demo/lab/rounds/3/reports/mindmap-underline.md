# mindmap-underline

Look: `demo/lab/looks/mindmap-underline.js`. Render: `demo/lab/renders/mindmap-underline.png`.
Renders: 4. Scale: 1 scene unit = 5 px of the mockup (the root is 38 x 8.6).

## What I built

- **Root.** `around()` a box with corner 14 px, holding a row of the rocket (an SVG picture) and
  the title (15 px, weight 700, white). The pad gives the mockup's 200 x 44.
- **Branch topics.** An underline rect in the branch colour, 3 px thick at depth 1, and 2 px in a
  lighter tint (mixed 25% with white) deeper. A row stands on it:
  - icon (a one-colour picture in the branch colour) or task checkbox (a box with a stroke), then
    the text;
  - x from `inside-left` of the underline;
  - y from `pin(row, rule, 'center', {anchor: 'baseline', offset: [0, 6 px]})`, so the text's
    baseline is 6 px above the line, as in the spec.
- **After the text.** The priority dot (6 px gap) and the progress chip (8 px gap) are chained
  stacks, centred on the text.
- **Collapsed count.** A ring pinned `'right'` of the underline with a -1 px gap, so the line runs
  into it.
- **Colours.** The chip fill and its dark ink are mixed from the branch colour.
- **Links.** Each link has its child's underline colour (a `linkColor` function).

## What differs, and why

This is the design the API serves worst, because its links are half of it.

- **Ribbons.** The design's links are tapered ribbons (8 to 3 px, 3 to 2 px) on S-curves with
  horizontal ends. Here they are straight lines of one width (4 CSS px).
- **Attach points.** A branch should enter at the child's underline's left end and leave the
  parent's underline at its right end. A link ends where the centre-to-centre line meets the
  port, and a node has one port for links in and out. I tried three ports:
  1. A point at the underline's left end. Incoming branches join the underline, but outgoing ones
     leave from the same point, and with the force layout a branch from a parent on the right
     ran through the child's own text.
  2. A clear box with the underline across its middle. In a left-to-right tree, its left and right
     midpoints are the underline's two ends. In the force layout, links hit the box's top and
     bottom and float 19 px below the underline.
  3. **(kept)** A clear box over the text with the underline as its bottom edge. A branch from
     below ends on the underline, and no branch crosses text. Branches from above stop just
     above the text.
- **Stopping at the border.** Lines stop at the port's border only with arrowheads, so I set
  `linkArrow: 'both'` with `linkArrowSize: 0.01`. A head that small isn't drawn, but the line is
  still cut at the border. It is an undocumented side effect.
- **Underline length.** `around()` sizes both sides of a shape, and the underline needs its width
  from the row and its height fixed (3 px). I added up the widths of the icon, text, dot and chip
  by hand from `mark.size`.
- **Layout.** A mind map needs a tree layout (children to the right of their parent). The force
  layout places them anywhere.

## What was hard

- **Attach points.** Choosing the port was three renders of trade-offs: no single port gives the
  design's in-at-left, out-at-right attachment.
- **Reading sizes.** Adding up the underline's length from `mark.size` fails for a shape that
  `around()` sizes: its size is null until layout. The first render crashed with
  `Cannot read properties of null (reading '0')`, which doesn't say why. I measured the chip's
  text instead.
- **Port height.** The port's height comes from the text metrics (6 px + 0.36 em + half the
  1.2 em box), worked out by hand.
