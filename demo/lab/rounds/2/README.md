# Round 2 (2026-12-14)

This round tested the API after the fixes of round 1: the four bugs, colors for texts and
pictures, a corner per box, and `pin()` with an anchor, an offset, a point of the box and one axis
(commit "Marks: fix round 1's bugs").

## How it ran

- The 12 designs of round 1 were rebuilt from scratch. The developers were told not to read the
  looks or notes of round 1.
- A designer who saw no code made 4 new designs, told to differ from the 12 in domain and look:
  a pedigree, a game's talent tree, an argument map and a football passing network.
- Four developers rebuilt four designs each and checked them with `tools/render.mjs`.
- A critic compared each render with its mockup, tested claims with a look of its own
  (`looks/crm-deal-card--critic.js`), and said how each finding of round 1 stands now.

It took 6 agents and 43 minutes. The structured reports are in `results.json`, the developers'
notes in `reports/`, and the looks in `../../looks/`.

## Results

| Design | Developer | Critic | Ease (1 to 5) | Lines | Renders | Round 1: critic, ease, lines, renders |
| --- | --- | --- | --- | --- | --- | --- |
| kg-entity-dot | close | close | 4 | 20 | 1 | close, 4, 20, 2 |
| org-person-card | close | close | 3 | 68 | 3 | close, 2, 59, 4 |
| db-table-schema | close | partial | 4 | 50 | 2 | partial, 4, 54, 3 |
| infra-monitor-ring | close | close | 3 | 44 | 3 | close, 2, 59, 1 |
| social-avatar-ring | close | close | 3 | 35 | 2 | close, 3, 55, 2 |
| mindmap-underline | close | partial | 3 | 64 | 2 | partial, 3, 62, 2 |
| flowchart-shapes | partial | partial | 4 | 56 | 1 | partial, 2, 54, 2 |
| bayes-belief-bars | faithful | faithful | 5 | 41 | 1 | close, 4, 38, 1 |
| dep-package | partial | close | 3 | 44 | 3 | close, 2, 67, 2 |
| transit-station | partial | partial | 2 | 49 | 4 | partial, 2, 55, 1 |
| crm-deal-card | close | close | 4 | 47 | 3 | close, 3, 49, 2 |
| bio-pathway-sbgn | close | partial | 3 | 61 | 2 | partial, 3, 50, 1 |
| pedigree-individual | partial | partial | 3 | 46 | 3 | new |
| skill-tree-talent | close | close | 2 | 137 | 3 | new |
| argument-map-claim | close | close | 3 | 73 | 3 | new |
| passing-network-player | close | partial | 3 | 53 | 3 | new |

On the 12 designs of both rounds:

- The critic's ease rose from 2.8 to 3.4 on average.
- Looks got shorter, from 52 to 48 lines on average.
- Renders went from 23 to 27 in all. The extra ones went to problems that are new findings
  below: links drawn at half width, `--node` not zooming in, and small text fading out.
- Fidelity barely moved. bayes went from close to faithful; the same five stayed partial (db,
  mindmap, flowchart, transit, bio), and each of them is partial because of its links.

The 4 new designs took 77 lines on average and rated 2.75 for ease. skill-tree-talent's 137
lines are mostly outlines, dashes and turned hexagons made of stacked shapes.

Placing marks is now the strong part of the API. bayes placed every mark from the mockup's
coordinates in one render.

## Round 1's findings

The critic checked each one again:

