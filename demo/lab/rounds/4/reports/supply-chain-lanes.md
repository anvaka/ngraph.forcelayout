# supply-chain-lanes

Look: `demo/lab/looks/supply-chain-lanes.js`. Render: `demo/lab/renders/supply-chain-lanes.png`. 5 renders (the first two showed one error and drew nothing).

## What I built

At 8 mockup px to a scene unit:

* **The card.** The port is a 232 x 80 box with corner 10. Its stroke turns amber and 2 px when the facility has an alert.
* **Tile and text.**
  * The type tile is pinned `inside-left` 12 px, with a white SVG pictogram.
  * Name, role and the port metric each get two one-axis pins: the left edge at 78 px, and the baseline at 29, 46 or 65 px under the top.
* **The meter.** 15 day segments in a row, pinned at (78, 55). The target tick is pinned to the right of the target day. The day count is in a baseline `stack` after the meter, so it stands on the meter's bottom.
* **Count badge and alert chip.**
  * The count badge is a disc with a background ring, pinned on the tile's top-right corner point.
  * The alert chip is a pill around a triangle and the text. It is pinned 12 px in (x) and on top of a 2 px stem (y), and the stem is pinned on the card's top edge.
* **Lanes.** Every lane is one curve bowing to its left (`linkPath: [[0.5, 0.2]]`), so the Venlo–Berlin pair bow apart.
  * Width comes from volume in pallets, colour from status, a dotted grey line for returns.
  * Heads are `linkArrowSize` 8 + width.
* **Link marks:**
  * the dock dot at `at: 0`;
  * the mode badge (a disc with the lane-coloured mode pictogram) at 0.5, slid to 0.35 or 0.65 when a shipment is near the middle;
  * the two-line transit label beside it on the outer side of the bow;
  * the shipment container at its progress, with the flag on a level leader to its right.

## What differs, and why

* **No glow under the lanes.** A link is one line; there is no second, wider, see-through stroke under it.
* **Heads are narrower than the design's.** A head is always 3/4 as wide as it is long; the design's is about as wide as long.
* **The returns lane's dots are square.** Dashes have no round caps.
* **The flags sit to the right of the container on a level leader,** not on a leader to the inner side of the bow. I tried the inner-side version: a leader across the lane plus a level flag offset across it. On a slanted lane the flag floated away from the leader's end and covered another lane. An offset moves a mark's middle, so a level box can't keep its near edge at the leader's end whatever the lane's angle.
* **The transit labels sit at badge radius + 8 px + half their width,** to the side of the bow. That is right on steep lanes and too far on flat ones. They are always left-aligned, where the mockup end-aligns the ones on the left.
* **Lanes meet the card where the curve crosses its border,** not at fixed ports at 70 or 150 px along the facing edge. Named ends (`linkEnd`) could hold fixed ports. But which port a lane should take depends on where the layout puts the cards, and a look runs before the layout. I didn't try it.
* **Mockup decoration is not drawn.** The dot grid, the title and the legend belong to the mockup.

## What was hard

* **A wrong option in a link look drew nothing.** `textSize()` refuses the `color` that `text()` takes, so I couldn't measure a line with its own options. The error came as a page error, while the lab's status said "ready" with 0 shapes. No node marks were drawn either.
* **Placing level marks beside a curved link** (labels, flags) by the middle of their box, as described above.
