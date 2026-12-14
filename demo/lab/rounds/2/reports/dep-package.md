# dep-package

Look: `demo/lab/looks/dep-package.js` (44 lines of look and helpers). 3 renders.

## What I built

- **Card.** The port is the card's border: a box of the border colour, 210 + w by 64 + w. The
  fill is a box w smaller, made after the port so it is drawn over it. So links end at the
  card's outer edge.
- **Root glow.** The root also gets two boxes made before the port: a 35% blue box (219 x 73)
  and a background-coloured box (213 x 67). Together they draw the outer ring 3 px outside the
  card.
- **Cube.** An SVG picture with the kind's stroke colour, pinned `inside-top-left`. The name is
  pinned to the cube's right, which also centres it on the cube vertically, as in the mockup.
- **Chips.** One helper, `chip()`, makes a pill `around()` the content and, when the chip has a
  border, a second pill 1 px larger around that.
  - The version chip is pinned `inside-top-right`.
  - The fact chips are a `stack('right')`, pinned `inside-bottom-left`.
  - The update chip is a stack of an up-arrow picture and the version, pinned
    `inside-bottom-right`.
- **Vulnerability badge.** A pill of fixed size (58 x 18) `around()` a stack of shield and text,
  inside a background-coloured pill 2 px larger. It is pinned at `[1, 1]` of the port with
  `anchor: [1, 0.5]`, so it straddles the top border, right-aligned. The room grows to include
  it.
- **Link colours.** A function of `link.toId`: red at 75% into the vulnerable package, #484f58
  otherwise.
- **Marks options.** `minPixels` and `pictureFullPixels` are lowered, see below.

## What differs

- **Links are straight and run border to border.** The spec wants links to leave the middle of
  the bottom edge and arrive at the middle of the top edge, as vertical S-curves. The view has
  no attach points and no curves. The link into lodash happens to arrive under the badge, which
  hides its arrowhead.
- **No dashed lines.** The transitive card's border and its link are solid.
- **No range pills on links.** Links carry no marks.
- **Arrowheads take the link's colour.** The spec has #6e7681 heads on #484f58 lines.
- **The layout is a diagonal chain,** not the mockup's tree. That comes from the force layout.

## What was hard

- **Fading.** The first render looked wrong in a way that took a moment to place: the cube, the
  arrow and the shield were dim, and the small chip texts were faint. At this zoom the card is
  about 130 px wide, so 10 px pictures and 6 px letters fall under `pictureFullPixels` (10) and
  `fullPixels` (7) and fade. Setting `marks: {minPixels: 3, fullPixels: 4, pictureMinPixels: 3,
  pictureFullPixels: 4}` fixed it. The thresholds are absolute pixels, while a design like this
  one is all small details.
- **Borders.** Every outlined element needs two shapes, and the sizes have to be adjusted by
  the stroke width by hand.

The third render used `--node lodash` to look closer. It only re-centred the view and did not
zoom in.
