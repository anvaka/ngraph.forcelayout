// Nets on the grid: building them, routing each as a Steiner tree, negotiating for room
// (PathFinder), the best response and the untangling of pairs.
import {pinsOf, pinCost, COST, PITCH, MARK, alongOf} from './grid.js';
import {searchPath} from './maze.js';

const DIRECT_DY = 1.1;      // facing rows nearer than this in height are joined by one straight line
const SEARCH_MARGIN = 16;   // cells a search may stray past the box of its ends (then retried wider)
const ITERATIONS = 12;
const JOIN_FROM = 5;        // a branch joins a trunk no nearer than this to the row its link starts from
const UNTANGLE = 25;        // while a pair is untangled: the price of crossing the other
const PAIR_WORK = 40000;    // the steps of search one pair's tries may take (about 8 ms)
const PAIRS = 4;            // ... and the most pairs one call untangles, the worst first
const FAULT = 30;           // the history a drawing fault adds to each state where it is
const HYSTERESIS = 0.7;     // after a drag: the discount per state of a net's previous route (a
                            // step costs at least 1: a line keeps its way unless another is much better)
// The detour bound: a route may be longer than its free course by `least` and `share` of it
// (exported so that the tools can try other values)
export const DETOUR = {least: 20, share: 0.3};

// ---------------------------------------------------------------------------------------------
// Nets: the links that point at one key row with one end mark (a ring for an optional key, bars
// for a required one). Lines merge only if their ends look the same, or the reader could not
// tell which key is optional. A link from a row to a row of its own table is a net of its own:
// a loop beside its table reads as a self reference only if it is a loop, not a branch of a
// trunk that comes from other tables. So is a second link between the same two ends: as a branch
// of the first it would be drawn on the first one's line. Each link may leave its row on either
// side, on either of the two tracks within the row (four pins); the net may arrive at its key
// row by any of four pins. A row may have other sides than its left and right (`end.sides`),
// and an end that is a whole node (`end.free`) has its four sides and a pin on every track
// across each: the line ends wherever on the outline the routes are best.

export function buildNets(scene, grid, outlines) {
  const rowIds = new Map();
  const rowSideOf = (end, side) => {
    if (!rowIds.has(end.id)) rowIds.set(end.id, rowIds.size);
    return rowIds.get(end.id) * 4 + SIDE_NUMBER[side];
  };
  const pinsAt = end => end.sides.flatMap(side => pinsOf(grid, outlines.get(end.table), end, side, rowSideOf(end, side)));
  const byKey = new Map();
  for (const link of scene.links) {
    const key = link.to.id + '\u0000' + link.to.sides.join() + '\u0000' + String(link.kind === undefined ? !!link.optional : link.kind) +
      (link.from.table === link.to.table ? '\u0000' + link.id : '');
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push(link);
  }
  // (a second link from one end, the first by id staying: the same in any order of the links)
  for (const [key, links] of [...byKey]) {
    const from = new Set();
    const sorted = links.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const again = sorted.filter(link => from.has(link.from.id) || !from.add(link.from.id));
    if (!again.length) continue;
    byKey.set(key, links.filter(link => !again.includes(link)));
    for (const link of again) byKey.set(key + '\u0000' + link.id, [link]);
  }
  const nets = [];
  for (const [key, links] of byKey) {
    const to = links[0].to;
    const finishes = pinsAt(to);
    const items = links.map(link => {
      // how far apart the ends are: nets are routed short first, as maze routers do; within a net
      // the farthest link first, so the trunk passes the nearer rows and they join it with a T
      const span = Math.abs(link.from.mx - to.mx) + Math.abs(link.from.my - to.my);
      // (a link whose two ends are one end, or that ends at its own node itself, is a loop: it
      // leaves by one side and comes back by another. A link between two rows of one table is
      // not: it may come back by the side it left, as a self reference in a schema does.)
      const loop = link.from.id === to.id || (link.from.table === to.table && (link.from.free || to.free));
      return {link, starts: pinsAt(link.from), span, route: null, loop};
    });
    items.sort((a, b) => b.span - a.span || (a.link.id < b.link.id ? -1 : 1));
    const span = items.reduce((sum, item) => sum + item.span, 0);
    nets.push({key, items, finishes, span, states: new Set(), claims: [], marks: [], marked: new Set(), dots: [], junctions: [], before: null, kept: null});
  }
  nets.sort((a, b) => a.span - b.span || (a.items[0].link.id < b.items[0].link.id ? -1 : 1));
  nets.forEach((net, i) => { net.id = i; });
  return nets;
}

// (a row's sides in its row-side ids: rowSide >> 2 is the row)
const SIDE_NUMBER = {left: 0, right: 1, top: 2, bottom: 3};

// ---------------------------------------------------------------------------------------------
// PathFinder: route every net, then rip up and reroute the nets that share a state with another,
// with sharing dearer each time and a history on states that stayed shared, until none share (or
// sharing stops going down).

// (With `movable`, only those nets are routed: the others are kept where a drag left them, see
// keep.js.)
export function negotiate(grid, nets, movable = null) {
  const mine = net => !movable || movable.has(net);
  for (const net of nets) {
    if (!mine(net)) continue;
    ripUp(grid, net);
    routeNet(grid, net);
  }
  let fewest = Infinity, stale = 0;
  for (let iteration = 1; iteration < ITERATIONS; ++iteration) {
    const {nets: shared, count} = sharing(grid, nets);
    if (![...shared].some(mine)) break;
    if (count < fewest) { fewest = count; stale = 0; } else if (++stale >= 2) break;
    grid.present *= 2;
    for (const net of nets) {
      if (!shared.has(net) || !mine(net)) continue;
      ripUp(grid, net);
      routeNet(grid, net);
    }
  }
}

