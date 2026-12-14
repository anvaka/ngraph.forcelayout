# social-avatar-ring

Look: `looks/social-avatar-ring.js`. 2 renders. Fidelity: close.

## What I built

The port is a disc of the background's color, 4px outside the story ring. It stops arrowed
links there and hides the middle of the mutual links, which have no head and so run from
middle to middle. Over it:

- The photo is a picture of the mockup's portrait, with the portrait's own circle clipPath.
- The story ring has one arc per story: a clear disc with a stroke and a `sweep`, starting 5°
  right of 12 o'clock with 10° gaps. It is 2.5px wide when every story is seen.
- The LIVE tag is a box with a white stroke, centred 35px below the middle.
- The name row is `stack('right', [name, verified])`, hung by its baseline 17px under the ring,
  the tag or the photo.
- The handle is placed by two pins: its y from the name's baseline and its x from the port.
- The followers chip is a pill around its text, its top 6px under the handle's baseline.

Links are `#cfd9de`, 2px. They have an 8px head only on one-way follows
(`linkArrow: link => ...`).

## What differs, and why

- **Gradient.** The story gradient (`#f58529 → #dd2a7b → #8134af`, lower left to upper right)
  can't be a color, so each unseen arc is cut into pieces of about 6°. Each piece takes the
  gradient's color at its middle angle (up to 36 shapes per ring). No seams show at 2x.
- **Round caps.** A sweep cuts its stroke square, so each end gets a disc as wide as the
  stroke. The disc is pinned to a point computed by trigonometry, as `[x, y]` shares of the
  ring's box.
- **Link widths.** Every link is 2px, not 1.5 to 2.5px by interactions: `linkWidth` is one
  number.
- **Arrowheads.** They take the line's `#cfd9de`, not `#a9b4bc`, so they are faint.
- **LIVE spacing.** No letter spacing on LIVE (0.6px).
- **Layout.** The force layout sends some links through the label stack under a photo, since
  links end at the port, which is above the labels. The mockup placed the nodes so that they
  don't.

## What was hard

- Strokes are drawn inside the outline, while the SVG's are centred. Every ring and outline
  size had to add the stroke width.
- To stop links 4px outside the ring, the port has to be painted the background's color. That
  only works on a plain background.
- Everything else came out right on the first render.
