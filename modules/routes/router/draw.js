// From grid routes to drawn lines. Each net's routes are cut into runs (straight pieces); runs of
// one net that lie on each other are one run (the trunk), so the trunk is drawn as one line. Every
// run gets a coordinate (a horizontal run its y, a vertical run its x), the stubs' fixed by their
// rows, the others free; wire spreading then moves the free ones (spread.js). A corner is where
// two runs meet; where a branch joins a trunk the corner is sharp, a T with a dot, as junctions
// are drawn in circuit schematics. Last, the corners are rounded: small quarter circles.
import {PITCH, MARK, MARK_HALF, TIP, borderOf, alongOf} from './grid.js';
import {endBand} from './nets.js';
import {spread} from './spread.js';

export const RADIUS = 0.6;     // the radius of a corner where there is room
const END_PLACE = 0.5;         // two ends on one side of a row, this far either side of its middle
const FREE_STEP = 1.2;         // ends on a side of a node with no rows, this far apart at most

/**
 * Draws the nets' grid routes. Returns {routes: {[link.id]: SVG-like path}, junctions: [{x, y}],
 * lines: {[link.id]: [[x, y], [x, y, r], ..., [x, y]]} (the corners, each with the radius it is
 * rounded by; the two ends without), radius}.
 * What the drawing could not keep (a line nearer than the rules to another, to a junction dot or
 * past a mark's tip) goes into `faults`: [{net, states}], the net that should move and the grid
 * states its line takes there (index.js routes it again).
 */
