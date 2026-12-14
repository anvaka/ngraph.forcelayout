# db-table-schema

Look: `looks/db-table-schema.js` (62 lines of look, helpers, link look and `linkEnd`). 3 renders: the full view, a zoom on billing.invoices, and the full view again for the final picture (no change).

## What I built

- **The body** is the port: a `'box'` of 22 × (3.4 + 2.2·columns) units (1 unit = 10 px), corner 0.6, fill `#1f2229`, stroke 0.1 `#333846`. The selected table gets a 0.15 `#7aa2ff` stroke.
- **The header** is a `'box'` plus a `'rect'` on its lower half, so only its top corners are round, coloured by schema. The title is a baseline row of `schema.` (white at 65%) and the bold table name, in monospace. The row count is a `'pill'` (white at 20%) with its text pinned in the middle, pinned `inside-right`.
- **Each column row** is a `'rect'` of 22 × 2.2: clear, or `#263252` for the highlighted column. A divider sits on its top edge for every row but the first. The key pictogram is an SVG picture (gold for a primary key, blue for a foreign key). The name is pinned by its left edge at x 32/220 and is bold for a primary key. The type is a baseline row with a `?` in `#c0841a` for a nullable column, pinned by its right edge at x 208/220.
- **Ports.** A row that a link joins gets a disc on its left edge and one on its right edge (0.8, fill the background, stroke 0.2 `#7aa2ff`), both with `end: <column name>`. The view's `linkEnd` gives `link.data.fromColumn` and `toColumn`, and each link ends at the port nearer its other table.
- **Crow's feet** are link marks with `turn: true`, at `at: 0` or `at: 1`:
  - *exactly one*: two bars 0.4 and 0.8 from the port.
  - *one or many*: a crow's foot plus a bar at 1.2.
  - *zero or many*: a crow's foot plus a background-filled ring at 1.3.

  The crow's foot is half of a clear `'diamond'` with a stroke and `sweep: [180, 360]`. A swept stroke runs only along the outline, so the two slanted edges are the toes and the cut edge stays open.
- Links are `#7aa2ff`, `{scene: 0.15}` wide, with no heads.

## What differs and why

- **Unused ports show.** Every linked row shows a port on both sides. The design shows only the one facing the other table. The view picks the nearer end in every frame, but a mark cannot be shown only when a link ends at it, and the look runs before the layout, so it cannot know the side.
- **Links are straight and leave at an angle.** The design leaves each port horizontally with a short stub, then runs an S curve. `linkPath` is given in the link's own frame (shares along and across it) and once per link. A curve whose tangents are horizontal changes with the angle of the link, so `linkPath` cannot express it.
- **Crow's feet turn with the link.** That is right for a straight link, but the design's are level because its links arrive level.
- The body's stroke is drawn over the header (inside the outline), where the SVG's header covers its inner half. You cannot see this at 1 px.

## What was hard

- **Which columns get ports.** The look sees only the node, so it cannot know which of its columns the links name. I read the module's `links` list to find them. The view knows this, because `linkEnd` names those ends, but the look has to duplicate it.
- **Crow's-foot toes.** They need two slanted strokes. The swept half diamond does it well once found, but nothing in the docs points to it: there is no line mark.
- Everything else (header, chip, rows, baseline rows, link marks at the ends) worked on the first render.
