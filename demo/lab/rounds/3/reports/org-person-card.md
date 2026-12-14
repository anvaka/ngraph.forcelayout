# org-person-card

Look: `demo/lab/looks/org-person-card.js` (67 lines of look and helpers). Renders: 2 (an overview, then a zoom on the
selected card). Scale: 1 scene unit = 10 px of the design.

## What I built

- **Card**: the port is a 22 x 8 box with 0.8 corners. A filled card's port is in the department's color, and a white
  box 0.5 narrower is pinned `inside-right` over it, so the 0.5 strip that shows on the left is the department stripe.
  A clear box with the 0.1 `#dfe1e6` stroke goes on top, so the white face doesn't cover the outline.
- **Shadow**: the same box in `#091e42` at 14%, `layer: -1`, 0.15 lower.
- **Selection**: the card's stroke becomes 0.2 `#4c9aff`, and a clear 23 x 9 box with a 0.4 `#4c9aff4d` stroke goes around it.
- **Vacancy**: the port is `#fafbfc` with a dashed `#97a0af` stroke (`dash: [0.5, 0.4]`). There's no stripe and no shadow.
- **Avatar**: a disc of 4 at `[0, 0.5]` of the card, offset 3.4. The initials are a text in the department's dark shade on its
  tint. The photo is an SVG picture (the mockup's stylised head, clipped to a circle inside the SVG) with a clear disc on
  top for the 1 px white ring. The vacancy's avatar is a dashed clear disc with an outlined person pictogram (SVG).
- **Presence dot**: a 1.2 disc with a 0.2 white stroke, pinned `bottom-right` of the avatar. That corner of a disc is on
  its circle, which is where the design puts it.
- **Texts**: each text gets two pins, its left edge on x (`anchor: 'left', axis: 'x'`) and its baseline on y
  (`anchor: 'baseline', axis: 'y'`), both at the design's px from the card's top-left corner. The interview chip is a
  9.6 x 1.4 pill placed the same way by its top edge.
- **Reports badge**: a chevron (SVG picture) and the count, `stack('right')`, `around()` a white pill with a `#c1c7d0`
  stroke, pinned to the card's `bottom` with `anchor: 'center'` so it straddles the edge. It grows with the number by itself.

## What differs and why

- **The links** run straight from middle to middle (no arrows), under the cards. The design has orthogonal tree
  connectors from below the badge to a shared bus. Links have no routing, and the lab lays the cards out by force, not as a tree.
- **The shadow** is a hard-edged offset copy: a shape has no blur.
- **The stripe** follows the card's rounded corner as a 0.5 wide crescent. In the design it is a straight 4 px strip
  clipped by the rounded corner, so it tapers at the top and the bottom. A mark can't clip another, so the stripe is what
  a shifted white face leaves of the port. At normal size this is hard to see.
- **Strokes** are inside the outline. The design's SVG strokes are centered on it, so the card's outline sits 0.5 px further out.
- No letter spacing on "3 IN INTERVIEW" (the PNG suggests some; the SVG has none).

## What was hard

- Placing a text by its left edge and baseline takes two `pin()` calls with `axis`. That is one more than "left edge at x,
  baseline at y" needs. A small `at()` helper made it read well.
- The stripe took some thought: without clipping, the only way is to let a shifted face leave a strip of the port.
  That works because the face has the same corners as the port. Hiding the stroke under the face then meant a third,
  clear box for the outline.
- The rest went smoothly. Corners on a disc land on the circle (the presence dot), `around()` grows the badge, and the
  dashed stroke comes out right the first time.
