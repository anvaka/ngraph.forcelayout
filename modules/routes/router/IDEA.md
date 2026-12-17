# chips: route foreign keys the way a chip router routes wires

Field: chip and circuit-board routing (VLSI, FPGA, PCB). This file was written in the lab where
four routers built on different ideas competed on Sakila and other schemas, for whoever ported
the winner into a library. The tools and counts it names (`tools/*.mjs`, the bench) stayed in the
lab; the router itself needs none of them.

## The idea in one paragraph

Lay a fine grid over the drawing, anchored to the world. Give it two layers, as in channel
routing: horizontal runs on one, vertical runs on the other, a bend is a via between them. Then
two lines can never lie on top of each other unseen (two wires on one layer in one cell are a
short), and every crossing is a right angle (a horizontal and a vertical wire in one cell are
legal). Tables are blockages, row ends are pins, end marks and junction dots are keep-out zones,
and all keys that point at one key row with the same end mark are one net, routed as a tree
with junction dots. Every rule of good drawing is a price on a step of the grid. The nets
negotiate for the gaps between tables (PathFinder): crowded cells get dearer until no cell is
shared. Pairs that still cross twice are ripped up and rerouted together. Last, a compaction
pass moves every run off its track into the middle of the room around it, without changing
what crosses what.

## The mapping

| chip routing | schema diagram |
| --- | --- |
| routing grid of tracks at a fixed pitch | a world-anchored grid, pitch 0.6 (a third of a row) |
| blockages (cells, macros) | tables, and nodes of any shape the view draws, by their outlines (a disc as a disc: the corners of its box are open room) |
| pins with several access points | row ends: the sides the row may be left from (left and right, or top and bottom), on either of the two tracks within 0.6 of its middle |
| a pin whose access points span its whole cell | a link end with no row (a free end): any track of any side's band, the part of the outline that faces that way |
| pin keep-out | an end's mark (the first 1.6 of its stub, and 0.6 past the tip) |
| multi-sink net, routed as a Steiner tree | keys that point at one key row with the same end mark: one trunk, junction dots |
| two layers in the reserved H/V model, a via | horizontal runs, vertical runs, a bend |
| a short (two wires on one layer, one cell) | two lines on top of each other |
| a legal H/V crossing | a right-angle crossing, the kind that reads best (Huang, Hong, Eades) |
| crosstalk (parallel runs on adjacent tracks) | lines running side by side are hard to tell apart |
| negotiated congestion (PathFinder) | lines compete for gaps; crowded cells get dearer until none is shared |
| rip-up and reroute of a conflicting pair | two links that cross twice are rerouted together |
| a timing bound on a net (resource-constrained routing) | the detour bound: no line much longer than its way round the tables alone |
| Prim-Dijkstra tradeoff for Steiner trees | a branch joins a trunk only where that does not send the reader far round |
| post-route wire spreading (critical area) | every run slides to the middle of its room, the topology kept |

## Steps

