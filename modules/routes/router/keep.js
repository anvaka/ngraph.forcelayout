// Routing while a table is dragged: what the last result knew is kept where the drag can not
// have changed it.
//
// Every result carries a memo (not enumerable, so JSON leaves it out): each table's outline, and per
// net the grid route of each link, its free course, its junctions and where each of its runs was
// drawn, all in world grid coordinates (the grid is anchored at the world origin, so a cell means
// the same square in every call). Given the last result as `previous`:
//   - the tables whose outline changed (moved, resized, reshaped, added, removed) mark a dirty region: their
//     old and their new box, and REACH around them (as far as a table changes the prices of the
//     grid: its clearance, its narrow gaps, the marks of its rows);
//   - a net none of whose rows is on a changed table, whose routes and free courses do not touch
//     the dirty region, and whose ends still leave where they did, is kept as it was: put back on
//     the grid and never rerouted (a fixed net), its runs held where they were drawn;
//   - every other net is routed again, and each search prices the states of the net's previous
//     route a little lower (hysteresis): where nothing forces a change, a line stays put.
// A dirty net that can only get through by sharing a fixed net's state makes that net dirty too
// (index.js), so the cascade goes as far as the drag pushes and no further.
import {PITCH, MARK, TIP} from './grid.js';
import {stamp, statesOf} from './nets.js';

const REACH = Math.max(2, MARK + TIP) + PITCH;   // how far a table changes the grid around it

/** What the next call needs to keep what this one found (`outlines`: per table id, outline.js) */
export function memoOf(grid, nets, outlines) {
  const xy = c => [grid.gx(c), grid.gy(c)];
  const pin = p => ({side: p.side, track: p.track, axis: p.axis, entry: xy(p.entry)});
  return {
    boxes: new Map([...outlines].map(([id, o]) => [id, {...o.box, kind: o.kind, radius: o.radius}])),
    nets: new Map(nets.map(net => [net.key, {
      items: net.items.map(item => ({
        id: item.link.id,
        route: item.route && {
          start: pin(item.route.start), finish: pin(item.route.finish), cells: item.route.cells.map(xy),
          direct: item.route.direct ? {y: item.route.y, axis: item.route.axis, between: item.route.between.map(xy)} : null,
        },
        free: item.free ? item.free.map(xy) : null,
        most: item.most,
        hidden: item.hidden,
      })),
      junctions: net.junctions.map(j => ({item: net.items.indexOf(j.item), index: j.index, trunk: net.items.indexOf(j.trunk), at: j.at, cell: xy(j.cell)})),
      drawn: net.drawn || new Map(),
    }])),
  };
}

/**
 * Puts the nets the drag did not touch back on the grid as they were (stamped). Returns the set
 * of nets to route; each of those knows the states of its previous route (`before`).
 */
export function keep(grid, nets, outlines, memo) {
  const cellOf = ([gx, gy]) => grid.cell(gx, gy);
  // the dirty region: the old and new boxes of every table that changed
  const changed = new Set(), regions = [];
  const grow = b => ({left: b.left - REACH, top: b.top - REACH, right: b.right + REACH, bottom: b.bottom + REACH});
  for (const [id, o] of outlines) {
    const now = o.box, then = memo.boxes.get(id);
    if (then && ['left', 'top', 'right', 'bottom'].every(k => Math.abs(now[k] - then[k]) < 1e-9) && then.kind === o.kind && then.radius === o.radius) continue;
    changed.add(id);
    regions.push(grow(now));
    if (then) regions.push(grow(then));
  }
  for (const [id, then] of memo.boxes) if (!outlines.has(id)) { changed.add(id); regions.push(grow(then)); }
  const dirty = ([gx, gy]) => {
    const x = gx * PITCH, y = gy * PITCH;
    return regions.some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
  };
  const samePin = (pins, m) => {
    const p = pins.find(pin => pin.side === m.side && pin.track === m.track);
    return p && grid.gx(p.entry) === m.entry[0] && grid.gy(p.entry) === m.entry[1] ? p : null;
  };

  const movable = new Set();
  for (const net of nets) {
    const old = memo.nets.get(net.key);
    // (the states of its previous route, for the hysteresis, if it has to move)
    if (old) {
      net.before = [];
      for (const m of old.items) {
        if (!m.route) continue;
        const r = m.route;
        net.before.push(...(r.direct
          ? statesOf(grid, {direct: true, axis: r.direct.axis, between: r.direct.between.map(cellOf)})
          : statesOf(grid, {cells: r.cells.map(cellOf), start: {stub: [], axis: r.start.axis}, finish: {stub: [], axis: r.finish.axis}})));
      }
    }
    const fits = old && old.items.length === net.items.length && net.items.every((item, i) => {
      const m = old.items[i];
      if (m.id !== item.link.id || !m.route) return false;
      if (changed.has(item.link.from.table) || changed.has(item.link.to.table)) return false;
      const r = m.route;
      if (!samePin(item.starts, r.start) || !samePin(net.finishes, r.finish)) return false;
      const cells = r.direct ? r.direct.between : r.cells;
      return !cells.some(dirty) && !(m.free || []).some(dirty);
    });
    if (!fits) { movable.add(net); continue; }
    // kept as it was
    net.items.forEach((item, i) => {
      const m = old.items[i], r = m.route;
      const start = samePin(item.starts, r.start), finish = samePin(net.finishes, r.finish);
      item.route = r.direct
        ? {start, finish, cells: [], between: r.direct.between.map(cellOf), direct: true, y: r.direct.y, axis: r.direct.axis}
        : {start, finish, cells: r.cells.map(cellOf)};
      item.free = m.free ? m.free.map(cellOf) : undefined;
      item.most = m.most;
      item.hidden = m.hidden;
    });
    net.junctions = old.junctions.map(j => ({item: net.items[j.item], index: j.index, trunk: net.items[j.trunk], at: j.at, cell: cellOf(j.cell)}));
    net.kept = old.drawn;   // (its runs are drawn where they were: draw.js)
    const own = new Set();
    for (const item of net.items) for (const k of statesOf(grid, item.route)) own.add(k);
    stamp(grid, net, own);
  }
  return movable;
}
