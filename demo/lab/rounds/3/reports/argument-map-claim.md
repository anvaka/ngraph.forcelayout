# argument-map-claim

Look: `looks/argument-map-claim.js`. 3 renders. Fidelity: close.

## What I built

The port is the cream card, a box with 6px corners. Its height comes from the number of
wrapped lines (`first baseline + 18 per line + 14 + 34`, as in the mockup; the spec's "104 +
18 per line" doesn't match it). On it:

- **Stance strip.** A box of the card's corners in the stance color, its right part under a
  cream rect.
- **Thesis header band.** A dark box with a dark rect over its lower half, so only its top
  corners are round.
- **Stance chip.** A box around the letter-spaced word, pinned `inside-top-left` with an
  offset.
- **Sources hint.** A row of a document picture and its text, right of the chip.
- **Reference.** A monospace text, its x from the card's right side and its y from the chip's
  baseline.
- **Claim.** One serif text per wrapped line, stacked down with `gap = line height - 1.2 em`.
  The block's first baseline is pinned 48px below the top.
- **Divider.** A 1px rect, 14px under the last baseline.
- **Footer.** On the left, the histogram bars (a stack aligned at their bottoms) and the votes,
  on one baseline. On the right, the counts: bubble picture + number, triangle shape + pros,
  down-triangle picture + cons. The counts have `minPixels`, so they drop out first as the
  card gets small.
- **Shadow.** Two see-through boxes in layer -1.
- **Outline.** A clear box with the stroke, made last, so the strip and the band don't cover
  it.

Links take the child's stance color (`linkColor: link => ...`), 2px, with a 10px head at the
parent.

## What differs, and why

- **Links.** They start where the centre line leaves the child card, not at its top-centre.
  There is no stance glyph (⊕/⊖) at their midpoints, because links carry no marks.
- **Shadow.** It has a hard edge, as no mark can be blurred.
- **Outline over the strip.** The outline is drawn over the strip, so a 1px light edge shows
  on the strip's left. The mockup clips the strip under the stroke.
- **Small sizes.** The rule "at 120px wide rewrap to fewer characters and clip to 3 lines"
  can't be done. A node is laid out once, not per zoom. Only the counts drop out.
- **Layout.** The force layout draws the graph, a path of four, as a vertical chain, not the
  mockup's tree.

## What was hard

- **Clipping.** Clipping by round corners took three shapes for the strip and two for the
  band, plus the separate outline. The first render showed a seam where the cover's edge sat
  exactly on the strip box's edge, fixed by making the cover 1px wider.
- **Text.** Wrapping and letter spacing are done by hand (one text per line, one text per
  letter).
- **Fixed sizes.** The card's size is computed from the spec's numbers, and every element is
  pinned with offsets. `around()` has no padding per side (16 left, 12 right).
- **Zoom.** At the first zoom (a long chain, cards about 110 CSS px wide), the 9.5 to 10.5px
  texts fell under `minPixels` 5 and vanished. Shorter springs fixed it.
