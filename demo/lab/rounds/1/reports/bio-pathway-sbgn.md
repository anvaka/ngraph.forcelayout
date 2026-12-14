# bio-pathway-sbgn

Look: demo/lab/looks/bio-pathway-sbgn.js
Render: demo/lab/renders/bio-pathway-sbgn.png (1 render)

## What I built

1 unit = 10 px. Every outlined glyph comes from one helper, `outlined()`: a shape of the stroke
colour `around` a shape of the fill colour.

- **Macromolecule.** A 12 x 5.2 `box` (corner 13 px, design 10 px) with its label pinned at the
  centre. The unit of information (an outlined rect) and the state variables (outlined pills, the
  changed one yellow and bold) sit centred on the top or bottom border, 0.8 in from the left or
  1.4 in from the right. Each one needs a zero-size mark pinned `inside-<corner>` of the body,
  then a `left`/`right` pin from that mark, because `pin()` has one gap for both axes.
- **Complex.** An outlined rect around `stack('down', [stack('right', subunits), label])`. The
  subunits are small outlined boxes, whose 8 px corners match the design exactly. The corners are
  cut by white diamonds centred on them.
- **Process.** An outlined square with two 1.2-long stubs pinned `left` and `right`.
- **Arcs.** The production arc gets a filled head (`linkArrow` as a function); consumption and
  catalysis get none.

## What differs, and why

- **Arcs don't use the process ports.** Consumption should come into the left stub's end,
  production leave from the right stub's end, and catalysis meet the square's free side. A node
  has one port, and links end at its border on the line between node centres. So the arcs hit the
  square wherever the layout puts the neighbours. In this layout the production head lands under
  the product's `P@T308` pill, because marks draw over links.
- **Catalysis has no open-circle head.** Only triangle heads exist, and a triangle means
  production or stimulation in SBGN, so I left it bare.
- **The chamfers have no outline.** There is no octagon shape. The background-coloured diamonds
  cut the corners but leave the cut edge without a stroke.
- **Text colours.** `@S473` should be grey and the complex's name purple. Both get the dark ink
  (#0e1624), as does all the navy text. Readable, but the "empty value" cue is lost.
- Arcs are straight, not orthogonal.

## What was hard

Nothing in the node glyphs was hard once I had the outline helper and the corner-marker helper.
Everything difficult here is about links: ports with roles, head kinds, and routing.