Files: `index.js` (the router: clean the input, the order of the steps, the drawing check),
`outline.js` (what a node's outline answers: distance, spans, the bands of its sides),
`grid.js` (the sparse grid, prices, pins), `maze.js` (the A* search), `nets.js` (nets, trees,
negotiation, untangling, the repair of drawing faults), `keep.js` (what a drag keeps),
`draw.js` (runs, corners, the end order), `spread.js` (wire spreading). About 2800 lines with
comments. Test tools in `tools/` (none is needed to route).

Everything below is said of a table's left and right sides, where a line leaves level. A top or
a bottom is the same turned a quarter: its line leaves upright, the grid's two layers swap their
parts, and every rule that speaks of a row's y speaks of its x there.

1. **Clean the input** (`clean`). Tables with a finite box and a shape the view has, if they
   name one (the first of one id wins), links whose two ends exist: rows of their tables, or
   their tables (an end with no row), on a side both the row and the link allow (the first of
   one id wins). An empty scene, a missing table or row, a shape or a side that is not one, or
   no scene at all routes quietly: the link has no route, nothing throws.
2. **Outlines** (`outlineOf`). Each table's outline answers three questions: how far a point is
   from it (signed, below 0 inside), where a level or upright line crosses it (a span), and
   which part of it faces each way (a side's band: where its normal is within 45° of the side's
   way, 0.3 short of its ends, or the point that reaches out farthest when no part does, as a
   diamond's tip). Boxes, discs, pills and boxes with round corners answer in closed form, in
   the terms of their edges, so a table's answers are the very numbers a box had before. The
   other shapes answer with the view's distance (`shapeDistance`, `borderAcross` of the view's
   shapes.js), and what does not depend on their size (where each is widest, which part faces
   which way) is found once per shape and proportion, from 65 lines across it.
3. **Grid** (`createGrid`). Cells of 0.6 × 0.6 anchored at the world origin, in square tiles of
   16 × 16 that are made when a search, a pin, a mark or a dot first touches them; a cell id is
   tile × 256 + its place, a state is cell × 2 + layer. Memory follows the tiles a search walks,
   not the bounding box (one table dragged 1500 units away: 388 tiles, 43 ms, 133 MB for the process,
   where a dense grid took 935 MB). The arrays double when full; a search that made a tile looks
   them up again (it restarts; the steps of the aborted try are not counted, so the work stays
   deterministic). Each state gets a base price per step: 1 in the open; 40 under a table, 120 within a pitch inside its outline (its rim); near
   a border 8 (on it), 3, 1.5 and 0.3 (out to 1.25), by the distance from the outline (beside a
   disc's curve as beside a box's side); along a gap narrower than 2, 3 more on the layer that
   runs along the gap (a gap between two outlines, where the line crosses them). A router
   (`createRouter`) keeps its grid's arrays between calls; there is no state at module level.
4. **Pins** (`pinsOf`). Each row end has two pins a side: two tracks. A row's band stays on the
   part of its side that faces that way (all of a box's side; of a disc's top, the part within
   45° of up), so an end the spreading pass moves along the side never slides off the node. An
   end with no row has a pin on every track of each side's band, its price growing by a row's
   second track's (0.5) a pitch off the side's middle, so one line alone meets a disc level with
   its middle. A pin's
   stub is the level piece the rules ask for: 2, or, where a table is nearer than 4.2, the lesser
   of the mark (1.6) and half the room less 0.1, at least 0.3. It runs from where the pin's
   track meets the outline; all stubs of a side end on one line, that far out from the side's
   face (its box's edge), so a stub on a curve is longer. The search starts at the pin's entry,
   the first column at most half a pitch short of the stub; the spreading pass later moves the
   turn out to the full length. Each pin also knows its mark's cells (1.6 out and 0.6 past the tip,
   rows ±1), its own room (`inner`: the cells nearer the border than the entry on the rows
   within 1.8 of its track, which its net never enters: no U from the tip, no S after a ring, no
   trunk through a member's mark), and how many stub cells lie under a table (`covered`). An end
   whose mark would lie on a neighbour table costs 100. An end under another table leaves
   straight out from under it, its cells under the table in the pin's own price.
5. **Nets** (`buildNets`). The links that point at one key row (or one node, for ends with no
   row) with one end mark are one net. A link from a row to a row of its own table is a net of
   its own: a self reference reads as a loop only if it is a loop, not a branch of a trunk from
   elsewhere. Of two links from one end to one end, the second by id is a net of its own: two
   links between one pair are two lines. A link from an end back to itself, or from a row to its
   own node with no row named (a loop), leaves by one side and comes back by another: it is
   routed from each side it may leave by, and the cheapest kept. An end with one side only
   comes back to it beside itself, on the side's tracks past its middle.
6. **The free course and the detour bound** (`mostSteps`). Before a link is first routed, its
   free course is found: the cheapest way between its rows over the bare grid. A route may then
   be longer by at most 20 units plus 30%, carried in the search as a hard limit (the length so
   far plus the fewest steps still to go). The free course also records how much of it is hidden
   under tables (`hidden`), for step 8.
7. **Maze search** (`searchPath`). A* over the two layers; a via costs 6. The estimate is the
   least, over the target shapes, of the steps to the shape, one bend if needed, and the cost of
   arriving there; weighted (up to 1.5, and up to 3 far from the ends of very long searches);
   every state expanded once. Never: leaving an end back over its own stub, or reaching an end
   or a trunk while moving against the way the line goes on from there.
8. **Where to look** (`mazeRoute`). In the box of its ends and 16 cells round it, then in the
   whole grid if the path found hides more under tables than its free course had to, counting
   its ends' stubs beyond the least any pin of the same row has (an end under another table
   loses to a free side of the row). Where the free course itself leaves the box, the whole grid
   at once. With no way at all, as where one end's stub runs in front of the other end's side
   (two nodes close, one of them free to end anywhere) or an end leaves from under another node,
   once more past the rooms in front of the net's marks and over the stubs of the ways out the
   line does not take: the rooms are kept for the reader, and a line through one reads better
   than no line.
9. **Direct joins** (`directRoute`). Two rows that face each other with middles less than 1.1
   apart and nothing between get one straight line (level, or upright between a bottom and a
   top).
10. **Nets as trees** (`routeNet`). The farthest link first, then each other link to the nearest
   point of the tree or the key row. Joining costs 2, plus 0.8 per step of trunk after it, plus
   3 per other net's line within 2 cells of the junction. All of a net's lines into one side of
   its key row arrive at one place.
11. **What a routed net puts on the grid** (`stamp`). Its states; its marks (another net pays 25
   a step through one); 4 a step within 2 cells of each junction dot; and its claims: an upright
   run held by a stub whose entry is half a pitch short sits in a column the spreading pass will
   move it out of, toward the next column. The net claims that next column along the run; another
   net's upright run there shares a state (PathFinder pushes them apart). Without it, two runs
   that two stubs push toward each other were squeezed together in the drawing (held-packed-b:
   0.27 from a dot).
12. **Negotiation** (`negotiate`). A state costs `(base + history) × (1 + present × (users +
   claims))`, plus 12 per crossing of another net, plus 0.3 per neighbour on the next track.
   `present` doubles each iteration, `history` grows where states stay shared; only nets that
   share are rerouted (at most 12 iterations, or 2 without progress).
13. **Best response** (`refine`). Every net is rerouted once against all the others.
14. **Untangling** (`untangle`). A pair of links that cross twice or more, or two nets that
   share a row and cross, are rerouted together: each around the other, then both anew in either
   order (and with their ends on one row swapped). Arrangements are compared by their tangles
   first, counted against every net (a crossing beyond the first per pair of links, so 3 to 2 is
   progress and not a fix, and a pair is never untangled by tangling one of them with a third),
   then by price. The worst pairs first; at most 4 pairs and 40 000 search steps per pair, so the
   work of one pair never depends on the size of the rest.
15. **Drawing** (`draw.js`). Runs of one net on one line are one run. Ends on one side of a row
   are stacked by where their lines turn (as metro maps order lines at a station): those that
   turn up on top, the innermost uppermost; then level lines; then those that turn down, the
   outermost uppermost. A row's ends are 1.0 apart about its middle; the ends on a side of a
   node with no rows are spread the same way about the middle of the side's band, 1.2 apart or
   less where the band is narrower. An end is where its line meets the outline, wherever the
   spreading pass moves it across the side. Corners are quarter circles of radius 0.6 (less where
   a run is short); junctions are sharp T corners with a dot.
16. **Wire spreading** (`spread.js`). Each run slides sideways, x for vertical runs, then y,
   twice. Hard limits, in this order: the rules (a stub keeps its length, an end stays in its
   row's band); then the topology (runs side by side never pass or come nearer than 0.5, 0.6 in
   one net; another net's run never nearer than 0.5 to a junction dot, as a constraint between
   the run and the dot's own run); then the walls (into no table or mark; a run past a node
   keeps off its outline beside the run, not its box, and a run that ends on a node's curve is
   not walled by it; a run past a mark keeps 0.6 off its tip; a wall never asks more than the
   run's own rules allow). Each pass starts by
   projecting the runs onto these limits (longest paths of the constraint graph, up then down,
   per group of runs that hold each other): all of them if any place keeps them all, else
   separation no smaller than now, else the rules. Then each run in turn moves to its least
   energy within its limits (Gauss-Seidel): borders and neighbours push, runs in line with a
   short gap push apart, a spring pulls home, a jog of one pitch between two parallel runs is
   pulled straight. What no place could keep is reported.
17. **The drawing check** (`index.js`, `repair`). A line the drawing could not keep 0.5 from
   another, 0.5 from another net's dot, or 0.6 past a mark's tip was placed where the drawing has
   no room. The states where it failed get a history of 30 and its net is routed again; the new
   drawing is kept if it has fewer faults, no more tangles, and its routes cost no more than two
   crossings per fault gone (twice at most). Where a window cannot hold the lines, the link takes
   another side.
18. **Fallback.** A valid link with no route at all (never seen) gets a plain S-curve, and the
   result's `unrouted` names it.

## The prices, and why

All prices are in steps of one pitch (0.6 units).

| price | value | why |
| --- | --- | --- |
| step | 1 | length |
| bend | 6 | a bend is worth 3.6 units: a line with few turns is easier to follow |
| crossing | 12 | 7 units, two bends. The critique asked for 10 to 15. At 6 a crossing was as cheap as a corner (25 crossings on flow); at 18 lines went under tables to avoid them |
| detour bound | free course + 20 + 30% | a price can always be outbid by a long enough way round; a bound cannot. 20 is about the way round one table, so a short link can still go round one table to keep off a bundle. streams' max(20, 30%) is tighter: on 144 random placements it gave 8% more crossings and 2.7 times the near runs where tables overlap, for a few fewer long ways |
| under a table | 40 | three crossings a unit: the line is hidden |
| its rim | 80 more, within a pitch inside the outline | a small node (a disc one unit across) is one or two cells, all rim. At 40 a line clipped one where going round took four bends and its border: 4 of 1192 lines in 8 plain graphs of 100 nodes crossed a node; at 80, 1 (a free end placed at its side's middle moves the run 0.2 into a disc beside it). At 120 a table scene changes for no gain. A wide table pays the rim only where a line goes in and out, so its lines route as before |
| a mark | 25 a step | a line through a crow's foot reads as part of it |
| tip keep-out | 0.6 | a line that passes right at a crow's foot's tip reads as touching it |
| near a dot | 4 a step | a crossing beside a dot reads as a join; the drawing keeps 0.5 off a dot as a hard limit |
| claim | as a user of the state | a run the spreading pass will move into the next column holds it |
| a drawing fault | history 30 on its states | rerouted where the drawing had no room |
| previous route (with `previous`) | -0.7 a state | a line keeps its way through a drag unless another is much better |
| border | 8 / 3 / 1.5 / 0.3 | a line on a border reads as the border |
| narrow gap | 3 | in a gap under 2 a line is a third border wherever it sits |
| next track | 0.3 | small: the spreading pass moves neighbours apart anyway, and lines that share a corridor cross less. A larger price (streams' wake, 1 a step) gave more crossings and more pairs that cross twice here |
| mark on a table | 100 | an end whose mark lies on a neighbour: worth a long way round |
| join | 2 + 0.8 a step of trunk after it | Prim-Dijkstra: one trunk, but no reader sent far round |
| sharing (PathFinder) | present 1, doubling; history 1 an iteration | the standard schedule |
| untangling | 25 a crossing of the other net | during a pair's tries only; 4 pairs, 40 000 steps a pair |

## Sources

- McMurchie and Ebeling, PathFinder: a negotiation-based performance-driven router for FPGAs
  (FPGA 1995): https://www.doi.org/10.1145/201310.201328 ; lecture notes:
  https://www.seas.upenn.edu/~ese5350/spring2011/lectures/day12_6up.pdf
- Reserved-layer (HV) channel routing: https://en.wikipedia.org/wiki/Channel_router
- Maze expansion from a partial Steiner tree (Lee, Hadlock, Soukup):
  https://patents.google.com/patent/US5491641
- Prim-Dijkstra tradeoff (Alpert, Hu, Huang, Kahng, Karger, IEEE TCAD 1995):
  https://doi.org/10.1109/43.391737
- Weighted A* (Pohl 1970), and keeping its bound without re-expanding states (Likhachev,
  Gordon, Thrun, ARA*: Anytime A* with provable bounds on sub-optimality, NIPS 2003)
- Resource-constrained shortest paths with an admissible resource estimate (the detour bound)
- Crosstalk grows with parallel run length on adjacent tracks:
  https://typeset.io/pdf/global-routing-with-crosstalk-constraints-2d6oheh2er.pdf
- Post-route wire spreading for yield and its one-dimensional compaction:
  https://patents.google.com/patent/US7380231 ; layout compaction with a constraint graph,
  x then y, jog elimination: https://en.wikipedia.org/wiki/Layout_compaction
- Rip-up and reroute of conflicting nets:
  https://en.wikipedia.org/wiki/Routing_(electronic_design_automation)
- Right-angle crossings read well: Huang, Hong, Eades, Effects of crossing angles (PacificVis 2008)

## Borrowed

- **From streams:** the detour bound, measured from the free course on bare ground and carried
  in the search as a hard limit with the fewest steps still to go as its estimate. Its numbers,
  20 and 30%, are added here instead of taking the larger (see the prices). A crossing price in
  streams' range (12; streams uses about 15). Ends that slide within the row's band: here an end
  leaves its row's middle only to get out of line with another run, and stays level with the
  same neighbouring tables (streams' "marks apart" keeps marks off tables' top and bottom
  edges). Holds (round 2): marks and dots stamped on the grid. Tried and not kept: streams' wake
  as a price for running beside a line (more crossings here, because the spreading pass already
  spaces neighbours).
- **From metro:** two ends on one side of a row 1.0 apart (DataGrip's spacing, which metro
  draws); merging only lines with the same end mark, and the ordered pair at one row (round 2).
  Not taken: metro's corridor ordering as a separate stage. Here, pairs of different nets that
  swap inside a shared run are caught by the untangling pass, and flow has no pair that crosses
  twice.
- **From robots:** nothing new this round; its elastic band's job (centre a run between walls,
  space neighbours, hard limits that keep the topology) was taken in round 2, done as wire
  spreading.
- **From the critique:** the crossing price range, the bound, the mark keep-out past the tip,
  pushing collinear runs of different links apart.

## How it sits in a library

**Interface.**

```js
import route, {createRouter} from './index.js';
const router = createRouter();          // one per view: it keeps its grid's arrays
let last = router(scene);               // or route(scene): a router of its own, nothing kept
last = router(movedScene, {previous: last});   // while a table is dragged
```

- **Input** `scene`: `tables: [{id, x, y, width, height, shape?, corner?, rows: [{name, y,
  x?, sides?, band?}]}]` (x, y the centre), `links: [{id, from: {table, row?, y?, x?, side?},
  to: {...}, kind?, optional}]`. A table's `shape` is one of the view's (default `rect`),
  `corner` a box's corner radius. A row's `sides` are the sides a line may leave it by (default
  `['left', 'right']`); its `y` places it on a left or right side, its `x` on a top or bottom.
  A link end with no `row` ends anywhere on its table's outline; `side` (a name or a list)
  narrows the sides it may use. A link's `y` and `x` default to its row's. Anything invalid is
  left out quietly (see step 1).
- **Options.** `previous`: the result of the call before; without it route() is a pure function
  of the scene, and the same scene in any order of tables, rows and links gives the same routes.
  For tools only: `phase(name, ms, work)`, `stats({work, fails, searches, tiles, routed,
  nets})`, `debug(text)`, `inspect(grid, nets)`. The router never reads the clock to decide.
- **Output** `{routes, junctions, lines, radius, unrouted}`:
  - `routes[link.id]`: an SVG-like path (`M`, `L`, `Q`) from the foreign key's end to the key's
    end; every path starts and ends with a stub of the length the rules ask, straight out of
    the side it leaves (level from a left or right side, upright from a top or bottom), on the
    table's outline within 0.6 of its row's middle (or within the side's band, for an end with
    no row);
  - `junctions`: `[{x, y}]`, the dots where branches join a trunk;
  - `lines[link.id]`: the same line as corner points for a GPU renderer, `[[x, y], [x, y, r],
    ..., [x, y]]`: the two ends, and each corner with the radius it is rounded by (0 at a
    junction or a sharp corner). A renderer draws straight pieces between the corners and a
    quarter circle of radius r at each;
  - `radius`: the largest corner radius (0.6);
  - `unrouted`: the ids of links that got the fallback (step 18);
  - `memo` (not enumerable, so JSON leaves it out): what `previous` needs. Keep the result
    object itself to pass it back.

**What a drag should call.** On every frame of a drag: `router(scene, {previous: last})`, with
the result of the frame before, from the same router. On the drop, the same (the drop is the
last frame: no jump). Without `previous` (loading a diagram, an explicit "tidy up"), the whole
scene is routed afresh. With `previous`:
- the tables whose box changed mark a dirty region: their old and new boxes and 2.6 round them;
- a net none of whose rows is on a changed table, whose routes and free courses stay out of that
  region, and whose ends still leave where they did, is kept: put back on the grid as it was,
  never rerouted, its runs held where they were drawn (a firm spring in the spreading pass);
- the other nets are negotiated, refined, untangled and checked, each search pricing its net's
  previous states 0.7 lower (a step costs at least 1); one that can only get through by sharing
  a kept net's state makes that net dirty too (up to three times).
On the critique's 20 random drags (`tools/drag.mjs`, the same count as dragprobe.mjs), each
routed from the desktop result: unrelated links moved 122 → 75, with no reason (not within 1.5
of the dragged table) 80 → 36 (streams: 41), the largest such move 22.2 → 1.6. Slow drags of
0.1 a frame for 40 frames: payment's frames with an unrelated jump 12 → 4 (rental.inventory_id
jumped 11 times, now 2), store's 14 → 4, customer's 3 → 2, film and language 0. A frame takes
2 to 8 ms (median) instead of 12 to 15. Without `previous` the counts are what they were (85
with no reason): the pure route is a full negotiation, and a different trunk may win it.

**Cost** (Sakila desktop 14 ms; on the bench machine, load average 4 to 6, three runs, p90):
bench at most 118 ms (overlap; scatter-tight 117), the critics' held scenes at most 108
(readability) and 146 (engineering), their stress placements at most 146, the drops 62, the
degenerate cases 133. The work is counted in search steps, about 0.2 ms per thousand: Sakila
50k to 150k, scattered placements 400k to 530k, piled tables up to 730k. Memory: the tiles a
search touches, 2 states a cell (Sakila desktop: 77 tiles of 256 cells).

**Size:** eight files, about 2800 lines including comments; no dependencies but the view's
shapes.js (the outlines of its shapes).

**Still special-cased:** direct joins of facing rows; the stub, back, stub drawing of rows
nearer than a stub; ends under another table. Each is a rule about the geometry of the rows,
not about a scene. No shape is: every rule asks the outline (step 2), and a box is answered in
closed form only so a table's numbers stay exact.

**Nodes of any shape** (`routeLinks` routes every link of a view). A table's routes are what
they were: the lab's 11 table scenes give the same lines and dots, and so do its three drags and
a slow drag of 20 frames with `previous`. The schema page's tables are boxes with corners of
radius 0.3, and the router now sees those corners: at 1280 × 800 one of its 22 routes
(film.language_id) takes the next track (0.6 over), five move by less than 0.005; at 390 × 844
four move by less than 0.015. Over the lab's scenes, round corners of 0.05 to 0.45 change its
totals by at most 4 crossings of 201 and 0.4% of the length, either way: the prices near a
corner move, and with them some ties. Random scenes of every shape (4 to 13 nodes, 1.5 links a
node, rows on the top and on the sides, a link in ten a loop, each dragged six frames with
`previous`): of 120 scenes over 50 × 40 none leaves a link out, and every line has right angles
and ends on its outlines, the same in any order; of 60 crowded into 30 × 25, where nodes overlap,
16 of about 5000 routings of a link leave it out (a named top or bottom end right in front of a
node that is free to end anywhere, or on it). Plain graphs (discs of size 1 laid out by the force
layout, 1.5 links a node) take, in Chrome: 20 nodes 26 ms, 50 nodes 84, 100 nodes 258, 200
nodes 842; routed again with `previous` where nothing moved (the drawing and its check are
done again even then), 4, 12, 75 and 366.

## Known weak spots

- **Gaps narrower than 2.** On phone, staff.address_id still runs about 9 units down the 1.5
  staff/customer gap. Its free course avoids the gap; the routed line takes it because the way
  round crosses more lines. A dearer narrow gap (6 or 10 a step) did not move it and added
  crossings elsewhere (phone 4 → 7, flow 15 → 16, scatter-tight 41 → 43), so the price stays 3.
- **Narrow windows.** On desktop, three lines share the 3.8 gap between film and film_category:
  film_category.film_id now keeps 0.58 past both language crow's-foot tips (the rules hold its
  stub to a 0.18 window that ends 0.02 short of 0.6), and runs 0.51 beside film.language_id.
- **Covered ends cost length.** A free side of a covered row now wins (held-overlap: lines
  under tables 63 → 40 units), but the way round is long: held-overlap's store links +164 units,
  and links over 30 longer than their L1 way rose (stress 58 → 91).
- **Pairs that cross twice where a mark leaves no room to join** (overlap: 3; scatter-tight: 3).
- **Mark clashes in gaps narrower than a crow's foot** (flow 2, overlap 3).
- **A drag can switch a trunk.** inventory dragged into the middle still moves 6 unrelated
  links (13.9 at most) when routed without `previous`.
- **Self-table links** have no free side of their own to prefer: on Northwind desktop
  employees.reports_to loops on the left, beside the categories ring and products.category_id.

## Changes in the shipping round

Each answers an item of the final critiques. Counts are totals over the bench (11 scenes), the
readability critic's held scenes (11), the engineering critic's held scenes (13) and stress
placements (36), before → after (`tools/suite.mjs`).

1. **False junctions** (held-packed-b, 0.27 from a dot): claims (step 10) keep runs that two
   stubs push together apart on the grid; the spreading pass keeps 0.5 off a dot as a hard
   limit; the drawing check reroutes what it still cannot keep. False junctions 2 → 0.
2. **Hooks into and through marks**: a net never enters its pins' own room (step 3). packed-a's
   U from the tip, scatter-tight's U out of inventory.store_id's crow's foot, the S after
   Northwind phone's ring (with jogs of one pitch now pulled straight: the test of a Z compared
   a corner's x with the step's y) and products.category_id's hook on Northwind desktop are gone.