// Best response: each net in turn is rerouted once against all the others as they now are. A
// net routed early never saw the nets routed after it; here it does.
export function refine(grid, nets, movable = null) {
  grid.present = Math.max(grid.present, 64);
  for (const net of nets) {
    if (movable && !movable.has(net)) continue;
    ripUp(grid, net);
    routeNet(grid, net);
  }
}

// The nets that use a state another net uses or claims (nothing is changed)
export function crowded(grid, nets) {
  const {occupied, claim} = grid;
  return nets.filter(net => [...net.states, ...net.claims].some(k => occupied[k] > 1 || (occupied[k] && claim[k])));
}

// Pairs that read badly: two lines that cross twice or more (one passes the other on the wrong
// side somewhere), and two nets that end on one row and cross (lines into one row should arrive
// in the order they come from). Each net's best response can not fix these when either alone
// pays the same crossing whichever way it goes; both have to move. So both are rerouted
// together, in either order, the second priced to keep off the first (rip-up and reroute of a
// pair, as detailed routers do for a conflict), and each of the two alone around the other.
// Arrangements are compared by their tangles first (with every other net: a pair is never
// untangled by tangling one of its nets with a third), then by their price, counted the same
// way for every arrangement.
// The work is counted, never timed, and each pair has its own budget: what other nets cost to
// route can not change how a pair is untangled, and the result never depends on the clock.
export function untangle(grid, nets, movable = null) {
  let left = PAIRS;
  for (let round = 0; left > 0; ++round) {
    const pairs = conflicts(grid, nets).filter(([a, b]) => !movable || movable.has(a) || movable.has(b));
    if (!pairs.length) return;
    const touched = new Set();
    let changed = false;
    for (const [a, b] of pairs) {
      if (touched.has(a) || touched.has(b)) continue;
      if (!left--) { if (grid.debug) grid.debug(`untangle: no more pairs`); return; }
      touched.add(a); touched.add(b);
      const before = grid.work;
      const better = improvePair(grid, nets, a, b, grid.work + PAIR_WORK, movable);
      if (grid.debug) grid.debug(`untangle round ${round}: ${a.items[0].link.id} (${a.items.length}) / ${b.items[0].link.id} (${b.items.length}): ${better ? 'changed' : 'kept'}, ${grid.work - before} steps`);
      if (better) changed = true;
    }
    if (!changed) return;
  }
}

// The drawing check: where the drawing could not keep a rule (a line nearer than SEP to another,
// or to a junction dot of another net, or past a mark's tip), the grid placed the line where the
// drawing has no room for it. The states where it failed get a history (dearer, as PathFinder
// makes a shared state dearer) and the nets at fault are routed again. Returns a function that
// puts them back as they were (if the new drawing is no better).
export function repair(grid, nets, faults, movable = null) {
  const moving = new Set();
  for (const {net, states} of faults) {
    if (movable && !movable.has(nets[net])) continue;
    for (const k of states) grid.history[k] += FAULT;
    moving.add(nets[net]);
  }
  const order = [...moving].sort((a, b) => a.id - b.id);
  const saved = order.map(save);
  const before = order.reduce((sum, net) => sum + priceNet(grid, net), 0);
  for (const net of order) {
    ripUp(grid, net);
    routeNet(grid, net);
  }
  return {
    price: order.reduce((sum, net) => sum + priceNet(grid, net), 0) - before,
    undo: () => order.forEach((net, i) => restore(grid, net, saved[i])),
  };
}

// How tangled the drawing is (see tanglesWith)
export function tangleCount(grid, nets) {
  let sum = 0;
  for (const p of crossingPairs(grid, nets).values()) sum += weightOf(p);
  return sum;
}

function improvePair(grid, nets, a, b, budget, movable) {
  const original = [save(a), save(b)];
  // (the other nets stay where they are while the pair moves: their cells are looked up once)
  const others = crossingIndex(grid, nets.filter(net => net !== a && net !== b), false);
  const score = () => ({tangles: tanglesWith(grid, [a, b], others), price: priceNet(grid, a) + priceNet(grid, b)});
  const start = score();
  let best = {...start, saved: original};
  const around = (first, second) => {
    priceCrossing(grid, first, UNTANGLE);
    ripUp(grid, second);
    routeNet(grid, second);
    priceCrossing(grid, first, -UNTANGLE);
  };
  // both anew, `first` alone first (on the other track of its key row if `swap`: two nets that
  // end on one side of a row must also try the other order of their ends)
  const both = (first, second, swap) => {
    ripUp(grid, a); ripUp(grid, b);
    if (swap) first.barred = endsOf(first);
    routeNet(grid, first);
    first.barred = null;
    around(first, second);
  };
  // the cheap tries first (one net around the other), each only for a net that may move; the
  // first arrangement with no tangle left that is cheaper is kept
  const mayMove = net => !movable || movable.has(net);
  const tries = [];
  if (mayMove(b)) tries.push(() => around(a, b));
  if (mayMove(a)) tries.push(() => around(b, a));
  if (mayMove(a) && mayMove(b)) {
    tries.push(() => both(a, b, false), () => both(b, a, false));
    if (sameSideEnd(a, b)) tries.push(() => both(a, b, true), () => both(b, a, true));
  }
  for (const attempt of tries) {
    if (grid.work > budget) break;
    restore(grid, a, original[0]);
    restore(grid, b, original[1]);
    attempt();
    const now = score();
    if (now.tangles < best.tangles || (now.tangles === best.tangles && now.price < best.price - 1e-6)) {
      best = {...now, saved: [save(a), save(b)]};
      if (!now.tangles && now.price < start.price - 1e-6) break;
    }
  }
  restore(grid, a, best.saved[0]);
  restore(grid, b, best.saved[1]);
  return best.saved !== original;
}

