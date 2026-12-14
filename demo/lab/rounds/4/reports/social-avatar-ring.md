# social-avatar-ring

Look: `demo/lab/looks/social-avatar-ring.js`, render: `demo/lab/renders/social-avatar-ring.png` (3 renders).
Scale: 1 scene unit = 5 px of the mockup.

## What I built

- **Port and photo.** The port is a clear disc at the outer edge of the story ring, or of the photo
  when there is no ring. Links stop 4 px outside it (`linkGap: {scene: 0.8}`). The photo is a
  picture: an SVG of the mockup's illustration, clipped to a circle inside the SVG. Its radius grows
  with log10(followers), clamped to 18..36 px.
- **Story ring.** It is built from swept clear discs with a stroke:
  - one arc per story, (360 / N − 10)° long, the first starting at 5°;
  - 3.5 px wide, or 2.5 px when every story is seen;
  - a seen arc is `#c7c9d1`;
  - a live profile gets one full ring.
  Unseen arcs and the live ring take the story gradient, sampled per 5° piece (see below). Arc ends
  get round caps from small discs.
- **Outline.** A profile with no story that is not live gets a 1 px `#e3e5ea` outline.
- **LIVE tag.** A 36 x 17 box with a 2 px white stroke (the stroke is inside the outline, so this
  equals the mockup's 34 x 15 with a centred 2 px stroke). Its centre is 35 px below the node's
  centre.
- **Name row.** The verified rosette (a picture) is pinned 4 px after the name (`axis: 'x'`), its
  centre 4.5 px above the name's baseline (`axis: 'y'`). `group(name, mark)` is then pinned under
  `group(port, tag)` with `anchor: 'baseline'` and a 17 px gap, so name and mark are centred
  together. This worked the first time.
- **Handle and chip.** The handle's baseline is 15 px under the name's, and its x is centred on the
  port (one pin per axis). The followers chip's top is 6 px under the handle's baseline.
- **Links.** The width follows interactions (1.5 to 2.5 px). Mutual follows have no head, one-way
  follows have a head at the followed account (`linkArrow` as a function).

## What differs, and why

- **No gradients.** A shape's stroke has one colour. The workaround cuts each gradient arc into 5°
  pieces, each coloured by sampling the linear gradient at its middle, with 0.6° of overlap so no
  seam shows. A live ring is 72 shapes. It looks right, but it is a workaround.
- **No round caps.** A sweep cuts its stroke square. A disc as wide as the stroke sits at each end
  of an arc, coloured by the gradient there.
- **Arrow heads** take the line's colour (`#cfd9de`), not `#a9b4bc`. Light heads on light lines are
  hard to see.
- **LIVE** has no letter spacing (0.6 px in the mockup). It is too small to matter, so I left it.
- **Photo clipping.** A real photo URL would be square: a picture can't be clipped to a disc. Here
  the sample portraits are SVGs that clip themselves.
- **Links cross the label stack.** Links aim at the photo's centre. When the layout puts a
  neighbour below a node, the link runs through its name, handle and chip, and the head lands on
  the LIVE tag (Jonas → Mei). The mockup avoids this with its node positions.

## What was hard

Placing the caps took trigonometry by hand: the angle around the node becomes an `[x, y]` offset
from the centre. A "point on the outline at angle a" spot for `pin()` would save that. The one
visual bug was a seam at 12 o'clock on the full ring, fixed by letting the last piece overlap the
first (sweep angles wrap).
