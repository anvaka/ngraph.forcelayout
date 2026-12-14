# org-person-card

Look: `demo/lab/looks/org-person-card.js` (86 lines without the sample data, two SVG pictures and a chevron included). 3 renders. Scale: 1 scene unit = 10 px.

## What I built

- **Card**: the port is a `box` 220 x 80, corner 8. The stroke varies: #dfe1e6 1 px, selected #4c9aff 2 px, vacant dashed #97a0af. Under it on layer -1 is a flat shadow box, 1.5 px down. A selected card also gets a 4 px halo ring at 30% opacity.
- **Department stripe**: see "What differs".
- **Avatar**: centred at (34, 40). Initials sit in a tinted disc in the department's dark shade. The photo is the mockup's portrait as an SVG picture, clipped to its circle inside the SVG, with a 1 px white ring disc over it. A vacancy gets a dashed clear disc and an outlined person pictogram. The presence dot is pinned `'bottom-right'` on the avatar disc, so it sits on the 45 degree point of the rim, with a white 2 px stroke.
- **Three lines**: name, title and meta. Each is placed by a small helper of two pins: left edge 64 px in (`'inside-left'`, axis x) and baseline at 32, 49 or 66 px (a point of the card, `anchor: 'baseline'`, axis y). A vacancy shows the title, an italic "Open role" and the interview chip (a pill with a minimum size of 96 x 14, its top-left at (64, 56)).
- **Reports badge**: a white pill around a chevron (up or down by `expanded`) and the count, centred on the bottom edge. It grows with the number.
- **Links**: no heads, #a5adba, 1.5 px. They leave from a clear end shape under the badge (or the card's bottom edge without one) and end at the middle of the child's top edge.

## What differs, and why

- **The stripe is not clipped.** Marks can't be clipped by the port. I made the stripe a box as round as the card and 16 px wide, then covered everything past 4 px with a white rect, inset 1 px so the card's stroke still shows. This only works on a white card; the port's stroke also draws a 1 px line over the stripe's outer edge, where the mockup's stripe covers the stroke. My first render showed a seam where the cover's edge met the stripe's edge, so I made the cover wider.
- **Photo clipping** is done inside my own SVG. A real photo URL could not be clipped to the avatar circle by the API.
- **Shadow**: one flat translucent box, without blur.
- **Connectors**: the spec has orthogonal elbows into a shared bus 27 px under the badge. Links are straight lines or a single cubic, and they can't share a segment, so the links are straight from under the badge to each child's top.
- **Layout**: the force layout puts Rahul above Dana, so that link runs under both cards between the bottom and top ends the spec asks for.

## What was hard

- Placing text by its baseline in pixels from the card's top takes two pins per line. A helper made it one call, and once written it was exact.
- Strokes inside the outline mean the halo and the white rings need size arithmetic. My first halo left a 1 px gap that the mockup does not have.
