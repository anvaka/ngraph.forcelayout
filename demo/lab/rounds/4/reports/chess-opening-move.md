# chess-opening-move

Look: `demo/lab/looks/chess-opening-move.js`. 2 renders. About 105 lines without the sample data.

## What I built

The full card at 0.1 scene units per design pixel (19 x 11.8):

- the card is a box with a 1 px stroke;
- the header is in the mover's colour, rounded at the top, with its divider;
- the header row stacks on one baseline: the move number, the figurine (the design's own SVG
  paths, coloured per side, details cut out in the header fill), the square and the
  annotation;
- the ECO chip is a clear box with a stroke;
- the family is letter-spaced, and the variation is italic, cut with an ellipsis at 166 px;
- the win/draw/loss bar has its percentages and one outline over it;
- the games count and the eval pill: white, or dark below 0;
- the gold repertoire badge sits on the top-right corner with a ring in the background colour;
- the ivory current ring is the port, so the current node's links leave the ring, as the spec
  says.

Links come from the API:

- width 1.2 + 7 x share px in scene units, colour #9c8d77;
- an arrow at the child;
- a share pill on the middle (`linkMarks`).

## What differs and why

- **No S-curves.** `linkPath` points are shares of the link, along it and across it. A curve
  that leaves the parent going straight down and comes into the child from straight above bends
  left for a child on one side and right for one on the other, and the look doesn't know which.
  The links are straight.
- **Where links end.** The design leaves the parent's bottom middle and enters the child's top
  middle: a tree that grows down. The force layout has no down. It put a6 above its parent, so
  in render 1 the fixed ends ran the link through both cards. Now each end name ('out', 'in')
  has four invisible shapes, at the middle of each side, and a link takes the one nearest the
  other node.
- **Head proportions.** A head is always 3/4 as wide as it is long. The design's head is
  10 x 12. I made it 13 px long (9.75 wide), so the head of the 6.2 px line still shows.
- **Letter spacing.** "RUY LOPEZ" is a stack of one-letter texts with a 1 px gap, since text
  has no letter spacing.
- **Header corners.** The header is rounded only at the top: a rounded box plus a square rect
  over its lower part. There is no radius per corner.

## What was hard

- Placing a text by "left x, baseline y from the top" takes two pins: x from `inside-left`,
  and y from the point `[0, 1]` with `anchor: 'baseline'`. I wrote a helper.
- The bar's outline has to be a separate rect made after the segments. A shape that `around()`
  puts around marks is drawn under them, and its stroke is inside, so the segments would cover
  it.
- `pin(..., 'top-right')` on a rounded box lands on the rounded outline, not on the box's
  corner. The badge uses the point `[1, 1]`.
- Truncating with an ellipsis is a loop over `textSize()`.
