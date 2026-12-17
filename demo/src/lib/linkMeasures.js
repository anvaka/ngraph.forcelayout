// How the links of a drawing read, in numbers that are the same for every way of drawing them
// (demo/src/link-ideas): how many links run under a node that is not one of their ends, how many
// times links cross and how many of those crossings are sharp, how many bends a link has, and how
// long the links are. The drawing is measured as the picture module lays it out
// (modules/view/picture): it draws each link as the view does, straight, curved, in elbows or
// along a route, from border to border. Flat drawings only.
import {createPicture} from 'ngraph.forcelayout.view/picture';

// Pixels a scene unit is in the picture: the least sizes the picture keeps (in pixels) stay
// small next to the nodes
const SCALE = 64;
// A crossing at less than this angle (degrees) is sharp: two lines that meet at a small angle
// are easy to take for one (Huang, Hong and Eades; Hu and Shi name 15°)
const SHARP = 15;
// Points along a curve, and along a round corner
const CURVE_STEPS = 12;
const CORNER_STEPS = 4;

/**
 * Measures the links as `drawing` (view.getDrawing()) draws them where `layout` has the nodes.
 * Returns {links, under, crossings, sharp, bends, length, ms}: `links` drawn, `under` of them
 * pass under a node not their own, `crossings` (pairs of pieces of two links that cross) and
 * how many are `sharp`, `bends` on all links (corners and turns of a route or an elbow; a curve
 * has none), and their whole `length` in scene units.
 */
export function measureLinks(graph, layout, drawing) {
  let started = performance.now();
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  graph.forEachNode(node => {
    let at = layout.getNodePosition(node.id);
    if (at.x < minX) minX = at.x;
    if (at.x > maxX) maxX = at.x;
    if (at.y < minY) minY = at.y;
    if (at.y > maxY) maxY = at.y;
  });
  if (!(maxX >= minX)) return {links: 0, under: 0, crossings: 0, sharp: 0, bends: 0, length: 0, ms: 0};
  // Room around the drawing for the largest node, so that none is left out of the picture
  let pad = 4 * SCALE * largestSize(graph, drawing.nodeSize);
  let picture = createPicture(graph, layout, {
    width: (maxX - minX) * SCALE + 2 * pad + 1,
    height: (maxY - minY) * SCALE + 2 * pad + 1,
    fit: false,
    project: (x, y) => ({x: (x - minX) * SCALE + pad, y: (maxY - y) * SCALE + pad, scale: SCALE}),
    // nodes at their own sizes: no least size in pixels, no shrinking where they crowd
    style: {minSize: 0, room: 0},
    nodeColor: 0xffffffff,
    linkColor: 0xffffffff,
    nodeSize: drawing.nodeSize,
    nodeShape: drawing.nodeShape,
    nodeCorner: drawing.nodeCorner,
    linkArrow: drawing.linkArrow,
    linkArrowSize: drawing.linkArrowSize,
    linkWidth: drawing.linkWidth,
    linkGap: drawing.linkGap,
    linkPath: drawing.linkPath,
    linkCorner: drawing.linkCorner,
    names: false,
    labels: false,
    background: false
  });
  let lines = picture.links.map(lineOf);
  let outlines = new Map(picture.nodes.map(item => [item.node.id, outlineOf(item)]));
  let under = 0, bends = 0, length = 0;
  let nodes = nodeIndex([...outlines.values()]);
  lines.forEach(line => {
    bends += line.bends;
    length += line.length;
    if (passesUnder(line, nodes)) under += 1;
  });
  let {crossings, sharp} = countCrossings(lines);
  return {links: lines.length, under, crossings, sharp, bends, length: length / SCALE, ms: performance.now() - started};
}

// The largest size a node is given (scene units), for the room around the picture
function largestSize(graph, nodeSize) {
  let most = 1;
  if (typeof nodeSize !== 'function') return Math.max(most, +nodeSize || 0);
  graph.forEachNode(node => {
    let size = nodeSize(node);
    let long = Array.isArray(size) ? Math.max(size[0], size[1]) : +size;
    if (long > most) most = long;
  });
  return most;
}

