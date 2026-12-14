# dep-package

Look: demo/lab/looks/dep-package.js
Render: demo/lab/renders/dep-package.png (2 renders)

## What I built

1 unit = 10 px. The card is a fixed 21 x 6.4 `box` in the fill colour. The outline is a box
around it (`around`, pad = stroke width), and that outline is the port. Placement:

- The title (cube picture + bold monospace name, `stack('right')`) is pinned `inside-top-left`.
- The version chip (outlined pill around a text) is pinned `inside-top-right`.
- The fact chips (`stack('right')`) are pinned `inside-bottom-left`.
- The update chip (arrow picture + version) is pinned `inside-bottom-right`.
- The vulnerability badge is a red pill around shield + text, inside a background-coloured pill
  (the 2 px cut-out). It straddles the top border with its right end 0.4 inside the card.

`pin()` has one gap for both axes, so the badge needed a zero-size mark pinned to the card's
top-right corner, and the badge pinned `left` of that mark. The root's glow is a 35% blue box
around a background-coloured gap box around the outline. It has to be the port itself, because
marks always draw over the port. The transitive card's dashed outline is made of dashes:
`stack()`s of 0.5 x 0.1 rects along each straight side (47 marks).

Links are coloured per link: red at 75% on the path to the vulnerable package, grey elsewhere.
Each link has a head at the dependency.

## What differs, and why

- **Text colours.** Grey chip and version text, the dimmed transitive name, amber update text and
  light-blue root chips are all white. `text()` has no colour, only dark/light ink.
- **Corners** are 16 px instead of 8 px (a `box` corner is 0.25 of the shorter side).
- **The dashed outline has no dashes on the round corners.** Arcs of dashes would need many more
  marks.
- **Links.** No range labels at the midpoints (links carry no marks), no dashed link to the
  transitive package, no vertical S-curves from bottom-centre to top-centre, and the head can't
  have its own colour. The root's links end at the glow ring, not at the card edge, because the
  ring is the port.
- In this layout the head into lodash lands under the vulnerability badge, because marks draw
  over links.

## What was hard

- `nodeColor` has to repeat the look's colour logic. The port is drawn in the node's colour,
  whatever `color` its shape mark has.
- The badge offset ("on the border, 4 px in from the right") needs the corner-marker trick.
- The dashes are a real workaround: 4 stacks and 47 shapes for one outline.
