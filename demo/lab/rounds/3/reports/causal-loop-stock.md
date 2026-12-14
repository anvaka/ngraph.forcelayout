# causal-loop-stock

Look: `demo/lab/looks/causal-loop-stock.js` (52 lines of look and helpers). Renders: 2 (an overview, then a zoom on the
lever). Scale: 1 scene unit = 10 px of the design.

## What I built

- **Variable**: a bare serif word (16 px, `#2b2a28`) with a clear `rect` port `around()` it with 0.6 padding, so links
  stop 6 px short of the word. Constants (not in the sample) would be grey italic (`weight: 'italic 400'`).
- **Lever**: the bold green word, and under it a slider:
  - a 0.2 high `pill` track as wide as the word minus 0.4, in `#2d6a4f` at 28%, pinned 1.0 under the word's baseline
    (`pin(track, word, 'baseline', {anchor: 'center', offset: [0, -1]})`);
  - a solid pill for the part left of the knob (`inside-left`);
  - a knob disc with a background-colored stroke at `[fraction, 0.5]` of the track;
  - the monospace value, 0.8 right of the track and 0.4 under it by its baseline (two pins with `axis`).

  The port is a clear rect around the word and the track.
- **Stock**: a 15 x 6 box with 0.2 corners in `#fcfaf5`, and:
  - the level as a `rect` pinned `inside-bottom`, as high as value / capacity;
  - a clear box with the 1.6 px stroke drawn over the level;
  - the bold name by its baseline 3.4 under the top;
  - the value 0.6 left of the middle by its baseline;
  - the trend glyph `stack`ed after the value with `align: 'baseline'`. Up is a `triangle`. Down is the lower half of a
    diamond (`sweep: [90, 270]`), since no shape points down.

  The port is a clear rect 0.6 larger than the box, so links stop 6 px short of it.
- Links are 1.4 px `#4a4640` with 10 px heads.

## What differs and why

- **Links are straight.** The design bends them about 30% sideways, so the two opposite links between a stock and the
  rate form an eye. Here they lie on one line with a head at each end.
- **Polarity signs** (+ / −) on links are missing: links carry no marks.
- **Loop markers** (the circular arrow with B or R and the loop's name) are missing: they belong to the graph, not to
  a node, and there's nothing to draw between nodes or at the middle of a loop.
- **Labels don't wrap.** A text is one line, so a label past 140 px would not wrap as the design asks (no sample label is that long).
- **The lever's port** covers the word and the track, not the value. A link that leaves to the lower right starts just
  under "8 /day". Putting the value in the port would move the node's middle off the word's middle, which the design
  centers on the node.

## What was hard

- Nothing was hard. Baselines, `[x, y]` points, `inside-` pins and `stack` with `align: 'baseline'` covered every
  placement the spec gives in px from the top or the baseline.
- The one trick was the down-pointing triangle: half a diamond.
