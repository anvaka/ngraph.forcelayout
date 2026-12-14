# citation-paper-page

Look: `looks/citation-paper-page.js`. 4 renders. Fidelity: close.

## What I built

The port is a clear rect 3px outside the outline (the page, or the seed frame). Links with
heads stop 3px short of it, as the spec asks. In it:

- **Page.** A `rect` with a fill by year and a 45% stroke. A preprint is white with a dashed
  stroke in the year's color.
- **Folded corner.** A picture pinned `inside-top-right`.
- **Count.** Bold, centred in the page with white or dark ink, when the page is at least 40px
  wide. Otherwise it is 10px above the page, its baseline 5px over the top.
- **Text lines.** Two `pill` rules at 0.2h and 0.12h, placed by `[x, y]` shares of the page.
- **Saved ribbon.** A picture.
- **Seed frame.** A clear box with a 2.5px orange stroke, with a tab sitting on its stroke's
  centre line. The tab is a box around letter-spaced "SEED".
- **Byline.** `stack('right', [bold author, regular year], {align: 'baseline'})`, hung by its
  baseline 15px under the outline.
- **Title.** Wrapped to two italic serif lines, with an ellipsis when cut.
- **Venue row.** The venue chip (dashed for a preprint) and the sparkline. The sparkline's x
  and y are pinned to the chip, and `group(chip, spark)` is centred under the last title line
  with its top 6px below that line's baseline.

Title, chip and bars have `minPixels`, so zoomed out only the page and the byline stay. Each
bar's threshold is scaled from its own size, so the sparkline goes as one.

## What differs, and why

- **The fold is a picture.** No shape has a cut corner and no shape is a right triangle. The
  picture paints a white triangle over the page's corner, then the flap. That only works on a
  white background, and it hides anything under the corner.
- **Arrowheads.** They are `#a3acb9` like the line, not `#8792a2`.
- **Layout.** x does not stand for the year. The force layout places nodes, and the look can't.
  So links come in from below and pass behind the label blocks; the halos keep the labels
  readable.
- **Halos.** They have the module's width, not 3px.

## What was hard

- **The fold's legs.** They lay on the picture's own edges, so half of each stroke was cut off
  by the viewBox. Seen on a zoomed render, fixed by padding the picture 1px.
- **The 3px link gap.** It needs the "clear port" recipe: the visible page is a mark, and the
  port is an invisible larger rect.
- **The venue row.** It needed `group()` so that two marks placed against each other by pins
  could be centred as one.
