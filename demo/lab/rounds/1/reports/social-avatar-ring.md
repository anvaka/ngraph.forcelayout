# social-avatar-ring

Look: demo/lab/looks/social-avatar-ring.js
Render: demo/lab/renders/social-avatar-ring.png
Renders: 2

## What I built

- **Photo.** A circular portrait SVG. Its radius grows with the follower count (`1.5 + 6.4*log10(followers)`, clamped to 18..36 px).
- **Story ring.** An SVG picture: one arc per story, with 10 degree gaps and round caps. Unseen arcs share one gradient across the whole ring; seen arcs are grey. A live profile gets one full gradient ring. The stroke is 2.5 px when every story is seen.
- **Port.** A disc 4 px outside the ring, in the background colour (white). Arrow links stop at its border. Mutual links run from middle to middle under it, so they also seem to stop there. With no ring, a 1 px light-grey disc under the photo is the outline.
- **LIVE tag.** Its middle sits on the ring: it is pinned `bottom` of the photo with a negative gap. The plate is an SVG picture; the word "LIVE" is a text mark with `ink: 'light'`.
- **Name row.** The name and the verified rosette (a picture) in a `stack('right')`. The stack centres them, which puts the mark on the name's cap middle, as the mockup asks.
- **Handle and followers chip.** The chip is a pill made with `around()`. The column of name row, handle and chip is pinned under the lowest of: ring, tag, or photo outline. The gaps are worked out from the mockup's baselines.
- **Links.** `linkArrow` is a function: none on mutual follows, `'to'` on one-way follows.

## What differs, and why

- **Handle and chip text are dark.** The mockup has them in grey (#536471). A text's ink can only be dark or light.
- **No letter-spacing on "LIVE".**
- **Link widths and arrow colour.** The mockup varies link width with interactions (1.5 to 2.5 px). The view takes one width for all links. The arrowhead takes the line's colour; the mockup has a darker head (#a9b4bc on #cfd9de).
- **Links stop at the ring only because the background is plain.** A link without a head runs to the node's middle under the white port disc. This works only because the port has the background's colour.

## What was hard

- **The ring and the photo have to be pictures.** There is no arc, no ring, no stroke and no gradient in the marks. The photo also has to come already clipped to a circle: nothing can clip a rectangular image to a disc.
- **The LIVE tag's plate has to be a picture too.** Every shape is drawn under every picture, so a shape plate would sit under the photo and the ring, which it overlaps.
- **First render: the whole text column vanished, with no error.** I had pinned it to `group(ring, photo, tag)` so that it would go under whichever is lowest. A mark pinned to a `group()` is never reached from the port, so it is silently dropped (see the bug in the results). The workaround pins it to one chosen leaf (the tag when live, else the ring or the outline).
