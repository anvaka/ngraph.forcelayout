# kg-entity-dot

Look: `demo/lab/looks/kg-entity-dot.js` (20 lines of look and helpers). 1 render.

## What I built

- The port is a disc in the background's colour, r + 3 px (r + 7 px for the focused node). It
  does two jobs: it is the dot's halo, and it is where links stop. So arrows end on the halo, or
  just outside the focus ring, as the spec says.
- The dot is a disc in the type's colour, made after the port so it is drawn on top. Its radius
  is 4 + 0.65 * sqrt(sitelinks).
- The focus ring is built from two discs: the ring colour at r + 6 under the background colour
  at r + 4, both under the dot. Shapes have no stroke, so a ring has to be stacked discs.
- The name is pinned to the port's right with `pin(name, port, 'right')`, which centres its caps
  on the dot. The "qid · type" line goes under it with
  `stack('down', [name, about], {align: 'start'})`, with the gap worked out so the baselines are
  14 px apart. The texts have their own colours, and the theme's text halo comes for free over
  the background.
- Links are #b9b6ae, 1.2 px wide, with 8 px heads (`linkWidth`, `linkArrowSize`).

## What differs

- **Predicate labels on links are missing.** Links carry no marks.
- **The arrowhead is the link's colour,** #b9b6ae. The spec has a darker head, #9a9893.
- **The text halo is the light theme's white,** not the background #fbfaf7. You can't see the
  difference.
- **The force layout puts the nodes elsewhere** than the mockup does. The rooms keep the labels
  apart.

## What was hard

Almost nothing. The one trick was making the port larger than the visible dot, so links end at
the halo and the focus ring doesn't cover the arrowheads. A mark made before the port is drawn
over the links, so a ring under a dot-sized port would hide the heads.
