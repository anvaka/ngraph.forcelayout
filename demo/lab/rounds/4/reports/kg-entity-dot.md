# kg-entity-dot

Look: `demo/lab/looks/kg-entity-dot.js`, render: `demo/lab/renders/kg-entity-dot.png` (2 renders).
Scale: 1 scene unit = 5 px of the mockup.

## What I built

- The port is a clear disc of radius r + 3 (r + 7 for the focused node). Links stop exactly where
  the spec says, with no `linkGap`.
- The dot is a disc pinned to the port's centre, its diameter from `sitelinks` and its colour from
  `type`. A background-coloured stroke of 2.5 px gives the halo.
- The focus ring is a clear disc with a 2 px stroke in the type colour.
- The name (system-ui 600, 13 px) is pinned to the right of the dot, or of the ring. Its box is
  centred on the port, so the capitals sit centred on the dot as in the mockup.
- The "QID · type" line (monospace, 10 px) is placed with two pins: its baseline 14 px under the
  name's baseline (`axis: 'y'`), and its left edge on the name's left edge (`axis: 'x'`). That is
  the README recipe, and it worked the first time.
- Links are 1.2 px, `#b9b6ae`, with 8 x 6 heads. The predicate is an italic text on the link.

## What differs, and why

- **Arrow heads** take the line's colour (`#b9b6ae`), not the darker `#9a9893`. A head has no
  colour of its own.
- **Predicate labels** run along the link (`turn: 'readable'`, 1.6 units above it). The mockup has
  level labels beside the midpoint. A level label needs an across offset that depends on the
  link's angle and the label's width, and `offset` is a fixed `[along, across]`. A level label on a
  steep link would sit on the line.
- **Text halo** is about 1 px. The mockup's halos are 3 to 4 px wide (`paint-order: stroke`), and
  they cut links that pass under a label cleanly. Here a link that runs under Pierre's id line is
  barely masked. The halo's width can't be set.
- The force layout puts the nodes where it likes, so the arrangement differs from the mockup's
  triangle. That is expected.

## What was hard

Nothing took long. The node look worked on the first render. The second render only zoomed in to
check how a link passes under a label.
