# org-person-card

Look: demo/lab/looks/org-person-card.js
Render: demo/lab/renders/org-person-card.png
Renders: 4 (the 4th only checked a variable rename)

## What I built

The card is 22 x 8 units (1 px of the mockup = 0.1 unit). It has:

- **Border.** The port is a `box` in the border colour (`nodeColor`: grey, blue when selected, slate when vacant). A white `box` inset by the border width lies on it.
- **Department stripe.** A department-coloured box lies under the white card. The white card is 4 px narrower and pinned `inside-right`, so 4 px of the stripe shows on the left.
- **Selection halo.** A translucent blue box 4 px larger than the card, under the white card.
- **Avatar.** One of three:
  - Dana's photo: an SVG portrait on a white disc 1 px larger, which gives the rim.
  - Initials on a tint disc.
  - Vacant: an SVG pictogram, a dashed circle with a person.
- **Presence dot.** Pinned `bottom-right` of the avatar, so it lands on the circle. It is an SVG picture (see below).
- **Three text lines.** Left-aligned in nested `stack('down')`s. The gaps are worked out from the mockup's baselines. The vacant card has "Open role" in italic and the "3 IN INTERVIEW" chip.
- **Reports badge.** A chevron picture and a number, in a white pill inside a grey pill. It is pinned `bottom` with `gap: -0.9`, so it straddles the bottom edge.

## What differs, and why

- **All text is near-black.** The mockup has grey job titles and meta lines, initials in the department's dark shade, and teal chip text. A text's ink can only be `dark` or `light`, so the visual hierarchy rests on size and weight alone.
- **Corners are 20 px round, not 8 px.** A `box` rounds its corners by 25% of its shorter side. There is no per-mark radius in units.
- **The stripe is a crescent, not a clipped band.** The stripe in the mockup is clipped by the card's rounded corners. Nothing can be clipped, so the stripe is the edge of a box under the card. It looks like a CSS `border-left` on a rounded box.
- **The vacant card's outline is solid, not dashed.** Shapes have no strokes and no dashes. The dashed avatar circle survives only because it is drawn inside the pictogram SVG.
- **No drop shadow.**
- **Links are straight, from middle to middle, under the cards.** The mockup has an orthogonal bus that starts under the badge. The force layout also doesn't make a tree, which is fine for this lab.
- **The presence dot is a picture, not a shape.** Every shape is drawn under every picture. As a shape, the dot would be half hidden under Dana's photo.

## What was hard

- **Draw order is hidden.** Among shapes, the order is the order in which the relations reach the marks from the port, not the order I made them. My first render lost the initials discs (RM, SA): the avatar was pinned to the port before the white card was reached (the card hung off the stripe), so the card covered it. I fixed it by pinning the stripe, then the card, then the avatar directly to the port, in that order.
- **Every outline is two fills.** Outer shape in the border colour, inner shape inset by the border width. A 2 px selection stroke plus a separate halo can only be approximated: there is no gap between them.
- **Baseline spacing has to be converted by hand.** A text box is centred on its capital letters, so spacing lines by their baselines (17 px here) means converting to box gaps with `baseline - 0.96*size - 0.24*sizeAbove`.
- **Italic works only through a hack.** I passed `weight: 'italic 400'`. It works because the weight is pasted into the CSS font shorthand; there is no `style` option.