// How badly the links of the nets in `pair` are tangled with each other and with the others
// (`others`: their crossing index): per pair of links of two nets, a crossing more than the first
// (three crossings are two tangles: one fewer is progress, not a fix), and every crossing of two
// nets that share a row
function tanglesWith(grid, pair, others) {
  const mine = crossingIndex(grid, pair, false);
  const counts = new Map();
  for (const [c, list] of mine) countCrossings(list, others.get(c) || [], counts);
  let sum = 0;
  for (const p of counts.values()) sum += weightOf(p);
  return sum;
}

const weightOf = pair => Math.max(pair.count - 1, pair.shared ? pair.count : 0);

// The key-row ends a net arrives at now
function endsOf(net) {
  return new Set(net.items.filter(item => item.route && !item.route.direct).map(item => item.route.finish));
}

// Do two nets end on one side of one row (two marks into one key row)?
function sameSideEnd(a, b) {
  const sides = new Set([...endsOf(a)].map(pin => pin.rowSide));
  return [...endsOf(b)].some(pin => sides.has(pin.rowSide));
}

function priceCrossing(grid, net, price) {
  for (const k of net.states) grid.surcharge[k ^ 1] += price;
}

function save(net) {
  return {routes: net.items.map(item => item.route), junctions: net.junctions};
}

function restore(grid, net, saved) {
  ripUp(grid, net);
  net.items.forEach((item, i) => { item.route = saved.routes[i]; });
  net.junctions = saved.junctions;
  const own = new Set();
  for (const item of net.items) if (item.route) for (const k of statesOf(grid, item.route)) own.add(k);
  stamp(grid, net, own);
}

// What a net's routes cost with all the other nets where they are: the cost the maze router
// charges per state (without the history and the sharing price, which depend on the order of
// routing), its bends and its ends. Every arrangement of a pair is priced the same way.
function priceNet(grid, net) {
  const {base, occupied, marks, markRow, dots} = grid;
  const own = net.states;
  const ownMarks = new Map(), ownDots = new Map();
  for (const c of net.marks) ownMarks.set(c, (ownMarks.get(c) || 0) + 1);
  // (the marks on the net's own rows are free, as in the search: its lines leave and arrive there)
  const rows = new Set([net.finishes[0].rowSide >> 2, ...net.items.map(item => item.starts[0].rowSide >> 2)]);
  for (const [c, p] of net.dots) ownDots.set(c, (ownDots.get(c) || 0) + p);
  const others = k => occupied[k] - (own.has(k) ? 1 : 0);
  let price = 0;
  for (const k of own) {
    const c = k >> 1, layer = k & 1;
    price += base[k] + COST.cross * others(k ^ 1);
    const a = grid.across(c, layer === 0 ? 2 : 0, false), b = grid.across(c, layer === 0 ? 3 : 1, false);
    if (a >= 0) price += COST.couple * others(2 * a + layer);
    if (b >= 0) price += COST.couple * others(2 * b + layer);
    const markFree = markRow[c] >= 0 && rows.has(markRow[c] >> 2);
    price += (markFree ? 0 : COST.mark * (marks[c] - (ownMarks.get(c) || 0))) + (dots[c] - (ownDots.get(c) || 0));
    if (layer === 1 && own.has(k ^ 1)) price += COST.bend;
  }
  for (const item of net.items) {
    if (!item.route || item.route.direct) continue;
    price += item.route.start.cost + item.route.finish.cost;
  }
  return price;
}

// The pairs of nets worth untangling: a pair of their links crosses twice or more, or they share
// a row and cross at all. The worst first: two crossings of one pair can nearly always both go
// (the piece between them can be swapped); lines into one row that cross are met right at the
// row, but the order of the rows may force one crossing. Each pair of nets once.
function conflicts(grid, nets) {
  const byNets = new Map();
  for (const pair of crossingPairs(grid, nets).values()) {
    const weight = weightOf(pair);
    if (!weight) continue;
    const [n1, n2] = pair.nets;
    const key = n1.id + ':' + n2.id;
    const known = byNets.get(key);
    byNets.set(key, {pair: pair.nets, weight: (known ? known.weight : 0) + weight});
  }
  return [...byNets.values()].sort((p, q) => q.weight - p.weight || p.pair[0].id - q.pair[0].id || p.pair[1].id - q.pair[1].id).map(p => p.pair);
}

// Per pair of links of different nets that cross on the grid: how often, and whether their nets
// share a row. A crossing is a cell where one runs level and the other upright (neither turns).
function crossingPairs(grid, nets) {
  const counts = new Map();
  for (const list of crossingIndex(grid, nets, true).values()) countCrossings(list, [], counts);
  return counts;
}

