# Round 3 (2026-12-14)

This round tested the API after the fixes of round 2 (commit "Marks: fix round 2's bugs;
strokes, sweeps, layers, baselines"):

- **Bugs fixed:** `linkWidth` is now in CSS pixels, the halo of texts follows the page's
  background, ink over pictures is right, and pictures no longer bleed in the atlas.
- **Shapes:** `stroke` (with `dash`) and `sweep`.
- **Every mark:** `layer` and `minPixels`.
- **Text:** `'baseline'` works as a point for `pin()` and an `align` for rows in `stack()`;
  `textSize()` measures a text; texts take `halo: false`.
- **Marks module:** `markNodes({background, halo})`.
- **Docs:** a list of recipes in the README.

## How it ran

- The 16 designs of rounds 1 and 2 were rebuilt from scratch. The developers were told not to
  read earlier looks or notes.
- A designer who saw no code made 4 new designs: a system-dynamics causal loop, a power grid's
  busbar, a chess opening tree, and a citation graph of papers.
- Five developers rebuilt four designs each.
- The critic compared each render with its mockup and tested claims with two looks of its own
  (`looks/kg-entity-dot--critic.js`, `looks/passing-network-player--critic.js`) and Node probes.
  It then said how each finding of round 2 stands now.

It took 7 agents and 41 minutes. The structured reports are in `results.json`, the developers'
notes in `reports/`, and the looks in `../../looks/`.

## Results

| Design | Developer | Critic | Ease (1 to 5) | Lines | Renders | Round 2: critic, ease, lines, renders |
| --- | --- | --- | --- | --- | --- | --- |
| kg-entity-dot | close | close | 4 | 20 | 1 | close, 4, 20, 1 |
| org-person-card | close | close | 3 | 67 | 2 | close, 3, 68, 3 |
| db-table-schema | close | partial | 4 | 51 | 3 | partial, 4, 50, 2 |
| infra-monitor-ring | close | close | 4 | 48 | 2 | close, 3, 44, 3 |
| social-avatar-ring | close | close | 3 | 73 | 2 | close, 3, 35, 2 |
| mindmap-underline | partial | partial | 2 | 62 | 4 | partial, 3, 64, 2 |
| flowchart-shapes | close | partial | 3 | 49 | 2 | partial, 4, 56, 1 |
| bayes-belief-bars | close | faithful | 5 | 42 | 1 | faithful, 5, 41, 1 |
| dep-package | close | close | 4 | 59 | 2 | close, 3, 44, 3 |
| transit-station | partial | partial | 2 | 70 | 3 | partial, 2, 49, 4 |
| crm-deal-card | close | close | 4 | 52 | 3 | close, 4, 47, 3 |
| bio-pathway-sbgn | close | partial | 3 | 60 | 2 | partial, 3, 61, 2 |
| pedigree-individual | close | partial | 4 | 37 | 2 | partial, 3, 46, 3 |
| skill-tree-talent | partial | close | 3 | 89 | 2 | close, 2, 137, 3 |
| argument-map-claim | close | close | 3 | 97 | 3 | close, 3, 73, 3 |
| passing-network-player | close | partial | 4 | 51 | 2 | partial, 3, 53, 3 |
| causal-loop-stock | partial | partial | 4 | 52 | 2 | new |
| grid-busbar | partial | partial | 2 | 92 | 4 | new |
| chess-opening-move | close | close | 3 | 77 | 3 | new |
| citation-paper-page | close | close | 3 | 92 | 4 | new |

On the 16 designs of both rounds:

- **Fidelity:** unchanged, by the critic's verdicts. One is faithful (bayes), 8 are close and 7
  partial. Every partial design except transit is partial because of its links: where they
  end, their paths, marks on them, and width per link.
- **Ease:** rose a little, from 3.25 to 3.44.
- **Renders:** fell from 39 to 36. Most looks had their nodes right on the first render, and
  later renders went to tuning, not to finding out how the API works.
- **Lines:** rose from 55.5 to 57.9 on average. Strokes and sweeps took skill-tree from 137 lines
  to 89, but the extra room was spent on the next missing things. Social (35 to 73) and argument
  (73 to 97) imitated gradients, round line ends and letter spacing.

The developers rated 15 of the 20 looks close, judging the nodes. The critic marked five of
those partial (passing, flowchart, bio, db, pedigree), because their links carry meaning the
render lacks.

## Round 2's findings

- **Fixed:**
  - all four bugs: `linkWidth` (links measure at the right width at 2x), the halo (no blue fringe
    on dark pages), ink over pictures, and bleeding pictures;
  - the error for a shape that nothing sizes, and the lab's `--node` zoom;
  - outlines (all 20 looks use stroke or sweep), the text baseline (about 16 looks use it), a
    layer per mark, and the halo option;
  - the idioms that only the source showed: a clear port, measuring a text, and a shadow under
    the port.
- **Partly fixed:**
  - Level of detail: every mark takes `minPixels`, but each compares its own size, so a group of
    marks fades piece by piece. The text defaults still hide small design text at the fitted zoom
    while the card's shapes stay.
  - Baselines: still computed by hand in three looks.
- **Not fixed:**
  - everything about links;
  - texts are still about 8% narrower than the browser's text at UI sizes;
  - text that fits a width, rotation, clipping, radii per corner, soft edges, sizing on one axis,
    polygons;
  - links through a node's own labels.

  Apart from the text width, none of these was part of this round's work.

## New findings

The critic found these. I checked each against the source.

1. **A function for `linkWidth` blanks every link** with no error: the view takes the value as a
   number. `linkColor` and `linkArrow` take functions, so the guess is natural.
2. **Arrowheads are drawn under every mark of a node,** because links are drawn before the nodes
   and their marks. They vanish under badges and tags (bio's production arrow, dep's arrow into
   lodash, flowchart's first arrow).
3. **A port's stroke is drawn first among the marks over the port,** so a header covers the card's
   outline. Five looks end with a clear copy of the card made last, only to show its outline.
4. **`around()` on a shape with a size of its own lets the content overflow** without a word.
   Seven looks use `around()` to center content in a fixed shape, and dep's badge overflowed.
5. **Links stop at a node's border only when they have a head.** Mindmap got clean ends with a
   head of 0.01 pixels; six looks made the port larger than what shows, to move where links stop.
6. Smaller issues:
   - reading the size of a shape that `around()` sizes gives a bare TypeError;
   - "Expected a mark" doesn't say which relation got what;
   - two conflicting relations can print the same name twice;
   - when two nodes overlap, their marks interleave, because each layer is drawn for all nodes
     at once.

## Gaps, ranked

The number is how many of the 20 looks each gap touches.

1. **Link ends (18, large).** Any mark can be named as an end, and a function of the link picks
   one at each end; the nearest of several gives "the side that faces the other node". Every link
   is cut at its end's outline, with a head or without, plus a gap.
2. **Link paths (13, large).** A link's shape as points in its own frame: a share of its length
   and a sideways offset. Curves, lanes for links both ways, bends.
3. **Marks on links (12, large).** A look for links with the same API, at a share of the link,
   turned with it: labels, polarity signs, crow's feet.
4. **Text that fits (12, medium).** Width, lines with an ellipsis, letter spacing, halo width.
5. **Style per link (11, medium).** Width, dash and head as values or functions of the link,
   in pixels or scene units, checked when given.
6. **Polygons (11, medium).** `shape('polygon', {points, corner})`, with a radius per point: the
   parallelogram, octagon, down triangle, pointy hexagon, a page with a folded corner, and a
   header rounded on top only.
7. **Points of a mark (10, small).** One coordinate from a share and the other from the baseline
   in one point (four looks wrote the same helper), and points by angle on a shape's outline.
8. **Stroke alignment and round ends (9, small).** SVG strokes are centered, and gauges have
   round ends.
9. **Draw order of links, heads and the port's stroke (8, small).** Lines under the marks, heads
   over them, and the port's stroke over what is in it.
10. **Sizing (7, small).** A given size as a minimum, padding per side, one axis only, a list of
    gaps in a stack.
11. **Level of detail by node scale (4, small)** for a whole block at once, and hidden marks in
    `stats()`.
12. **Clipping (4, medium)**, **soft edges (4, small)**, and **a look that knows its links
    (3, medium)**.

## Out of scope for a graph library

- computing orthogonal, octilinear or pedigree routes (accept points instead);
- layout rules such as trees, generations, or x by year: they belong to layouts, not marks;
- page backgrounds, grids, legends and captions;
- gradients and patterns;
- markers for loops of the graph, and text turned along transit lines.

## For the next round

The marks inside a node now hold up: placing, outlines, layers and baselines work, and errors
name what went wrong. Links are what stops the designs now, as round 2 found, and they are the
next round's work. My order:

1. The small fixes:
   - check the view's options;
   - draw arrowheads over node marks, and the port's stroke over its contents;
   - treat a given size in `around()` as a minimum;
   - clearer errors;
   - measure text near the sizes designs use;
   - the missed idioms as recipes.
2. Links, designed together: ends as marks, cut at the outline with or without a head, style per
   link with units, marks on links, paths.
3. Polygons with corner radii, then text that fits a width.
