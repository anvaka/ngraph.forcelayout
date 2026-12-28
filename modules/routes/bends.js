// Straight links that bend around the nodes in their way.
//
// Most links of a drawing laid out by forces pass under no node: they stay straight. A link that
// does pass under one takes the shortest way around it: a taut string from node to node, that
// turns only at the corners of the nodes it goes around. The corners are looked for link by link,
// among the nodes the link has met so far: first those the straight line passes under, then those
// the way around passes under, until it passes under none (an incremental visibility graph: Lee
// and Preparata's shortest paths, grown only where a link needs it). So the time grows with the
// links that are blocked, not with the graph.
//
// Links that turn at the same corner are then spread away from it, so that each can be told apart.

import {shapeName} from '../view/shapes.js';

// How far a bent link keeps off the nodes, as a share of the typical node's shorter side; where
// there is less room between two nodes, the shares after it are tried
const ROOMS = [0.3, 0.12, 0.04];
const SPREAD = 0.8;       // how far apart links at one corner are, as a share of the room
const MOST_MET = 24;      // the nodes one link may meet before it is left straight
const MOST_BENDS = 3;     // a way with more turns is harder to follow than a line under a node
const MOST_LENGTH = 1.5;  // the longest way around, as a share of the straight line
const E = 1e-9;

/**
 * The links to bend. `nodes`: [{id, x, y, width, height, shape}] (x and y its middle), `links`:
 * [{id, from, to}] (ids of nodes). Returns {bends, left, radius}: `bends`, link id → the points it
 * turns at; `left`, the ids of links under a node that have no good way around; `radius`, of
 * the corners. A link in neither passes under no node.
 */
export function findBends(nodes, links) {
  const byId = new Map();
  for (const n of nodes) {
    if (![n.x, n.y, n.width, n.height].every(Number.isFinite) || !(n.width > 0) || !(n.height > 0)) continue;
    byId.set(n.id, {id: n.id, x: n.x, y: n.y, hx: n.width / 2, hy: n.height / 2, round: n.shape === 'disc' || n.shape === 'ellipse'});
  }
  const all = [...byId.values()];
  const size = typicalSize(all);
  const index = indexOf(all, size);
  const ways = new Map(), left = [];
  for (const link of links) {
    const a = byId.get(link.from), b = byId.get(link.to);
    if (!a || !b || a === b) continue;
    const straight = [[a.x, a.y], [b.x, b.y]];
    const under = index.met(straight, a, b, 0);
    if (!under.size) continue;
    let way = null;
    for (let i = 0; i < ROOMS.length && !way; ++i) way = wayAround(a, b, under, index, ROOMS[i] * size);
    if (way) ways.set(link.id, {a, b, way});
    else left.push(link.id);
  }
  spreadCorners(ways, index, ROOMS[0] * size);
  const bends = new Map();
  for (const [id, {way}] of ways) bends.set(id, way.map(p => [p.x, p.y]));
  return {bends, left, radius: 2 * ROOMS[0] * size};
}

function typicalSize(nodes) {
  const sizes = nodes.map(n => 2 * Math.min(n.hx, n.hy)).sort((p, q) => p - q);
  return sizes.length ? sizes[sizes.length >> 1] : 1;
}

// The shortest way from a to b around the nodes it meets, `room` off them: its turns, or null
function wayAround(a, b, under, index, room) {
  const met = new Set(under);
  const direct = Math.hypot(b.x - a.x, b.y - a.y);
  while (met.size <= MOST_MET) {
    const way = shortest(a, b, met, room);
    if (!way || way.length > MOST_BENDS || lengthOf(drawn(a, way, b)) > MOST_LENGTH * direct) return null;
    let more = false;
    for (const node of index.met(drawn(a, way, b), a, b, 0.9 * room)) {
      if (met.has(node)) continue;
      met.add(node);
      more = true;
    }
    if (!more) return way;
  }
  return null;
}

// A* over the corners of the nodes in `met` (and the two ends)
function shortest(a, b, met, room) {
  const blocks = [...met];
  const points = [{x: a.x, y: a.y}, {x: b.x, y: b.y}];
  for (const node of blocks) {
    for (const p of cornersOf(node, room)) {
      if (!inside(p, a, 0) && !inside(p, b, 0) && !blocks.some(other => other !== node && inside(p, other, 0.9 * room))) points.push(p);
    }
  }
  const n = points.length;
  const cost = new Array(n).fill(Infinity), before = new Array(n).fill(-1), done = new Array(n).fill(false);
  cost[0] = 0;
  for (;;) {
    let at = -1, least = Infinity;
    for (let i = 0; i < n; ++i) {
      if (done[i] || cost[i] === Infinity) continue;
      const total = cost[i] + Math.hypot(points[i].x - b.x, points[i].y - b.y);
      if (total < least) { least = total; at = i; }
    }
    if (at < 0) return null;
    if (at === 1) break;
    done[at] = true;
    for (let i = 1; i < n; ++i) {
      if (done[i]) continue;
      const p = at === 0 ? endAt(a, points[i]) : [points[at].x, points[at].y];
      const q = i === 1 ? endAt(b, points[at]) : [points[i].x, points[i].y];
      // (a turn costs a little, so of two ways as long the plainer one is taken)
      const total = cost[at] + Math.hypot(q[0] - p[0], q[1] - p[1]) + (i === 1 ? 0 : 0.1 * room);
      if (total >= cost[i] - E) continue;
      if (blocks.some(node => !(node === a && at === 0) && !(node === b && i === 1) && passes(p, q, node, 0.9 * room))) continue;
      cost[i] = total;
      before[i] = at;
    }
  }
  const way = [];
  for (let i = before[1]; i > 0; i = before[i]) way.push(points[i]);
  // (none: the ends see each other, which is what was blocked: nothing to draw)
  return way.length ? way.reverse().map(p => ({...p})) : null;
}

