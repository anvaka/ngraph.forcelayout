# db-table-schema

Look: demo/lab/looks/db-table-schema.js
Render: demo/lab/renders/db-table-schema.png (3 renders)

## What I built

1 unit = 10 px. A table is a `stack('down')` of a header and a stack of rows (gap 0.1). The
whole stack sits in a fill rect of the divider colour, so the 0.1 gaps between rows *are* the
1px dividers, and the port is a rect around that fill with a 0.1 pad (0.15 when the table is
selected) in the outline colour (`nodeColor`). Each row is a rect with the name pinned
`inside-left`, the type pinned `inside-right`, and a key picture (SVG, own colours) pinned
`inside-left`. Rows with a link get a port ring: two discs (outer in the link colour, inner in
the background colour), pinned `right` or `left` with a negative gap so that the ring's middle is
on the table's outer edge. In the header, `schema.` and the bold table name are a two-text
`stack('right')`. The row count is a translucent-white pill pinned `inside-right`.

Structure, sizes, monospace type, weights, key icons, the highlighted row and the selected outline
all came out as designed.

## What differs, and why

- **Text colours.** The type column should be grey (#8a93a6), the `?` amber, and `schema.` at 65%
  opacity. `text()` has only `ink: auto | dark | light`, so every text is white.
- **Corners are square.** A `box` corner is 0.25 of the shorter side (30 px on this table, design
  6 px), and the lab has no `corner` setting, so I used `rect`. The header has no rounded top
  corners either.
- **Links don't reach the row ports.** A node has one port, and links end at its border on the
  line between node centres. The rings are drawn on the right rows, but links run table to table.
  The side each ring sits on is also fixed (referenced column on the right, referencing column on
  the left), because a look can't know where the other table will be.
- **Link ends.** There are no crow's feet, bars or open circles, and no S-curves. Links are
  straight with no head.

## What was hard

- Getting outlines from two shapes: `around(outline, around(fill, content))`. That works, but only
  because shapes are drawn in the order relations find them, which is undocumented. I read
  `connected()` in compose.js to be sure the fill draws over the outline.
- The row-count chip is white at 20% alpha. Auto ink reads the chip's RGB and ignores its alpha,
  so it would choose dark ink. I forced `ink: 'light'`.
