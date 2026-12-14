# argument-map-claim

Look: `demo/lab/looks/argument-map-claim.js`, render: `demo/lab/renders/argument-map-claim.png` (5 renders).
Scale: 1 scene unit = 10 px of the mockup.

## What I built

- **Card.** The port: a box 230 px wide (300 for the thesis), corner 6, fill `#fffdf8`.
  - Its height comes from the number of lines: 78 + 18 px per line for a claim, 76 + 20 for the
    thesis. That is the mockup's rule; the spec's "104 + 18 per line" doesn't match the mockup.
  - Its stroke is 1 px `#d6cfbf`, or 1.5 px `#2b2a28` for the thesis.
  - A blur-less shadow is two see-through boxes in layer −1.
- **Placement.** A helper places marks by the mockup's coordinates: an edge on x and a baseline on
  y, one `pin()` per axis.
- **Thesis header.** The band is a box with round corners, with a square rect over its lower half
  so the bottom corners are square. On it sit "THESIS" (letter spaced) and the ref.
- **Stance strip.** A round box 10 px wide in the stance colour, its inner 5 px covered by a
  card-coloured rect. Both are in layer 1, so the strip goes over the card's outline, as the
  mockup's clipped strip does.
- **Header row.** The stance chip is a box `around()` the letter-spaced stance. The sources hint is
  a document pictogram and its count. The ref is monospace and right-aligned.
- **Claim text.** Wrapped at 29 characters (34 for the thesis), as the spec says, which gives
  exactly the mockup's line breaks. Each line is a serif text mark on its own baseline, at most 5
  lines with an ellipsis.
- **Divider and votes.** A 1 px divider, then the vote histogram: `stack('right', bars, {align:
  'end'})`, the tallest bar 14 px, and "N votes" after it on the same baseline.
- **Discussion counts.** A row of three pairs: the speech bubble (a picture) with the comments,
  ▲ with the pros, and ▼ with the cons. ▼ is the README's recipe, a diamond swept from 90° to 270°.
  The row is right-aligned.
- **Links.** 2 px wide, in the child's stance colour, with 10 px heads at the parent. They leave
  the child at the middle of its top edge (named end `out`). They enter the parent where the line
  to its centre crosses its border, which is the port.
- **Stance glyph.** At each link's midpoint: a card-coloured disc with a 1.5 px stance-coloured
  stroke, holding a + or − made of two pills.

## What differs, and why

- **Text is one line.** Wrapping, line height and the ellipsis are done in the look: one text mark
  per line.
- **No letter spacing.** "THESIS" (1.6 px) and "PRO"/"CON" (0.8 px) are rows of one text per letter
  with a gap. It looks right, but it is a workaround.
- **No clipping, and no per-corner radius.** The strip clipped by the card's round corners needed
  a covered round box, and the header band with only its top corners round needed two shapes.
- **No blur** for the shadow.
- **Links leave from the bottom when needed.** The layout put the PRO claim above the thesis. Its
  link then left from its top edge and ran under its own card (render 1). Claims now also have an
  `out` end at the middle of their bottom edge, and the view takes whichever faces the parent.
- The head is 10 x 7.5, not 10 x 8: a head is three quarters as wide as it is long.

## What was hard

- **Draw order is creation order.** The thesis's "§1" was made (as a variable) before the header
  band, so the band covered it. Nothing warns about it, and it cost a render. I now make the ref
  after the band.
- **Pictograms on a baseline.** A row aligned at `'baseline'` stands a picture on its bottom edge.
  The mockup's bubble and document hang 2 px below the text's baseline, so they sat too high.
  Centre alignment put them right. The ▼ diamond-sweep has a box twice its height, so it only
  works with baseline alignment.
- The stance strip took two tries. The first cover rect left a faint seam at the strip's inner
  edge, and the card's stroke was drawn over the strip.