export function draw(grid, nets, faults = []) {
  const routes = {}, lines = {};
  const ends = endPlaces(grid, nets);
  const vars = [], runs = [], bounds = [], drawn = [], marks = [], endMarks = [], junctionAt = [];
  for (const net of nets) {
    const pieces = [];
    for (const item of net.items) {
      if (!item.route) continue;
      const {start, finish} = item.route;
      if (item.route.direct) {
        const points = directPoints(item.route);
        lines[item.link.id] = points;
        routes[item.link.id] = pathOf(points.map(([x, y]) => ({x, y})), () => 0);
        const y = item.route.y;
        marks.push(markBox(start, y, net.id), markBox(finish, y, net.id));
        continue;
      }
      const {cells} = item.route;
      // the route as world grid points, the borders at their (fractional) columns, or rows for an
      // end on a top or a bottom
      const points = [endPoint(start)];
      for (const c of cells) points.push({ix: grid.gx(c), iy: grid.gy(c)});
      points.push(endPoint(finish));
      // its runs: maximal straight pieces
      const own = [];
      let from = 0;
      for (let i = 1; i < points.length; ++i) {
        const axis = points[i].iy === points[i - 1].iy ? 0 : 1;
        const last = i === points.length - 1;
        const nextAxis = last ? -1 : (points[i + 1].iy === points[i].iy ? 0 : 1);
        if (nextAxis !== axis) {
          const p = points[from], q = points[i];
          own.push({item, axis, line: axis === 0 ? p.iy : p.ix, lo: axis === 0 ? Math.min(p.ix, q.ix) : Math.min(p.iy, q.iy), hi: axis === 0 ? Math.max(p.ix, q.ix) : Math.max(p.iy, q.iy), pins: []});
          from = i;
        }
      }
      own[0].pins.push(start);
      own[own.length - 1].pins.push(finish);
      pieces.push(...own);
      drawn.push({item, net, runs: own});
      endMarks.push({pin: start, run: own[0], net: net.id}, {pin: finish, run: own[own.length - 1], net: net.id});
    }
    // runs of the net on one line that overlap are one run (one variable)
    const byLine = new Map();
    for (const p of pieces) {
      const key = p.axis + ':' + p.line;
      if (!byLine.has(key)) byLine.set(key, []);
      byLine.get(key).push(p);
    }
    net.lines = new Map();
    net.drawn = new Map();
    for (const [key, list] of byLine) {
      list.sort((p, q) => p.lo - q.lo);
      let group = null;
      const groups = [];
      for (const p of list) {
        if (!group || p.lo > group.hi + 1e-9) { group = {lo: p.lo, hi: p.hi, pieces: []}; groups.push(group); }
        group.hi = Math.max(group.hi, p.hi);
        group.pieces.push(p);
      }
      net.lines.set(key, groups);
      for (const g of groups) {
        const {axis, line} = g.pieces[0];
        const pins = g.pieces.flatMap(p => p.pins);
        const at = line * PITCH;
        let u = at;
        g.v = vars.length;
        if (pins.length) {
          // a stub's run lies on its row: at the end's place, or on the track if the run joins
          // two different ends (a straight route from row to row: the track is within 0.6 of both).
          // It may move within the row's band (the rules allow 0.6 off the middle), held home by a
          // firm spring: off the middle only where a neighbour pushes it
          const places = new Set(pins.map(pin => ends(pin)));
          u = places.size === 1 ? [...places][0] : at;
          let lo = Math.max(...pins.map(pin => endBand(grid, pin)[0])), hi = Math.min(...pins.map(pin => endBand(grid, pin)[1]));
          if (lo > hi) lo = hi = u;
          bounds.push({v: g.v, lo, hi});
        }
        // (a net kept through a drag keeps its runs where they were drawn, held by a firm spring)
        const id = key + ':' + g.lo + ':' + g.hi;
        const was = net.kept ? net.kept.get(id) : undefined;
        if (was !== undefined) u = was;
        vars.push({axis, u, home: u, end: pins.length > 0, ends: pins.map(pin => pin.outline), held: was !== undefined, net: net.id, line, from: g.lo, to: g.hi, id});
        for (const p of g.pieces) p.v = g.v;
      }
    }
    // where branches join: the runs through the junction's cell
    for (const j of net.junctions) {
      const ix = grid.gx(j.cell), iy = grid.gy(j.cell);
      const h = varAt(net, 0, iy, ix), v = varAt(net, 1, ix, iy);
      if (h >= 0 && v >= 0) junctionAt.push({h, v, net: net.id});
    }
  }

  // corners: where consecutive runs of a route meet; the stub ends at the borders
  for (const d of drawn) {
    const {start, finish} = d.item.route;
    const corners = [endCorner(d.runs[0].v, start)];
    for (let i = 0; i + 1 < d.runs.length; ++i) {
      const a = d.runs[i], b = d.runs[i + 1];
      corners.push(a.axis === 0 ? {h: a.v, v: b.v} : {h: b.v, v: a.v});
    }
    corners.push(endCorner(d.runs[d.runs.length - 1].v, finish));
    d.corners = corners;
    // each run with the corners before and after it (spreading tells a Z step from a U turn)
    for (let i = 0; i < d.runs.length; ++i) {
      runs.push({v: d.runs[i].v, a: corners[i], b: corners[i + 1], before: corners[i - 1] || null, after: corners[i + 2] || null});
    }
    // the stubs keep the length the rules ask
    if (d.runs.length > 1) {
      bounds.push(stubBound(d.runs[1].v, start));
      bounds.push(stubBound(d.runs[d.runs.length - 2].v, finish));
    }
  }

  const boxes = grid.outlines.map(o => ({...o.box, net: -1, push: 1.2, outline: o}));
  // (an end is where its line meets the outline, wherever the spreading pass moved it across the
  // side: on a box's side that is the side, on a disc it follows the curve)
  const position = node => {
    const x = node.v >= 0 ? vars[node.v].u : node.x, y = node.h >= 0 ? vars[node.h].u : node.y;
    if (!node.pin) return {x, y};
    const along = borderOf(node.pin, node.pin.axis === 0 ? y : x);
    return node.pin.axis === 0 ? {x: along, y} : {x, y: along};
  };
  // (the marks move with their stubs)
  const markBoxes = () => endMarks.map(({pin, run, net}) => markBox(pin, vars[run.v].u, net));
  const missed = spread(vars, runs, bounds, () => boxes.concat(marks, markBoxes()), junctionAt);
  for (const v of vars) nets[v.net].drawn.set(v.id, v.u);
  for (const m of missed) faults.push(...faultsOf(grid, m));

  // the paths: corners shared by routes of one net get one radius, the smallest any wants, so the
  // trunk is one line; junctions are sharp
  const sharp = new Set(junctionAt.map(j => j.h + ',' + j.v));
  const radiusAt = new Map();
  for (const d of drawn) {
    d.points = d.corners.map(position);
    // (a stub keeps its least length past the side's face: where the outline curves away from the
    // face, the end's first run is that much longer)
    const {start, finish} = d.item.route;
    const reach = (pin, p) => pin.least + Math.abs(pin.face - (pin.axis === 0 ? p.x : p.y));
    const radii = wantedRadii(d.points, reach(start, d.points[0]), reach(finish, d.points[d.points.length - 1]));
    for (let k = 1; k < d.corners.length - 1; ++k) {
      const key = d.corners[k].h + ',' + d.corners[k].v;
      const r = sharp.has(key) ? 0 : radii[k - 1];
      radiusAt.set(key, Math.min(radiusAt.has(key) ? radiusAt.get(key) : Infinity, r));
    }
  }
  for (const d of drawn) {
    const radius = k => radiusAt.get(d.corners[k].h + ',' + d.corners[k].v);
    routes[d.item.link.id] = pathOf(d.points, radius);
    lines[d.item.link.id] = d.points.map((p, k) => k === 0 || k === d.points.length - 1 ? [p.x, p.y] : [p.x, p.y, radius(k)]);
  }
  // (with the links of the net that meets there: the dot is drawn as they are)
  const junctions = junctionAt.map(j => ({...position(j), links: nets[j.net].items.map(item => item.link.id)}));
  return {routes, junctions, lines, radius: RADIUS};
}

