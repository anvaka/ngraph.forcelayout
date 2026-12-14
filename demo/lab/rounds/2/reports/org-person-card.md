# org-person-card

Look: `looks/org-person-card.js`. Render: `renders/org-person-card.png`. 3 renders (one of them
zoomed to a single card). About 68 lines for the look and its helpers.

## What I built

Scale: 1 unit = 10 px of the mockup, so a card is 22 × 8 units.

- **Card.** The port is a box in the stroke colour (`#dfe1e6`, or `#4c9aff` when selected), 1 px
  (2 px) larger than the card. On top of it is a box in the department colour, and on top of
  that a white box 4 px narrower, shifted 4 px to the right. The colour that shows on the left
  is the stripe.
- **Shadow and halo.** Both are translucent boxes made before the port, so they are drawn under
  it, and pinned to it after it exists. The shadow is offset 1.5 px down. The selection halo is
  `#4c9aff` at 30%.
- **Avatar.** There are three cases:
  - a photo: an SVG portrait, clipped to a circle, inside a white disc that gives the 1 px ring;
  - initials: a text in a tinted disc, using `around()` with a disc of fixed size;
  - a vacancy: the dashed circle and person pictogram as one SVG.
- **Presence dot.** `pin(dot, avatar, 'bottom-right')`. Because the corner sits on the
  circle's outline, it lands where the mockup has it (14.5 px from the middle on both axes).
- **Three text lines.** The name is pinned by its left middle so that its baseline is 32 px
  from the top. Two stacks place the next lines (gaps 2.1 and 4 px), so all three baselines
  land within a pixel of 32, 49 and 66. A text box is centred on the capitals, which makes
  baselines easy to work out.
- **Interview chip.** A pill of fixed size `around()` its text.
- **Reports badge.** Two pills (the stroke and the fill) `around()` a row of a chevron picture
  and the number. It is pinned at `[0.5, 0]` of the card, so it straddles the bottom edge, and
  it grows with the number.
- **Vacancy outline.** 60 small rect marks along the straight sides (5 px dashes, 4 px gaps)
  and a dot on each round corner.

## What differs, and why

- **Links.** They are straight lines from middle to middle, under the cards. The mockup's
  orthogonal bus, which leaves from the bottom of the badge and enters the top of each child,
  cannot be made: links are straight and end at the port. The lab's force layout also does not
  lay the chart out as a tree.
- **Outlines.** Shapes have no stroke, so every border is a bigger shape under a smaller one,
  and the dashed border is 64 marks. Its corners are approximated by one dot each.
- **Shadow.** There is no blur: the shadow is a flat translucent box.
- **Stripe.** It is not clipped by the card's corners. The white body is itself a rounded box,
  so a sliver of stripe colour shows around the left corners, much like a CSS `border-left`.
- **Italic.** "Open role" is italic only because `weight: 'italic 400'` goes into the CSS font
  string. There is no style option.
- **Text width.** Text is about 6% narrower than the mockup's. Glyphs are measured and drawn at
  48 px, and macOS `system-ui` switches to its Display optical size there, which has tighter
  tracking. In Chrome, "Rahul Mehta" at weight 600 measures 83.9 px at 14 px, but 78.8 px when
  measured at 48 px and scaled down.

## What was hard

Very little. Pins with offsets, `around()` with shapes of fixed size, and the badge pinned to a
point of the card's box all behaved as documented. The one surprise was that a mark which must
be drawn under the port (the shadow) has to be made before the port, but can only be pinned to
it once the port exists.
