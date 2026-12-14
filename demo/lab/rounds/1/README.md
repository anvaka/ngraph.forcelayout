# Round 1 (2026-12-14)

This round tested the first marks API: `shape`, `text`, `picture`, `around`, `stack`, `pin` and
`group`, as they are in the commit that added this folder.

## How it ran

- A designer agent made 12 node styles. It was told not to look at any code, so the designs are
  not shaped by what the API can do.
- Three developer agents rebuilt four styles each with the marks API. They checked every attempt
  with `tools/render.mjs`.
- A critic agent compared each render with its mockup and tested the developers' "not possible"
  claims by writing looks of its own (`looks/*--critic.js`). It also reviewed the code and ranked
  the gaps.

The structured reports are in `results.json`, the developers' notes in `reports/` and their looks
in `looks/` (the paths in `results.json` are where the looks were during the round). The looks
were written for the API of this round: later rounds changed it.

## Results

All 12 designs were rebuilt. No look needed text or layout drawn inside a picture to get around
the API. The looks are 20 to 67 lines long (52 on average), and they took 23 renders in all.

| Design | Developer | Critic | Ease (1 to 5) | Lines | Renders |
| --- | --- | --- | --- | --- | --- |
| kg-entity-dot | close | close | 4 | 20 | 2 |
| org-person-card | close | close | 2 | 59 | 4 |
| db-table-schema | close | partial | 4 | 54 | 3 |
| infra-monitor-ring | close | close | 2 | 59 | 1 |
| social-avatar-ring | close | close | 3 | 55 | 2 |
| mindmap-underline | close | partial | 3 | 62 | 2 |
| flowchart-shapes | partial | partial | 2 | 54 | 2 |
| bayes-belief-bars | close | close | 4 | 38 | 1 |
| dep-package | close | close | 2 | 67 | 2 |
| transit-station | partial | partial | 2 | 55 | 1 |
| crm-deal-card | partial | close | 3 | 49 | 2 |
| bio-pathway-sbgn | close | partial | 3 | 50 | 1 |

What held up was placing marks with `pin`, `around` and `stack`, and the developers said so. The
critic downgraded three looks because their designs draw attach points that the links ignore.

## Bugs

All four were reproduced in Node after the round.

1. **A mark pinned to a group is dropped with no error.** `pin(dot, group(port), 'top-left')`
   leaves no marks, and so does a pin to a `stack()` that nothing places. The relation that ties
   a group to its members lists only the members, so the walk from the port never reaches the
   group or what is pinned to it.
2. **The port's own color is not drawn.** `nodeMarks()` gives the view a size and a shape but no
   color, so the view draws the port in `nodeColor`. The text ink is still picked for the port's
   color. Nine looks repeated their color logic in `options.nodeColor` because of this.
3. **The draw order depends on the order the relations were written.** With `pin(badge, port)`
   written before `around(port, fill)`, the fill covers the badge. Swap the two lines and the
   badge shows. The README says relations can be made in any order.
4. **Ink comes from the smallest box under a text, not the shape it is drawn on.** Alpha is
   ignored, so a transparent frame gives white ink and a 20% white chip gives dark ink. The
   library's own `withBadge` gets dark ink on its red badge when the node's underline is smaller
   than the badge.

These are smaller, and were also confirmed:

- An empty `stack()` throws "A group needs at least one mark". Empty lists are ordinary data: a
  table with no columns, a package with no license.
- Unknown option names are ignored silently, such as `text('x', {color})` and
  `pin(..., {offset})`. A CSS color string such as `'#ff0000'` becomes transparent black.
- A mark shared by two nodes gives an error that names the same relation twice.
- A corner pin on a 'box' uses a fixed corner of 0.25, while drawing uses the `corner` option.

## Not reported by any developer

- Links run through a node's own outside labels (kg-entity-dot, infra-monitor-ring,
  social-avatar-ring). The text halo does not hide a link.
- Arrowheads hide under badges (dep-package, bio-pathway-sbgn).

## Gaps, ranked

The first number is how many of the 12 looks each gap touches.

1. **Text color (12 looks, small).** Every mark takes `color`, CSS or `0xRRGGBBAA`. A text's color
   replaces its ink, and `'auto'` stays the default.
2. **Strokes: outlines, hollow shapes, dashes (12, medium).** `shape(kind, {color, stroke,
   strokeWidth, dash})`. The shader already has each outline's distance, so a stroke is a band
   of it. Six looks wrote their own outline helpers.
3. **One draw order for all marks (9, medium).** Marks are drawn in the order they were made,
   whatever their type.
4. **Corner radius per mark, in scene units (8, small).** `shape('box', {corner})`. The same value
   serves drawing and corner pins.
5. **Precise placement (8, small).** `pin(mark, target, spot, {anchor, offset: [dx, dy]})`.
   `anchor` is the mark's own point that goes on the target's spot, and a spot may be fractions of
   the target's box. This replaces empty texts used as points, and hand-computed gaps.
6. **Link anchors (8, large).** Links can attach to marks other than the port: a table's row, a
   side port, the end of an underline. `anchor(mark, name)` in a look, and `linkEnds(link)` picks
   one at each end. Links are always cut at the border they end at. This frees the port to be the
   node's body again. Today looks turn the port into a mask, a clear shape or a speck.
7. **Marks on links (7, large).** A link has a look made with the same compose API: a label pill
   at the middle, a crow's foot or a bar at an end, turned with the link. Label nodes in the
   graph are no substitute: the critic tried them, and the links kinked and the layout got worse.
8. **Link style per link (7, medium).** Every link option takes a value or `link => value`, as
   `linkColor` does: width (a pair tapers), dash and head color.
9. **Text that fits a width, and stacks on baselines (8, medium).**
   `text(value, {maxWidth, fit: 'shrink' | 'ellipsis'})`, and `stack(..., {align: 'baseline'})`.
10. **Links kept off a node's own labels (6, medium).** A halo around texts over the background
    hides the links under it. Arrowheads draw above node marks.
11. **Rotated marks (3, medium).** `{rotate: degrees}` on any mark. The box used for layout is the
    box around the turned mark.
12. **Partial rings (2, medium).** A stroked shape takes `sweep: [from, to]` for gauges and story
    rings.
13. **Pictures clipped to an outline (2, small).** `picture(source, {clip: kind})`.
14. **Shapes sized by content on one axis only (3, small).**
    `around(shape, content, pad, {axes: 'x'})`.
15. **Outlines beyond the fixed list (2, large).** A polygon shape. Add it only if rotation and
    pictures over clear ports still leave link ends wrong.
16. **Soft edges for shadows and glows (3, small).** `shape({soft})` spreads the edge.

## Out of scope for a force-layout graph library

- Transit route geometry: 45° bends, parallel lines offset through a shared station, markers
  turned to the line.
- Orthogonal routing and tree buses (org-person-card, flowchart-shapes, bio-pathway-sbgn). That
  is layout work. At most, the view could accept link paths that an app computes.
- Gradients across arcs, and letter spacing. Pictures can do these.

## For the next round

The critic's suggested order:

1. Fix the four bugs, check option names, and accept CSS colors.
2. Add text color, a corner per mark, and pin anchor and offset (all small).
3. Add strokes.
4. Draw marks in the order they were made.
5. Let link options be functions of the link.
6. Design link anchors and link looks together (large).

The harness now passes `options.view` and `options.marks` through, because some round-1 "missing"
corner and width claims came from the harness, not the API.

Rerun the same 12 designs after each change, and compare lines, renders and fidelity with the
table above. Also ask for new designs, so the API is not tuned to these 12.