// The var of a net's run on `line` (a row index for horizontal runs, a column for vertical)
// that covers `at`, or -1
function varAt(net, axis, line, at) {
  const groups = net.lines.get(axis + ':' + line);
  if (!groups) return -1;
  for (const g of groups) if (at >= g.lo - 1e-9 && at <= g.hi + 1e-9) return g.v;
  return -1;
}

// (the run after a stub keeps the stub's least length out from the side's face)
function stubBound(v, pin) {
  return pin.s > 0 ? {v, lo: pin.limit.at, hi: Infinity} : {v, lo: -Infinity, hi: pin.limit.at};
}

// An end of a route as a grid point (the border at its fractional column, or row), and as the
// corner where its stub's run starts: fixed along the stub's axis, the run's var across
function endPoint(pin) {
  return pin.axis === 0 ? {ix: pin.border / PITCH, iy: pin.lane} : {ix: pin.lane, iy: pin.border / PITCH};
}
function endCorner(v, pin) {
  return pin.axis === 0 ? {h: v, v: -1, x: pin.border, y: 0, pin} : {h: -1, v, x: 0, y: pin.border, pin};
}

// Where each end is drawn first: on its row's middle, or, where the routes use both tracks of one
// side of a row (two nets end there), 0.5 above and below it, so that their marks hardly overlap.
// The ends on one side are stacked by where their lines turn, as metro maps order the lines at a
// station: the lines that turn up on top, the one that turns nearest the table uppermost; then
// the level ones; then the lines that turn down, the one that turns farthest out uppermost. Lines
// stacked so never cross beside the row, whichever tracks the grid gave them.
// The ends on a side of a node with no rows (free ends) are spread the same way about the middle
// of the side's band, FREE_STEP apart, or less where the band is narrower: one end alone is
// level with the middle of a disc. On a top or a bottom, left and right take the place of up and
// down.
function endPlaces(grid, nets) {
  const used = new Map();
  for (const net of nets) {
    for (const item of net.items) {
      if (!item.route || item.route.direct) continue;
      const {cells, start, finish} = item.route;
      for (const [pin, path] of [[start, cells], [finish, cells.slice().reverse()]]) {
        if (!used.has(pin.rowSide)) used.set(pin.rowSide, {y: pin.middle, room: pin.hi - pin.lo, free: pin.free, ends: new Map()});
        const ends = used.get(pin.rowSide).ends;
        if (ends.has(pin.track)) continue;
        // the first turn: which way across (-1 up, 0 straight on, 1 down) and how far out
        const across = c => alongOf(grid, c, 1 - pin.axis);
        let i = 1;
        while (i < path.length && across(path[i]) === across(path[0])) i += 1;
        const way = i < path.length ? Math.sign(across(path[i]) - across(path[0])) : 0;
        const out = Math.abs(alongOf(grid, path[i - 1], pin.axis) * PITCH - pin.border);
        ends.set(pin.track, {track: pin.track, way, out});
      }
    }
  }
  const places = new Map();
  for (const [rowSide, {y, room, free, ends}] of used) {
    const sorted = [...ends.values()].sort((a, b) =>
      a.way - b.way || (a.way < 0 ? a.out - b.out : a.way > 0 ? b.out - a.out : 0) || a.track - b.track);
    const k = sorted.length;
    const step = k < 2 ? 0 : free ? Math.min(FREE_STEP, room / (k - 1)) : 2 * END_PLACE / (k - 1);
    places.set(rowSide, new Map(sorted.map((end, i) => [end.track, y + (i - (k - 1) / 2) * step])));
  }
  return pin => places.get(pin.rowSide).get(pin.track);
}

// An end's mark as an obstacle: other nets' runs keep off it, and an upright run keeps TIP off
// its tip (a line that passes right at the tip reads as touching it)
// (`y`: where the end is across its side, its x on a top or a bottom)
function markBox(pin, y, net) {
  const x1 = pin.border + pin.s * MARK;
  if (pin.axis === 1) return {left: y - MARK_HALF, right: y + MARK_HALF, top: Math.min(pin.border, x1), bottom: Math.max(pin.border, x1), net, push: 0.6, keep: [0.3, TIP]};
  return {left: Math.min(pin.border, x1), right: Math.max(pin.border, x1), top: y - MARK_HALF, bottom: y + MARK_HALF, net, push: 0.6, keep: [TIP, 0.3]};
}

