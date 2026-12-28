// Patterns first: an experiment (the router's `patterns` option, routeLinks' too).
//
// Most links of a drawing laid out by forces need no search: their nodes see each other along a
// level or upright line, or around one corner (an L) or two (a Z), with room around every other
// node. Chip routers try such shapes before their maze search (pattern routing: Kastner,
// Bozorgzadeh and Sarrafzadeh, 2002). A try is a look into a grid of the nodes, so it costs about
// the same for every link whatever the size of the graph; only the links no shape fits are left
// to the search.
//
// Lines found apart from each other may lie on one track: links that leave a node by the same
// side, or come into one. The nudging after (as libavoid nudges: Wybrow, Marriott and Stuckey,
// 2009) orders the lines on each track by where they leave it, so they do not cross there, and
// spreads them across it. Lines into one node on one track stay one line (a trunk, as the
// search makes them), with a dot where each joins it. Tracks the search alone made are left as
// it made them.
//
// Coordinates are the router's: y down, a table's x and y its middle.

const ROOM = 0.3;       // how far a pattern keeps off the other nodes (half the grid's pitch)
const GAP = 0.4;        // the least the lines on one track are spread apart, where there is room,
const GAP_SHARE = 0.22; // or this share of the typical node's shorter side, if that is more
const SIDE_USE = 0.8;   // how much of a node's side the lines that end on it may spread over
const CORNER_SHARE = 0.1; // an end keeps this share of a node's shorter side off its corners,
const HEAD_SHARE = 0.6;   // and a line that turns ends in a piece this long, so an arrow head fits
// Where between two nodes a Z turns: from the middle of the gap out
const Z_PLACES = [0.5, 0.375, 0.625, 0.25, 0.75, 0.125, 0.875];
const E = 1e-6;

/**
 * The links with free ends at both nodes (no row, no side named) that a pattern fits:
 * {tables (id → table), lines (link id → points from middle to middle), rest (the links left),
 * near (the tables the search needs for the rest: see nearTables)}.
 */
export function findPatterns(scene) {
  const tables = new Map();
  for (const t of scene.tables || []) {
    if (!t || t.id === undefined || ![t.x, t.y, t.width, t.height].every(Number.isFinite) || !(t.width > 0) || !(t.height > 0)) continue;
    tables.set(t.id, t);
  }
  const index = indexOf([...tables.values()]);
  const lines = new Map(), rest = [];
  for (const link of scene.links || []) {
    const a = link && link.from && tables.get(link.from.table), b = link && link.to && tables.get(link.to.table);
    const free = a && b && a !== b && isFree(link.from) && isFree(link.to);
    const points = free ? patternOf(a, b, index) : null;
    if (points) lines.set(link.id, points);
    else rest.push(link);
  }
  const shorter = [...tables.values()].map(t => Math.min(t.width, t.height)).sort((p, q) => p - q);
  const gap = Math.max(GAP, GAP_SHARE * (shorter[shorter.length >> 1] || 0));
  return {tables, lines, rest, index, gap, near: links => nearTables(links, tables, index)};
}

// The tables a search for `links` needs: those along the link's two Ls, CORRIDOR cells of the
// grid to each side, where its way around what blocks them is. So the search's work grows with
// the link's length, not with the graph, nor with the box a long slanting link spans. (A table
// farther off is not in its way.)
const CORRIDOR = 2;
function nearTables(links, tables, index) {
  const near = new Set();
  const take = (x0, y0, x1, y1) => {
    const i0 = Math.floor(Math.min(x0, x1) / index.cell) - CORRIDOR, i1 = Math.floor(Math.max(x0, x1) / index.cell) + CORRIDOR;
    const j0 = Math.floor(Math.min(y0, y1) / index.cell) - CORRIDOR, j1 = Math.floor(Math.max(y0, y1) / index.cell) + CORRIDOR;
    for (let i = i0; i <= i1; ++i) {
      for (let j = j0; j <= j1; ++j) {
        const list = index.cells.get(index.key(i, j));
        if (list) for (const t of list) near.add(t);
      }
    }
  };
  for (const link of links) {
    const a = link && link.from && tables.get(link.from.table), b = link && link.to && tables.get(link.to.table);
    if (!a || !b) continue;
    take(a.x, a.y, b.x, a.y); take(b.x, a.y, b.x, b.y);
    take(a.x, a.y, a.x, b.y); take(a.x, b.y, b.x, b.y);
  }
  return [...near];
}

function isFree(end) {
  return end.row === undefined && end.side === undefined && end.sides === undefined;
}