// Per cell, the links of `nets` that run through it on one layer only (not turning there); with
// `busy`, only cells where both layers are taken (where a crossing can be)
function crossingIndex(grid, nets, busy) {
  const {occupied} = grid;
  const byCell = new Map();
  for (const net of nets) {
    for (const item of net.items) {
      if (!item.route || item.route.direct) continue;
      const states = new Set(statesOf(grid, item.route));
      for (const k of states) {
        const c = k >> 1;
        if (busy && (!occupied[2 * c] || !occupied[2 * c + 1])) continue;
        if (states.has(2 * c) && states.has(2 * c + 1)) continue;   // its own bend
        if (!byCell.has(c)) byCell.set(c, []);
        byCell.get(c).push({item, net, layer: k & 1});
      }
    }
  }
  return byCell;
}

// Counts the crossings at one cell: of the links in `list` with each other, and with those in
// `more`, into counts (per pair of links)
function countCrossings(list, more, counts) {
  const add = (p, q) => {
    if (p.net === q.net || p.layer === q.layer) return;
    const [x, y] = p.net.id < q.net.id ? [p, q] : [q, p];
    const key = x.item.link.id + '\u0000' + y.item.link.id;
    if (!counts.has(key)) counts.set(key, {nets: [x.net, y.net], count: 0, shared: shareRow(x.net, y.net)});
    counts.get(key).count += 1;
  };
  for (let i = 0; i < list.length; ++i) {
    for (let j = i + 1; j < list.length; ++j) add(list[i], list[j]);
    for (const q of more) add(list[i], q);
  }
}

function shareRow(a, b) {
  const rows = net => {
    const out = new Set([net.items[0].link.to.id]);
    for (const item of net.items) out.add(item.link.from.id);
    return out;
  };
  const ra = rows(a);
  for (const r of rows(b)) if (ra.has(r)) return true;
  return false;
}

// The nets that use a state another net uses or claims; the history of those states grows
function sharing(grid, nets) {
  const {occupied, claim, history} = grid;
  const shared = new Set();
  let count = 0;
  for (const net of nets) {
    for (const list of [net.states, net.claims]) {
      for (const k of list) {
        if (occupied[k] > 1 || (occupied[k] && claim[k])) {
          shared.add(net);
          history[k] += grid.cost.history / 2;  // each of the two nets adds half
          count += 1;
        }
      }
    }
  }
  return {nets: shared, count};
}

// What a routed net puts on the grid: its states, the marks of its ends (other nets keep off
// them, other ends pay to put a mark on them) and a hold around each junction dot
export function stamp(grid, net, own) {
  net.states = own;
  net.claims = claimsOf(grid, net);
  for (const k of own) grid.occupied[k] += 1;
  for (const k of net.claims) grid.claim[k] += 1;
  for (const item of net.items) markEnds(grid, net, item);
  net.dots = [];
  for (const j of net.junctions) {
    const ix = grid.gx(j.cell), iy = grid.gy(j.cell);
    for (let dy = -2; dy <= 2; ++dy) {
      for (let dx = -2; dx <= 2; ++dx) {
        if (!grid.inBounds(ix + dx, iy + dy)) continue;
        const c = grid.cell(ix + dx, iy + dy);
        grid.dots[c] += COST.dot;
        net.dots.push([c, COST.dot]);
      }
    }
  }
}

// The marks at an item's two ends, on the grid's map of marks (each end once): the lines of other
// items, of this net as well as of others, keep out of them
function markEnds(grid, net, item) {
  const {marks, markRow} = grid;
  if (!item.route) return;
  for (const pin of [item.route.start, item.route.finish]) {
    if (net.marked.has(pin)) continue;
    net.marked.add(pin);
    for (const c of pin.markCells) {
      markRow[c] = marks[c] === 0 ? pin.rowSide : markRow[c] === pin.rowSide ? pin.rowSide : -2;
      marks[c] += 1;
      net.marks.push(c);
    }
  }
}

export function ripUp(grid, net) {
  const {occupied, claim, marks, markRow, dots} = grid;
  for (const k of net.states) occupied[k] -= 1;
  for (const k of net.claims) claim[k] -= 1;
  net.claims = [];
  for (const c of net.marks) if (--marks[c] === 0) markRow[c] = -1;
  for (const [c, p] of net.dots) dots[c] -= p;
  net.states = new Set();
  net.marks = [];
  net.marked = new Set();
  net.dots = [];
}

// A net as a Steiner tree: the first link from its row to the key row, every other link from its
// row to the nearest point of the tree so far (or to the key row itself).
export function routeNet(grid, net) {
  // (a net that had a route before a drag finds it a little cheaper: see keep.js)
  if (net.before) for (const k of net.before) grid.prior[k] += HYSTERESIS;
  const own = new Set();          // states of the tree so far
  const joinable = new Map();     // cell -> {item, at}: where a branch may join the tree
  joinable.runs = [];             // ... as straight runs, for the search's estimate
  net.junctions = [];
  // A net may not run over or turn in its own stubs, nor beside them in front of its own marks
  // (`inner`): a line leaves its mark away from its table and never turns back across the mark's
  // band (a U from the tip, an S after a ring), and a trunk never runs through a member's mark
  const forbidden = new Set();
  forbidden.stubs = new Set();
  for (const pin of net.finishes.concat(net.items.flatMap(item => item.starts))) {
    for (const c of pin.stub) { forbidden.add(c); forbidden.stubs.add(c); }
    for (const c of pin.inner) forbidden.add(c);
  }
  // the side of the key row the net arrives at, and on which track: one place per side, so that
  // the net's lines into one side arrive as one line
  const arrived = new Map();
  for (const item of net.items) {
    item.route = directRoute(grid, item, net) || mazeRoute(grid, item, net, own, joinable, forbidden, arrived);
    if (!item.route) continue;
    markEnds(grid, net, item);
    for (const k of statesOf(grid, item.route)) own.add(k);
    if (!item.route.direct) {
      addJoinable(grid, item, joinable);
      arrived.set(item.route.finish.side, item.route.finish.track);
    }
  }
  stamp(grid, net, own);
  if (net.before) for (const k of net.before) grid.prior[k] -= HYSTERESIS;
}

