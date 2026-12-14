# kg-entity-dot

Look: `demo/lab/looks/kg-entity-dot.js`. Renders: 2. Fidelity: close.

## What I built

- The port is a disc of radius r + 3 (r + 7 on the focused node), in the background's color, so
  link heads stop at the dot's halo exactly as in the design.
- Over it is the dot, a disc of radius r - 1.25: a 2.5px halo stroke takes that much off the fill.
  The radius comes from sitelinks and the color from the type.
- The focus ring is two discs over the port, the type's color at r + 6 and the background's at
  r + 4.
- The name is `pin(name, dot, 'right', {gap})`. The id and type line is
  `stack('down', [name, about], {align: 'start'})`. The capitals of a text sit in the middle of
  its box, so the name is centred on the dot with no extra work.
- Labels are part of the node's room, so the layout keeps other nodes off them (0 overlaps).

## What differs and why

- **The id and type line is near-black, not grey #8c8a84.** `text()` takes only
  `ink: 'auto' | 'dark' | 'light'`. Over the background a text gets the theme's text color, and
  there is no per-text color.
- **Link labels (predicates) are missing.** Marks belong to nodes, and links have none.
- **Arrowheads take the link's color** (#b9b6ae, not #9a9893), and links have the lab's default
  width.

## What was hard

- **The port ignores its own color.** `shape('disc', {color})` returned as the port is drawn in
  the view's `nodeColor` (the theme's teal in render 1), with no error. The color is only used to
  pick an ink. The port's color has to be set apart from the look, in `options.nodeColor`.
- **Stacking order is undocumented.** A ring is discs stacked over discs, and they draw in the
  order they are found from the port: the port's relations in creation order, then deeper marks.
  I learned this from `connected()` in compose.js.
