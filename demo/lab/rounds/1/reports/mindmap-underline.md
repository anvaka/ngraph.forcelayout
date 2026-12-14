# mindmap-underline

Look: demo/lab/looks/mindmap-underline.js
Render: demo/lab/renders/mindmap-underline.png (2 renders)

## What I built

1 unit = 10 px. The root is a `box` (0.25 corner, 11 px, close to the design's 14 px) around a
`stack('right')` of the rocket picture and a bold text. A branch topic is a rect "underline" in
the branch colour (0.3 high at depth 1, 0.2 deeper), with the topic row pinned `top` of it. The
row holds the icon or checkbox, the text, and the priority disc or progress chip. The collapsed
count (a ring made of two discs) is pinned `right` of the line, so the line runs into it. The
checkbox is two boxes. The depth-2 line uses a lighter tint of the branch colour, and so does its
link.

Since one relation sets one gap, the different gaps (6 px, 8 px) needed a stack of two-element
stacks.

## What differs, and why

- **The underline's width is computed by hand.** It must be as wide as the row but only 0.3 high,
  and `around()` always sizes both axes. I measured the text with `nameBox(text, size,
  {pad: 0})` and added up the widths of the icon, gaps and chips myself.
- **Where links attach.** First the port was the underline itself. Links then aimed at its middle
  and cut through the topic text. In the second version the port is a 0.3 speck at the line's
  left end, so incoming ribbons meet the left end, as the design wants. But a node has only one
  attach point, so the outgoing link (Marketing to Landing page) also leaves from the left end,
  not the right end. Where the layout puts a parent to the right of a child, the link crosses the
  child's icon.
- **Ribbons.** Links are straight lines of one width in pixels, not tapered horizontal S-curves.
- **Text colours.** The count `4` should be green and the chip's `3/5` brown. Both get dark ink.
  Topic text over the background takes the theme's text colour (#1b2433, design #2d3047): close.

## What was hard

The underline: a shape sized on one axis by its content and fixed on the other is not
expressible. Choosing the port well was the only lever over where links attach. It is a good
trick (a port need not be the largest shape), but a single port can't serve as both an in end
and an out end.
