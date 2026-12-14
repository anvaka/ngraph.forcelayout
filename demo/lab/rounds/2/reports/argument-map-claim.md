# argument-map-claim

Look: `demo/lab/looks/argument-map-claim.js` (about 73 lines without the sample data). Three
renders.

## What I built

One design pixel is 0.1 scene units. A claim is 23 units wide and the thesis 30. The card's
height comes from the number of lines: claims are 78 + 18n px and the thesis 76 + 20n px, which
is what the design's SVG draws. The spec's text says 104 + 18n, which doesn't match the SVG.
The port is the outline (`#d6cfbf` 1 px, or `#2b2a28` 1.5 px for the thesis). The paper face is
inset over it, with one see-through box under it as a shadow.

- **Stance strip, clipped by the round corners.** A stance-coloured box 12 px wide with 6 px
  corners, then a paper rect over its part right of 5 px. The rect reaches past the box's edge,
  because when the two edges met the anti-aliasing left a seam.
- **Thesis header.** A round box with a square rect over its lower corners.
- **Letter-spaced "THESIS", "PRO" and "CON".** A `stack('right')` of one-letter texts with a
  gap equal to the letter spacing.
- **The claim's text.** Wrapped in the look at 29 characters (34 for the thesis), at most 5
  lines with an ellipsis. Each line is a serif text placed by its baseline. This gives the same
  line breaks as the design.
- **Histogram.** Five rects in `stack('right', bars, {align: 'end'})`, so the bars stand on one
  baseline. The tallest is 14 px and none is lower than 0.5 px, as in the design.
- **Counts.** Nested stacks: the bubble pictogram and its number, then an up triangle (a
  `triangle` shape) and the pros, then a down triangle and the cons. The whole row is
  right-aligned.
- **Sources hint.** Pinned to the chip's right side with an 11 px gap.
- **Links.** Their colour follows the child's stance through `linkColor(link)`, 2 px wide with a
  10 px head at the parent.

## What differs, and why

- **No stance glyph on the links.** The ⊕/⊖ circles at the links' midpoints are missing,
  because links carry no marks.
- **Links don't start at the child's top-centre.** They leave the child's border on the line
  between the two centres.
- **Text is one line.** The look wraps the claim by character count, not by measured width.
- **No letter spacing.** I used one text mark per letter.
- **No clipping.** The strip is two shapes, overlapped carefully.
- **The triangle points up only.** The down triangle is an SVG picture. At the default zoom,
  where four stacked cards fit the frame, it vanished (pictures under `pictureMinPixels`, 6 px,
  are not drawn) while the up triangle, a shape, stayed. The design's 10 px texts were also
  fading (`minPixels` 5 / `fullPixels` 7). I lowered both thresholds in `options.marks`.
- **No level of detail.** The spec asks to drop the counts and clip the text to 3 lines on
  small cards. Marks only fade out by pixel size, so the look can't choose what to drop.
- **No blurred shadow, and no stroke.** Approximated with shapes, as in the other designs.

## What was hard

The pixel thresholds. At the same size, a triangle made as a shape stays and one made as a
picture disappears. Finding that meant reading `modules/marks.js`.