function mazeRoute(grid, item, net, own, joinable, forbidden, arrived) {
  // (a loop leaves by one side and comes back by another: each side in turn is the way out, and
  // the cheapest way is kept)
  if (item.loop) {
    let best = null;
    for (const side of sidesOf(item.starts)) {
      const found = mazeRouteFrom(grid, item, net, own, joinable, forbidden, arrived, side);
      if (found && (!best || found.cost < best.cost)) best = found;
    }
    return best && best.route;
  }
  const found = mazeRouteFrom(grid, item, net, own, joinable, forbidden, arrived, null);
  return found && found.route;
}

// The sides of a list of pins, in their order
function sidesOf(pins) {
  return [...new Set(pins.map(pin => pin.side))];
}

// The targets that the pins of an end make: arriving along the stub (straight in), or across it
// with one more bend. `price(pin)`: what arriving by the pin costs; `held`: whether the stub then
// holds the run the line arrives on (a route's does, a free course's is not held)
function pinTargets(targets, pins, price, held) {
  for (const pin of pins) {
    const extra = price(pin);
    targets.set(2 * pin.entry + pin.axis, {extra, rest: 0, ahead: -pin.s, axis: pin.axis, pin});
    targets.set(2 * pin.entry + 1 - pin.axis, held ? {extra: extra + COST.bend, rest: 0, limits: [pin.limit], pin} : {extra: extra + COST.bend, pin});
  }
}

// The route of one link of a net: from its row (from the pins on `side` only, and back to the
// pins on the other sides, when it is a loop) to the key row or the net's tree. {route, cost}
function mazeRouteFrom(grid, item, net, own, joinable, forbidden, arrived, side) {
  const {starts, finishes: anyFinish} = wayOf(item, net, side);
  const sources = starts.map(pin => ({state: 2 * pin.entry + pin.axis, g: pinCost(grid, pin), pin}));
  const targets = new Map();
  const finishes = anyFinish.filter(pin => !(arrived.has(pin.side) && arrived.get(pin.side) !== pin.track) &&
    !(net.barred && net.barred.has(pin)));
  pinTargets(targets, finishes, pin => pinCost(grid, pin), true);
  // Joining the trunk is not free: the branch's line goes on along the trunk to the key row, and a
  // reader follows all of it. A share of that length is charged (the Prim-Dijkstra tradeoff of
  // timing-driven Steiner trees: between the least wire and the shortest path from every pin),
  // and a junction next to another net's line or on an end mark pays for the confusion.
  // (not on the branch's own mark: a dot there reads as part of the mark; past the mark, at the
  // end of the stub, it is a plain T. The keep-out past the mark's tip is for other lines only.)
  const nearOwnMark = new Set();
  for (const pin of item.starts) {
    for (const c of pin.markCells) if ((alongOf(grid, c, pin.axis) * PITCH - pin.border) * pin.s <= MARK) nearOwnMark.add(c);
  }
  for (const [c, at] of joinable) {
    if (nearOwnMark.has(c)) continue;
    const rest = at.item.route.cells.length - 1 - at.at;
    const extra = COST.join + COST.trunkShare * rest + crowdAt(grid, c);
    // (the way the trunk goes on is known along the layer it runs on there)
    targets.set(2 * c, {extra, rest, limits: at.limits, ahead: at.axis === 0 ? at.ahead : 0, join: at});
    targets.set(2 * c + 1, {extra, rest, limits: at.limits, ahead: at.axis === 1 ? at.ahead : 0, axis: 1, join: at});
  }
  // (the estimate and the bound look at all of the key row's entries a loop may come back to)
  const shapes = finishShapes(grid, anyFinish).concat(joinable.runs);
  // The detour bound: no longer than the line's free course (the way it would take if no other
  // line were there) and a margin. Lines compete for room by price, but a price can always be
  // outbid by a long enough way round; a reader would rather cross two lines than follow one
  // round the drawing.
  if (item.most === undefined) item.most = mostSteps(grid, item, net, forbidden);
  const ends = anyFinish.map(pin => ({ix: grid.gx(pin.entry), iy: grid.gy(pin.entry)}));
  const rows = [item.starts[0].rowSide >> 2, net.finishes[0].rowSide >> 2];
  const search = (box, most) => searchPath(grid, {sources, targets, forbidden, own, box, shapes, most, ends, rows});
  const near = nearBox(grid, [...sources.map(s => s.state), ...targets.keys()]);
  const whole = [grid.gx0, grid.gy0, grid.gx1, grid.gy1];
  // (where the free course itself leaves the near box, round a pile of tables, the search looks
  // in the whole grid at once)
  const inside = c => { const ix = grid.gx(c), iy = grid.gy(c); return ix >= near[0] && iy >= near[1] && ix <= near[2] && iy <= near[3]; };
  const wideFirst = item.free && !item.free.every(inside);
  let found = search(wideFirst ? whole : near, item.most);
  // (a path that hides more under tables than its free course had to, on its way or at its ends,
  // may find a way around outside the box, to a free side of its row; one or two cells under a
  // table do not count)
  if (!wideFirst && (!found || underTables(grid, found, item.starts, net.finishes) > 2 + item.hidden)) {
    const wide = search(whole, item.most);
    if (wide && (!found || wide.cost < found.cost)) found = wide;
  }
  // (no way within the bound, as when the net has already taken the near side of the key row:
  // the cheapest way at any length)
  if (!found) { grid.fails = (grid.fails || 0) + 1; found = search(whole, Infinity); }
  // (no way at all past the rooms in front of the net's marks, as where one end's stub runs in
  // front of the other end's side, or an end leaves from under another node: the rooms are kept
  // for the reader, and a line through one reads better than no line. So are the stubs of the
  // ways out the line does not take, where one of them runs over the place the line ends.)
  if (!found) {
    const stubs = new Set(forbidden.stubs);
    for (const pin of starts.concat(anyFinish)) stubs.delete(pin.entry);
    found = searchPath(grid, {sources, targets, forbidden: stubs, own, box: whole, shapes, most: Infinity, ends, rows});
  }
  if (!found) return null;
  const {states, source, target} = found;
  let cells = cellsOf(states);
  let finish = target.pin;
  if (target.join) {
    // the rest of the way is the trunk's
    const {item: trunk, at} = target.join;
    net.junctions.push({item, index: cells.length - 1, trunk, at, cell: cells[cells.length - 1]});
    cells = cells.concat(trunk.route.cells.slice(at + 1));
    finish = trunk.route.finish;
  }
  return {route: {start: source.pin, finish, cells}, cost: found.cost};
}