// The first shape that fits between a and b: a straight line where they face each other (in the
// middle of where they do, or slid along it past a node in the way), else an L (leaving by the long
// way first), else a Z through the gap between them. A shape that ends at a node's corner or has a
// last piece too short for an arrow head is taken only where no other fits
function patternOf(a, b, index) {
  const ax0 = a.x - a.width / 2, ax1 = a.x + a.width / 2, ay0 = a.y - a.height / 2, ay1 = a.y + a.height / 2;
  const bx0 = b.x - b.width / 2, bx1 = b.x + b.width / 2, by0 = b.y - b.height / 2, by1 = b.y + b.height / 2;
  const top = Math.max(ay0, by0), bottom = Math.min(ay1, by1);
  const left = Math.max(ax0, bx0), right = Math.min(ax1, bx1);
  // (nodes on top of each other: no line between them is drawn well)
  if (bottom > top && right > left) return null;
  const side = Math.min(a.width, a.height, b.width, b.height);
  const room = CORNER_SHARE * side, head = HEAD_SHARE * side;
  const good = [], poor = [];
  const add = (points, fine) => (fine ? good : poor).push(points);
  if (bottom > top) {
    const fine = bottom - top >= 2 * room, lo = fine ? top + room : top, hi = fine ? bottom - room : bottom;
    for (const t of Z_PLACES) add([[a.x, lo + (hi - lo) * t], [b.x, lo + (hi - lo) * t]], fine);
  } else if (right > left) {
    const fine = right - left >= 2 * room, lo = fine ? left + room : left, hi = fine ? right - room : right;
    for (const t of Z_PLACES) add([[lo + (hi - lo) * t, a.y], [lo + (hi - lo) * t, b.y]], fine);
  }
  // How long the pieces at the ends are, outside the nodes: below 0 a turn would be under a node
  const dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y);
  const level = dx >= dy;
  const ls = [
    [[[a.x, a.y], [b.x, a.y], [b.x, b.y]], Math.min(dx - a.width / 2, dy - b.height / 2)],
    [[[a.x, a.y], [a.x, b.y], [b.x, b.y]], Math.min(dy - a.height / 2, dx - b.width / 2)]
  ];
  for (const [points, ends] of level ? ls : ls.reverse()) if (ends > 0) add(points, ends >= head);
  const gx0 = a.x < b.x ? ax1 : bx1, gx1 = a.x < b.x ? bx0 : ax0;
  const gy0 = a.y < b.y ? ay1 : by1, gy1 = a.y < b.y ? by0 : ay0;
  const zs = [
    [gx1 - gx0, t => {
      const x = gx0 + (gx1 - gx0) * t;
      return [[a.x, a.y], [x, a.y], [x, b.y], [b.x, b.y]];
    }],
    [gy1 - gy0, t => {
      const y = gy0 + (gy1 - gy0) * t;
      return [[a.x, a.y], [a.x, y], [b.x, y], [b.x, b.y]];
    }]
  ];
  for (const [wide, at] of level ? zs : zs.reverse()) {
    if (wide > 0) for (const t of Z_PLACES) add(at(t), Math.min(t, 1 - t) * wide >= head);
  }
  const fits = points => clear(points, index, a, b);
  return good.find(fits) || poor.find(fits) || null;
}

// The nodes in a grid of square cells about two nodes wide: a look along a line sees only the
// nodes near it
function indexOf(tables) {
  let sum = 0;
  for (const t of tables) sum += Math.max(t.width, t.height);
  const cell = Math.max(1e-3, 2 * (tables.length ? sum / tables.length : 1) + 2 * ROOM);
  const cells = new Map();
  const key = (i, j) => i + ',' + j;
  for (const t of tables) {
    const i0 = Math.floor((t.x - t.width / 2 - ROOM) / cell), i1 = Math.floor((t.x + t.width / 2 + ROOM) / cell);
    const j0 = Math.floor((t.y - t.height / 2 - ROOM) / cell), j1 = Math.floor((t.y + t.height / 2 + ROOM) / cell);
    for (let i = i0; i <= i1; ++i) {
      for (let j = j0; j <= j1; ++j) {
        const k = key(i, j);
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(t);
      }
    }
  }
  return {cell, cells, key};
}

