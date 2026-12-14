# Round 4 (2026-12-14)

This round tested links, which round 3 found behind almost every partial design. Five commits
came before it:

- 6f6435a fixed round 3's findings inside nodes: a port's stroke frames what is in it, a size
  given to a shape that `around()` holds is the least it takes, and text is measured at 14 px.
- 84bb345 gave each link its own width, dashes, head size and gap, in CSS pixels or scene units,
  checked the view's options, and cut every link at its nodes' borders.
- cbe85c4 let links end at named marks (`shape(kind, {end})` and `linkEnd`), the nearest one when
  several share a name.
- 2751893 put marks on links (`linkMarks`), placed by the shaders.
- 0873d7f bent links through one or two points (`linkPath`).

## How it ran

- The 20 designs of rounds 1 to 3 were rebuilt from scratch. The developers were told not to
  read earlier looks or notes.
- A designer who saw no code made 4 new designs, asked this time to give links as much thought
  as nodes: a Petri net with weighted and inhibitor arcs, a PERT chart with typed dependencies
  and lags, a corporate ownership chart with stakes on the links, and a supply chain with
  shipments on its lanes. Its specs now give the links' data too.
- Six developers rebuilt four designs each.
- The critic compared each render with its mockup, tested claims with four looks of its own
  (`looks/*--critic.js`), and said how each finding of round 3 stands now.

It took 8 agents and 43 minutes, and about 1.8M tokens. The structured reports are in
`results.json`, the developers' notes in `reports/`, and the looks in `../../looks/`.

## Results

| Design | Developer | Critic | Ease (1 to 5) | Lines | Renders | Round 3: critic, ease, lines, renders |
| --- | --- | --- | --- | --- | --- | --- |
| argument-map-claim | close | close | 3 | 84 | 5 | close, 3, 97, 3 |
| crm-deal-card | close | close | 3 | 64 | 4 | close, 4, 52, 3 |
| kg-entity-dot | close | close | 4 | 27 | 2 | close, 4, 20, 1 |
| social-avatar-ring | close | close | 3 | 67 | 3 | close, 3, 73, 2 |
| bayes-belief-bars | faithful | faithful | 5 | 40 | 3 | faithful, 5, 42, 1 |
| db-table-schema | close | close | 4 | 62 | 3 | partial, 4, 51, 3 |
| mindmap-underline | partial | partial | 2 | 69 | 4 | partial, 2, 62, 4 |
| transit-station | partial | partial | 3 | 49 | 3 | partial, 2, 70, 3 |
| bio-pathway-sbgn | close | close | 3 | 85 | 3 | partial, 3, 60, 2 |
| dep-package | close | partial | 4 | 69 | 2 | close, 4, 59, 2 |
| org-person-card | close | close | 3 | 86 | 3 | close, 3, 67, 2 |
| petri-net-tokens | close | close | 4 | 70 | 2 | new |
| causal-loop-stock | close | close | 2 | 98 | 4 | partial, 4, 52, 2 |
| flowchart-shapes | partial | partial | 3 | 68 | 2 | partial, 3, 49, 2 |
| passing-network-player | close | close | 4 | 59 | 2 | partial, 4, 51, 2 |
| pert-activity-grid | partial | partial | 2 | 121 | 2 | new |
| chess-opening-move | close | close | 3 | 105 | 2 | close, 3, 77, 3 |
| grid-busbar | partial | partial | 2 | 158 | 3 | partial, 2, 92, 4 |
| pedigree-individual | partial | partial | 4 | 52 | 1 | partial, 4, 37, 2 |
| ownership-structure | close | close | 3 | 153 | 2 | new |
| citation-paper-page | close | close | 3 | 101 | 4 | close, 3, 92, 4 |
| infra-monitor-ring | close | close | 4 | 61 | 2 | close, 4, 48, 2 |
| skill-tree-talent | close | close | 2 | 116 | 3 | close, 3, 89, 2 |
| supply-chain-lanes | close | close | 3 | 108 | 5 | new |

On the 20 designs of both rounds:

