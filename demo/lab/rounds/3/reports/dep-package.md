# dep-package

Look: `demo/lab/looks/dep-package.js`. 2 renders. Fidelity: close (the cards are faithful; the links are not).

## What I built

Everything is in the design's pixels, scaled by 0.1 (a card is 21 × 6.4 units).

- **Card (the port):** a box with an 8 px corner and a stroke. The stroke is dashed `[5, 4]` for a transitive package and red (1.2 px) for a vulnerable one.
- **Root glow:** a clear box 3 px outside the card, with a 3 px stroke at 35%.
- **Row 1:** `stack('right', [cube picture, name])`, pinned `inside-top-left`. The version chip is pinned on two axes: x to the card's `inside-right` (gap 10 px) and y to the name's middle. That one worked exactly as hoped.
- **Row 2:**
  - The fact chips are pills `around()` their texts, in a `stack('right')` pinned `inside-bottom-left`.
  - The update chip is a pill with a stroke, `around()` a stack of the arrow and the version, pinned `inside-bottom-right`.
- **Vulnerability badge:** a 60 × 20 pill whose 2 px stroke is in the background colour, `around()` a stack of the shield and "1 high". It is pinned at the card's `[1, 1]` with `anchor: 'right'` and an offset of -3 px, which is the README recipe for a badge on a border.

## What differs and why

- **Where links attach:** they are straight and aimed at the centres, so they end wherever the line crosses the card. The design leaves from the bottom centre of the dependent and arrives at the top centre of the dependency, as a vertical S-curve. There is no way to give a port attach points, and no curved links. In this layout the arrow into lodash arrives near its top-right corner and hides under the badge.
- **Dashed link:** the link to the transitive package is not dashed. Links have no dash.
- **Arrowheads:** they take the link's colour. The design uses #6e7681 heads on #484f58 lines.
- **Link labels:** the semver range pills are missing, because links carry no marks.
- **Layout:** it is a force layout, not a top-down tree. That comes from the harness, not the look.

## What was hard

Nothing in the card. Padding a text pill to a given height means knowing that a text's box is 1.2 em high: `(height - 1.2 * size) / 2`.
