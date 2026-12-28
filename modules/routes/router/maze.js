// The maze router: A* over the two-layer grid (Lee's wave expansion steered toward the target, as
// Hadlock's and Soukup's routers speed Lee up). A state is cell * 2 + layer; layer 0 runs left
// and right, layer 1 up and down, and a via between the layers at one cell is a bend.
import {LATE} from './grid.js';

// A search longer than this many cells (36 units) is long, and one longer than FAR (90 units)
// very long (see `estimate`)
const LONG = 60;
const FAR = 150;
// What a step under a table costs on the free course: more than any way round
const STILL_INSIDE = 1000;
const TILE_BITS = 4, TILE = 16, LOW = 15;   // (as in grid.js)
// How many states are expanded between looks at the clock (a routing may have a deadline),
// counted over all searches: most searches are smaller than this
const CLOCK = 255;
let ticks = 0;

/**
 * The cheapest path from any source to any target.
 * sources: [{state, g, pin}]: pins' entries, on the layer of the pin's axis (a route leaves its
 *   end the way its stub runs, level from a side, upright from the top or the bottom, and
 *   outward: away from its table, `pin.s`)
 * targets: Map state -> {extra, rest, limits, ahead, axis, ...}: what arriving there costs on top,
 *   how many steps the line still runs after it (along the trunk, when the target is a place to
 *   join), and the stubs that hold the run across the line it ends on there (pins' `limit`s),
 *   and the way the line goes on from there along the target's layer (`axis`, 0 by default:
 *   +1 or -1 along it; a line arriving on that layer the other way would turn back over itself)
 * forbidden: cells no step may enter (the net's own stubs and the room beside its marks)
 * own: states of the net's tree so far (a branch may cross them or join at a target, not run along)
 * box: [ix0, iy0, ix1, iy1], world cells: the part of the grid to search (a maze router's
 *   bounding box), within the grid's bounds
 * shapes: [{x0, y0, x1, y1, extra, ex, ey, slope}]: boxes of world cells that hold all the
 *   targets (a trunk is a few straight runs, a pin one cell): the least extra of the targets in
 *   each, at cell (ex, ey), growing by slope per cell away from it
 * most, ends: the detour bound. The line may take at most `most` steps in all; `ends` are the
 *   cells it must reach in the end (the key row's entries), so a state from which even the
 *   straight way to the nearest of them is too long is not followed
 * rows: the line's own two rows (their ids); it may pass its own rows' marks
 * still: price only what does not move (tables, borders, end pins), as if no other line were
 *   there: the line's free course
 * Returns {states, source, target, cost, steps} or null.
 */
export function searchPath(grid, options) {
  // A search that makes tiles may make the grid's arrays grow; it then starts again on the new
  // ones (the tiles it made stay made, so this happens a few times a drawing at most)
  for (;;) {
    try {
      return search(grid, options);
    } catch (error) {
      if (error !== GROWN) throw error;
    }
  }
}
const GROWN = {};

