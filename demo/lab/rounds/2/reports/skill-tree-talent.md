# skill-tree-talent

Look: `looks/skill-tree-talent.js`. Render: `renders/skill-tree-talent.png`. 3 renders (one of
them zoomed). About 137 lines for the look and its helpers, of which about 25 are the pictogram
SVGs. The four nodes take 378 shape marks.

## What I built

Scale: 1 unit = 4 px of the mockup, so a medallion is about 18 units across.

- **Pointy-top hexagon.** The API's `'hexagon'` has its points at the left and right. A hexagon
  with its points up and down is a rect band (√3 r × r) plus two diamonds of the same size, at
  ±r/2: their outer halves are the points.
- **Frame and lines.** A 3 px frame is a hexagon in the frame colour with a smaller one in the
  fill colour over it, each moved by w / cos 30°. The port is the outer frame's band. The 1 px
  inner line is made the same way. A keystone has the extra 1.5 px line at r 47.
- **Fill.** One flat colour, plus three translucent discs in the upper middle for the radial
  gradient.
- **Glow (maxed).** Five hexagons made before the port, in colours pre-blended with the
  background (opaque, so the overlapping band and diamonds don't add up alpha).
- **Dashed ring (available).** The vertical sides are rect dashes. The slanted sides are dashes
  made of rows of small discs.
- **Spikes (keystone).** A pill at the top, and rows of discs on the 30° corners.
- **Pictograms.** The mockup's SVGs, with their linear gradients by state. These are genuinely
  pictorial.
- **Pips.** Diamonds 8 px apart. An empty pip is a diamond in the outline colour with a
  smaller one in the fill colour.
- **Badges.** The learn badge is a dark disc, a yellow disc and two crossed pills, pinned on the
  upper-right corner. The lock badge is two discs around a padlock SVG, pinned on the bottom
  corner.
- **Name plate.** Two boxes `around()` an upper-case serif text.
- **Rank or requirement line.** Stacked 4 px under the plate, in monospace (or italic serif for
  the requirement).
- **Links.** Coloured by the child's state: `#ff8a3d` when active, `#7d71a0` when open,
  `#3d3656` when locked.

## What differs, and why

- **Strokes and gradients.** No strokes, so every line is two stacked shapes. No gradients, so
  the fill is flat with translucent discs, and the glow is stepped bands instead of a blur.
  Up close, the bands and the edges of the discs show.
- **Letter spacing.** I put hair spaces (U+200A) between the letters. "LIVING BOMB" comes out
  about 8 px wider than the mockup's.
- **Italic.** The requirement line uses `weight: 'italic 400'`.
- **Halo.** The mockup's 3 px `#0c0a12` halo under the rank text is not possible. Text over the
  background gets the dark theme's halo, which is navy (`#0c2952`), whatever the page's
  background is. The requirement line came out blue: the pixels around it were `#0d274e`. I put
  a box of the background colour under the line instead. That removes the navy and still keeps
  links off the letters, as the mockup's halo does, but with a rectangular gap.
- **Links.** All three link styles are 3 px solid lines in their state's colour. Per-link widths
  (5, 3, 2 px), the active link's glow and highlight, the locked link's dashes and the chevron
  at the midpoint are all impossible.
- **Background.** One flat colour (`#18132a`) instead of the radial gradient.

## What was hard

- **Volume.** The API has neither a turned hexagon nor a stroke, so one medallion is 6 to 9
  hexagons, which means 18 to 27 shapes. The dashed ring adds about 150 discs, and each spike
  about 30. It all works and draws fast, but the look is mostly geometry that a `stroke` and an
  `angle` option would remove.
- **Finding the halo.** It took a pixel check to see that the blue came from the theme's halo
  and not from my colour.
