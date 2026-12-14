# grid-busbar

Look: `looks/grid-busbar.js` (92 lines of look code). 4 renders.

## What I built

The scale is 0.05 unit per px, with three kinds of node.

- **Busbar.** The port is the halo: 12% of the voltage colour, or for an alarm 10% amber with a dashed 75% amber stroke. On it:
  - the 6 px bar;
  - the name, right-aligned 15 px left of the bar, with its baseline on the bar's bottom edge;
  - the kV and pu reading under it;
  - the amber warning triangle with a cut-out `!` (a text in the background colour).
- **Busbar ports.** One per entry of `data.ports`, 100 px apart in data order from 55 px in, which gives the mockup's 415 px bar. Each has:
  - a 12 px stub and the breaker square (solid, or hollow with a blue or amber stroke);
  - an OPEN or TRIP tag.

  Ports to equipment outside the excerpt also have:
  - a line that fades out over 50 px in 8 steps of alpha, grey when the breaker is open;
  - the flow chevron (an SVG picture) halfway along, with its MW reading;
  - the far end's name.
- **Generator.** A background-filled disc with a stroke in the voltage colour, a sine-wave picture, and the name, reading and output bar to the right.
- **Transformer.** A background-coloured pill as the port, which hides the links under it, with the two winding rings over it. It has the same readout as the generator, with the loading bar in amber at 78% and the percentage after it.

Links are coloured per voltage by a `linkColor` function and are 2 px wide. The marks module's text thresholds are lowered to 3 and 4 px, because the 8.5–9.5 px SCADA texts faded out at the fitted zoom.

## What differs and why

- **Links attach to the middle of the bar, not to their breakers.** They run middle to middle and cross the bar. Links end only at the port. The design wants each link to leave its breaker square vertically. Here the generator's link cuts through the 132 kV bus's L-214 label.
- **Ports are in data order.** The design orders them by their neighbours' x so that lines don't cross. The look runs before the layout, so it can't see the neighbours.
- **No chevrons or MW readings on graph links.** Links carry no marks. I drew them only on the lines to equipment outside the excerpt, which are node marks here.
- **The fade is in steps.** A shape has no gradient.
- **The layout is a diagonal chain.** It isn't the orthogonal single-line arrangement.
- **No dot-grid background and no substation caption.** Both belong to the page, not to a node.

## What was hard

The node marks went together without errors on the first render. The relations read well for left-aligned text whose baseline sits N px below another's, but each such text needs two pins (`axis: 'x'` and `axis: 'y'`), so I wrote a helper. Small text silently fading under `minPixels` was the one surprise. A shorter `springLength` (2) spread the chain further, so I went back to 5.