// The pins a link leaves from and comes back to. A loop that leaves by `side` comes back by the
// other sides; an end with no other side comes back beside itself, on the side's tracks past the
// middle one, and leaves from those before it (a line out and back in, as narrow as the side).
function wayOf(item, net, side) {
  if (!side) return {starts: item.starts, finishes: net.finishes};
  const starts = item.starts.filter(pin => pin.side === side);
  const others = net.finishes.filter(pin => pin.side !== side);
  if (others.length) return {starts, finishes: others};
  const tracks = [...new Set(starts.map(pin => pin.track))].sort((a, b) => a - b);
  const middle = tracks[tracks.length >> 1];
  return {starts: starts.filter(pin => pin.track < middle), finishes: net.finishes.filter(pin => pin.side === side && pin.track >= middle)};
}

// The key row's entries as one-cell target shapes, for the search's estimate
function finishShapes(grid, finishes) {
  return finishes.map(pin => {
    const ix = grid.gx(pin.entry), iy = grid.gy(pin.entry);
    return {x0: ix, x1: ix, y0: iy, y1: iy, extra: pin.cost};
  });
}

// The most steps a link's route may take: its free course (the cheapest way between its rows over
// the tables alone, with no other line there) and a margin (DETOUR).
// It depends only on the tables and the link's own rows, so a drag far away does not change it.
// (A loop's free course is the cheapest of its ways out by each side and back by another.)
function mostSteps(grid, item, net, forbidden) {
  const before = grid.work;
  let free = null;
  for (const side of item.loop ? sidesOf(item.starts) : [null]) {
    const {starts, finishes} = wayOf(item, net, side);
    const sources = starts.map(pin => ({state: 2 * pin.entry + pin.axis, g: pin.cost, pin}));
    const targets = new Map();
    pinTargets(targets, finishes, pin => pin.cost, false);
    const shapes = finishShapes(grid, finishes);
    const near = nearBox(grid, [...sources.map(s => s.state), ...targets.keys()]);
    let found = searchPath(grid, {sources, targets, forbidden, box: near, shapes, still: true});
    if (!found || underTables(grid, found, item.starts, net.finishes) > 2) {
      const wide = searchPath(grid, {sources, targets, forbidden, box: [grid.gx0, grid.gy0, grid.gx1, grid.gy1], shapes, still: true});
      if (wide && (!found || wide.cost < found.cost)) found = wide;
    }
    if (found && (!free || found.cost < free.cost)) free = found;
  }
  grid.freeWork = (grid.freeWork || 0) + grid.work - before;
  item.hidden = free ? underTables(grid, free, item.starts, net.finishes) : 0;
  if (!free) return Infinity;
  item.free = cellsOf(free.states);
  return free.steps + Math.ceil((DETOUR.least + DETOUR.share * free.steps * PITCH) / PITCH);
}

// The part of the grid a search looks at first: the box of its ends and SEARCH_MARGIN around it
function nearBox(grid, states) {
  let ix0 = Infinity, iy0 = Infinity, ix1 = -Infinity, iy1 = -Infinity;
  for (const k of states) {
    const c = k >> 1, ix = grid.gx(c), iy = grid.gy(c);
    ix0 = Math.min(ix0, ix); ix1 = Math.max(ix1, ix); iy0 = Math.min(iy0, iy); iy1 = Math.max(iy1, iy);
  }
  return [Math.max(grid.gx0, ix0 - SEARCH_MARGIN), Math.max(grid.gy0, iy0 - SEARCH_MARGIN), Math.min(grid.gx1, ix1 + SEARCH_MARGIN), Math.min(grid.gy1, iy1 + SEARCH_MARGIN)];
}

