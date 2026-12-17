// The routing grid and the pins on it.
//
// Two layers in the reserved-layer model of channel routing: horizontal runs live on layer 0,
// vertical runs on layer 1, a bend is a via between them. Every state (a cell on a layer) has a
// base cost per step; tables are blockages, their borders keep-out zones, and a gap too narrow to
// hold a line away from both walls costs extra on the layer that runs along it. A table is in the
// way by its outline (outline.js): a disc as a disc, so the corners of its box are open room.
//
// The grid is sparse: square tiles of 16 × 16 cells, anchored at the world origin, made when a
// search (or a pin, a mark, a dot) first touches them. A drawing with one table dragged 1500
// units away costs the tiles its searches walk through, not the area of its bounding box, and a
// cell is the same world square whatever the bounds are. Ids: a cell is tile * 256 + its place
// in the tile, a state is cell * 2 + layer. Ids are given in the order tiles are made, which
// depends only on the scene, so the routes do too.

import {SIDES} from './outline.js';

// A table's box (its x, y is its centre)
export const boxOf = t => ({left: t.x - t.width / 2, top: t.y - t.height / 2, right: t.x + t.width / 2, bottom: t.y + t.height / 2});

// Tracks are a third of a row apart: two lines on neighbouring tracks are 0.6 apart and every
// row has two tracks within 0.6 of its middle (the rules allow 0.6), so two lines can end on one
// row at distinct places.
export const PITCH = 0.6;
export const STUB = 2;           // the straight piece at an end, as the rules ask
export const MARK = 1.6;         // the end mark (crow's foot, bars, ring) on the first 1.6 of it
export const MARK_HALF = 0.6;    // ... and 1.2 high
export const TIP = 0.6;          // other lines keep this far past the mark's tip
const MARGIN = 8;                // the grid reaches this far past the outermost table
const TOUCH = 0.25;              // nearer than this to a table a line sits on its border
const HUG_NEAR = 0.65;           // nearer than this it reads as the border
const NEAR = 1;                  // nearer than this it still runs along the border
const CLEAR = 1.25;              // where there is room, a line keeps this far from tables
export const NARROW = 2;         // a gap narrower than this holds no line 1 away from both walls
export const END_BAND = 0.58;    // an end lies at most this far from its row's middle (the rules: 0.6)
const HOOK_ROWS = Math.floor((MARK + TIP) / PITCH);   // rows beside a mark that its own net keeps off

const TILE_BITS = 4;
const TILE = 1 << TILE_BITS;          // cells along a tile's side
const TILE_CELLS = TILE * TILE;
const LOW = TILE - 1;
const FIRST_TILES = 64;               // tiles the arrays hold at first (they double when full)

// Costs, in steps of one pitch of length
// Thrown by a search that runs past the grid's deadline (options.deadline of the router): the
// routing is given up
export const LATE = {};

export const COST = {
  step: 1,
  bend: 6,          // a via: one bend is worth 3.6 units of length
  cross: 12,        // crossing another net (always at a right angle): 7 units of length, two
                    // bends; a reader takes a crossing more easily than a long way round, and
                    // the detour bound (nets.js) caps what a crossing can buy
  hug: 3,           // a step beside a table's border
  near: 1.5,        // a step a little farther than that, still along the border
  clear: 0.3,       // a step a little nearer a table than CLEAR
  touch: 8,         // a step on a table's border
  narrow: 3,        // a step along a gap too narrow to keep off both walls (a third border)
  table: 40,        // a step inside a table (hidden): dearer than three crossings a unit
  rim: 80,          // ... and more within a pitch of its outline: a small node (a disc one or two
                    // cells across) is all rim, and a line across one reads as a link into it.
                    // Going round costs less (four bends and the border); a line under a wide
                    // table pays the rim only where it goes in and comes out
  couple: 0.3,      // a step beside another net on the next track: a little, the drawing spreads
                    // neighbours apart, and lines that share a corridor cross less
  mark: 25,         // a step through another row's end mark: it reads as part of the mark
  dot: 4,           // a step within two cells of another net's junction dot
  dotNear: 12,      // ... within one cell (0.6): a crossing there reads as one more branch
  dotOn: 40,        // ... on the dot's own cell: a line through a dot is a join that isn't there
  markClash: 100,   // an end whose mark would lie on a neighbour table: worth a long way round
  markPin: 4,       // per cell of an end's mark that lies on another row's mark
  slot: 1,          // the second track of a row: a little off its middle
  join: 2,          // a branch joining its net's trunk
  trunkShare: 0.8,  // ... and per step of the trunk it then runs along (Prim-Dijkstra)
  crowd: 3,         // a junction next to another net's line, per state of it within 2 cells
  history: 1,       // added to a state's history each iteration it stays shared
  present: 1,       // the first price of sharing a state; doubles every iteration
};

