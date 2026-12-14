# mindmap-underline

Look: `looks/mindmap-underline.js`. Render: `renders/mindmap-underline.png`. 2 renders. About
64 lines for the look and its helpers.

## What I built

Scale: 1 unit = 10 px of the mockup.

- **Central topic.** A box (corner radius 14 px, `#2d3047`) `around()` a row of the rocket
  pictogram (an SVG in its own colours) and the 15 px bold white text.
- **Branch topics.** A row of lead, text and trail, standing on an underline in the branch's
  colour:
  - the lead is the icon (a picture drawn in the branch colour) or the task checkbox (two
    boxes);
  - the trail is the priority disc or the progress chip;
  - the depth-2 line uses a tint of the branch colour (25% white: `#f4a75b` against the
    mockup's `#f5a85a`).
- **Baseline.** The row is pinned so that the text's baseline is 6 px above the line's middle.
- **Port.** The port is a dot as thick as the line, at its left end. A link comes in there, as
  in the mockup.
- **Underline length.** The line spans from the port to a zero-size rect mark. That mark gets
  its x from a pin 4 px after the row's last mark and its y from the port, and `around()` sizes
  the line to the two of them. This is how a line gets as long as the row without measuring any
  text.
- **Collapsed count.** A ring (two discs and the number) is pinned to the line's `'right'`, so
  the line runs into it.
- **Links.** Each link takes the colour of the branch it feeds (`linkColor: link => ...`) and is
  3 px wide.

## What differs, and why

- **Ribbons.** Links are straight, as wide at both ends, and in pixels. The mockup's tapered
  S-curves (8 px out of the root, 3 px into the line, horizontal at both ends) are not possible.
- **Where links attach.** A node has one port, so links into a topic and links out of it meet
  at the same point. I put the port at the line's left end, which makes every incoming link
  right. The outgoing one (Marketing to Landing page) also leaves from Marketing's left end
  instead of its right end, and crosses the row.
- **Root links.** They leave from the pill's middle, hidden under the pill, rather than from
  the middle of its right edge.
- **Direction.** The force layout does not grow the map to the right, so links come in from any
  side and may cross a topic's icon.
- **Colours.** The chip and the dark shade of its text are computed from the branch colour
  (`#fce6cc` / `#b4681b` against the mockup's `#fde9d4` / `#b85c00`).

## What was hard

- **Sizing a shape on one axis.** `around()` always sizes both axes, and an underline must be
  as wide as the row but 3 px high. The workaround (a zero-size mark as the line's end, placed
  on x by one pin and on y by another) works, but it is a trick. A user would more likely
  measure the text with `nameBox()` and add the widths by hand.
- **Baselines.** There is no baseline anchor for a text, so I used a cap-height constant
  (0.72). The measured cap height is not exported.
- **A port placed by a relation.** It worked: `around()` places the port inside the line, and
  every mark is still laid out from the port's middle. Nothing in the docs says this is
  allowed.