- **Fidelity rose.** Partial designs fell from 9 to 6, by the critic's verdicts. Four moved up
  to close because of their links: db (rows that links end at, crow's feet), bio, passing
  (two-way passes bowed apart, widths by count) and causal (curves, polarity signs). One moved
  down: dep's links now end at fixed sides of its cards, and in this layout they run under them.
- **Ease fell a little,** from 3.35 to 3.20. Causal dropped from 4 to 2: two of its four renders
  were errors that should not exist (`textSize()` refused a color, `stack()` a negative gap).
- **Lines rose,** from 62 to 76 on average, and **renders** from 49 to 58. The looks now do the
  link work that round 3's looks left out: link data, ends, marks on links and paths.

The 4 new designs, made with links in mind, came out 3 close and 1 partial (pert).

## Round 3's findings

- **Fixed:**
  - all five bugs: a function for `linkWidth` (six looks use one), heads under node marks, the
    port's stroke under its contents, `around()` letting content overflow, and links cut at the
    border only when they had a head;
  - the smaller ones about errors (reading the size of a shape that a relation sizes, naming the
    relation that got a non-mark);
  - texts narrower than the browser's: the critic found ink and box agree now;
  - marks on links (about 18 looks use them: crow's feet, stake pills, ticks, chevrons, badges)
    and style per link.
- **Partly fixed:**
  - link ends: about 15 looks end links at named marks, but ends have no direction, and each end
    is chosen alone;
  - link paths: one or two points work, but a link can't leave along its end's direction, and
    there are no elbows;
  - draw order: heads and the port's stroke are right, but link marks and heads now land on
    node labels;
  - sizing: a given size in `around()` is a minimum, but there is no one-axis `around()` and no
    negative gap.
- **Not fixed** (none was part of this round): text that fits a width, polygons, points that mix
  a share and the baseline, stroke alignment and caps, clipping, soft edges, rotation, and links
  through a node's own labels.

## New findings

The critic found these. I checked the two bugs in the source.

1. **An error in a link look blanks the whole drawing** while the lab reports 'ready'. Node looks
   are laid out before the view draws, but link marks are built inside a frame, so one link look
   that throws stops every mark from being drawn.
2. **A shape of width 0 draws a faint line a pixel wide.** A shape is drawn when its larger side
   is big enough, and the smoothing of its edge gives a 0-wide rect half coverage. A belief bar at
   0% shows a sliver.
3. **Creation order hides marks without a word.** In ownership a rect made after the stake's
   text clipped its '%', and the developer blamed the font. The README says marks draw in the
   order they are made, but nothing warns when a later shape covers a text.
4. **Ends are chosen one at a time, by the other node's middle.** With ends on fixed sides of a
   card, a force layout that puts the other node behind the card runs the link under it (dep,
   crm, pert, flowchart). In chess one link leaves a side parallel to its target.
5. **Link marks and heads take no room,** so they land on node labels (kg, grid, bio, passing,
   petri, infra, citation).
6. Smaller:
   - `textSize()` refuses the paint options `text()` takes, so one options object can't serve both;
   - a link mark's `at` runs from border to border, ignoring the gap and the head;
   - `stack()` refuses negative gaps, which tight leading needs;
   - workarounds multiply marks: about 30 shapes for a hexagonal medallion, a text per letter for
     letter spacing.

Three things developers called impossible are possible, and need recipes:

- ports that show only where a link ends: clear ends of size 0, and a port mark on the link at
  `at: 0` and `at: 1` (`looks/db-table-schema--critic.js`);
- heads in their own color or shape: `linkArrow: 'none'` and a half-diamond link mark at `at: 1`
  turned with the link (infra and citation found it, four others did not);
- chevrons and crow's feet from a swept stroke, which leaves its cut edges open.

## Gaps, ranked

The number is how many of the 24 looks each gap touches.

1. **Heads as marks (15, medium).** `linkHead: (link, side) => mark`, turned with the link, the
   line stopping at the mark's back. Colors, open, notched and bar heads follow.
2. **End directions (12, medium).** Each end gets the outward direction of the side it sits on.
   `linkPath: 'curve'` leaves and enters along them; `'elbow'` makes right-angled links with
   round corners and a shared bend, which also gives org's and pedigree's buses. Most partial
   verdicts come from this.
3. **Points that mix a share and the baseline (12, small).** `[x, 'baseline']`, so one pin places
   a left edge and a baseline; about 10 looks wrote the same two-pin helper.
4. **Text layout (11, medium).** `text(value, {width, lines, spacing, leading})`.
5. **Outlines (11, medium).** A radius per corner, cut corners, and `turn` on any mark.
6. **Draw order and room (10, small).** The port drawn first in its layer, link marks kept off
   node rooms, and a warning when a later shape covers a text.
7. **Choosing ends as a pair (9, medium).** With directions, both ends are chosen among those
   that face each other, and links that share a name take different shapes.
8. **A clearance for level link marks (7, small)**, **stroke alignment and caps (6, small)**, **a
   look that knows its links (6, small)**, **soft edges and casings (5, small)**, **sizing on one
   axis (4, small)**, **a sideways offset for parallel links (3, small)**, **clipped pictures
   (2)**, **marks shown on hover or selection (1)**, **tapered links (1)**.

## Out of scope for the marks API

- layout direction, ranks and generations (dep, pert, flowchart, pedigree, grid, ownership,
  mindmap);
- routing around obstacles, octilinear or channel routing;
- page backgrounds, grids, titles, legends and captions;
- markers at the middle of a loop;
- gradients. Soft edges are cheap with distance fields and stay in scope.

## For the next round

Links now carry what designs put on them: 18 looks use marks on links, about 15 end links at
named marks, and the partial count fell from 9 to 6. What stops the remaining partial designs is
the direction of links: where an end faces, and the direction a layout gives the graph.

My order:

1. The two bugs, `textSize()` taking paint options, signed gaps in `stack()`, and recipes for
   the three idioms above.
2. End directions with `'curve'` and `'elbow'` paths, and ends chosen as a pair.
3. Heads as marks.
4. Polygons with corner radii and `turn`, then text that fits a width, with mixed baseline
   points.

Layout direction is out of scope for marks, but not for the layout: six of the seven partial
designs (all but transit) need ranks or a direction that the force layout does not give them. A
force that orders nodes by rank would belong in ngraph.forcelayout, next to `sizes`, and is a
separate decision.
