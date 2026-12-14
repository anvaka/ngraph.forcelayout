# bayes-belief-bars

Look: `looks/bayes-belief-bars.js` (40 lines of look and helpers). 3 renders: full view, a zoom on Pollution, and the full view again with a shorter spring.

## What I built

- **The box** is the port: a `'box'` of 19 × (2.6 + 1.8·states + 0.8) units (1 unit = 10 px), corner 0.4, fill `#fffdf8`, stroke 0.1 `#8d7f63`. An observed node gets a 0.15 `#3d5a80` stroke.
- **The header** is a `'box'` with the same corner, pinned `inside-top`, plus a `'rect'` over its lower half so that only its top corners are round. Then a 0.1-unit divider pinned on its bottom edge, the name pinned `inside-left` with a gap of 1, and for evidence the eye as an SVG picture pinned `inside-right`.
- **Each state row** is a clear `'rect'` of 19 × 1.8. The name is pinned `inside-left`. The probability is a monospace text whose right edge is pinned at x 96/190. The track is a `'rect'` whose left edge is pinned at x 104/190, and the fill is a second `'rect'` of p · 6.6 pinned `inside-left` of the track. The change marker is a `'triangle'` for up, and the lower half of a `'diamond'` (`sweep: [90, 270]`) for down. The rows are stacked down under the header.
- **Evidence**: the header turns blue, the outline is blue and thicker, the observed state is bold with a blue full bar, and the other states turn grey. No change markers.
- **Links**: straight, `#5c5240`, `{scene: 0.13}` wide, with a `{scene: 0.9}` head at the child. They are aimed centre to centre and cut at the box borders, as the spec says.

## What differs and why

- **Layout.** The force layout puts the four boxes where it likes, not parents above the child. The lab gives no way to place nodes, and this is not part of the marks API.
- **Arrow heads** are 3/4 as wide as they are long (the view's fixed ratio). The design's 9 × 8 head is a little wider.
- **A bar of p = 0 leaves a one-pixel line.** The zero-width fill rect still draws its smoothed edge. In the zoomed render, the left edge of the "low" track is (233,220,192) where the track is (239,232,216). See library_bugs.
- **The stroke sits inside the outline.** In the SVG the header covers half the stroke; here the stroke is drawn over the header. You cannot see the difference at 1 px.

## What was hard

Very little. A header rounded only on top takes two shapes, because a shape has one corner radius. Everything else was one relation each. Pinning by share points (`[9.6 / 19, 0.5]` with `anchor: 'right'`) maps directly onto a spec written in pixels from the box's left edge.
