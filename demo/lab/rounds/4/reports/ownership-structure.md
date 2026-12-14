# ownership-structure

Look: `demo/lab/looks/ownership-structure.js`. 2 renders. About 153 lines without the sample
data.

## What I built

0.1 scene units per design pixel. The shape shows the kind of legal person, each with a 2 px
outline (3 px for the subject) as its port's stroke.

- **Individual.** A circle with a clipped person picture. The gold UBO medallion sits on the
  45° point of the circle (a corner pin on a disc), with a ring in the background colour and a
  star. The label block is right-aligned 16 px left of the circle: the name, the detail with
  its flag, and the PEP and UBO chips.
- **Trust.** An ellipse with its name centred and a detail line with an inline flag.
- **Company.** A rect with a flag column (the flag and its ISO code), the name at 50 px, and
  the registration line in monospace plus the detail.
- **Subject.** The dark header rounded at the top, letter-spaced "KYC SUBJECT", and the risk
  chip.
- **Partnership.** A triangle with the flag 50 px below the apex, and the name and detail
  28 px above the base.
- **Flags.** SVG pictures, drawn from stripes; Jersey has a saltire.

Links:

- **Shares.** Width 1 + 3 x stake px, an arrow whose length grows with the width, #1d2433, and
  amber for the circular one.
- **Control.** 1.6 px, dashed 6 4, purple.
- **Stake pills.** On the middle of each share link. The first segment is in the line colour
  with white monospace; the second, for votes or "circular", is white with an outline.
- **Role labels.** Purple italic, on the control links.
- **Where links end.** Named ends: owners leave from the bottom middle (Elena also from her
  free right side). Owned entities take stakes at evenly spaced top ports, and a link takes
  the port nearest its owner. The cross-holding leaves the side of the subject and comes into a
  second bottom port of the holding, 60 px left of its middle.

## What differs and why

- **No orthogonal routes or rounded bends.** The links are straight, and the force layout
  doesn't make ownership flow down. It put the trust to the right of Elena, so her "settlor &
  protector" link runs sideways.
- **Control heads are filled.** There is one head shape, so the design's open chevron is a
  filled triangle. A head is also always 3/4 as wide as it is long. The design's share heads
  are about as wide as they are long.
- **Role labels run along their links.** The design wants a level label 12 px right of a
  vertical line or 9 px above a horizontal one. A link mark's offset moves its middle, in link
  axes, so a level label that clears its line needs the label's extent across the link, which
  depends on the angle. Render 1 put "settlor & protector" 7 units above its line. Now the
  labels run along the link (`turn: 'readable'`), 9 px off it.
- **Ports into one edge.** The subject's two top ports share one end name, so each link takes
  the nearest. In render 1 each owner had its own port in data order, and the two stakes
  crossed. Two owners on the same side would now share a port.
- **Letter spacing.** "KYC SUBJECT" is a stack of one-letter texts. The chips' 0.04 em is
  dropped.
- **The trust's detail line.** It follows the spec's formula, code + ' · ' + detail, which
  gives "JE · Jersey · discretionary" where the mockup shows "JE · discretionary".

## What was hard

- **Segmented pills.** A pill with one square end (the first segment) is a pill plus a rect
  over its right end. There is no radius per corner. The rounded-top header is made the same
  way.
- **One port per incoming stake.** The look needs the links into its node, so it reads the
  module's `links` list. A look gets only the node, so a general look has no way to see its
  links.