3. **Tip keep-out in spreading**: marks keep 0.6 off their tip as a wall (step 15).
4. **End order**: by where the lines turn (step 14).
5. **Covered ends**: step 7. Lines under tables: readability 63 → 40, engineering 95 → 69,
   stress 2641 → 2037.
6. **Triple crossings**: tangles counted per crossing beyond the first, against every net (step
   13). Pairs crossing twice or more: bench 7 → 6, engineering 14 → 6, stress 84 → 52.
7. **Narrow gaps**: not done (see weak spots).
8. **Self-table links**: a net of their own (step 4).
9. **Bad input**: step 1 (the empty scene used to throw).
10. **Sparse grid**: step 2.
11. **`previous`**: `keep.js`, see "What a drag should call".
12. **The squeezed branch**: the projection (step 15) keeps the rules, then the order and
   separation, then the walls; what it cannot keep is rerouted (step 16). Lines on top of each
   other: stress 35.4 → 0, engineering 3.7 → 0.
13. **No module-level scratch state**: `createRouter()`.
14. **Untangle budget**: fixed per pair (step 13).
15. **`lines` and `radius`** in the result.

## Changes in the final round

Each item answers the round 2 critique's list for chips, or a fault the bench showed.

1. **Crossings on crowded layouts** (flow 25, scatter-wide 52). A crossing now costs 12 (was 6)
   and every route is bound to its free course plus 20 and 30% (from streams). flow 25 → 14,
   scatter-wide 52 → 40, desktop 10, phone 10 → 6, overlap 40 → 39.