// The cells of a found path under tables, and of its ends' stubs beyond the least any pin of the
// same row has (an end under another table, where a free side of the row could do better)
function underTables(grid, {states, source, target}, starts, finishes) {
  let count = 0;
  for (const k of states) if (grid.inside[k >> 1]) count += 1;
  const least = pins => Math.min(...pins.map(pin => pin.covered));
  if (source.pin) count += source.pin.covered - least(starts);
  if (target.pin) count += target.pin.covered - least(finishes);
  return count;
}

// Other nets' lines within two cells of c, and end marks on it: a junction dot there would sit on
// a crossing or a mark and read as a join that is not there
function crowdAt(grid, c) {
  const {occupied, marks} = grid;
  const ix = grid.gx(c), iy = grid.gy(c);
  let near = 0;
  for (let dy = -2; dy <= 2; ++dy) {
    for (let dx = -2; dx <= 2; ++dx) {
      const d = grid.peek(ix + dx, iy + dy);
      if (d >= 0) near += occupied[2 * d] + occupied[2 * d + 1];
    }
  }
  return COST.crowd * near + COST.mark * marks[c];
}

// Two rows that face each other, their middles less than DIRECT_DY apart, with nothing between
// them: one straight line at their mean height (within 0.6 of both middles, as the rules allow).
// No grid route beats it, and rows on neighbouring tracks would otherwise get a jog. Rows closer
// than a stub get the line too, drawn stub, back, stub along itself (see directPath), so each end
// keeps its level stub and the reader sees one short line, not a loop around both tables.
// (Rows only: a free end has no middle, and its pins on every track already give the search a
// straight way between two ends level with each other. Rows on tops and bottoms the same way, up
// and down.)
function directRoute(grid, item, net) {
  for (const start of item.starts) {
    if (start.slot || start.free) continue;
    for (const finish of net.finishes) {
      if (finish.slot || finish.free || start.axis !== finish.axis || start.s !== -finish.s) continue;
      const axis = start.axis;
      const gap = (finish.border - start.border) * start.s;
      if (gap <= 0 || Math.abs(start.at - finish.at) > DIRECT_DY) continue;
      const y = (start.at + finish.at) / 2;
      const [lo1, hi1] = endBand(grid, start), [lo2, hi2] = endBand(grid, finish);
      if (y < Math.max(lo1, lo2) || y > Math.min(hi1, hi2)) continue;
      const iy = Math.round(y / PITCH);
      const from = Math.min(start.border, finish.border), to = Math.max(start.border, finish.border);
      const between = [];
      for (let g = Math.floor(from / PITCH) + 1; g * PITCH < to; ++g) between.push(axis === 0 ? grid.cell(g, iy) : grid.cell(iy, g));
      // clear: no other net there, no table, nor a border it would run along (the two rows' own
      // borders, which it leaves at a right angle, do not count)
      const {base, occupied} = grid;
      const clear = c => {
        const x = alongOf(grid, c, axis) * PITCH;
        if (occupied[2 * c + axis]) return false;   // (crossing another net's line across is fine)
        return base[2 * c + axis] < COST.touch || (x - from < 0.65 || to - x < 0.65) && base[2 * c + axis] < COST.table;
      };
      if (between.every(clear)) return {start, finish, cells: [], between, direct: true, y, axis};
    }
  }
  return null;
}

// How far up and down an end may move from its row's middle: the rules allow END_BAND, and no
// further than it stays level with the same tables beside it (on its side) as the middle is.
// Past a neighbour's top or bottom the room in front of the end changes, and with it the stub
// the end needs.
// (A row's band is END_BAND or its own; a free end's is its side's band, outline.js. Across the
// side: y for a left or right end, x for a top or bottom one.)
export function endBand(grid, pin) {
  // (the nearest edges on either side of the middle, whatever the order of the tables)
  let below = -Infinity, above = Infinity;
  const at = pin.at;
  for (const box of grid.boxes) {
    const [near, far] = pin.axis === 0 ? [box.left, box.right] : [box.top, box.bottom];
    if (pin.s < 0 ? far > pin.face + 1e-6 : near < pin.face - 1e-6) continue;
    for (const edge of pin.axis === 0 ? [box.top, box.bottom] : [box.left, box.right]) {
      if (edge > at && edge < pin.hi) above = Math.min(above, edge);
      if (edge < at && edge > pin.lo) below = Math.max(below, edge);
    }
  }
  return [below > -Infinity ? below + 0.02 : pin.lo, above < Infinity ? above - 0.02 : pin.hi];
}

