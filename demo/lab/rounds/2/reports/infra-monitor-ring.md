# infra-monitor-ring

Look: `demo/lab/looks/infra-monitor-ring.js`. Render: `demo/lab/renders/infra-monitor-ring.png`. 3 renders, 44 lines of look and helpers.

## What I built

- The port is a clear disc (`'#00000000'`) with a radius of 40 mockup px, or 47 on a critical node, so links stop just outside the CPU ring or outside the halo, as the spec asks.
- Concentric discs are pinned to the port's centre and drawn in the order they were made:
  - a glow disc at 10% opacity, then a thin halo ring;
  - the CPU track;
  - the core disc's outline, then its fill.
- There is no stroke, so a ring is a disc with a disc of the colour underneath laid over it. On a critical node that colour is the glow blended over the background (`#251a20`), which I computed by hand.
- The CPU arc is an SVG picture, one per node: a partial circle with `stroke-dasharray`.
- The kind pictograms are SVG pictures drawn in one `color`.
- The alert badge is a disc in the background colour around a disc in the health colour around the number. It is pinned at offset (+24, -24) from the centre.
- The host name and the metrics line are a `stack('down')` whose first text is pinned under the centre. I computed the offsets so the baselines fall 54 px and 15 px lower, as the mockup has them.

## How it differs from the design

- **Link width:** every link has one width (2.5 px). In the design the width shows traffic (1.5 to 4 px).
- **Arrowheads:** a head always has its line's colour. The design's heads are lighter than the line (`#5b7a99` on `#3b5068`).
- **Link labels:** the pill labels at the middle of each link ("2.4k rps · 4.1% 5xx") are missing, because links carry no marks.
- **Text halo:** texts over the background get the theme's navy label halo (`0x0c2952`), not the page's `#0e141b`. It shows faintly where a link crosses a label.
- **Positions:** the force layout puts the nodes in different places from the mockup.

## What was hard

- **Arc:** there is no arc or partial-ring mark, so the CPU gauge has to be a picture.
- **Outlines:** every outline and ring is two discs. A ring "cut" out of a see-through glow needs the blended colour computed by hand.
- **Atlas bleed (library bug):** in render 1, faint vertical ticks showed at the left and right edges of the pictograms. They were bleed from the arc picture in the next atlas cell: its ring touches the edges of its viewBox. Padding the viewBox by 2 units fixed it.
- **Link width units:** `linkWidth` is in device pixels, but `linkArrowSize` is in CSS pixels. I multiplied the width by `devicePixelRatio`.
- **Baselines:** a text's capitals are centred on its middle (half of `capHeight` 0.72), so every baseline needs a `0.36 * size` term. I found that in `modules/marks.js`, not in the README.
