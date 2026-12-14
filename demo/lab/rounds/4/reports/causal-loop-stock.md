# causal-loop-stock

Look: `demo/lab/looks/causal-loop-stock.js`. Render: `demo/lab/renders/causal-loop-stock.png`. 4 renders
(the first two stopped on errors in my own code). About 98 lines of code, not counting the sample data.

## What I built

- **Variable:** a bare serif word (16 px, #2b2a28) in a clear `rect` port, so links stop at the word's box
  (`linkGap` is 6 px in scene units). A long label wraps onto two lines (a `stack` of texts).
  A constant is grey italic.
- **Lever:** a bold green word with a slider under it. The track is a pill at 28% alpha pinned 10 px
  under the word's baseline, with a solid pill for the filled part (`inside-left`) and a disc knob at
  `[share, 0.5]` of the track, ringed in the background colour by a stroke. The value text is placed by
  two pins: x 8 px right of the track (`axis: 'x'`), y by its baseline 4 px under the track
  (`axis: 'y'`). The port is a clear rect around the word, the track and the value.
- **Stock:** a `rect` port with a 2 px corner and a 1.6 px stroke. The level is a rect pinned
  `inside-bottom` at value / capacity, and the port's stroke frames it, as the design asks. The name
  and value are pinned by their baselines from the top edge. The trend glyph sits on the value's
  baseline in a baseline `stack`: a `triangle` for up, and for down the lower half of a diamond twice
  as high (`sweep: [90, 270]`).
- **Links:** 1.4 px #4a4640 lines with a 10 px head. Links in a loop bow 0.2 of their length, to the
  left for a clockwise loop and to the right otherwise, so each pair makes an eye that turns the way
  its loop runs. Each link has a polarity sign as a link mark: `at: 1`, 14 px back and 10 px to the
  side away from the loop.
- **Loop markers:** an arc made from a disc with a stroke and `sweep: [-150, 150]`, the letter, the
  italic name, and a small arrowhead picture. Each marker is a mark on the first link of its loop,
  moved across into the eye.

## What differs, and why

- **Loop markers belong to the graph, not to a link.** The API has no mark that sits at the middle of
  a set of nodes. I hung each marker on one link with a fixed sideways offset of 40 px into the eye.
  The eye's width is a share of the link's length, which the layout decides, so the marker is centred
  only at about this length.
- **The arrowhead on the loop arc** is a 7 px SVG picture of a rotated triangle. Shapes can't be
  turned, and a swept stroke has no head.
- **Link heads are plain triangles.** The design's head has a notch; the view has one head shape.
- **Layout:** the stocks end up above and below the rate rather than left and right of it. The eyes,
  the signs and the loop directions still read correctly, because they are derived from the data,
  not from positions.

## What was hard

- `textSize()` rejects the `color` that `text()` takes, so one style object can't serve both calls.
- A 19 px line height for 16 px text needs a negative `stack` gap (-0.2 px), which is rejected. I
  clamped it to 0.
- A down-pointing triangle has to be a diamond twice its height, cut by a sweep. It works, but it
  makes the glyph's box (and so the node's room) taller than the glyph.