// The view meets a node straight where the next point is level with it or over or under it, and
// toward its middle otherwise: the line from this point is the one that is drawn
function endAt(node, next) {
  const dx = Math.abs(next.x - node.x), dy = Math.abs(next.y - node.y);
  if (dy < node.hy && dx >= node.hx) return [node.x, next.y];
  if (dx < node.hx && dy >= node.hy) return [next.x, node.y];
  return [node.x, node.y];
}

function drawn(a, way, b) {
  return [endAt(a, way[0]), ...way.map(p => [p.x, p.y]), endAt(b, way[way.length - 1])];
}

function lengthOf(points) {
  let sum = 0;
  for (let i = 1; i < points.length; ++i) sum += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return sum;
}

// Where a link may turn around a node: its box's corners, or for a round one the corners of the
// octagon around it. Each knows the way out from its node (ox, oy)
function cornersOf(node, room) {
  const hx = node.hx + room, hy = node.hy + room;
  const out = [];
  const count = node.round ? 8 : 4;
  const reach = node.round ? 1 / Math.cos(Math.PI / 8) : Math.SQRT2;
  for (let i = 0; i < count; ++i) {
    const angle = (i + 0.5) * 2 * Math.PI / count;
    const ox = Math.cos(angle), oy = Math.sin(angle);
    out.push({x: node.x + hx * reach * ox, y: node.y + hy * reach * oy, ox, oy, node, corner: i});
  }
  return out;
}

function inside(p, node, room) {
  const x = Math.abs(p.x - node.x) / (node.hx + room), y = Math.abs(p.y - node.y) / (node.hy + room);
  return node.round ? x * x + y * y < 1 - E : x < 1 - E && y < 1 - E;
}

// Whether the piece from p to q comes closer than `room` to a node
function passes(p, q, node, room) {
  const hx = node.hx + room, hy = node.hy + room;
  // (the node as the unit disc or square)
  const x = (p[0] - node.x) / hx, y = (p[1] - node.y) / hy, dx = (q[0] - p[0]) / hx, dy = (q[1] - p[1]) / hy;
  if (node.round) {
    const long = dx * dx + dy * dy;
    const t = long > 0 ? Math.min(1, Math.max(0, -(x * dx + y * dy) / long)) : 0;
    return (x + t * dx) ** 2 + (y + t * dy) ** 2 < 1 - E;
  }
  let t0 = 0, t1 = 1;
  for (const [at, way] of [[x, dx], [y, dy]]) {
    if (Math.abs(way) < E) {
      if (Math.abs(at) >= 1 - E) return false;
      continue;
    }
    const u = (-1 - at) / way, v = (1 - at) / way;
    t0 = Math.max(t0, Math.min(u, v));
    t1 = Math.min(t1, Math.max(u, v));
  }
  return t1 - t0 > E;
}

// Links that turn at one corner of a node, moved apart outward from it. The one whose straight
// line runs deepest under the node stays nearest to it
function spreadCorners(ways, index, room) {
  const corners = new Map();
  for (const one of ways.values()) {
    one.way.forEach((p, i) => {
      if (!corners.has(p.node)) corners.set(p.node, new Map());
      const of = corners.get(p.node);
      if (!of.has(p.corner)) of.set(p.corner, []);
      of.get(p.corner).push({one, i, out: outward(one, p)});
    });
  }
  for (const of of corners.values()) {
    for (const turns of of.values()) {
      if (turns.length < 2) continue;
      turns.sort((s, t) => s.out - t.out);
      let step = SPREAD * room;
      turns.forEach(({one, i}, k) => {
        const p = one.way[i], x = p.x, y = p.y;
        // (as far as there is room for it)
        for (let far = k * step; far > 0.05 * room; far /= 2) {
          p.x = x + p.ox * far;
          p.y = y + p.oy * far;
          if (!index.met(drawn(one.a, one.way, one.b), one.a, one.b, 0.1 * room).size) return;
        }
        p.x = x;
        p.y = y;
      });
    }
  }
}

// How far out from a corner's node a link's straight line runs, along the corner's way out
function outward({a, b}, p) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const long = Math.hypot(dx, dy) || 1;
  let nx = -dy / long, ny = dx / long;
  if (nx * p.ox + ny * p.oy < 0) { nx = -nx; ny = -ny; }
  return (a.x - p.node.x) * nx + (a.y - p.node.y) * ny;
}

