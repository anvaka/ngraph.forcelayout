# petri-net-tokens

Look: `demo/lab/looks/petri-net-tokens.js` (70 lines without the sample data). 2 renders. Scale: 1 scene unit = 4 px.

## What I built

- **Place**: the port is a white disc 64 px across with a 2 px #23262b stroke. Tokens 1 to 5 are dice dots (11 px discs pinned at offsets from the centre); above 5 the place shows a serif bold count. The name is serif italic 17 px, at the 45 degree point of the circle 6.4 px out, by two pins: its left edge (axis x) and its baseline (axis y).
- **Transitions**: an immediate one is a filled 12 x 64 bar. A timed one is a white 22 x 64 rect with a 2.4 px stroke, green when enabled and grey when not. An enabled transition gets a halo, 9 px larger with corner 8, #2f9e62 at 16% on layer -1. The name (monospace bold) and the rate (`λ = …`) stack above the halo, or above the body without one.
- **Arcs**: 1.6 px (inhibitor 1.8) in scene units, #23262b, rust when the inhibitor blocks. Normal arcs have a 10 px head; the inhibitor has none. The inhibitor's hollow circle is a link mark: a disc in the background colour with a stroke, at `at: 1`, moved back by its radius. Two arcs between the same pair bow apart with `linkPath: [[0.5, 0.14]]`, each to its own left. A weight other than 1 sits at the middle, 12 px to the arc's left: the outer side of a bow.

## What differs, and why

- **The place label doesn't move.** The spec moves it to the right side when a link leaves from the upper right. A node's marks are laid out once, without knowing where its links run, so the label stays at the upper right. In this layout the arc from pack lands its head on "packer idle".
- **Weights on straight arcs**: "above" can't be had with upright text. With `turn: false` the offset goes to the arc's left, which is above only for an arc that runs left to right. `turn: 'readable'` puts it above but turns the digit with the link: my first render did that, and the "2" read like an "N". I kept the digits upright.
- **Bow size**: the spec gives 52 or 34 px off the chord; `across` is a share of the link's length, so I used 0.14, which is close at these distances.
- **Bowed pairs on a transition** should attach 14 px either side of the middle of the facing side. A curve is cut where it leaves the border, which comes out close but not exact.
- **Head proportions**: 10 x 9 in the spec; the view makes heads 3/4 as wide as long.
- **The caption** "bounded buffer, marking M₀" is missing: there is no text that belongs to the drawing rather than to a node or a link.

## What was hard

Very little. Curves through one point, link marks at `at: 1` with an offset, and the two-pin baseline placement all did what the docs said. Telling a bowed pair apart took one function (`paired()`) shared by `linkPath` and the link look.
