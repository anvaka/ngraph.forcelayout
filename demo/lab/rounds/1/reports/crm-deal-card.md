# crm-deal-card

Look: demo/lab/looks/crm-deal-card.js
Render: demo/lab/renders/crm-deal-card.png
Renders: 2

## What I built

The card is 23 x 12.8 units. The port is a `rect` in the border colour, with a white rect inset 1 px on it. Inside, a column of white "row" rects, each 202 px wide (the space between the 14 px margins), is stacked with the mockup's gaps and pinned `inside-top`. Each row carries a left item and a right item:

- **Head row.** The logo tile (a 30 px `box`, whose automatic 7.5 px corner happens to match the mockup's 7) with the monogram. Company and deal title are stacked beside it.
- **Amount row.** The amount on the left; the stage chip on the right (a pill made with `around()`, so it is as wide as its text plus 18 px).
- **Bar row.** The probability track on the left, with the fill pinned `inside-left` of it; the percentage on the right.
- **Divider.** A 1 px rect, as wide as the card.
- **Footer row.** On the left, the owner's initials disc and name. On the right, the clock (or tick) with the age text, in a `stack('right')`, so the pictogram follows the measured text width.
- **Flame.** Pinned `inside-top-right` of the port when the deal is hot.

The stage drives both the chip and the bar colour. A stale deal gets a red clock and bold text. Links are straight arrows.

## What differs, and why

- **All text is near-black.** The mockup has grey titles, owners and ages, chip text in the stage's colour, red "34 d in stage" and green "Won Mar 3". The pictograms keep their colours, the text cannot.
- **Corners are square, not 10 px round.** My first render used `box`, which rounds by a quarter of 128 px (32 px). That made the card bubbly, and the square white footer row poked out past the rounded bottom corners.
- **No shadow.**
- **Links.** The mockup has side-to-side cubic curves, start points spread along the right edge, and a relation label in a pill at each link's middle ("upsell", "referral"). The view draws straight links from border to border, and a link can carry no marks.

## What was hard

- **A row with one thing at its left end and another at its right end needs a frame rect.** `pin()` sets x and y together, and the inside gap is one number for both axes.
- **The vertical rhythm is a hand-computed list of gaps.** I converted the mockup's baselines into gaps between text boxes (8.8, 3.9, 7.2, 3.5 px). Otherwise the composition was straightforward.