// A link of the picture as points (pixels), with its ends' ids, how many times it bends, and its
// length
function lineOf(item) {
  let points = [[item.x1, item.y1]];
  let bends = 0;
  if (item.route) {
    let previous = null;
    item.route.forEach(([command, ...values]) => {
      let from = points[points.length - 1];
      if (command === 'Q') {
        // a round corner: a turn
        bends += 1;
        for (let i = 1; i <= CORNER_STEPS; ++i) points.push(quadratic(from, values, i / CORNER_STEPS));
        previous = null;
        return;
      }
      let to = [values[0], values[1]];
      let way = [to[0] - from[0], to[1] - from[1]];
      // a sharp corner between two straight pieces: a turn too
      if (previous && turns(previous, way)) bends += 1;
      if (way[0] || way[1]) previous = way;
      points.push(to);
    });
  } else if (item.curve) {
    let [c1x, c1y, c2x, c2y] = item.curve;
    for (let i = 1; i <= CURVE_STEPS; ++i) {
      let t = i / CURVE_STEPS, u = 1 - t;
      points.push([
        u * u * u * item.x1 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * item.x2,
        u * u * u * item.y1 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * item.y2
      ]);
    }
  } else {
    points.push([item.x2, item.y2]);
  }
  let length = 0;
  for (let i = 1; i < points.length; ++i) length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return {points, bends, length, from: item.link.fromId, to: item.link.toId};
}

function quadratic(from, [cx, cy, x, y], t) {
  let u = 1 - t;
  return [u * u * from[0] + 2 * u * t * cx + t * t * x, u * u * from[1] + 2 * u * t * cy + t * t * y];
}

// Whether the way turns from one straight piece to the next (by more than a degree)
function turns(a, b) {
  let cross = a[0] * b[1] - a[1] * b[0], dot = a[0] * b[0] + a[1] * b[1];
  return Math.abs(Math.atan2(cross, dot)) > Math.PI / 180;
}

// A node of the picture as an outline: its box, and how far inside it a point is (above 0)
function outlineOf(item) {
  let x = item.x, y = item.y;
  if (item.radius !== undefined) {
    let r = item.radius;
    return {id: item.node.id, x0: x - r, y0: y - r, x1: x + r, y1: y + r, half: r, depth: (px, py) => r - Math.hypot(px - x, py - y)};
  }
  let hx = item.width / 2, hy = item.height / 2;
  let box = {id: item.node.id, x0: x - hx, y0: y - hy, x1: x + hx, y1: y + hy, half: Math.min(hx, hy)};
  if (item.points) {
    let corners = item.points;
    box.depth = (px, py) => (insidePolygon(corners, px, py) ? Math.min(hx, hy) : -1);
  } else if (item.shape === 'ellipse') {
    box.depth = (px, py) => (1 - Math.hypot((px - x) / hx, (py - y) / hy)) * Math.min(hx, hy);
  } else {
    // a box with round corners (a pill's are half its height)
    let r = item.shape === 'pill' ? Math.min(hx, hy) : Math.min(item.corner || 0, hx, hy);
    box.depth = (px, py) => {
      let qx = Math.abs(px - x) - hx + r, qy = Math.abs(py - y) - hy + r;
      let outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
      return -outside;
    };
  }
  return box;
}