// A limit the spreading pass could not keep, as the net that should move and the grid states its
// run takes where it fails: both runs of two that came too near, the other net's run beside a
// junction dot, the run past a mark's tip
function faultsOf(grid, {kind, v, w, dot, at}) {
  const statesNear = (run, [lo, hi]) => {
    const layer = run.axis === 0 ? 0 : 1, out = [];
    const from = Math.max(run.from, Math.floor(lo / PITCH) - 1), to = Math.min(run.to, Math.ceil(hi / PITCH) + 1);
    for (let i = Math.ceil(from - 1e-9); i <= to + 1e-9; ++i) {
      const c = run.axis === 0 ? grid.peek(i, run.line) : grid.peek(run.line, i);
      if (c >= 0) out.push(2 * c + layer);
    }
    return out;
  };
  const fault = run => ({kind, net: run.net, states: statesNear(run, at), at: run.axis === 0 ? [at[0], run.u] : [run.u, at[0]]});
  if (kind === 'wall') return [fault(v)];
  if (kind === 'dot') return [fault(dot === v ? w : v)];
  return [fault(v), fault(w)];
}

// A direct route: one level line. Rows closer than a stub: on to a stub's length (under the far
// table), back to a stub's length before the far end (under the near table), and on to the end,
// all along one line, so that both the first and the last run are a stub long.
function directPoints(route) {
  const {start, finish, y} = route;
  const a = start.border, b = finish.border, s = start.s;
  const need = Math.max(start.least, finish.least);
  const points = (b - a) * s >= need ? [[a, y], [b, y]] : [[a, y], [a + s * start.least, y, 0], [b - s * finish.least, y, 0], [b, y]];
  // (between a top and a bottom: the same, upright)
  return route.axis === 1 ? points.map(([u, v, ...r]) => [v, u, ...r]) : points;
}

/**
 * The radius each corner would like: as big as RADIUS, never more than half a run, never eating
 * into the stubs (`firstLeast`, `lastLeast`: how long the first and last runs must stay straight).
 * corners: [{x, y}] from border to border. Returns radii for corners 1 .. n-2.
 */
export function wantedRadii(corners, firstLeast, lastLeast) {
  const n = corners.length;
  const radii = [];
  for (let k = 1; k < n - 1; ++k) {
    const a = corners[k - 1], b = corners[k], c = corners[k + 1];
    const lenIn = Math.hypot(b.x - a.x, b.y - a.y), lenOut = Math.hypot(c.x - b.x, c.y - b.y);
    const roomIn = k === 1 ? lenIn - firstLeast : lenIn / 2;
    const roomOut = k === n - 2 ? lenOut - lastLeast : lenOut / 2;
    radii.push(Math.max(0, Math.min(RADIUS, roomIn, roomOut)));
  }
  return radii;
}

// A quarter circle drawn as three quadratic pieces of 30° each: closer to a circle than one
// piece, so two lines that share a corner draw the same curve and never touch at a shallow angle
const ARC_PIECES = 3;
const ARC_STEP = Math.PI / 2 / ARC_PIECES;
const ARC_CONTROL = 1 / Math.cos(ARC_STEP / 2);

/**
 * Straight runs joined by quarter circles. Corners are right angles. radius(k): the radius at
 * corner k (1 .. n-2).
 */
export function pathOf(corners, radius) {
  const path = [['M', corners[0].x, corners[0].y]];
  const n = corners.length;
  for (let k = 1; k < n - 1; ++k) {
    const a = corners[k - 1], b = corners[k], c = corners[k + 1];
    const lenIn = Math.hypot(b.x - a.x, b.y - a.y), lenOut = Math.hypot(c.x - b.x, c.y - b.y);
    if (lenIn < 1e-9 || lenOut < 1e-9) continue;
    const r = radius(k);
    const inX = (b.x - a.x) / lenIn, inY = (b.y - a.y) / lenIn;
    const outX = (c.x - b.x) / lenOut, outY = (c.y - b.y) / lenOut;
    path.push(['L', b.x - inX * r, b.y - inY * r]);
    if (r <= 0) continue;
    // the circle's centre, and its points at angle t: from (b - r in) at t = 0 to (b + r out) at 90°
    const cx = b.x - inX * r + outX * r, cy = b.y - inY * r + outY * r;
    const at = (t, scale) => [cx + scale * r * (-outX * Math.cos(t) + inX * Math.sin(t)), cy + scale * r * (-outY * Math.cos(t) + inY * Math.sin(t))];
    for (let i = 0; i < ARC_PIECES; ++i) {
      path.push(['Q', ...at((i + 0.5) * ARC_STEP, ARC_CONTROL), ...at((i + 1) * ARC_STEP, 1)]);
    }
  }
  path.push(['L', corners[n - 1].x, corners[n - 1].y]);
  return path;
}
