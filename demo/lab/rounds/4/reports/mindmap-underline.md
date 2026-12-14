# mindmap-underline

Look: `looks/mindmap-underline.js` (69 lines of look, helpers and link options). 4 renders:

1. The full view.
2. A zoom on Landing page, which showed a halo on the chip text.
3. The full view after mixing the chip colour.
4. The full view with longer springs, so the links clear the topics.

## What I built

- **The central topic** is a `'box'` with corner 1.4 (`#2d3047`), sized by `around()` a row of the rocket (an SVG picture) and the white bold title. It has a least height of 4.4 units (1 unit = 10 px).
- **A branch topic's port is its underline.** It is a `'rect'` in the branch colour, 0.3 thick at depth 1, and 0.2 thick at depth 2 in a lighter tint (25% toward white). The pins:
  - The name's baseline is pinned 0.45 above the line, with `anchor: 'baseline'` on the y axis only.
  - The icon or task box is pinned 0.3 inside the line's left end on x, and to the name's middle on y.
  - The name follows the icon on x.
  - The priority disc or progress chip follows the name, centred on it.
  - The collapsed-count ring sits on the line's right end.

  The line's length is measured before making it: `textSize()` plus the known widths and gaps.
- **Where links end.** Each underline has a zero-size shape named `'end'` at each end, and the pill has one just inside the middle of each side. `linkEnd: () => 'end'`, so a link joins the nearer end. A child to the left of its parent is joined at its right end, as in a balanced mind map.
- **Links** take the child's line colour and are exactly as wide as the child's underline (`{scene: 0.3}` or `0.2`), so they flow into it. No heads.

## What differs and why

- **No taper.** A link has one width. The ribbon from the root should start 8 px thick and narrow to 3. I used the child's thickness so the join with the underline holds, so the root's end is thin.
- **No S curves.** The design's ribbons leave and arrive horizontally. `linkPath` is relative to the link's own direction and fixed per link, so it cannot keep the ends horizontal as the layout moves. The links are straight.
- **The layout is not a mind map's.** Children land on both sides and above or below. With longer springs the straight links read as steps, but not as the design's fan to the right.
- **The collapsed count stays on the right end.** On Engineering, which landed left of the root, the link comes in at its right end, right where the count ring sits. The count belongs at the outer end, which depends on where the layout put the node. The look cannot know that.
- **No join at an angle.** Where a link meets the underline at an angle, its square end leaves a small notch beside the line's end. Nothing joins a link to a mark.
- **Chip colour mixed by hand.** I mixed the chip's 20% tint with the background in the look. With a see-through chip over the background, the chip's text got a background-coloured halo, which showed as a pale rim on the tinted chip.

## What was hard

- **Sizing one axis.** `around()` sizes both axes, and I wanted the underline's width only. So I measured the content myself with `textSize()`.
- **Three pins per axis.** The underline sets the lead's x and the name's y, the name sets the lead's y, and the lead sets the name's x. Doing that without a cycle took per-axis pins. It works, and the cycle errors are clear, but it took thought.
- **Links are the weak part.** Width per end, curves with set tangents, and marks that follow the side a link uses are all missing. The nodes themselves came out faithful on the first render.