/**
 * A grid that keeps its arrays between scenes (a router instance owns one). `reset(boxes)`
 * starts a scene: no tiles, bounds round the tables.
 */
export function createGrid() {
  const grid = {
    capacity: 0, tiles: 0, generation: 0,
    cost: COST, present: COST.present, work: 0,
    // (what the shapes that are not boxes are like whatever their size: see outline.js)
    profiles: new Map(),
    reset, cell, peek, across, gx, gy, x, y, inBounds,
  };
  let index = new Map();   // world tile (tx, ty) -> tile id
  grow(FIRST_TILES);
  return grid;

  // All arrays, at `capacity` tiles. Search scratch lives here too (see maze.js): one grid, one
  // search at a time.
  function grow(capacity) {
    const old = grid.capacity ? grid : null;
    const cells = capacity * TILE_CELLS, states = 2 * cells;
    const make = (Type, size, name, value) => {
      const array = new Type(size);
      if (value !== undefined) array.fill(value);
      if (old) array.set(old[name]);
      grid[name] = array;
    };
    // per tile: its world tile coordinates, and its neighbour tiles (west, east, north, south; -1 not yet made)
    make(Int32Array, capacity, 'tileX');
    make(Int32Array, capacity, 'tileY');
    make(Int32Array, capacity * 4, 'next', -1);
    // per state: base cost, how many nets use it, how many claim it (an upright run the spreading
    // pass will move toward it, see nets.js), its history, a surcharge (to untangle a pair), and a
    // discount toward a net's route before a drag (hysteresis)
    make(Float32Array, states, 'base');
    make(Uint8Array, states, 'occupied');
    make(Uint8Array, states, 'claim');
    make(Float32Array, states, 'history');
    make(Float32Array, states, 'surcharge');
    make(Float32Array, states, 'prior');
    // per cell: inside a table; how many end marks of chosen ends cover it and whose row they are
    // (-1 none, -2 more than one row); what other nets' junction dots near it cost
    make(Uint8Array, cells, 'inside');
    make(Uint8Array, cells, 'marks');
    make(Int32Array, cells, 'markRow', -1);
    make(Float32Array, cells, 'dots');
    // the search's scratch (maze.js): a fresh stamp marks what a search has touched, so nothing
    // needs clearing between searches
    make(Float64Array, states, 'g');
    make(Float64Array, states, 'h');
    make(Int32Array, states, 'steps');
    make(Int32Array, states, 'left');
    // (which source a state was reached from: a node with no named end has a pin on every track of
    // its sides, hundreds on a large one)
    make(Int32Array, states, 'origin');
    make(Int32Array, states, 'parent');
    make(Uint32Array, states, 'seen');
    make(Uint32Array, states, 'closed');
    make(Int32Array, states, 'target');
    make(Uint32Array, states, 'targetSeen');
    make(Uint32Array, states, 'own');
    make(Uint32Array, cells, 'forbidden');
    if (!old) grid.stamp = 0;
    grid.capacity = capacity;
    grid.generation += 1;   // (a search holding the old arrays must look them up again)
  }

  // A scene: the tables' outlines (outline.js)
  function reset(outlines) {
    const boxes = outlines.map(o => o.box);
    grid.outlines = outlines;
    grid.boxes = boxes;
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const b of boxes) {
      left = Math.min(left, b.left); top = Math.min(top, b.top);
      right = Math.max(right, b.right); bottom = Math.max(bottom, b.bottom);
    }
    // the bounds: the tables and MARGIN round them, in world cells
    grid.gx0 = Math.floor((left - MARGIN) / PITCH);
    grid.gy0 = Math.floor((top - MARGIN) / PITCH);
    grid.gx1 = Math.ceil((right + MARGIN) / PITCH);
    grid.gy1 = Math.ceil((bottom + MARGIN) / PITCH);
    grid.next.fill(-1, 0, grid.tiles * 4);
    grid.tiles = 0;
    index = new Map();
    grid.present = COST.present;
    grid.work = 0;
    grid.searches = 0;
  }

  function inBounds(ix, iy) {
    return ix >= grid.gx0 && ix <= grid.gx1 && iy >= grid.gy0 && iy <= grid.gy1;
  }

  // The tile at world tile (tx, ty), made if it is not there yet
  function tile(tx, ty) {
    const key = tx * 0x100000 + ty;
    let t = index.get(key);
    if (t !== undefined) return t;
    // (making a tile takes time too: a routing past its deadline stops here as in a search; the
    // next routing resets the grid)
    if (performance.now() > grid.deadline) throw LATE;
    if (grid.tiles === grid.capacity) grow(grid.capacity * 2);
    t = grid.tiles++;
    index.set(key, t);
    grid.tileX[t] = tx; grid.tileY[t] = ty;
    // its neighbours that are already there, both ways
    const link = (dx, dy, mine, theirs) => {
      const n = index.get((tx + dx) * 0x100000 + ty + dy);
      if (n === undefined) return;
      grid.next[t * 4 + mine] = n;
      grid.next[n * 4 + theirs] = t;
    };
    link(-1, 0, 0, 1); link(1, 0, 1, 0); link(0, -1, 2, 3); link(0, 1, 3, 2);
    fill(t);
    return t;
  }

  /** The cell at world cell (ix, iy), its tile made if need be */
  function cell(ix, iy) {
    return (tile(ix >> TILE_BITS, iy >> TILE_BITS) << (2 * TILE_BITS)) | ((iy & LOW) << TILE_BITS) | (ix & LOW);
  }

  /** The cell at world cell (ix, iy), or -1 if its tile was never made (open ground, no lines) */
  function peek(ix, iy) {
    const t = index.get((ix >> TILE_BITS) * 0x100000 + (iy >> TILE_BITS));
    return t === undefined ? -1 : (t << (2 * TILE_BITS)) | ((iy & LOW) << TILE_BITS) | (ix & LOW);
  }

  /** The next cell from c the way `dir` (0 west, 1 east, 2 north, 3 south); made if `make` */
  function across(c, dir, make) {
    const lx = c & LOW, ly = (c >> TILE_BITS) & LOW;
    switch (dir) {
      case 0: if (lx > 0) return c - 1; break;
      case 1: if (lx < LOW) return c + 1; break;
      case 2: if (ly > 0) return c - TILE; break;
      default: if (ly < LOW) return c + TILE;
    }
    const t = c >> (2 * TILE_BITS);
    let n = grid.next[t * 4 + dir];
    if (n < 0) {
      if (!make) return -1;
      n = tile(grid.tileX[t] + (dir === 0 ? -1 : dir === 1 ? 1 : 0), grid.tileY[t] + (dir === 2 ? -1 : dir === 3 ? 1 : 0));
    }
    const nx = dir === 0 ? LOW : dir === 1 ? 0 : lx, ny = dir === 2 ? LOW : dir === 3 ? 0 : ly;
    return (n << (2 * TILE_BITS)) | (ny << TILE_BITS) | nx;
  }

  function gx(c) { return (grid.tileX[c >> (2 * TILE_BITS)] << TILE_BITS) + (c & LOW); }
  function gy(c) { return (grid.tileY[c >> (2 * TILE_BITS)] << TILE_BITS) + ((c >> TILE_BITS) & LOW); }
  function x(c) { return gx(c) * PITCH; }
  function y(c) { return gy(c) * PITCH; }

  // A new tile's prices: open ground, then the tables near it, then the narrow gaps
  function fill(t) {
    const c0 = t * TILE_CELLS;
    const {base, inside, occupied, claim, history, surcharge, prior, marks, markRow, dots} = grid;
    base.fill(COST.step, 2 * c0, 2 * (c0 + TILE_CELLS));
    occupied.fill(0, 2 * c0, 2 * (c0 + TILE_CELLS));
    claim.fill(0, 2 * c0, 2 * (c0 + TILE_CELLS));
    history.fill(0, 2 * c0, 2 * (c0 + TILE_CELLS));
    surcharge.fill(0, 2 * c0, 2 * (c0 + TILE_CELLS));
    prior.fill(0, 2 * c0, 2 * (c0 + TILE_CELLS));
    inside.fill(0, c0, c0 + TILE_CELLS);
    marks.fill(0, c0, c0 + TILE_CELLS);
    markRow.fill(-1, c0, c0 + TILE_CELLS);
    dots.fill(0, c0, c0 + TILE_CELLS);
    const ix0 = grid.tileX[t] << TILE_BITS, iy0 = grid.tileY[t] << TILE_BITS;
    const ix1 = ix0 + LOW, iy1 = iy0 + LOW;
    const reach = Math.max(CLEAR, NARROW) + 0.01;
    const near = grid.outlines.filter(({box: b}) => b.right > ix0 * PITCH - reach && b.left < ix1 * PITCH + reach && b.bottom > iy0 * PITCH - reach && b.top < iy1 * PITCH + reach);
    if (!near.length) return;
    // tables: under one dear, its border dear, the room round it a little dearer (the distance
    // from its outline: beside a disc's curve as beside a box's side)
    for (const o of near) {
      const b = o.box;
      const jx0 = Math.max(ix0, Math.ceil((b.left - CLEAR) / PITCH)), jx1 = Math.min(ix1, Math.floor((b.right + CLEAR) / PITCH));
      const jy0 = Math.max(iy0, Math.ceil((b.top - CLEAR) / PITCH)), jy1 = Math.min(iy1, Math.floor((b.bottom + CLEAR) / PITCH));
      for (let iy = jy0; iy <= jy1; ++iy) {
        const cy = iy * PITCH;
        for (let ix = jx0; ix <= jx1; ++ix) {
          const cx = ix * PITCH;
          const c = c0 + ((iy - iy0) << TILE_BITS) + (ix - ix0);
          const d = o.distance(cx, cy);
          const isInside = d < 0;
          if (isInside) inside[c] = 1;
          const cost = isInside ? COST.table + (d > -PITCH ? COST.rim : 0) : d < TOUCH ? COST.touch : d < HUG_NEAR ? COST.step + COST.hug : d < NEAR ? COST.step + COST.near : d < CLEAR ? COST.step + COST.clear : COST.step;
          if (cost > base[2 * c]) base[2 * c] = base[2 * c + 1] = cost;
        }
      }
    }
    // Narrow gaps: a vertical run between two tables less than NARROW apart side by side reads as
    // a third border wherever it sits in the gap (the spreading pass centres it, but cannot widen
    // the gap); the same for a horizontal run between a table above and one below. Only the layer
    // that runs along the gap pays: crossing a narrow gap is fine. (A gap is decided by the two
    // tables round it, both within NARROW of its cells, so the tables near the tile decide it.)
    for (let iy = iy0; iy <= iy1; ++iy) {
      narrowGaps(near, iy * PITCH, 'y', ix0, ix1, ix => 2 * (c0 + ((iy - iy0) << TILE_BITS) + (ix - ix0)) + 1);
    }
    for (let ix = ix0; ix <= ix1; ++ix) {
      narrowGaps(near, ix * PITCH, 'x', iy0, iy1, iy => 2 * (c0 + ((iy - iy0) << TILE_BITS) + (ix - ix0)));
    }
  }

  // Along one line of cells (a row when `axis` is 'y', at y = u; a column when 'x'): the free
  // intervals between the tables the line passes through (where it crosses their outlines);
  // cells j0..j1 in one narrower than NARROW pay COST.narrow on the layer that runs along the
  // gap (stateOf(j))
  function narrowGaps(outlines, u, axis, j0, j1, stateOf) {
    const spans = [];
    for (const o of outlines) {
      const span = o.span(axis === 'y' ? 0 : 1, u);
      if (span) spans.push(span);
    }
    if (spans.length < 2) return;
    spans.sort((p, q) => p[0] - q[0]);
    let end = spans[0][1];
    for (let k = 1; k < spans.length; ++k) {
      const [lo, hi] = spans[k];
      const gap = lo - end;
      if (gap > 0 && gap < NARROW) {
        for (let j = Math.max(j0, Math.floor(end / PITCH)); j <= j1 && j * PITCH < lo; ++j) {
          const v = j * PITCH;
          if (v <= end) continue;
          grid.base[stateOf(j)] += COST.narrow;
        }
      }
      end = Math.max(end, hi);
    }
  }
}

