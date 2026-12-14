# crm-deal-card

Look: `demo/lab/looks/crm-deal-card.js`, render: `demo/lab/renders/crm-deal-card.png` (4 renders).
Scale: 1 scene unit = 10 px of the mockup.

## What I built

- **The card is the port:** a 23 x 12.8 white box with 10 px corners and a 1 px `#dde3ec` stroke.
- **Position helper.** The spec gives every piece as coordinates from the card's top-left corner.
  A helper `at(mark, card, x, y, {right, top})` puts a mark's left or right edge at x, and its
  baseline or top at y, with one `pin()` per axis: an `[x, y]` spot of the card, anchored at an
  edge for x and at `'baseline'` (or the top) for y. With it, every text lands on the mockup's
  baseline.
- **Header.** A logo tile (box with `around()` a monogram), the company and the deal title, and the
  flame (an SVG picture) on hot deals.
- **Amount row.** The amount, and the stage chip: a pill `around()` its text, right-aligned at 216.
- **Probability.** A track with a fill box pinned `'inside-left'` of it, and the right-aligned
  percentage.
- **Footer.** A full-width divider and the avatar (a disc around the initials), then the owner's
  name. On the right is a `stack('right', [pictogram, text])` whose right edge sits at 216, so the
  clock or tick moves with the text's measured width, as the notes ask. Stale deals are red and
  bold.
- **Links.** 1.5 px `#8a94a6`, with 8 px heads. The relation sits in a white pill with a `#d5dbe5`
  stroke, at the link's middle.

## What differs, and why

- **Links don't curve with horizontal tangents.** `linkPath` takes points as shares of the chord.
  The S that leaves a right edge and enters a left edge horizontally needs control points that
  depend on the chord's angle, and the path function only sees the link. Links are straight.
- **Links don't run strictly side to side.** I first named ends on the left and right edges only.
  The force layout stacked the three cards vertically (at spring lengths 30, 20 and 12), so the
  straight links ran under both cards, and the heads poked out of the cards' sides. The final look
  puts ends on all four sides, and the link takes the side that faces its other card. Outgoing
  ends sit at the middle of a side and 12 px either side of it, so two links from one card leave
  at different points when their targets lie on different sides.
- **No blurred shadow.** Three see-through boxes of growing size in layer −1 approximate it. A
  first try with larger steps read as a grey border, so the steps were made subtler.
- The arrow head is 8 x 6 (three quarters of its length), not 8 x 7.

## What was hard

- The layout had more effect than the look. Spread out (spring length 30), the cards fitted small:
  the initials (8.5 px) and the tick fell under the texts' and pictures' `minPixels` and faded.
  A shorter spring length fixed that.
- The two-pin edge-and-baseline placement is the README recipe and works well, but every text needs
  it. An `anchor: ['left', 'baseline']` (an edge on x and the baseline on y, in one pin) would halve
  it.
