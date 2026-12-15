# Round 5: a usability pass

Round 4 asked whether each rebuild matched its mockup. This round asked whether a person can read
it, on a desktop and on a phone held upright, and whether its design has the tells of generated
work. It was run after links got `'curve'` and `'elbow'` paths and ends that face a way. The
trigger was the flowchart, whose loop was a huge hand-made arc, and the citation map, whose links
ran through the papers' titles.

Four critics each took seven looks. Each critic had the look's code, its mockup and spec, and
renders at 900x640 and 390x792. They wrote 101 findings, and said for each whether the look, the
library or the layout should fix it. Four developers then applied the look-level ones, rendering
at both sizes after each change. They followed one rule: no workarounds, such as hand-placed path
points or offsets tuned to where the sample nodes land. A problem that needs the library is
reported as a gap. The looks of round 4 are kept in [`../4/looks`](../4/looks).

## What changed in the looks

- **Paths.** Nine looks take `'elbow'` or `'curve'` where their domain draws them:
  - elbows: flowchart, pedigree, ownership, SBGN, single-line diagram, PERT;
  - curves: tables, dependencies, chess, deals.
  
  The flowchart's loop is now a bracket out to the left. Elbows have sharp corners where the
  domain's convention is sharp, as in flowcharts, pedigrees, SBGN and single-line diagrams.
- **Links that stop before the words.** These looks give a node several ends of one name and let
  the view pick the pair nearest each other, so a link no longer runs under its node's text:
  - the citation map: page, count and caption;
  - the social graph: seven points on the ring above the name;
  - skill tree: the medallion's vertices, never the one over the name plate;
  - PERT: ends on the card's sides and the milestone's vertices;
  - Petri net: transitions' sides, never the end with the name.
- **Slop removed.**
  - Letter-by-letter ALL-CAPS labels are now plain text, in four looks: 'Ruy Lopez',
    'KYC subject', 'Thesis/Pro/Con' and 'Seed'.
  - Strings joined by a middle dot were shortened: 'RISK · MEDIUM', 'milestone · done', 'CPU 63%
    · p95 41 ms' and '5/5 · MAX'.
  - Status words that repeat what a badge already shows were dropped. So was a fake soft shadow.
  - Version and licence pills that were only decoration became plain muted text.
  - One alert repeated a number with a different value; it now says only 'Congestion'.
- **Legibility.**
  - Links of 1.4:1 contrast now have about 4:1: the social graph's one-way follows, dependency
    links, and locked skill links.
  - PERT's grid captions went from 8 to 10 px.
  - Arrowheads that shrank to 6 px on a phone have a fixed screen size.
  - Labels that a link or a plate covered moved: Petri place names, the PERT lag chip, the
    monitor's host labels.
- **Two probes replaced.** `bayes-belief-bars--critic` and `supply-chain-lanes--critic` were
  leftover error probes. They are now second rebuilds.

## The gaps, by how many looks they hurt

1. **The layout ignores which way links run** (16 looks). Trees, org charts, pedigrees, DAGs,
   flowcharts and processes come out with their root anywhere, so elbows turn back on themselves
   and a tree lies sideways. They need a force that turns links one way.
2. **Drawings don't take the screen's shape** (about 22 looks). A force layout settles wide or
   diagonal. The fit turns the camera to a phone's long side only for dots: marks must stay
   level. So on a phone the drawing fills a third of the height, and text falls to 5 to 8 px.
3. **Links run under their node's own text** (10 looks). The ends above fix it look by look. A
   general mechanism would let some marks count as part of what links stop at.
4. **Chips outlive their text** (9 looks). Zoomed out, a badge's text fades and its coloured
   pill stays, empty. A shape that `around()` sizes to a text should fade with it. One look
   computes that fade by hand.
5. **The fit frames the largest reach on every side** (6 looks). A node with its name under it
   counts that reach above it too, so drawings sit off centre and smaller than they could be.
6. **Marks on links don't see what is under them** (6 looks). A label at a fixed share of an
   elbow can land on a node or another label, can't stay level beside a slanted line, and keeps
   its side by the link's direction instead of by the node's name.
