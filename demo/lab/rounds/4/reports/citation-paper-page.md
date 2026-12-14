# citation-paper-page

Look: `demo/lab/looks/citation-paper-page.js`. Render: `demo/lab/renders/citation-paper-page.png`. 4 renders (2 full, 2 zoomed on the seed node).

## What I built

At 4 mockup px to a scene unit:

* **The page.** The port is a `rect` sized by citations (the spec's clamp formula, height 1.3w). It is filled by year with a 1 px stroke at 45%. A preprint is white with a dashed stroke in its year colour.
* **The cut corner and the fold.** Both use the `sweep` trick:
  * The cut is the lower-left quarter of a diamond, `sweep: [180, 270]`, in the background colour, centred on the page's top-right corner.
  * The fold is the upper-right quarter of a diamond, `sweep: [0, 90]`, whose right angle points into the page. Its stroke runs only along the outline, which is exactly the diagonal of the cut.
  * Two thin rects draw the fold's legs.
* **The count.** It sits inside the page, bold at 0.25w with its baseline at the centre + 0.35 em, plus two pill "text lines". When the page is narrower than 40 px, the count goes above the page instead.
* **Saved ribbon and seed frame.**
  * The ribbon is a green rect with a white stroke and a triangle notch in the page colour.
  * The seed frame is a clear box put `around()` the page with the 2.5 px orange stroke. It becomes the port, so links stop at the frame. The SEED tab is pinned onto its top edge.
* **Byline, title, venue and sparkline.**
  * The byline is a baseline `stack` of the bold author and the grey year.
  * The title is wrapped by hand into at most 2 serif italic lines, each pinned 14 px under the one before.
  * The venue chip is `around()` its text with a minimum height of 14 px (dashed for preprints). The sparkline bars are bottom-aligned, pinned 6 px right of the chip and 1 px up. The chip and sparkline are pinned as a group under the last title line.
* **Links.** 1.3 px grey lines with a 3 px gap. The head is a link mark in its own colour #8792a2: the right half of a diamond, turned with the link, at `at: 1`.

## What differs, and why

* **x is not the year.** The lab lays nodes out with forces, and a look cannot place its node. So links sometimes run behind the labels. The halos keep the labels readable, as the spec intends.
* **Links end at the rect, not at the cut corner.** There is no polygon shape, so the port is the full rectangle.
* **Corner cut in the background colour.** The cut is painted over the corner. On a non-uniform background it would show.
* **SEED has no letter spacing.**
* **Nothing drops out on zoom.** The spec wants only the page and byline when zoomed out. I didn't set `minPixels` on the title or chip; marks could do it.

## What was hard

* **The folded corner.** It took finding that a swept diamond is a right triangle, and that a swept shape strokes only its outline.
* **Anti-aliasing on the cut.** The cut triangle's smoothed edges let the page's stroke show through faintly. I made it reach 1 px past the page edges.
* **The custom head.** A link mark's `at: 1` is measured from the node's border, not from where the line ends after `linkGap`. The head needs the gap added to its offset.
* **SVG strokes are centred, mark strokes are inside.** The seed frame's pad and the ribbon's size needed half-width corrections.