// Whether every run of `points` (level or upright) keeps ROOM off every node but a and b
function clear(points, index, a, b) {
  for (let k = 0; k + 1 < points.length; ++k) {
    const [x0, y0] = points[k], [x1, y1] = points[k + 1];
    const i0 = Math.floor(Math.min(x0, x1) / index.cell), i1 = Math.floor(Math.max(x0, x1) / index.cell);
    const j0 = Math.floor(Math.min(y0, y1) / index.cell), j1 = Math.floor(Math.max(y0, y1) / index.cell);
    for (let i = i0; i <= i1; ++i) {
      for (let j = j0; j <= j1; ++j) {
        const list = index.cells.get(index.key(i, j));
        if (!list) continue;
        for (const t of list) if (t !== a && t !== b && runHits(x0, y0, x1, y1, t)) return false;
      }
    }
  }
  return true;
}

// Whether a level or upright run comes within ROOM of a node (a disc or an ellipse by its
// outline, any other shape by its box)
function runHits(x0, y0, x1, y1, t) {
  const level = Math.abs(y1 - y0) < E;
  const along0 = level ? Math.min(x0, x1) : Math.min(y0, y1), along1 = level ? Math.max(x0, x1) : Math.max(y0, y1);
  const across = level ? y0 : x0;
  const middleAlong = level ? t.x : t.y, middleAcross = level ? t.y : t.x;
  const halfAlong = (level ? t.width : t.height) / 2 + ROOM, halfAcross = (level ? t.height : t.width) / 2 + ROOM;
  const off = across - middleAcross;
  if (Math.abs(off) >= halfAcross) return false;
  const round = t.shape === 'disc' || t.shape === 'ellipse';
  const reach = round ? halfAlong * Math.sqrt(1 - (off * off) / (halfAcross * halfAcross)) : halfAlong;
  return along0 < middleAlong + reach && along1 > middleAlong - reach;
}

/**
 * Spreads the lines that share a track, or run closer than `gap` side by side (see the top).
 * `lines`: link id → {points, from, to, key, searched, batch}: points from end to end, level and
 * upright runs; `key`, the end the line comes into, as the search's trunks have it (lines with one
 * key on one track at their last run stay one line); `searched`: the search made it, `batch`:
 * which search (lines that one search made together are already apart, as it put them). `found`:
 * what findPatterns gave. Moves the points in place and returns the dots where lines join a trunk:
 * [{x, y, links}].
 */
export function nudge(lines, found) {
  const {tables, gap} = found;
  const axes = [[], []];
  for (const [id, line] of lines) {
    const points = line.points, n = points.length;
    for (let j = 0; j + 1 < n; ++j) {
      const p = points[j], q = points[j + 1];
      const axis = Math.abs(p[1] - q[1]) < E ? 0 : Math.abs(p[0] - q[0]) < E ? 1 : -1;
      if (axis < 0) continue;
      const along = axis === 0 ? 0 : 1, across = 1 - along;
      if (Math.abs(p[along] - q[along]) < E) continue;
      const forward = p[along] < q[along];
      const turn = point => (point ? Math.sign(point[across] - p[across]) : 0);
      const at = p[across];
      axes[axis].push({
        id, line, j, axis, across, at,
        lo: Math.min(p[along], q[along]), hi: Math.max(p[along], q[along]),
        // which way the line goes off the track at each end (0: it ends there)
        dLo: turn(forward ? points[j - 1] : points[j + 2]),
        dHi: turn(forward ? points[j + 2] : points[j - 1]),
        // the nodes it ends on, whose sides hold how far it may move
        ends: [j === 0 ? line.from : null, j === n - 2 ? line.to : null].filter(end => end !== null && tables.has(end)),
        trunk: (j === n - 2 ? 'to ' + line.key : 'own ' + id + ' ' + j) + ' ' + Math.round(at / E)
      });
    }
  }
  const dots = [];
  for (const runs of axes) {
    for (const group of sideBySide(runs, gap)) spread(group, found, dots);
  }
  return dots;
}

