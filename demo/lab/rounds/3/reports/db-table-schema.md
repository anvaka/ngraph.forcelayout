# db-table-schema

Look: `looks/db-table-schema.js` (51 lines of look code). 3 renders.

## What I built

The port is the table body (220 × (34 + 22n) px at 0.1 unit per px). On it:

- a header with round top corners: a `box` with `corner`, plus a `rect` over its lower half for square bottom corners;
- the dim `schema.` and the bold table name, as two texts in a `stack('right', ..., {align: 'baseline'})`;
- the row-count chip: a translucent pill with a text pinned to its centre;
- one clear `rect` per column, stacked under the header. On each row:
  - a 1 px divider pinned to the row's bottom edge;
  - the key pictogram, an SVG picture tinted with `color`;
  - the name;
  - the type with an amber `?`, a baseline stack pinned `inside-right`;
  - the highlight fill;
  - the port ring on the row's edge (`pin(ring, row, [side, 0.5])`).

The outline is a clear `box` with the stroke, made last so it also runs round the header. The selected table's outline is blue.

## What differs and why

- **Links attach to the tables, not the columns.** They go middle to middle under the bodies, so they leave from a table's border at whatever angle the layout gives. They don't end at the column ports. Links end only at the port.
- **No crow's-foot ends, and no S-curves with horizontal stubs.** There is one head shape, and links are straight.
- **The side of a column port can't follow the layout.** The look runs before the layout, so it can't know which side faces the other table. The referenced column's ring is on the right and the referencing one's on the left. The layout happened to agree in the render.
- **The rings needed resizing.** A mark's stroke lies inside its outline, and the SVG's is centred on it. The ring had to be 10 px across instead of r = 4.

## What was hard

Very little inside the node: pins at box shares, `inside-left` and `inside-right` with gaps, and baseline stacks read like the spec.

Three things took some thought:

- The port's own stroke is drawn just over the port, so marks made later (the header) cover it. Hence the separate frame made last.
- A row as a container needs a clear shape (`color: 0`); there is no unpainted box.
- The look gets only the node, so the link data it needs (which columns have ports) is closed over from the module.
