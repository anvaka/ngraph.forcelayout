# skill-tree-talent

Look: `demo/lab/looks/skill-tree-talent.js`. Render: `demo/lab/renders/skill-tree-talent.png`. 3 renders (2 full, 1 zoomed on Kindle).

## What I built

At 4 mockup px to a scene unit:

* **Pointy-top hexagons from three shapes.** The `hexagon` shape has its points left and right, and marks can't be turned. So each hexagon is a `rect` band with a `triangle` on top and the lower half of a `diamond` (`sweep: [90, 270]`) under it. Opaque pieces overlap by 0.3 px, so no seam shows.
* **Outlines as nested fills.** A hexagon in the frame colour holds a smaller one in the fill colour. The 3 px frame, the 1 px inner frame, and for keystones the 1.5 px second frame are all built this way. The corners move by the line width divided by cos 30°.
* **Effects:**
  * The maxed glow is three translucent hexagons behind the medallion, at 30%, 18% and 8%.
  * The keystone spikes are short arcs of a ring 8 px wide (`sweep` of ±1.4°), at every corner but the bottom.
* **Pictures.** The pictograms are SVG pictures with their own gradients: gold when maxed, the school's when learning, flat lilac or grey otherwise. The learnable ring is a dashed hexagon in an SVG picture.
* **Pips and badges.**
  * The rank pips are diamonds, filled or as 1 px outlines.
  * The learn badge is a yellow disc with a background-coloured stroke and a plus made of two pills. It is pinned on the upper-right corner.
  * The lock badge, with a padlock picture, is pinned on the bottom corner.
* **Name plate and rank line.** The name plate is a box `around()` the upper-case serif name, its top 9 px (keystone: 18 px) under the bottom corner. Hair spaces between the letters stand in for letter spacing. The rank line (monospace) or the requirement (serif italic) has its baseline 14 px under the plate, with a #0c0a12 halo.
* **Links.**
  * A tiny clear port means links run centre to centre under the opaque medallions and plates, as the spec describes.
  * Link width, colour and dash follow the state of the talent the link unlocks.
  * The chevron is the right half of a diamond's outline, turned with the link at its middle. It is sized so its inside stroke matches the mockup's centred 2.4 px line.

## What differs, and why

* **No gradients.** The medallion's radial gradient and the page's background gradient are flat colours.
* **The maxed glow is stepped,** not blurred.
* **Active links are only the 5 px orange core.** The 12 px blurred under-glow and the 1.6 px highlight line are missing: a link is one line.
* **The learnable ring is a picture, not marks.** A dashed outline of a pointy hexagon can't be drawn with shapes: dashes on the composite pieces would also run along their inner seams.
* **Square ends instead of round caps.** The spikes and chevrons have square ends and the chevron has a mitred tip.
* **The tree is laid out by forces,** not as the mockup's diamond.

## What was hard

* **Composing the pointy hexagon.** It works, but every hexagon is 3 shapes and every outline is 2 hexagons. A keystone node is about 30 shapes.
* **The chevron.** A stroke lies inside the outline, so a small half diamond with a 2.4 px stroke looked like a filled dart. I had to grow the diamond by half the stroke width.