7. Smaller ones:
   - nothing coarser replaces details too small to draw (a table's name in place of its rows);
   - ends of one name are not spread or ordered by where their links go;
   - a key for colours that encode categories;
   - marks that show only while a node is selected;
   - two directions between the same nodes, side by side;
   - curves that overshoot sideways over short spans;
   - the length of an elbow's stub;
   - 45-degree transit lines;
   - a stroked shape's outer edge antialiased in the fill colour;
   - an axis taken from data, such as a timeline.

## After the pass: links that point one way

The first gap is closed by a new module, [`ngraph.forcelayout.flow`](../../../../modules/flow).
A link that leans more than 25 degrees away from the given way is pushed back toward it, and one
inside that cone feels nothing, so children still spread out side by side. A look of the lab
asks for it with `options.flow`. On a screen held upright, the lab turns a flow to the right
into a flow down, so a process takes the phone's long side. Sixteen looks use it:

- down: the flowchart, org chart, pedigree, dependencies, belief network, skill tree, chess
  tree, single-line diagram and ownership chart;
- up: the argument map, with the thesis above its reasons;
- right: PERT, the Petri net, supply lanes and the SBGN reaction;
- left: the citation map, so newer papers stand to the right of what they cite.

Links that go against the flow say so:
- the flowchart's loop and the circular holding point back;
- a Petri net's inhibitor arcs and the arcs of a side condition take no direction;
- a modulator comes into a reaction from the side.

The chess and dependency trees keep only bottom and top ends now, and the org chart has square
elbows on a shared bar. The pedigree's lines still cross the parents' text, because nothing yet
says that a union goes below its partners' rooms and not only below their middles.

## Drawings that take the screen's shape

On a phone held upright, the table schema showed three tiny tables on a diagonal, too small to
draw their text. A force layout has no up, and the view's fit turns the camera only while nodes
are points: with boxes it stays level, so names read level. The sizes module now has `turn()`.
Once the layout settles, it tries every degree of a half turn, keeps the angle at which the
boxes (rooms included) show largest in the frame, turns the positions to it and separates
again. The boxes themselves stay level. The lab calls it for every look without a flow, with
the canvas's shape:

| Look on a 390 x 792 screen | Before | After |
| --- | --- | --- |
| Table schema | three tables on a diagonal, no text drawn | a column of three readable tables |
| CRM cards, infra ring, social, mind map, transit | small, with half the screen empty | about 1.5 to 2 times larger |

The phone renders also showed a head on the causal loop's tight curve drawn several times its
size. Pixels into the curve's parameter were taken from its speed at the end, which is far off
where the curve bends hard near the node. The head is now measured on the screen and moved
twice, in the shaders and in pictures: on tight arcs heads were 8.7 px long instead of 10, and
are now 9.96 to 10. A frame of 200,000 curves with heads costs 4.1 ms of the GPU instead of 3.7.

On the phone, the link between users and orders left the screen. The tables are one above
the other, so every pair of row ends has one end that faces away, and the two C-shaped pairs
cost the same. The link took the one that bows out of the drawing. Now a pair costs more by how
far its curve would reach past the box of the nodes, and a curve or an elbow with up to 16 pairs
of ends tries them all: the rounds that change one end at a time could not get from the left
pair to the right one. The link goes around on the right, inside the drawing. Straight links
keep the rounds. Tried on all pairs, the citation map's arrow ran from caption to caption, its
head on the text, because the captions are nearer each other than the pages.

## Hand tuning replaced

An audit of the looks found numbers fitted to this sample data, or to one size of a mark, where
the library had no rule yet. Each is now a rule of the library, and the looks lost the numbers:

| What the look did by hand | The rule now |
| --- | --- |
| The flowchart's data said `loop: true`, and three looks gave the links that close a cycle -1 | The flow finds the links that close a cycle, by a walk depth first from the nodes nothing points to, and points them back (`cycles`) |
| Ten offsets added half a mark's size to a gap (two added its width, right only while the links ran up and down) | `clear: true`: the offset is a gap from the mark's edge, and at an end the mark goes into the link |
| The flowchart flipped the sign of 'No' to keep it above its line | `side: 'up'`: across goes toward the mark's top, whichever way the line runs |
| The causal loop's R and B sat 40 px inside the bend, by eye | `straight: true`: on the line between the nodes' middles, between two links that bow apart |
| The CRM card had three start points 12 px apart on each side, and a link took the nearest | An end that is a line (one side 0) ends the link at its point nearest the other end, so links that leave one edge spread along it |
| Supply converted the text thresholds to every chip's size, so a chip dropped out with its text | `fadeWith: words`: a mark fades at the zoom another one does |

The tests check each rule. In the lab's renders:
- 'Yes' sits 20 px past its port, as 'No' does (it was 26);
- the loop markers sit midway between their two links;
- the CRM card's links leave from the points of the cards' sides nearest the cards they go to,
  and on a phone they run straight down;
- labels on the busbar, PERT, Petri and supply links move a few pixels. Their gaps are now
  measured from the side of the label that faces the line, where the old formulas used its
  width whichever way the line ran. PERT's 'SS +1d' chip, under a link that leaves its card
  downward, was half its width below the card and is now 10 px, as its comment says.

The supply look, rendered small enough that its texts fade, is the same pixel for pixel.

What stays: each look's `springLength`. It is one number per look for how far apart linked nodes
sit, a choice like a font size, and not fitted to these nodes. The Petri net and SBGN looks keep
their `link()` for the flow, because it says what the notation means: an inhibitor arc and a
side condition follow no way, and a modulator comes in from the side. The transit tick's ±3, the
skill chevron's 5 and the table's crow's-foot distances are halves and sums of the looks' own
symbol sizes.

## Links that leave sideways

The database and mindmap looks put their link ends on the sides of rows and underlines, as the
designs do, but the layout knew nothing of that. It stacked the tables and topics in a
staircase, and `turn()` stood the staircase up on a phone. Each link then left sideways and
climbed, and the curve reached out half the whole way between its ends, so it overshot the other
end and swung back. The database read as a letter S, and the mindmap swung around its topics.

- A curve now leaves each end by half as far as the other end lies along the way that end faces,
  and at least 12 px. Two ends that face each other give the S of a tree drawn left to right,
  which never overshoots. The choice between pairs of ends measures the same reach.
- Both looks say `flow: 'right'`: a reference runs from the table it points at to the one that
  holds it, and a topic's subtopics grow to its right. On desktop the tables now sit side by side
  and the mindmap grows right from its root, as in the mockups.
- The lab turns a flow down a tall screen only when the links can leave that way. When every end
  of the nodes faces left or right, the flow keeps running across.
- On a phone three tables side by side are too small to read whole. The fit takes `leastScale`:
  it opens no farther out than the zoom at which most of the marks' text shows whole
  (markNodes' `readableScale()`), at the drawing's middle, and the rest is a pan away. The
  database, the knowledge graph, SBGN, the org chart and the busbar open larger on a phone. The
  org chart's outer cards and the busbar's left names now run a few pixels past the screen's
  edges.

