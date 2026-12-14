# bayes-belief-bars

Look: demo/lab/looks/bayes-belief-bars.js
Render: demo/lab/renders/bayes-belief-bars.png
Renders: 1

## What I built

- **Box.** 19 units wide, and as tall as the mockup's formula: `26 + 18*states + 8`. The port is a `rect` in the outline colour (blue when observed). The body is a cream rect inset by the border width (1 or 1.5 px).
- **Header.** A rect pinned `inside-top`, with a 1 px divider rect under it (none when observed). The name is pinned `inside-left`. When observed, an eye pictogram (SVG) is pinned `inside-right`.
- **One row per state.** Each row is a body-coloured rect, 18 px high and as wide as the box. The rows are stacked down from 3 px under the header. In each row:
  - the state name is pinned `inside-left` of the row;
  - the bar track is pinned `inside-left` of the row with a 104 px gap;
  - the fill is pinned `inside-left` of the track, `p * 66 px` wide;
  - the monospace percentage is pinned `left` of the track (8 px), which right-aligns it at x 96;
  - the change marker (an SVG triangle) is pinned `right` of the track.
- **Observed state.** Its name and number are bold, and its bar is blue.
- **Links.** Arrows from parent to child, cut where they cross the box borders, exactly as the mockup has them.

## What differs, and why

- **The unobserved states of an observed node are not greyed.** The mockup greys "low 0.0" (#9a907c); a text's ink can only be dark or light.
- **Corners are square, not 4 px round.** A `box` would round them by 25% of the 70 px height (17.5 px), which is much further from the mockup.
- **Links are 2 px, not 1.3 px.** The harness leaves the view's link width at its default.
- **The change markers are pictures, not shapes.** A shape triangle only points up, and nothing can rotate a shape. I drew both markers as SVGs so that they are made the same way.
- **A faint seam on the observed header.** At the header's left edge, the cream body shows through the blue header's smoothed edge, leaving a lighter 1-pixel line. Layered fills that share an edge do this.

## What was hard

Very little. This design fits the API well: all text is near-black on light fills, and the columns can be expressed as pins against the track.

The one awkward part is the rows. Each needs an invisible frame, because `pin()` always sets both x and y. The name's x comes from the box and its y from the row, so a row-wide frame is the only way to give it both. The frame has to be body-coloured, not transparent: text over a transparent shape gets white ink.
