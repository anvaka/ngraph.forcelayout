# chess-opening-move

Look: `demo/lab/looks/chess-opening-move.js`. 3 renders (the third only redrew the whole graph with the final code). Fidelity: close (the cards are faithful; the links are not).

## What I built

Everything is in the design's pixels, scaled by 0.1 (a card is 19 × 11.8 units).

- **Card (the port):** a box with a 7 px corner. For the current position, the port is the ring instead: a clear box 6 px outside the card with a 2 px stroke, and the card is pinned to its centre. That way links leave from the ring, as the spec asks.
- **Header:**
  - A box with round corners at the top. A rect over its lower half squares off the bottom corners, because a box has one corner radius for all four.
  - A 1 px divider rect on its bottom edge.
- **Move row:** a `stack('right', …, {align: 'baseline'})` of the number, the figurine (an SVG picture in the header's ink, with its details cut out in the header's fill) and the square. When there is an annotation, that stack is nested in a second baseline stack with a 4 px gap.
- **ECO chip:** a clear box with a stroke, `around()` the code, pinned `inside-top-right`.
- **Body texts:** placed with a `write(mark, x, baseline)` helper that makes two pins: x by `'inside-left'` with a gap, and y by the text's baseline from the card's top (`axis: 'y'`, `anchor: 'baseline'`).
- **Win/draw/loss bar:** a `stack('right')` of three rects. Each segment of 22 px or more gets its percentage pinned at its centre, and an outline rect is pinned over the bar.
- **Variation:** cut with an ellipsis at 166 px, measured with `textSize()`.
- **Eval chip:** a pill with a stroke, pinned `inside-bottom-right`.
- **Card outline:** a clear box with the 1 px stroke, made late so it is drawn over the header.
- **Repertoire star:** a disc with a cut-out stroke, around a star picture, pinned at `[1, 1]`.

## What differs and why

- **Links:**
  - They are straight and aimed at the centres. The design has vertical S-curves from the parent's bottom centre to the child's top centre.
  - Every link is 2.5 px wide. The design varies the width by share (6.2, 2.7 and 1.3 px).
  - The share pills ("72%") are missing.
  - None of these can be expressed for links.
- **Letter spacing:** "RUY LOPEZ" is spaced with hair spaces, since a text has no letter spacing.
- **Figurine:** it stands on the baseline with its bottom. The design has it 1.5 px lower.
- **Figurines:** the sample data has only B and N. Any other piece would fall back to the SAN text.
- **Layout:** it is a force layout, not a tree. That comes from the harness.

## What was hard

- **Top-only round corners** take two shapes.
- **Placing a text by its left edge and its baseline** takes two pins, because `anchor: 'baseline'` takes the middle of the mark across.
- **No column stack:** the gaps between the body lines differ (1.5, 5.5 and 9 px from box to box), so one `stack('down')` couldn't place them. I placed each line by its baseline instead.

The first render used Georgia, whose old-style figures don't match the mockup's Times. I switched to Times New Roman.