- **Fixed:** the four bugs (marks pinned to a group, the port's color, the draw order, the ink),
  empty stacks, option and color checks, the message for a shared mark, and the corner of corner
  pins. Of the gaps: text color, one draw order, and precise placement. Every look now uses CSS
  colors and text colors, and 14 use the new `pin()` options.
- **Partly fixed:** corners. One radius per box works, but there are no separate radii per
  corner, so db, bayes and argument cover the lower corners of a header with a rect.
- **Not fixed:** everything about links: anchors, marks on links, style per link, links through a
  node's own labels, heads under badges. Also strokes, text that fits a width, rotation, partial
  rings, clipping, sizing on one axis, other outlines, and soft edges. None of these was part of
  the fixes.

## New bugs

The critic found these, and I confirmed each in the source. The first one is in the view on main
too, not only in marks.

1. **`linkWidth` is in device pixels.** The line shader takes it as it is, while arrowheads and
   rings are scaled by the pixel ratio. On a 2x screen, links are half as wide as asked. 12 of
   16 looks got thin links without noticing, and transit-station took it for a problem of scale.
2. **The halo of texts over the background is the theme's color, not the page's.** The README
   says the background's color. On a dark page that is not the theme's navy, texts get a blue
   fringe (skill-tree, infra, passing). The ink mixing uses the same wrong color.
3. **A text over an opaque picture is taken to be over the background.** The ink looks at
   shapes only, so the text gets the background's ink and halo (bio-pathway-sbgn).
4. **Pictures bleed into their neighbors in the atlas** at smaller mip levels: a one-texel margin
   is too small (pedigree, infra, passing).

These are smaller:

- Shapes never fade out with zoom, while texts and pictures do, at fixed pixel sizes. Three looks
  lowered the thresholds because 10 px design text faded once a card fit the screen.
- Text marks are about 6% narrower than the browser's text of the same size, because widths are
  measured at the 48 px cut of the font (on macOS, system-ui is then SF Pro Display).
- A shape that nothing sizes gives an error that does not say which shape it is.
- The lab's `--node` re-centers a node but does not zoom in on it.

## What the developers had to find in the source

These work, but only the source says so:

- where a text's baseline is: capitals are centered in its box (14 looks guessed a constant);
- that `nameBox(value, size, {font, weight, pad: 0, line: 1.2})` measures a text exactly;
- that `color: 0` gives a clear port;
- that `around(shape, port, pad)` made after a look puts a shape under the port.

## Gaps, ranked

The first number is how many of the 16 looks each gap touches.

1. **Outlines (16 looks, medium).** Solid and dashed strokes, hollow rings, arcs and sectors:
   `shape(kind, {stroke: {color, width, dash}, sweep: [from, to]})`, as bands of the distance
   field the shader already has. All 16 looks fake strokes with stacked shapes.
2. **Link ends (14, large).** Links attach to marks other than the port: a look names marks as
   ends, and a function of the link picks one at each end (the nearest of several for "the side
   that faces the other node"). Heads are drawn above node marks. 9 looks turn the port into a
   halo, a clear shape or a speck today.
3. **Text baseline (14, small).** 'baseline' as a point of a text, for `pin()` and
   `stack(..., {align: 'baseline'})`.
4. **Link paths (10, large).** Curves, bends through points that the app gives, and lanes for
   parallel links. Computing orthogonal or octilinear routes stays out of scope.
5. **Marks on links (9, large).** A look for links with the same API, at a share of the link,
   turned with it. Labels, crow's feet and other end marks.
6. **Text that fits a width (8, medium).** Wrapping, an ellipsis and letter spacing.
7. **A layer per mark (8, small).** Negative layers draw under the port, and creation order
   holds within a layer, so a function can add a shadow or a halo to any look.
8. **Link width and dash per link, and widths in scene units (7, medium).**
9. **Rotation (6, medium)** and **clipping one mark by another's outline (6, medium).** Clipping
   also gives a header rounded at the top only.
10. **Soft edges (6, small)** for shadows and glows.
11. **Halo color and opt-out (5, small)**, with the bug fix above.
12. **One level of detail for all marks (3, small):** a `minPixels` per mark.
13. **Sizing on one axis (2, small)** and **polygons (2, large)**. Wait for rotation and clipping
    before deciding on polygons.

## Out of scope for a force-layout graph library

- computing orthogonal, octilinear or pedigree routes (accept points from the app instead);
- transit markers turned to their line;
- gradients, hatching and background patterns;
- rich text beyond one wrapped paragraph.

## For the next round

My order:

1. The four bugs above, and the lab's `--node` zoom.
2. The small ones: the text baseline, a layer per mark, one `minPixels` for all marks, halo
   options, and the source-only idioms written into the README.
3. Outlines: stroke, dash and sweep.
4. Links, designed together: ends, marks on links, width and dash per link, paths through given
   points.

Rotation, clipping and soft edges can follow outlines, since they work on the same distance
field.
