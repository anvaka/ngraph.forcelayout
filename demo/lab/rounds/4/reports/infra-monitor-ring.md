# infra-monitor-ring

Look: `demo/lab/looks/infra-monitor-ring.js`. Render: `demo/lab/renders/infra-monitor-ring.png`. 2 renders (1 full, 1 zoomed on the critical node). No changes were needed after the first.

## What I built

At 4 mockup px to a scene unit:

* **The port.** A clear disc of radius 40, or 47 on a critical node, so links stop just outside the CPU ring or outside the halo. This needs no per-node gap.
* **Inside it:**
  * the critical glow disc at 10% and the 1.5 px ring at 45%;
  * the CPU track, a clear disc with a 5 px stroke;
  * the CPU arc, the same disc with `sweep: [0, 360 * cpu]` in the health colour;
  * the core disc with its 1 px stroke;
  * the kind pictogram, an SVG drawn in one colour (#cfd8e3, or #ffd7d4 when critical);
  * the alert badge, a disc with a 2 px background-coloured stroke around the count, pinned at +24, +24.
* **Labels.** The monospace host has its baseline 54 px below the centre (58 when critical), and the metrics line sits 15 px under it.
* **Links.**
  * The width grows with the square root of rps, from 1.5 px at 300 to 4 px at 2.4k, in scene units. Links over 1% errors are red.
  * Each link carries a pill label offset to the side of its middle.
  * The head is a link mark in its own colour (#5b7a99, or #c4524e when erroring): a half diamond turned with the link at `at: 1`.

## What differs, and why

* **The CPU arc has square ends, not round caps.** A sweep cuts its shape radially.
* **The layout is the force layout's.** Two links cross a label; the default halo keeps the label legible.
* **The pills sit 15 px to the left of each link's direction.** The mockup places one of them on the other side.

## What was hard

* **Very little.** The ring, arc, badge and clear-port recipes map directly onto the design.
* **The only workaround is the head colour.** The view's heads take the line's colour, so I drew heads as link marks and turned `linkArrow` off.
