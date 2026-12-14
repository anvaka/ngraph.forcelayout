# kg-entity-dot

Look: `demo/lab/looks/kg-entity-dot.js`. Render: `demo/lab/renders/kg-entity-dot.png`. Renders: 1.
Scale: 1 scene unit = 2 px of the mockup.

## What I built

- **Port.** A clear disc of radius r + 3 px, or r + 7 px for the focused node. Arrow tips stop
  exactly where the spec puts them: past the dot's halo, or outside the focus ring.
- **Dot.** A disc mark of radius r + 1.25 px with a 2.5 px stroke in the background colour,
  which gives the halo. A stroke lies inside the outline, so the size grows by half the stroke to
  match an SVG stroke centred on r.
- **Focus ring.** A clear disc with a 2 px stroke in the type's colour.
- **Name.** Pinned `'right'` of the dot with an 11 px gap. A text's box is centred on its
  capitals, so the cap height sits centred on the dot with no arithmetic, as the spec asks.
- **"qid · type" line.** `stack('down', [name, about], {align: 'start'})`, with the gap worked
  out so the two baselines are 14 px apart.
- The node's room covers the label, so the layout keeps other nodes out of it, which the design's
  notes ask for.

## What differs, and why

- **No predicate labels on links.** Links carry no marks.
- **Head colour.** The arrowhead has the line's colour (#b9b6ae) instead of #9a9893: a link has
  one colour.
- **Link scale.** Link width (1.2) and head length (8) are CSS pixels. The fit module shows the
  graph at about 1.6 times the mockup's scale, so the lines look thinner beside the dots than in
  the mockup.
- **Halo width.** The text halo's width can't be set (the spec asks for 4 px and 3 px).
- **Link behind a label.** The layout put the Nobel Prize to the right of Marie Curie, so a link
  runs behind her name. Rooms keep nodes apart but not links, and the halo hides only the line
  right around the glyphs.

## What was hard

Very little. Making a port bigger than its visible dot, so links end at a chosen distance, is a
neat trick. Two things needed the library's internal numbers:

- **Baseline spacing.** A 14 px step between baselines needs the box height (1.2 em) and the
  baseline's place (0.36 em under the middle), from the README and `compose.js`.
- **Strokes.** A stroke inside the outline means every centred SVG stroke has to be turned into a
  larger size.