function insidePolygon(points, px, py) {
  let inside = false;
  for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
    let xi = points[i], yi = points[i + 1], xj = points[j], yj = points[j + 1];
    if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// The nodes in a grid of cells, to find the ones near a point
function nodeIndex(outlines) {
  let halves = outlines.map(o => o.half).filter(h => h > 0).sort((a, b) => a - b);
  let typical = halves.length ? halves[halves.length >> 1] : SCALE;
  let cell = 4 * typical;
  let cells = new Map();
  outlines.forEach(o => {
    for (let cx = Math.floor(o.x0 / cell); cx <= Math.floor(o.x1 / cell); ++cx) {
      for (let cy = Math.floor(o.y0 / cell); cy <= Math.floor(o.y1 / cell); ++cy) {
        let key = cx + ',' + cy;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(o);
      }
    }
  });
  // A line is looked at in steps of a quarter of a typical node: a node it crosses holds a step
  return {cells, cell, step: typical / 2};
}

// Whether a link passes under a node that is not one of its ends: a point of it lies in the node,
// deeper than a tenth of the node's half size (a line that grazes a border does not count)
function passesUnder(line, {cells, cell, step}) {
  let points = line.points;
  for (let i = 1; i < points.length; ++i) {
    let [ax, ay] = points[i - 1], [bx, by] = points[i];
    let count = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let s = 0; s <= count; ++s) {
      let px = ax + (bx - ax) * s / count, py = ay + (by - ay) * s / count;
      let near = cells.get(Math.floor(px / cell) + ',' + Math.floor(py / cell));
      if (!near) continue;
      for (let o of near) {
        if (o.id === line.from || o.id === line.to) continue;
        if (px < o.x0 || px > o.x1 || py < o.y0 || py > o.y1) continue;
        if (o.depth(px, py) > 0.1 * o.half) return true;
      }
    }
  }
  return false;
}

// Crossings between the pieces of different links, found in a grid of cells; each pair is
// counted in the cell its crossing point is in
function countCrossings(lines) {
  let pieces = [];
  lines.forEach((line, id) => {
    for (let i = 1; i < line.points.length; ++i) {
      let [ax, ay] = line.points[i - 1], [bx, by] = line.points[i];
      if (ax === bx && ay === by) continue;
      pieces.push({id, ax, ay, bx, by});
    }
  });
  if (!pieces.length) return {crossings: 0, sharp: 0};
  let total = 0;
  pieces.forEach(p => { total += Math.hypot(p.bx - p.ax, p.by - p.ay); });
  let cell = Math.max(1, 2 * total / pieces.length);
  let cells = new Map();
  pieces.forEach((p, i) => {
    for (let cx = Math.floor(Math.min(p.ax, p.bx) / cell); cx <= Math.floor(Math.max(p.ax, p.bx) / cell); ++cx) {
      for (let cy = Math.floor(Math.min(p.ay, p.by) / cell); cy <= Math.floor(Math.max(p.ay, p.by) / cell); ++cy) {
        let key = cx + ',' + cy;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(i);
      }
    }
  });
  let crossings = 0, sharp = 0;
  cells.forEach((list, key) => {
    let [cx, cy] = key.split(',').map(Number);
    for (let a = 0; a < list.length; ++a) {
      let p = pieces[list[a]];
      for (let b = a + 1; b < list.length; ++b) {
        let q = pieces[list[b]];
        if (p.id === q.id) continue;
        let hit = crossing(p, q);
        if (!hit || Math.floor(hit.x / cell) !== cx || Math.floor(hit.y / cell) !== cy) continue;
        crossings += 1;
        if (hit.angle < SHARP) sharp += 1;
      }
    }
  });
  return {crossings, sharp};
}

// Where two pieces cross (inside both, not at an end), and at what angle (degrees, 0 to 90)
function crossing(p, q) {
  let rx = p.bx - p.ax, ry = p.by - p.ay, sx = q.bx - q.ax, sy = q.by - q.ay;
  let denominator = rx * sy - ry * sx;
  let lengths = Math.hypot(rx, ry) * Math.hypot(sx, sy);
  // (parallel pieces, such as links that share a trunk, do not cross)
  if (Math.abs(denominator) < 1e-9 * lengths) return null;
  let qpx = q.ax - p.ax, qpy = q.ay - p.ay;
  let t = (qpx * sy - qpy * sx) / denominator, u = (qpx * ry - qpy * rx) / denominator;
  const END = 1e-3;
  if (t <= END || t >= 1 - END || u <= END || u >= 1 - END) return null;
  let sin = Math.abs(denominator) / lengths;
  return {x: p.ax + t * rx, y: p.ay + t * ry, angle: Math.asin(Math.min(1, sin)) * 180 / Math.PI};
}