/** The least straight piece at an end with `room` free in front of it (the rules) */
export function leastStub(room) {
  if (room >= 2 * STUB + 0.2) return STUB;
  return Math.max(0.3, Math.min(STUB, MARK, room / 2 - 0.1));
}

/**
 * How far a line along `axis` (0 level, 1 upright) from `along` on it, at `cross` across, can go
 * out the way `s` (-1 or 1) before it meets a table (as the bench measured it)
 */
export function roomAt(outlines, along, cross, axis, s) {
  let free = Infinity;
  for (const o of outlines) {
    const span = o.span(axis, cross);
    if (!span) continue;
    if (s < 0 && span[1] <= along + 1e-6) free = Math.min(free, along - span[1]);
    if (s > 0 && span[0] >= along - 1e-6) free = Math.min(free, span[0] - along);
  }
  return free;
}

/**
 * The pins of an end on one side of its table: where a line may end there. A row (a named end)
 * has two, one on each of the two tracks within 0.6 of its middle (slot 0 the nearer); a free end
 * (`end.free`: where on the outline is the router's to choose) has one on every track across the
 * side's band (outline.js), so the lines that end at one side can be spread along it as along a
 * row. A pin knows its border (where its track meets the outline), its stub (the cells from the
 * border to the entry, where the route may first turn; the mark is drawn there), the cells its
 * mark covers, the cells beside its stub that its own line never goes back into, and what
 * leaving this way costs by itself.
 *
 * A side is level (left and right: its stubs run along x, on layer 0) or upright (top and
 * bottom: along y, on layer 1), and everything here is measured along the stub (`along`) and
 * across it (the track). The stubs of a side all reach out to one line, the least stub past the
 * side's face (the outline's farthest point that way): where the outline curves away from the
 * face, as a disc's does, the stub is longer by the gap, and the line still meets the outline
 * straight.
 */