function search(grid, {sources, targets, forbidden = [], own = [], box, shapes, most = Infinity, ends = [], rows = [-1, -1], still = false}) {
  const COST = grid.cost, present = grid.present;
  const {base, inside, occupied, claim, history, surcharge, prior, marks, markRow, dots, tileX, tileY} = grid;
  const {g, h, steps, left, origin, parent, seen, closed, target, targetSeen} = grid;
  const ownSeen = grid.own, forbiddenSeen = grid.forbidden;
  // across a tile's edge: the next tile, made if it is not there yet
  const edge = (c, dir) => {
    const generation = grid.generation;
    const next = grid.across(c, dir, true);
    if (grid.generation !== generation) throw GROWN;
    return next;
  };
  const stamp = ++grid.stamp;
  const heap = grid.heap || (grid.heap = new Heap());
  const [rowA, rowB] = rows;
  heap.clear();
  for (const c of forbidden) forbiddenSeen[c] = stamp;
  for (const k of own) ownSeen[k] = stamp;
  const [bx0, by0, bx1, by1] = box;
  const bounded = most < Infinity && ends.length > 0;
  const ixOf = c => (tileX[c >> 8] << TILE_BITS) + (c & LOW);
  const iyOf = c => (tileY[c >> 8] << TILE_BITS) + ((c >> TILE_BITS) & LOW);

  const targetList = [];
  for (const [k, info] of targets) {
    target[k] = targetList.length;
    targetSeen[k] = stamp;
    targetList.push(info);
  }
  // A lower bound of the cost left: to the nearest target shape, one step per cell, one bend if
  // the layer the state is on cannot reach the shape (a level run cannot change rows), and the
  // least extra there. Slightly inflated so that among equal paths the one nearer its end is
  // taken first.
  const count = shapes.length;
  const bound = (layer, ix, iy) => {
    let least = Infinity;
    for (let i = 0; i < count; ++i) {
      const t = shapes[i];
      // the nearest cell of the shape, and what joining there costs (on a trunk it grows with
      // the length of trunk left to the key row)
      const px = ix < t.x0 ? t.x0 : ix > t.x1 ? t.x1 : ix, py = iy < t.y0 ? t.y0 : iy > t.y1 ? t.y1 : iy;
      const dx = ix > px ? ix - px : px - ix, dy = iy > py ? iy - py : py - iy;
      const extra = t.extra + (t.slope ? t.slope * (Math.abs(px - t.ex) + Math.abs(py - t.ey)) : 0);
      const value = COST.step * (dx + dy) + ((layer === 0 ? dy : dx) > 0 ? COST.bend : 0) + extra;
      if (value < least) least = value;
    }
    return least;
  };
  // The fewest steps from a state to the nearest end: the line goes on to the key row whichever
  // target it reaches, so no route through this state is shorter than the steps so far plus this
  const toEnd = (ix, iy) => {
    let least = Infinity;
    for (const e of ends) least = Math.min(least, Math.abs(ix - e.ix) + Math.abs(iy - e.iy));
    return least;
  };
  // On a long search every staircase through the empty rectangle between the ends costs the
  // same, and where the line enters the crowd at its far end it pays for crossings and bends
  // that the bound does not see: an exact search visits every state within that extra cost of
  // the end, which is all of the rectangle. So the bound is inflated a little on long searches
  // (weighted A*, Pohl 1970: the route may cost a little more than the least), and much more on
  // very long ones (a table dragged far away), but there only further than FAR from the end: near
  // it, where the line meets the others, the prices still decide.
  const span = Math.min(...sources.map(source => bound(source.state & 1, ixOf(source.state >> 1), iyOf(source.state >> 1))));
  const weight = span > LONG ? 1 + Math.min(0.5, (span - LONG) / 400) : 1.0001;
  const farWeight = span > FAR ? 1 + Math.min(2, (span - FAR) / 100) : 1;
  const estimate = (layer, ix, iy) => {
    const b = bound(layer, ix, iy);
    return weight * b + (b > FAR ? (farWeight - 1) * (b - FAR) : 0);
  };

  sources.forEach((source, i) => {
    const k = source.state;
    // the first cell is used like every other: another net there is a short, or a crossing
    // (the pin's own cost already holds the cell's base cost)
    const start = source.g + stepCost(k, k >> 1, 0) - base[k];
    if (seen[k] === stamp && g[k] <= start) return;
    if (seen[k] !== stamp) {
      const ix = ixOf(k >> 1), iy = iyOf(k >> 1);
      h[k] = estimate(k & 1, ix, iy);
      left[k] = bounded ? toEnd(ix, iy) : 0;
    }
    seen[k] = stamp;
    g[k] = start;
    steps[k] = 0;
    origin[k] = i;
    parent[k] = -1;
    heap.push(start + h[k], k);
  });

  let best = Infinity, bestState = -1, pops = 0;
  while (heap.size) {
    const f = heap.topKey();
    const k = heap.pop();
    pops += 1;
    if ((++ticks & CLOCK) === 0 && performance.now() > grid.deadline) throw LATE;
    if (f >= best) break;
    const layer = k & 1;
    const c = k >> 1;
    const gk = g[k];
    if (f > gk + h[k] + 1e-6) continue;  // a stale entry
    // A state is expanded once. The inflated estimate is not consistent, so a cheaper way to a
    // state may turn up after it was expanded; expanding it again could repeat the whole search
    // behind it, many times over (a table dragged far away: millions of steps), and weighted A*
    // keeps its bound without it (Likhachev, Gordon, Thrun, ARA*, NIPS 2003)
    if (closed[k] === stamp) continue;
    if (targetSeen[k] === stamp) {
      const reached = targetList[target[k]];
      // (a place to join from which the line would run too far along the trunk is no target, nor
      // is an end whose upright run two stubs hold with no room between them, nor a target the
      // line would reach going one way and leave going back the other, over itself)
      if (steps[k] + (reached.rest || 0) <= most && hasRoom(k, reached) && !turnsBack(k, reached)) {
        const total = gk + reached.extra;
        if (total < best) { best = total; bestState = k; }
      } else {
        g[k] = Infinity;   // another way here may do: from another source, or with a bend more
      }
      continue;  // a route ends where it reaches its target
    }
    closed[k] = stamp;
    const ix = ixOf(c), iy = iyOf(c);
    // Two steps along the layer, then the via
    const lx = c & LOW, ly = (c >> TILE_BITS) & LOW;
    for (let m = 0; m < 3; ++m) {
      let c2, k2, cost, ix2 = ix, iy2 = iy;
      if (m < 2) {
        // (the next cell in the tile, or across the tile's edge: made if it is not there yet)
        if (layer === 0) {
          ix2 = m === 0 ? ix - 1 : ix + 1;
          if (ix2 < bx0 || ix2 > bx1) continue;
          c2 = m === 0 ? (lx > 0 ? c - 1 : edge(c, 0)) : (lx < LOW ? c + 1 : edge(c, 1));
        } else {
          iy2 = m === 0 ? iy - 1 : iy + 1;
          if (iy2 < by0 || iy2 > by1) continue;
          c2 = m === 0 ? (ly > 0 ? c - TILE : edge(c, 2)) : (ly < LOW ? c + TILE : edge(c, 3));
        }
        if (forbiddenSeen[c2] === stamp) continue;
        // a line leaves its end outward: not back over its stub into its own table
        if (parent[k] === -1 && layer === sources[origin[k]].pin.axis && (m === 0 ? -1 : 1) === -sources[origin[k]].pin.s) continue;
        k2 = 2 * c2 + layer;
        if (ownSeen[k2] === stamp && targetSeen[k2] !== stamp) continue;  // along its own tree
        cost = stepCost(k2, c2, layer);
      } else {
        c2 = c;
        k2 = k ^ 1;
        if (ownSeen[k2] === stamp && targetSeen[k2] !== stamp) continue;
        // a via: a bend, and the cell is now used on both layers
        cost = still ? COST.bend : COST.bend + (COST.step + history[k2]) * (1 + present * (occupied[k2] + claim[k2])) - COST.step + surcharge[k2];
      }
      // (the first bend keeps the source: the first run across the stub is the one its stub holds)
      const from = m < 2 || (origin[k] >= 0 && layer === sources[origin[k]].pin.axis) ? origin[k] : -1;
      const next = gk + cost;
      const length = steps[k] + (m < 2 ? 1 : 0);
      if (seen[k2] === stamp) {
        if (next >= g[k2] || closed[k2] === stamp) continue;
      } else {
        seen[k2] = stamp;
        h[k2] = estimate(k2 & 1, ix2, iy2);
        left[k2] = bounded ? toEnd(ix2, iy2) : 0;
      }
      if (length + left[k2] > most) continue;   // too long a way round, whatever comes next
      g[k2] = next;
      steps[k2] = length;
      origin[k2] = from;
      parent[k2] = k;
      heap.push(next + h[k2], k2);
    }
  }

  grid.work += pops;   // how much searching was done (what the tools report; nothing depends on it)
  grid.searches = (grid.searches || 0) + 1;
  if (bestState < 0) return null;
  const states = [];
  for (let k = bestState; k !== -1; k = parent[k]) states.push(k);
  states.reverse();
  const source = sources.find(src => src.state === states[0]);
  return {states, source, target: targetList[target[bestState]], cost: best, steps: steps[bestState], pops};

  // Does the path reach a target on the target's layer, moving against the way the line goes on
  // from there (`ahead`: toward the border at an end, along the trunk at a place to join)? On a
  // path of no steps the line moves the way its first stub runs: two ends under one pile of
  // tables may both leave onto the same cell.
  function turnsBack(k, reached) {
    const axis = reached.axis || 0;
    if (!reached.ahead || (k & 1) !== axis) return false;
    const p = parent[k];
    const c = k >> 1, q = p >> 1;
    const moving = p < 0 ? sources[origin[k]].pin.s : q === c ? 0 : axis === 0 ? ixOf(c) - ixOf(q) : iyOf(c) - iyOf(q);
    return moving === -reached.ahead;
  }

  // Two stubs that hold one run from either side (a Z between two rows that face each other, or
  // a branch into a trunk's run) must leave room for it: a path still on its first two runs ends
  // on the run its source's stub holds. (A stub along x holds an upright run's x, one along y a
  // level run's y: only limits along one axis hold one run.)
  function hasRoom(k, reached) {
    if (!reached.limits || !reached.limits.length || origin[k] < 0) return true;
    const lo = [-Infinity, -Infinity], hi = [Infinity, Infinity];
    for (const limit of [sources[origin[k]].pin.limit, ...reached.limits]) {
      if (!limit) continue;
      const axis = limit.axis || 0;
      if (limit.s > 0) lo[axis] = Math.max(lo[axis], limit.at); else hi[axis] = Math.min(hi[axis], limit.at);
    }
    return lo[0] <= hi[0] + 1e-9 && lo[1] <= hi[1] + 1e-9;
  }

  // The cost of a step along `layer` into cell c (state k): the state's own cost and its history,
  // multiplied by how many other nets already use it (PathFinder), plus crossings, plus crosstalk
  // with lines on the next tracks, plus other rows' end marks and other nets' junction dots near
  // it, plus a surcharge while a pair that crossed twice is untangled, less a discount on the
  // way the net went before a drag
  function stepCost(k, c, layer) {
    // (the free course goes round a table wherever it can: under one only when its row is)
    if (still) return inside[c] ? STILL_INSIDE : base[k];
    let cost = (base[k] + history[k]) * (1 + present * (occupied[k] + claim[k]));
    cost += COST.cross * (occupied[k ^ 1] + (ownSeen[k ^ 1] === stamp ? 1 : 0));
    // (the next tracks: tiles not made yet hold no line)
    let a, b;
    if (layer === 0) {
      const ly = (c >> TILE_BITS) & LOW;
      a = ly > 0 ? c - TILE : grid.across(c, 2, false);
      b = ly < LOW ? c + TILE : grid.across(c, 3, false);
    } else {
      const lx = c & LOW;
      a = lx > 0 ? c - 1 : grid.across(c, 0, false);
      b = lx < LOW ? c + 1 : grid.across(c, 1, false);
    }
    if (a >= 0) cost += COST.couple * occupied[2 * a + layer];
    if (b >= 0) cost += COST.couple * occupied[2 * b + layer];
    // (the marks of the line's own rows are its own: it leaves and arrives through them)
    if (marks[c] && !(markRow[c] >= 0 && ((markRow[c] >> 2) === rowA || (markRow[c] >> 2) === rowB))) cost += COST.mark * marks[c];
    cost += dots[c];
    return cost + surcharge[k] - prior[k];
  }
}

// A binary heap of (key, value) with the smallest key on top
class Heap {
  constructor() {
    this.keys = new Float64Array(1024);
    this.values = new Int32Array(1024);
    this.size = 0;
  }
  clear() { this.size = 0; }
  topKey() { return this.keys[0]; }
  push(key, value) {
    if (this.size === this.keys.length) {
      const keys = new Float64Array(this.size * 2), values = new Int32Array(this.size * 2);
      keys.set(this.keys); values.set(this.values);
      this.keys = keys; this.values = values;
    }
    let i = this.size++;
    const {keys, values} = this;
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (keys[up] <= key) break;
      keys[i] = keys[up]; values[i] = values[up];
      i = up;
    }
    keys[i] = key; values[i] = value;
  }
  pop() {
    const {keys, values} = this;
    const top = values[0];
    const last = --this.size;
    if (last > 0) {
      const key = keys[last], value = values[last];
      let i = 0;
      for (;;) {
        let child = 2 * i + 1;
        if (child >= last) break;
        if (child + 1 < last && keys[child + 1] < keys[child]) child += 1;
        if (keys[child] >= key) break;
        keys[i] = keys[child]; values[i] = values[child];
        i = child;
      }
      keys[i] = key; values[i] = value;
    }
    return top;
  }
}
