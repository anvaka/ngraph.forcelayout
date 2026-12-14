# pert-activity-grid

Look: `demo/lab/looks/pert-activity-grid.js`. Render: `demo/lab/renders/pert-activity-grid.png`. 2 renders
(the second zoomed in on card B). About 121 lines of code, not counting the sample data.

## What I built

- **Card:** the port, 200 × 120 with a 6 px corner. Its stroke is 2.4 px red when critical and
  1.2 px grey otherwise, and it frames everything inside. A 6% black box at `layer: -1`, 2 px lower,
  is the shadow.
- **Grid:** 1 px rules, captions (8 px bold) and values (13 px monospace bold), each placed by its
  baseline at px offsets from the card's top-left corner. For left- or right-aligned text that takes
  two pins, one per axis, behind a small helper. A FLOAT cell with 0 float gets the pink fill and red
  text.
- **Middle band:** the WBS chip, the one or two name lines at the design's baselines, the owner
  avatar (a disc with initials), the progress track and its fill (`inside-left`), and the percent
  right-aligned by its baseline.
- **Status badges:**
  - done: a green disc with a 2.5 px ring in the background colour and a check (an SVG picture),
    centred on the box corner.
  - late: an orange pill whose clock picture sits on the corner, with "+1d", growing outward.
- **Milestone:** a dark diamond with a red stroke, the day in it, two label lines pinned by their
  baselines under the bottom vertex, and a check badge 20 px up and right.
- **Links:** red 2.6 px with an 11 px head when critical, grey 1.5 px with a 9 px head otherwise.
  - **Ends:** the finish end of a dependency is an end shape on the card's right side and the start
    end on its left. A start end that leaves a card whose left side takes links in leaves from the
    bottom, 30 px from the left corner. Several ends on one side are spread evenly; on C, A's link
    comes in above B's. A milestone takes all of a side's links at its vertex, and where two links
    leave that port, the end shape itself is the fork dot.
  - **Chips:** type and lag ("+2d", "SS +1d") on a white pill with an outline in the line's colour,
    as a link mark at 0.3 of the link.

## What differs, and why

- **No orthogonal routing with rounded bends.** Links are straight from port to port. `linkPath`
  bends by shares of the chord, and which way an S must turn depends on whether the target is above
  or below, which the link function can't know.
- **The layout is not left to right in time order.** The force layout put the chain roughly top to
  bottom. Because the ports keep their meaning (finish on the right, start on the left), several links
  leave a side that faces away from their target and run under their own card. Where they come back
  in from behind, the head is drawn over the card's text, since heads go over node marks.
- **No shared stub before a fork.** The fork dot sits on the milestone's vertex, where both links
  start, not 26 px out.
- **Chips sit at 0.3 of the link**, since there is no "first horizontal leg" to put them on.
- **No letter spacing** on the captions.

## What was hard

- A look gets only its node, so the side ports, which depend on the node's links, are computed in the
  module from its own `links` list. It works, but the look has to know the graph.
- "Text at x from the left edge, by its baseline at y from the top" is two pins every time. A
  `pin(..., {anchor: 'baseline-left'})` would make it one.