// The nodes in a grid of square cells: met(points, a, b, room) are the nodes a line comes closer
// than `room` to. Its ends a and b count only for the pieces that do not end at them
function indexOf(nodes, size) {
  let sum = 0;
  for (const n of nodes) sum += 2 * Math.max(n.hx, n.hy);
  const cell = Math.max(E, nodes.length ? 2 * sum / nodes.length : 1);
  const pad = ROOMS[0] * size;
  const cells = new Map();
  for (const n of nodes) {
    for (let i = Math.floor((n.x - n.hx - pad) / cell); i <= Math.floor((n.x + n.hx + pad) / cell); ++i) {
      for (let j = Math.floor((n.y - n.hy - pad) / cell); j <= Math.floor((n.y + n.hy + pad) / cell); ++j) {
        const key = i + ',' + j;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(n);
      }
    }
  }
  return {
    met(points, a, b, room) {
      const found = new Set();
      const last = points.length - 2;
      for (let k = 0; k <= last; ++k) {
        const p = points[k], q = points[k + 1];
        alongCells(p, q, cell, key => {
          for (const n of cells.get(key) || []) {
            if ((n === a && k === 0) || (n === b && k === last) || found.has(n)) continue;
            if (passes(p, q, n, room)) found.add(n);
          }
        });
      }
      return found;
    }
  };
}

// The cells a piece runs through: column by column, the rows it covers there
function alongCells(p, q, cell, visit) {
  const [l, r] = p[0] <= q[0] ? [p, q] : [q, p];
  const i0 = Math.floor(l[0] / cell), i1 = Math.floor(r[0] / cell);
  const slope = r[0] - l[0] > E ? (r[1] - l[1]) / (r[0] - l[0]) : 0;
  for (let i = i0; i <= i1; ++i) {
    const y0 = i === i0 ? l[1] : l[1] + slope * (i * cell - l[0]);
    const y1 = i === i1 ? r[1] : l[1] + slope * ((i + 1) * cell - l[0]);
    for (let j = Math.floor(Math.min(y0, y1) / cell); j <= Math.floor(Math.max(y0, y1) / cell); ++j) visit(i + ',' + j);
  }
}

/**
 * The view module: view.use(bendLinks). Links stay straight, and those that pass under a node bend
 * around it, again whenever the nodes move (at most a third of the time). A link that names an
 * end shape (linkEnd), a loop, and a link with no good way around are drawn as they would be
 * without it. Event: 'routes' ({ms, bent, left, links}) after each time.
 * API: through(link): the points it turns at (null: straight); dispose().
 */
export const bendLinks = {
  name: 'bends',
  attach(ctx) {
    const drawnBefore = ctx.view.getDrawing();
    let through = new Map(), timer = 0, readyAt = 0, seen = '';
    ctx.onFrame(change => {
      if (change.positions || change.structure || change.nodes) schedule();
    });
    bend();
    return {
      through: link => through.get(link) || null,
      dispose() {
        clearTimeout(timer);
        timer = -1;
        ctx.view.setDrawing({linkPath: drawnBefore.linkPath, linkCorner: drawnBefore.linkCorner});
      }
    };

    function schedule() {
      if (timer) return;
      timer = setTimeout(() => {
        timer = 0;
        bend();
      }, Math.max(0, readyAt - performance.now()));
    }

    function bend() {
      const started = performance.now();
      const {nodes, shapes, kinds} = ctx.nodeShapes();
      const placed = [];
      nodes.forEach((node, row) => {
        const at = ctx.layout && ctx.layout.getNodePosition(node.id);
        const width = shapes[2 * row], height = shapes[2 * row + 1];
        if (!at || !(width > 0)) return;
        // (a dot is its shape in the square around it, as the view draws it)
        placed.push({id: node.id, x: at.x, y: at.y, width, height: height > 0 ? height : width, shape: shapeName(kinds[row], height > 0)});
      });
      const links = [], ends = [];
      ctx.graph.forEachLink(link => {
        if (['from', 'to'].some(side => (ctx.linkEndShapes(link, side) || []).length)) return;
        ends.push({id: links.length, from: link.fromId, to: link.toId});
        links.push(link);
      });
      const key = JSON.stringify([placed, ends]);
      if (key === seen) return;
      seen = key;
      const found = findBends(placed, ends);
      through = new Map([...found.bends].map(([id, points]) => [links[id], points]));
      const paths = new Map([...through].map(([link, points]) => [link, {through: points}]));
      const otherwise = drawnBefore.linkPath;
      ctx.view.setDrawing({
        linkPath: link => paths.get(link) || (typeof otherwise === 'function' ? otherwise(link) : otherwise),
        linkCorner: {scene: found.radius}
      });
      const ms = performance.now() - started;
      readyAt = performance.now() + 2 * ms;
      ctx.emit('routes', {ms, bent: found.bends.size, left: found.left.length, links: links.length});
    }
  }
};
