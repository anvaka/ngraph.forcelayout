# crm-deal-card

Look: `demo/lab/looks/crm-deal-card.js`. Render: `demo/lab/renders/crm-deal-card.png`. Renders: 3.
Scale: 1 scene unit = 10 px of the mockup (a card is 23 x 12.8).

## What I built

The card is the port: a box with a 1 px #dde3ec stroke and corner 1. Everything else is placed
against it or against each other:

- **Logo tile.** `inside-top-left` of the card, with the monogram at its `center`.
- **Company and deal title.** A `stack('down', {align: 'start'})` pinned `'right'` of the tile, so
  the two lines are centred on it as in the mockup.
- **Left column.** Two chained stacks (tile, then amount, then the bar's track), each with its own
  gap.
- **Right column.** Right-aligned with a pin on `axis: 'x'` to the card's `inside-right`, and lined
  up with an `axis: 'y'` pin to the mark of its row: the stage chip to the amount, the percent to
  the track, the age to the avatar. This "x from one mark, y from another" relation fits a
  two-column card exactly.
- **Stage chip.** `around()` a pill with pad [9 px, 2.7 px].
- **Probability bar.** The fill is pinned `inside-left` of the track.
- **Divider.** Pinned `inside-bottom` of the card.
- **Footer.** The avatar with the owner's name stacked to its right. At the right, the clock (or
  tick) and the age text are stacked, so the pictogram moves with the text's measured width.
- **Flame.** A picture pinned `inside-top-right`.
- **Shadow.** Two see-through boxes on layer -1, 2 px lower.
- **Colours.** Stage, staleness and the won state choose the colours and weights, as specified.

## What differs, and why

- **Links.** The mockup's links leave the right edge (start points spread 12 px apart) and enter
  the middle of the target's left edge as horizontal S-curves. Here they are straight, aimed at
  the centres, and end on the card's border. A look has one port and no way to say where links
  attach on it, and a link is a straight line.
- **No relation pills** ("upsell", "referral") on links. Links carry no marks.
- **Shadow.** Two stepped translucent boxes stand in for a soft blur. A shape has no blur.
- **Arrangement.** The force layout put the cards in a diagonal chain, not two columns.
- **First render.** It had long springs, so the cards were small and the 8.5 px initials faded
  under `minPixels`. Shorter springs fixed it.

## What was hard

Not much: the card came out right on the second render. The only arithmetic was the stack gaps
that turn the mockup's baseline positions into box-to-box gaps. For example, the company and
title baselines are 15 px apart, which takes a 0.84 px gap, worked out with the 1.2 line and the
0.36 em baseline. A baseline-to-baseline spacing option would remove it.
