# db-table-schema

Look: `demo/lab/looks/db-table-schema.js` (about 50 lines without the sample data). Two renders.

## What I built

One design pixel is 0.1 scene units, so a table is 22 units wide. The port is the table's
outline: a box in the stroke colour (`#333846`, or `#7aa2ff` 1.5 px when selected). The body's
fill is a second box over it, inset by half the stroke. A helper `put(mark, x, y, anchor)` pins
a mark with `pin(mark, port, 'inside-top-left', {anchor, offset})` at design pixels from the
body's top-left, and every element is placed with it:

- The header is a round box with a square rect over its lower corners, so only the top corners
  are round. `schema.` (white at 65%) and the bold table name are two texts in a `stack('right')`.
  The row-count chip is a see-through pill with its text pinned to the centre.
- Each row has an optional highlight rect, a 1 px divider rect, the key pictogram (one SVG,
  recoloured with `picture({color})`), the name, and the type with its `?` (a stack anchored at
  its right edge).
- A column that takes part in a link gets a port: a blue disc with a disc of the background
  colour over it.

The node itself is very close to the design: colours, monospace text, alignment and row heights
all match.

## What differs, and why

- **Links don't attach to the rows.** A link ends only at the node's port, so both links run
  between the tables' borders toward their centres. The row ports are decoration only.
- **The port side is fixed.** The look runs once, before the layout, so it can't put a column's
  port on the side that faces the other table. I put the referenced column's port on the right
  and the referencing one's on the left, which only fits a left-to-right layout.
- **No crow's feet and no S-curves.** Link ends can only be triangle arrowheads, so I turned
  arrows off. Links are straight.
- **No stroke on shapes.** The outline is two shapes, with the insets and corner radii worked
  out by hand.
- **Header corners.** A box can't have round corners on one side only, so the header is two
  shapes.

## What was hard

The README doesn't say where a text's baseline sits in its box. The source does: the capitals
stand in the middle of the box. So I place a text by its middle, at `baseline - 0.35 * size`.
Pin offsets are y up and the design is y down, so I wrote the `put` helper once and used it
everywhere after that.
