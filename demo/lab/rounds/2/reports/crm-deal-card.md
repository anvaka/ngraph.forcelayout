# crm-deal-card

Look: `demo/lab/looks/crm-deal-card.js` (about 47 lines without the sample data). Three renders:
the last two were a zoom to check the shadow and a full view for the final picture.

## What I built

One design pixel is 0.1 scene units, so a card is 23 x 12.8 units. The port is the card's
outline (`#dde3ec`), with a white face inset over it. Every element is pinned at design pixels
from the card's top-left with one helper (`pin(..., 'inside-top-left', {anchor, offset})`).
Texts are placed by their baseline: their middle is at `baseline - 0.35 * size`. Right-aligned
elements use anchor `'right'` or `'top-right'`:

- The logo tile is a box with corner 7 px and the monogram pinned to its centre.
- The stage chip is `around(pill, text, [9px, 2.7px])`, so it is as wide as its text plus
  18 px. It is pinned by its top-right corner to (216, 57).
- The probability bar is two pills: the track, and the fill, which is `probability * 162` px
  wide.
- The footer's pictogram and text are a `stack('right')` anchored at its right edge, so the
  clock or tick moves with the text's measured width, as the spec asks. Stale deals turn red
  and bold, and won deals get a green tick.
- The flame, clock and tick are SVG pictures. The clock and tick are recoloured with
  `picture({color})`.

The card is very close to the design.

## What differs, and why

- **No blurred drop shadow.** Three see-through boxes 6, 3 and 1 px larger, 2.2 px lower, and
  made before the port, approximate it. They read as a soft edge, not a blur. My first try (two
  boxes 10 and 4 px larger) read as a grey rim.
- **No stroke on shapes.** The border is the port with the face over it.
- **Links are not side to side.** They run in straight lines between borders toward the
  centres. There is no horizontal-tangent curve and no spread of the start points along the
  right edge.
- **Links carry no labels.** The "upsell" and "referral" pills are missing.

## What was hard

Nothing in the card: placing a pictogram before right-aligned text, or sizing a chip by its text,
is what `stack` and `around` are for. The only limits are the shadow and the links.