// A branch may join a route past the route's first run (that run is drawn level with its own row,
// or upright under or over it), at the corner that ends it, and anywhere after, but not within
// JOIN_FROM of the route's own row: a trunk that starts at a crow's foot reads as a link into
// that row. At a corner the join is a T too: the branch goes on along one of the corner's arms,
// the other arm is the T's stem.
function addJoinable(grid, item, joinable) {
  const {cells, start, finish} = item.route;
  const gx = c => grid.gx(c), gy = c => grid.gy(c);
  const across = c => alongOf(grid, c, 1 - start.axis);
  let first = 0;
  while (first + 1 < cells.length && across(cells[first + 1]) === across(cells[0])) first += 1;
  const stubLength = Math.abs(alongOf(grid, cells[0], start.axis) * PITCH - start.border);
  first = Math.max(first, Math.ceil((JOIN_FROM - stubLength) / PITCH));
  const limitsAt = uprightLimits(grid, cells, start, finish);
  let run = null;
  for (let i = first; i < cells.length; ++i) {
    const c = cells[i];
    if (joinable.has(c)) { run = null; continue; }   // the trunk's own, joined
    // which way the trunk goes on from here, if level (past its last cell: its stub, to the
    // border, along the finish's axis)
    const last = i + 1 === cells.length;
    const ahead = !last ? (gy(cells[i + 1]) === gy(c) ? gx(cells[i + 1]) - gx(c) : 0) : -finish.s;
    joinable.set(c, {item, at: i, limits: limitsAt[i], ahead, axis: last ? finish.axis : 0});
    // straight runs of new joinable cells, with the least share of trunk left after them
    const ix = gx(c), iy = gy(c);
    const way = i > first ? (ix - gx(cells[i - 1])) + 2 * (iy - gy(cells[i - 1])) : 0;
    if (!run || way !== run.way) {
      run = {x0: ix, x1: ix, y0: iy, y1: iy, way: run ? way : 0, extra: 0};
      joinable.runs.push(run);
    } else if (!run.way) run.way = way;
    run.x0 = Math.min(run.x0, ix); run.x1 = Math.max(run.x1, ix);
    run.y0 = Math.min(run.y0, iy); run.y1 = Math.max(run.y1, iy);
    // joining is cheapest at the run's end nearest the key row
    run.extra = COST.join + COST.trunkShare * (cells.length - 1 - i);
    run.ex = ix; run.ey = iy; run.slope = COST.trunkShare;
  }
}

// The stubs that hold a route's runs across them, per cell: its first run across its start's
// stub (upright, for a stub that runs level) is held by that stub, its last run across its
// finish's stub by that one (one run, if the route is a Z), corners included. A branch that
// joins one of these runs is held by the same stubs.
function uprightLimits(grid, cells, start, finish) {
  const limits = new Array(cells.length).fill(null);
  const hold = ([from, to], limit) => { for (let i = from; i <= to; ++i) limits[i] = (limits[i] || []).concat([limit]); };
  const first = runsAcross(grid, cells, start.axis), last = runsAcross(grid, cells, finish.axis);
  if (first.length) hold(first[0], start.limit);
  if (last.length) hold(last[last.length - 1], finish.limit);
  return limits;
}

// The runs of a route across `axis` (upright runs for 0: their cells share a column; level runs
// for 1), as [from, to] indices of its cells
function runsAcross(grid, cells, axis) {
  const runs = [];
  for (let i = 1; i < cells.length; ++i) {
    if (alongOf(grid, cells[i], axis) !== alongOf(grid, cells[i - 1], axis)) continue;
    const last = runs[runs.length - 1];
    if (last && last[1] === i - 1) last[1] = i; else runs.push([i - 1, i]);
  }
  return runs;
}

// The upright runs a net's stubs hold whose column falls short of the stub's length (an entry
// half a pitch short, where the window in front of a row is narrow): the spreading pass moves
// them out to it, toward the next column, so the net claims that column along them. Another net
// that runs upright there shares a state (PathFinder pushes the two apart): two runs pushed
// toward each other could not keep apart in the drawing.
function claimsOf(grid, net) {
  const out = new Set();
  for (const item of net.items) {
    if (!item.route || item.route.direct) continue;
    const {cells, start, finish} = item.route;
    // (a stub along x holds an upright run, which claims its next column; one along y a level
    // run, which claims its next row)
    const hold = ([from, to], limit) => {
      const axis = limit.axis || 0;
      const short = (limit.at - alongOf(grid, cells[from], axis) * PITCH) * limit.s;
      if (short <= 1e-9) return;
      const next = alongOf(grid, cells[from], axis) + limit.s;
      for (let i = from; i <= to; ++i) {
        out.add(axis === 0 ? 2 * grid.cell(next, grid.gy(cells[i])) + 1 : 2 * grid.cell(grid.gx(cells[i]), next));
      }
    };
    const first = runsAcross(grid, cells, start.axis), last = runsAcross(grid, cells, finish.axis);
    if (first.length) hold(first[0], start.limit);
    if (last.length) hold(last[last.length - 1], finish.limit);
  }
  for (const k of net.states) out.delete(k);
  return [...out];
}

// States (cell * 2 + layer) to cells, dropping the repeated cell at a via
export function cellsOf(states) {
  const cells = [];
  for (const k of states) {
    const c = k >> 1;
    if (cells[cells.length - 1] !== c) cells.push(c);
  }
  return cells;
}

// The states a route uses: each cell on the layer it runs along there, both at a bend; the stubs
// (on their axis's layer)
export function statesOf(grid, route) {
  if (route.direct) return route.between.map(c => 2 * c + (route.axis || 0));
  const out = [];
  const {cells, start, finish} = route;
  const startAxis = start.axis || 0, finishAxis = finish.axis || 0;
  for (const c of start.stub) out.push(2 * c + startAxis);
  for (const c of finish.stub) out.push(2 * c + finishAxis);
  for (let i = 0; i < cells.length; ++i) {
    const c = cells[i];
    // (the stubs come in and go out along their axes)
    const levelIn = i === 0 ? startAxis === 0 : grid.gy(cells[i - 1]) === grid.gy(c);
    const levelOut = i === cells.length - 1 ? finishAxis === 0 : grid.gy(cells[i + 1]) === grid.gy(c);
    if (levelIn || levelOut) out.push(2 * c);
    if (!levelIn || !levelOut) out.push(2 * c + 1);
  }
  return out;
}