export function pinsOf(grid, outline, end, side, rowSide) {
  // (cells are made here, and making one may grow the grid's arrays: they are looked up after)
  const {axis, s} = SIDES[side];
  const box = outline.box;
  const face = axis === 0 ? (s < 0 ? box.left : box.right) : (s < 0 ? box.top : box.bottom);
  const crossLo = axis === 0 ? grid.gy0 : grid.gx0, crossHi = axis === 0 ? grid.gy1 : grid.gx1;
  const alongLo = axis === 0 ? grid.gx0 : grid.gy0, alongHi = axis === 0 ? grid.gx1 : grid.gy1;
  const cellAt = (along, cross) => axis === 0 ? grid.cell(along, cross) : grid.cell(cross, along);
  // Where on the side: a row's middle and its band (the rules allow END_BAND), or for a free end
  // the side's band, a track per pin
  let place, lo, hi, middle, tracks;
  if (end.free) {
    [lo, hi, middle] = outline.band(side);
    tracks = [];
    for (let t = Math.ceil(lo / PITCH - 1e-9); t * PITCH <= hi + 1e-9; ++t) tracks.push(t);
    if (!tracks.length) tracks.push(Math.round(middle / PITCH));
  } else {
    place = axis === 0 ? end.y : end.x;
    const band = end.band >= 0 ? end.band : END_BAND;
    // (a row's band stays on the part of its side that faces the side's way: a line that left
    // past it would leave a curve aslant, or a box's corner, or miss the node. A row placed past
    // that part keeps its place.)
    const [least, most] = outline.facing(side);
    lo = Math.min(place, Math.max(place - band, least));
    hi = Math.max(place, Math.min(place + band, most));
    const t0 = Math.round(place / PITCH);
    tracks = [t0, place / PITCH >= t0 ? t0 + 1 : t0 - 1];
  }
  // The stub: as short as the rules allow (2 where two stubs fit facing each other, else the mark
  // or half the gap); the spreading pass moves the turn further out where there is room. A free
  // side's stubs are as short as the least room in front of any of its tracks asks
  const room = end.free ? Math.min(...tracks.map(t => roomAt(grid.outlines, face, t * PITCH, axis, s))) : roomAt(grid.outlines, face, place, axis, s);
  const least = leastStub(room);
  // The first cell past the face
  const firstFace = s > 0 ? Math.floor(face / PITCH + 1e-9) + 1 : Math.ceil(face / PITCH - 1e-9) - 1;
  // The entry, where the route may first turn: the first column (or row) at most half a pitch
  // short of the stub. The grid only decides where lines go and in what order; the spreading pass
  // puts every run at its exact place, and it moves the turn out to the stub's length (`limit`).
  // Without the half pitch, a Z between two rows whose stubs leave a window narrower than a pitch
  // would find no column in the window, and hook. The column the turn moves toward is claimed
  // (nets.js), so no other net's run is placed there to be squeezed. Unless that column is in the
  // neighbour table and the one before it is still in the gap.
  const out = g => (g * PITCH - face) * s;
  let entryAt = s > 0 ? Math.ceil((face + least - PITCH / 2) / PITCH - 1e-9) : Math.floor((face - least + PITCH / 2) / PITCH + 1e-9);
  entryAt = s > 0 ? Math.max(entryAt, firstFace) : Math.min(entryAt, firstFace);
  if (out(entryAt) >= room - 0.05 && out(entryAt - s) > 0.25) entryAt -= s;
  const limit = {s, at: face + s * least, axis};
  // the mark: would it lie on a table that is not its own?
  const own = box;
  const clashAt = (border, at) => {
    const mark = axis === 0
      ? {left: Math.min(border, border + s * MARK), right: Math.max(border, border + s * MARK), top: at - MARK_HALF, bottom: at + MARK_HALF}
      : {left: at - MARK_HALF, right: at + MARK_HALF, top: Math.min(border, border + s * MARK), bottom: Math.max(border, border + s * MARK)};
    return grid.outlines.some(o => {
      const b = o.box;
      if (Math.abs(b.left - own.left) < 1e-9 && Math.abs(b.top - own.top) < 1e-9 && Math.abs(b.right - own.right) < 1e-9) return false;
      const reach = o.hull(0, mark.top + 0.05, mark.bottom - 0.05);
      return reach && reach[0] < mark.right - 0.05 && reach[1] > mark.left + 0.05;
    });
  };
  // where a track meets the outline on this side (the face, where it misses the outline)
  const borderAt = at => {
    const span = outline.span(axis, at);
    return span ? (s < 0 ? span[0] : span[1]) : face;
  };
  const rowClash = end.free ? null : clashAt(borderAt(place), place);
  return tracks.map((t, i) => {
    const slot = end.free ? 0 : i;
    const lane = Math.max(crossLo, Math.min(crossHi, t));
    const at = end.free ? Math.min(Math.max(t * PITCH, lo), hi) : place;
    const border = borderAt(lane * PITCH);
    const firstAt = s > 0 ? Math.floor(border / PITCH + 1e-9) + 1 : Math.ceil(border / PITCH - 1e-9) - 1;
    const outOf = g => (g * PITCH - border) * s;
    // An end under another table (one dropped onto its own) leaves straight on, out from under
    // it: there is no better way out of a table a reader cannot see through, and the search then
    // starts in the open (a search that must pay to get under a table first looks everywhere
    // else, all of the drawing, before it pays)
    let entryG = entryAt;
    const under = g => grid.inside[cellAt(g, lane)];
    while (under(entryG) && entryG + s >= alongLo && entryG + s <= alongHi) entryG += s;
    const stub = [];
    for (let g = firstAt; s > 0 ? g < entryG : g > entryG; g += s) stub.push(cellAt(g, lane));
    const entry = cellAt(entryG, lane);
    // the cells of the mark: its track and the next ones, from the border to a little past its
    // tip (a line that passes right at the tip reads as touching it)
    const markCells = [];
    for (let g = firstAt; outOf(g) <= MARK + TIP; g += s) {
      for (let c2 = Math.max(crossLo, lane - 1); c2 <= Math.min(crossHi, lane + 1); ++c2) markCells.push(cellAt(g, c2));
    }
    // The mark's own room: the cells nearer the border than the entry, on the tracks within MARK +
    // TIP of its own. The net's lines never run there: a line that passes in front of its own
    // mark and turns back into it is a hook (a U from the tip, an S after a ring), and a trunk
    // there runs through a member's mark.
    const inner = [];
    for (let g = firstAt; (g - entryG) * s < 0; g += s) {
      for (let c2 = Math.max(crossLo, lane - HOOK_ROWS); c2 <= Math.min(crossHi, lane + HOOK_ROWS); ++c2) inner.push(cellAt(g, c2));
    }
    // what leaving this way costs by itself: the stub's cells (a stub under a neighbour table is
    // dear), the entry, a mark on a table, the second track of a row; for a free end how far its
    // track is from its side's middle, as much a pitch as a row's second track (a line meets a
    // disc best where it is level with the middle, and that is where one line alone will end)
    const base = grid.base;
    const clash = end.free ? clashAt(border, at) : rowClash;
    const off = end.free ? Math.abs(t * PITCH - middle) / PITCH : slot;
    let cost = Math.max(0, base[2 * entry + axis] - COST.step) + off * COST.slot + (clash ? COST.markClash : 0);
    for (const c of stub) cost += base[2 * c + axis] - COST.step;
    const covered = stub.filter(c => grid.inside[c]).length;   // stub cells under a table
    return {
      side, axis, s, face, border, at, lo, hi, middle: end.free ? middle : place, band: end.band, free: !!end.free, outline,
      least, limit, room, lane, track: t, slot, rowSide, entry, stub, markCells, inner, cost, covered
    };
  });
}

/** What leaving or arriving by a pin costs now: its own cost, sharing its stub, other rows' marks */
export function pinCost(grid, pin) {
  const {occupied, history, present, marks, markRow, base} = grid;
  let cost = pin.cost;
  for (const c of pin.stub) {
    const k = 2 * c + pin.axis;
    if (occupied[k]) cost += (base[k] + history[k]) * present * occupied[k];
  }
  let onMarks = 0;
  for (const c of pin.markCells) {
    const m = marks[c];
    if (m) onMarks += m - (markRow[c] === pin.rowSide ? 1 : 0);
  }
  return cost + COST.markPin * onMarks;
}

/**
 * Where a pin's line meets the outline when its end lies `at` across: where a line along the
 * pin's axis there crosses it (the border at the pin's own track where it misses it)
 */
export function borderOf(pin, at) {
  const span = pin.outline.span(pin.axis, at);
  return span ? (pin.s < 0 ? span[0] : span[1]) : pin.border;
}

/** A cell's place along an axis (0: its x, 1: its y), in grid steps */
export const alongOf = (grid, c, axis) => (axis === 0 ? grid.gx(c) : grid.gy(c));