// The runs that lie closer than `gap` side by side, in groups (runs alone are left out). Sorted
// by track, a run looks only at those less than a gap away
function sideBySide(runs, gap) {
  runs.sort((r, s) => r.at - s.at || r.lo - s.lo);
  const parent = runs.map((_, i) => i);
  const root = i => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  runs.forEach((run, i) => {
    for (let k = i + 1; k < runs.length && runs[k].at - run.at < gap - E; ++k) {
      if (runs[k].lo < run.hi - E && run.lo < runs[k].hi - E) parent[root(k)] = root(i);
    }
  });
  const groups = new Map();
  runs.forEach((run, i) => {
    const r = root(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(run);
  });
  return [...groups.values()].filter(group => group.length > 1);
}

// One group of runs side by side: each trunk (or lone run) takes a place across the track
function spread(runs, {tables, index, gap: most}, dots) {
  if (runs.every(run => run.line.searched && run.line.batch === runs[0].line.batch)) return;
  const byTrunk = new Map();
  for (const run of runs) {
    if (!byTrunk.has(run.trunk)) byTrunk.set(run.trunk, []);
    byTrunk.get(run.trunk).push(run);
  }
  const places = [...byTrunk.values()].map(members => {
    // (a trunk goes off the track where its longest run does)
    const longest = members.reduce((best, run) => (run.hi - run.lo > best.hi - best.lo ? run : best));
    return {members, at: longest.at, lo: longest.lo, hi: longest.hi, dLo: longest.dLo, dHi: longest.dHi, name: longest.trunk};
  });
  places.sort(order);
  const k = places.length;
  const middle = (Math.min(...places.map(p => p.at)) + Math.max(...places.map(p => p.at))) / 2;
  const fits = run => clear(run.line.points, index, tables.get(run.line.from), tables.get(run.line.to));
  const move = (run, at) => {
    run.line.points[run.j][run.across] = at;
    run.line.points[run.j + 1][run.across] = at;
  };
  const wasClear = runs.filter(fits);
  // (into a node that is in the way, or past the end of a side, closer together)
  let gap = most, placed = k < 2;
  for (let tries = 0; tries < 4 && !placed; ++tries, gap /= 2) {
    places.forEach((place, i) => {
      for (const run of place.members) move(run, onSides(run, middle + (i - (k - 1) / 2) * gap, i, k, tables));
    });
    placed = wasClear.every(fits);
  }
  if (!placed) for (const run of runs) move(run, run.at);
  for (const place of places) if (place.members.length > 1) trunkDots(place.members, dots);
}

// Where a run goes across its track so that it still ends on its nodes: `at`, or, past the part
// of a side that ends may use, the i-th of k places within it
function onSides(run, at, i, k, tables) {
  let lo = -Infinity, hi = Infinity;
  for (const end of run.ends) {
    const t = tables.get(end);
    const half = SIDE_USE * (run.axis === 0 ? t.height : t.width) / 2, middle = run.axis === 0 ? t.y : t.x;
    lo = Math.max(lo, middle - half);
    hi = Math.min(hi, middle + half);
  }
  if (at >= lo && at <= hi) return at;
  // (a side with no room of its own: the run stays where it was)
  return lo < hi ? lo + (hi - lo) * (i + 0.5) / k : run.at;
}

// Two places on one track: the one a line leaves (or joins) the track from, inside the other's
// run, goes on the side it leaves to, so the two do not cross where it turns
function order(a, b) {
  if (a.lo < b.lo - E && b.dLo) return -b.dLo;
  if (b.lo < a.lo - E && a.dLo) return a.dLo;
  if (a.hi > b.hi + E && b.dHi) return -b.dHi;
  if (b.hi > a.hi + E && a.dHi) return a.dHi;
  if (Math.abs(a.at - b.at) > E) return a.at - b.at;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
}

// Where the lines of one trunk join it: the far end of a run that lies inside a longer one
function trunkDots(members, dots) {
  for (const run of members) {
    const points = run.line.points;
    // (the run's end away from the node it comes into)
    const far = points[run.j];
    const along = run.axis === 0 ? 0 : 1;
    if (members.some(other => other !== run && other.lo < far[along] - E && other.hi > far[along] + E)) {
      dots.push({x: far[0], y: far[1], links: members.map(m => m.id)});
    }
  }
}

/**
 * Where a pattern's line meets its node: its first (or last) run, from the node's middle line,
 * goes out to the outline (a disc's and an ellipse's by their curve, any other shape's by its box)
 */
export function onOutline(points, a, b) {
  const out = points.map(p => [...p]);
  const meet = (end, next, t) => {
    const level = Math.abs(end[1] - next[1]) < E;
    const along = level ? 0 : 1, across = 1 - along;
    const middleAlong = level ? t.x : t.y, middleAcross = level ? t.y : t.x;
    const halfAlong = (level ? t.width : t.height) / 2, halfAcross = (level ? t.height : t.width) / 2;
    const off = Math.min(1, Math.abs(end[across] - middleAcross) / halfAcross);
    const round = t.shape === 'disc' || t.shape === 'ellipse';
    const reach = round ? halfAlong * Math.sqrt(1 - off * off) : halfAlong;
    end[along] = middleAlong + Math.sign(next[along] - middleAlong) * reach;
  };
  meet(out[0], out[1], a);
  meet(out[out.length - 1], out[out.length - 2], b);
  return out;
}
