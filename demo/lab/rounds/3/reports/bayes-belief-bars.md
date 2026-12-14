# bayes-belief-bars

Look: `looks/bayes-belief-bars.js` (42 lines of look code). 1 render.

## What I built

The port is the box (190 × (34 + 18n) px at 0.1 unit per px), on a light theme. On it:

- the header: a round-cornered `box`, with a `rect` to square its bottom corners and a 1 px divider under it;
- the name;
- when the node is observed: the header turns blue, the text white, and an eye pictogram (an SVG picture) is pinned `inside-right`.

One clear row per state is stacked under the header. Each row has:

- the state name;
- the percentage, right-aligned at x 96 (`pin(t, row, [96/190, 0.5], {anchor: 'right'})`);
- the track at x 104 (`anchor: 'left'`), with a fill of `p × 66` px pinned `inside-left` of it;
- the change marker centred at x 179.

In an observed node the chosen state is bold with a blue bar, and the others are grey. The outline is a clear stroked `box` made last (blue and 1.5 px when observed).

The links are the view's arrows: aimed centre to centre, cut at the box borders, `#5c5240`, 1.3 px, with 9 px heads. That is what the design asks for.

## What differs and why

- **The down marker is a picture.** `shape('triangle')` only points up, and a mark can't be turned, so the down marker is an SVG triangle drawn in one `color`.
- **Placement.** The force layout puts the four nodes where it likes, not parents above children as in the mockup. The arrows still attach as specified.
- **A zero belief has no fill mark.** I skip making a mark of width 0. I did not test whether width 0 is accepted.

## What was hard

Nothing much. The spec's "x 96 right-aligned, x 104 to x 170" maps directly onto pins at box shares with an anchor. The top-only rounded corners and the frame over the header need the same two tricks as the database table.
