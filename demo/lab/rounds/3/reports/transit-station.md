# transit-station

Look: `looks/transit-station.js`. 3 renders. Fidelity: partial.

## What I built

Four markers chosen by `kind`:

- **Terminus.** A line-colored disc with a 2.5px paper-colored stroke, around the letter.
- **Interchange where lines run side by side.** A capsule (a `pill` taller than wide) with a
  white fill and a 3px ink stroke. Its long side is `(lines - 1) * 12 + 22`.
- **Interchange where lines cross.** A white ring with a 3px stroke.
- **Stop.** A clear 8px port with the tick pinned to it.

The name goes where `labelSide` says. On the right it takes two pins: x from the tick's right
side, y from its baseline above the tick's top. Above the capsule it shares a row with the
step-free badge (a box around a white wheelchair picture), hung by its baseline. Under the
bullet it is hung by its baseline 31px below the middle. At the bottom left it is put at the
ring's lower-left point.

Links have no heads, so they run from middle to middle under the markers, as routes pass
through stations. Each link takes the color of the line both of its stations share
(`linkColor: link => ...`). They are 15 CSS px wide.

## What differs, and why

- **The tick is a picture.** It is a rectangle turned 45°, and marks can't be turned. Its
  direction comes from the data (`tickDirection`). The layout has no idea of it: in the
  render the link to Central leaves Harbour St up and to the right, so the tick lies along
  the line and can't be seen. The look runs once, before the layout, and never learns where
  its links go. So neither the tick nor the capsule can follow the lines.
- **Museum's label is level, not at -45°.** Marks can't be turned.
- **Routes.** No bends at 0/45/90°, no mitred joins, and no 6px sideways offset for lines
  that share a stretch. Links are straight lines between node middles, so both Central links
  meet in the capsule's middle. The green line and the off-map ends of the routes are not
  links between stations, so they are not drawn.
- **Line width.** `linkWidth` is in CSS pixels. I measured the lab's zoom (about 1.9 CSS px per
  mockup px) and set 15. Zoomed in, the routes are too thin next to the markers; zoomed out,
  too thick.

## What was hard

- The tick took a small function that builds the SVG of a turned rectangle and works out
  where the station sits in its box (the pin's `anchor`).
- A label whose left edge and baseline are both set needs two pins with `axis`. No single
  anchor name mixes "left" with "baseline".
- The markers themselves came out right on the first render. What doesn't work is about the
  layout and the links, not the marks.