2. **Pairs that cross twice in a parallel run** (flow, payment.staff_id and payment.customer_id).
   flow now has none. Untangling takes pairs that cross twice first, stops at the first
   arrangement that is cheaper and no longer tangled, and prices an arrangement as the search
   does (it used to charge for marks of the net's own rows, which the search does not, so two
   lines into one row looked dearer than they were).
3. **The 116-unit U** (scatter-tight inventory.store_id, +77). The detour bound: scatter-tight's
   longest detour 77 → 19.8, and no link more than 30 over its L1 way on any bench scene except
   overlap (one, 43.5, round a pile of tables).
4. **Speed** (scatter-tight 159 ms median, spikes over 300). Now 86 ms (p90 90). One
   best-response pass instead of two. Two faults found with my own placements, both fixed by
   rules rather than budgets: a search that had to pay to get under a table looked at all of the
   drawing first (an end under another table now leaves from under it: 815 → 160 ms), and the
   inflated A* estimate re-expanded states again and again (now each state once, as weighted A*
   allows: a far drag 1.5 s → 190 ms). Very long searches inflate the estimate more, far from
   their ends only (another far drag 1.05M → 520k steps).
5. **Crow's-foot tips and collinear runs.** Other lines keep 0.6 past a mark's tip; the hook into
   film_category.film_id is gone (a plain Z). Two runs of different links one after the other
   on nearly one line push each other apart in the spreading pass, and an end may leave its row's
   middle (within the band) to get out of line.
6. **The X in the narrow gap on flow** (customer.store_id and inventory.store_id facing across
   1.7). The stub follows the rules' new length (the mark, or half the room), and an entry may be
   half a pitch short of it so a Z fits between two facing stubs; the X is gone.
7. **Drag-language moved film_category.film_id by 11.8.** It was the hook (5); now 0.68 at
   most, a small jog where three uprights share a 0.5 window.
8. **Robustness on my own placements** (tools/stress.mjs: random, packed, overlapping, a table
   dragged up to 300 away, a table dropped onto another, a table dragged across in 30 frames;
   1300 placements of eight scenes). Found and fixed: a route that went out over its own stub
   and came back (two ends under one pile of tables leaving onto one cell), a branch that joined
   its trunk going back over the trunk's stub, ends that the spreading pass moved past a
   neighbour's edge (the room in front of them changed, so the stub they need changed). The rule
   for all three: a line never turns back over itself, and an end stays level with the tables
   beside it. Now no placement throws, none has a problem, and every one routes the same twice.
9. **A branch hooking round its own trunk** (phone, customer.address_id). When the mark zone
   grew past the tip, the branch could no longer join at the end of its own stub. The keep-out
   past the tip is now for other lines only.
