# What five rounds of agents found

On 14 and 15 December 2026, agents that had not seen the marks API tested it. A designer drew
how nodes and links look in 24 domains, such as org charts, database schemas and Petri nets,
each on invented data of three to five nodes. Developers rebuilt each drawing with the API. A
critic compared each rebuild with its drawing and read its code, and the next round started
from the critic's list. The drawings, the rebuilt looks and each round's notes are in the git
history under `demo/lab/` (commit f9e2b26 shows them live).

Each round asked for something the library then gained:

- **Round 1** (12 designs) found four bugs. It asked for text colors, a corner per mark, and an
  anchor and offset for `pin`.
- **Round 2** (16 designs) led to the marks module setting the view's node size, shape, color
  and corner, and to draw order following creation order, with layers under the port. It also
  found `linkWidth` counted in device pixels; it is now in CSS pixels.
- **Round 3** (20 designs) added stroke, dash and sweep to shapes, a layer and a least size on
  screen to every mark, a baseline for stacks of text, `textSize()`, and halos. After it,
  everything inside a node held up. Every design that the rebuild matched only in part fell
  short because of its links.
- **Round 4** worked on links:
  - style per link, in pixels or scene units;
  - every link cut at the borders of its ends;
  - named ends on a node, with the view picking the nearest pair;
  - marks on links;
  - curves and elbows.

  Designs matched only in part fell from 9 to 6.
- **Round 5** read every look for usability, on a desktop and on a phone, and for signs of
  generated design (101 findings). Ends that face a way came from it, and so did the flow
  module and `turn()`.

What the rounds did not test is whether the drawings were good to begin with, or how they
hold up on real data. The designer drew each domain once, and the critics measured rebuilds
against those drawings. Side by side, the looks came out alike: a card with a title, a muted
line under it, a pill and a badge. That is why they are not in the demo. Its schema page
(`schema.html`) draws a real database instead, with every part of the API at once.
