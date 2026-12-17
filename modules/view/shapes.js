// The outlines a node can have. A node's size says how much room it takes (a number: the
// diameter of a dot; [width, height]: the box the layout makes room for), and its shape says
// what is drawn in that room. The two are chosen apart: `nodeSize` and `nodeShape`.
//
// A shape is one function: the distance from a point to its border, below 0 inside it. The
// node shader draws with it (SHAPE_DISTANCE, in GLSL), picking measures with it
// (shapeDistance(), the same in JS), a link finds where it meets the node with it
// (borderAlong()), and a picture writes its outline (shapePoints()). So a ring follows the
// border of any shape, the shape that shows is the shape that picks, and an arrow ends at it.
//
// To add a shape: give it a number in KINDS, its distance in both functions, its points for a
// picture, and the part of its box a name may take (NAME_ROOM).

/** The number the shader knows each shape by */
export const KINDS = {
  disc: 0,      // corners as round as half the shorter side: a circle, or a pill when it is wider
  pill: 0,
  box: 1,       // corners round by `nodeCorner`
  rect: 2,      // square corners
  ellipse: 3,
  diamond: 4,
  hexagon: 5,   // points at its left and right
  triangle: 6   // points up
};

export const ALIASES = {circle: 'disc', square: 'rect', rectangle: 'rect', rhombus: 'diamond'};

/** The names `nodeShape` takes */
export const SHAPES = ['disc', 'pill', 'box', 'rect', 'ellipse', 'diamond', 'hexagon', 'triangle'];

const NAMES = ['disc', 'box', 'rect', 'ellipse', 'diamond', 'hexagon', 'triangle'];

/**
 * The kind of a node whose shape is `name` and whose size is a pair (`paired`) or a number.
 * Without a name (or with one that is not known) a number is a disc and a pair is a box. A
 * disc that has a width and a height is an ellipse.
 */
export function kindOf(name, paired) {
  let known = typeof name === 'string' ? (ALIASES[name] || name) : '';
  if (!Object.prototype.hasOwnProperty.call(KINDS, known)) return paired ? KINDS.box : KINDS.disc;
  if (known === 'disc' && paired) return KINDS.ellipse;
  if (known === 'ellipse' && !paired) return KINDS.disc;
  return KINDS[known];
}

/** The name of a kind ('disc' for a pill too: the same outline) */
export function shapeName(kind, paired) {
  if (kind === KINDS.disc) return paired ? 'pill' : 'disc';
  return NAMES[kind] || 'disc';
}

/**
 * The radius of the corners of a node of `kind` with half sides `hx`, `hy`; `corner` is the
 * view's `nodeCorner`, the radius of a box's corners as a share of its shorter side
 */
export function cornerRadius(kind, hx, hy, corner) {
  let least = 2 * Math.min(hx, hy);
  if (kind === KINDS.disc) return 0.5 * least;
  if (kind === KINDS.box) return Math.min(Math.max(+corner || 0, 0), 0.5) * least;
  return 0;
}

/**
 * The distance from the point `x`, `y` (from the node's middle, `y` up) to the border of a node
 * of `kind` with half sides `hx`, `hy` and corners of `radius`. Below 0 inside the node.
 */
export function shapeDistance(kind, x, y, hx, hy, radius = 0) {
  if (kind <= KINDS.rect) {
    let qx = Math.abs(x) - hx + radius, qy = Math.abs(y) - hy + radius;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
  }
  if (kind === KINDS.ellipse) {
    // Close to the border this is the distance, and it is exact for a circle
    let k0 = Math.hypot(x / hx, y / hy), k1 = Math.hypot(x / (hx * hx), y / (hy * hy));
    return k1 > 0 ? k0 * (k0 - 1) / k1 : -Math.min(hx, hy);
  }
  let px = Math.abs(x), py = Math.abs(y), d, inside;
  if (kind === KINDS.diamond) {
    d = toSegment(px, py, hx, 0, 0, hy);
    inside = side(px, py, hx, 0, 0, hy) > 0;
  } else if (kind === KINDS.hexagon) {
    d = Math.min(toSegment(px, py, hx, 0, 0.5 * hx, hy), toSegment(px, py, 0.5 * hx, hy, 0, hy));
    inside = py < hy && side(px, py, hx, 0, 0.5 * hx, hy) > 0;
  } else {
    d = Math.min(toSegment(px, y, hx, -hy, 0, hy), toSegment(px, y, 0, -hy, hx, -hy));
    inside = y > -hy && side(px, y, hx, -hy, 0, hy) > 0;
  }
  return inside ? -d : d;
}

/**
 * How far the border of a node of `kind` is from its middle, towards `dx`, `dy` (a direction of
 * any length, y up): where a link that comes from there meets the node. Every shape is convex
 * and holds its middle, so the border is crossed once on the way out, inside the circle around
 * the node's box: halving the way finds it with nothing but the shape's distance.
 */
export function borderAlong(kind, dx, dy, hx, hy, radius = 0) {
  let length = Math.hypot(dx, dy);
  if (!(length > 0) || !(hx > 0) || !(hy > 0)) return 0;
  let ux = dx / length, uy = dy / length;
  if (kind <= KINDS.rect) return roundedBorder(Math.abs(ux), Math.abs(uy), hx, hy, Math.min(radius, hx, hy));
  let near = 0, far = Math.hypot(hx, hy);
  for (let i = 0; i < BORDER_STEPS; ++i) {
    let middle = 0.5 * (near + far);
    if (shapeDistance(kind, ux * middle, uy * middle, hx, hy, radius) < 0) near = middle;
    else far = middle;
  }
  return 0.5 * (near + far);
}

// Where a ray from the middle of a box with round corners (a circle, a pill, a rect: every link
// to most nodes looks for it) leaves it, toward ax, ay (a unit direction, both not below 0): out
// of the box, or out of the circle of the corner it passes
function roundedBorder(ax, ay, hx, hy, radius) {
  let t = Math.min(ax > 0 ? hx / ax : Infinity, ay > 0 ? hy / ay : Infinity);
  let cx = hx - radius, cy = hy - radius;
  if (radius > 0 && ax * t > cx && ay * t > cy) {
    let b = ax * cx + ay * cy;
    t = b + Math.sqrt(Math.max(b * b - cx * cx - cy * cy + radius * radius, 0));
  }
  return t;
}

// Halvings in borderAlong(): the border is found to 1/65536 of the node's size
const BORDER_STEPS = 16;

/**
 * Where a straight line meets the border of a node of `kind` (half sides `hx`, `hy`, corners of
 * `radius`): a level line when `axis` is 0, `u` its height from the node's middle (y up), or an
 * upright one when `axis` is 1, `u` its x. Returns [lo, hi], where along the line (x, or y) it
 * goes into the node and comes out, or null when it misses the node. A router that brings a line
 * in straight ends it there (see the routes module), and a link whose route comes straight from
 * beside a node meets it there (cutLink()). Each shape in closed form, as the shader has it
 * (BORDER_ACROSS): a search there would be copied into the shader once for every step it takes.
 */
export function borderAcross(kind, axis, u, hx, hy, radius = 0) {
  let along = axis ? hy : hx, across = axis ? hx : hy;
  if (!(along > 0) || !(across > 0) || !(Math.abs(u) < across)) return null;
  // (how far across the line is, as a share of the half side it crosses)
  let t = Math.abs(u) / across, reach;
  if (kind <= KINDS.rect) {
    // A box with round corners: the whole side, or as far as the corner's circle
    let r = Math.min(Math.max(radius, 0), hx, hy);
    let into = Math.abs(u) - (across - r);
    reach = into > 0 ? along - r + Math.sqrt(Math.max(r * r - into * into, 0)) : along;
  } else if (kind === KINDS.ellipse) {
    reach = along * Math.sqrt(Math.max(1 - t * t, 0));
  } else if (kind === KINDS.diamond) {
    reach = along * (1 - t);
  } else if (kind === KINDS.hexagon) {
    // (its points left and right: a level line meets the slanted sides; an upright one its top
    // and bottom, or the slanted sides past half way out)
    reach = axis ? along * Math.min(1, 2 * (1 - t)) : along * (1 - 0.5 * t);
  } else {
    // A triangle that points up: an upright line runs from its base to a slanted side, a level
    // one between the two slanted sides
    if (axis) return [-hy, hy * (1 - 2 * t)];
    reach = 0.5 * hx * (1 - u / hy);
  }
  return [-reach, reach];
}

function toSegment(px, py, ax, ay, bx, by) {
  let ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay;
  let t = Math.min(Math.max((wx * ex + wy * ey) / (ex * ex + ey * ey), 0), 1);
  return Math.hypot(wx - ex * t, wy - ey * t);
}

// Above 0 when the point is on the left of the line from a to b
function side(px, py, ax, ay, bx, by) {
  return (bx - ax) * (py - ay) - (by - ay) * (px - ax);
}

/**
 * The corners of a shape that has them, for a picture: [x, y, x, y, ...] around the middle
 * `cx`, `cy` of a drawing whose y runs down. null for the shapes a picture draws as a circle,
 * an ellipse or a rectangle.
 */
export function shapePoints(kind, cx, cy, hx, hy) {
  if (kind === KINDS.diamond) return [cx + hx, cy, cx, cy - hy, cx - hx, cy, cx, cy + hy];
  if (kind === KINDS.hexagon) {
    return [cx + hx, cy, cx + 0.5 * hx, cy - hy, cx - 0.5 * hx, cy - hy, cx - hx, cy, cx - 0.5 * hx, cy + hy, cx + 0.5 * hx, cy + hy];
  }
  if (kind === KINDS.triangle) return [cx, cy - hy, cx + hx, cy + hy, cx - hx, cy + hy];
  return null;
}

// The part of a node's box that its name may take: a share of its width, a share of its height,
// and how far above its middle the name stands (a share of its height). A name's line is
// higher than its letters, so these are wider than the largest rectangle inside the shape.
const NAME_ROOM = [
  [1, 1, 0],         // disc, pill
  [1, 1, 0],         // box
  [1, 1, 0],         // rect
  [0.85, 0.7, 0],    // ellipse
  [0.7, 0.5, 0],     // diamond
  [0.8, 0.75, 0],    // hexagon
  [0.55, 0.5, -0.2]  // triangle: in its wide lower half
];

/** [share of the width, share of the height, lift] a name gets in a node of `kind` */
export function nameRoom(kind) {
  return NAME_ROOM[kind] || NAME_ROOM[0];
}

/**
 * The same distance for the node shader: `point` from the node's middle (y toward the top of a
 * triangle), `shape` the half sides and the radius of the corners, in the same units.
 */
export const SHAPE_DISTANCE = `
  float toSegment(vec2 p, vec2 a, vec2 b) {
    vec2 e = b - a, w = p - a;
    return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0));
  }
  float sideOf(vec2 p, vec2 a, vec2 b) {
    vec2 e = b - a, w = p - a;
    return e.x * w.y - e.y * w.x;
  }
  float shapeDistance(float kind, vec2 point, vec3 shape) {
    vec2 h = shape.xy;
    if (kind < 2.5) {
      // A box with round corners. A disc is one: as wide as high, its corners half its side
      vec2 q = abs(point) - h + shape.z;
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - shape.z;
    }
    if (kind < 3.5) {
      float k0 = length(point / h);
      float k1 = length(point / (h * h));
      return k1 > 0.0 ? k0 * (k0 - 1.0) / k1 : -min(h.x, h.y);
    }
    vec2 p = abs(point);
    float d;
    bool inside;
    if (kind < 4.5) {
      d = toSegment(p, vec2(h.x, 0.0), vec2(0.0, h.y));
      inside = sideOf(p, vec2(h.x, 0.0), vec2(0.0, h.y)) > 0.0;
    } else if (kind < 5.5) {
      vec2 a = vec2(h.x, 0.0), b = vec2(0.5 * h.x, h.y);
      d = min(toSegment(p, a, b), toSegment(p, b, vec2(0.0, h.y)));
      inside = p.y < h.y && sideOf(p, a, b) > 0.0;
    } else {
      p.y = point.y;
      vec2 a = vec2(h.x, -h.y), b = vec2(0.0, h.y);
      d = min(toSegment(p, a, b), toSegment(p, vec2(0.0, -h.y), a));
      inside = p.y > -h.y && sideOf(p, a, b) > 0.0;
    }
    return inside ? -d : d;
  }
`;

/**
 * borderAlong() for a shader that has shapeDistance(): `toward` is a unit vector, `shape` the
 * half sides and the radius of the corners.
 */
export const BORDER_ALONG = `
  float borderAlong(float kind, vec2 toward, vec3 shape) {
    float near = 0.0, far = length(shape.xy);
    if (min(shape.x, shape.y) <= 0.0) return 0.0;
    // A box with round corners (a circle, a pill, a rect): where the ray leaves the box, or the
    // circle of the corner it passes (as roundedBorder() in JS)
    if (kind < 2.5) {
      vec2 a = abs(toward);
      float radius = min(shape.z, min(shape.x, shape.y));
      float t = min(a.x > 0.0 ? shape.x / a.x : 1e20, a.y > 0.0 ? shape.y / a.y : 1e20);
      vec2 c = shape.xy - radius;
      if (radius > 0.0 && a.x * t > c.x && a.y * t > c.y) {
        float b = dot(a, c);
        t = b + sqrt(max(b * b - dot(c, c) + radius * radius, 0.0));
      }
      return t;
    }
    for (int i = 0; i < ${BORDER_STEPS}; i++) {
      float middle = 0.5 * (near + far);
      if (shapeDistance(kind, toward * middle, shape) < 0.0) near = middle;
      else far = middle;
    }
    return 0.5 * (near + far);
  }
`;

/**
 * borderAcross() for a shader: where a level (`axis` 0, `u` its y) or upright (`axis` 1, `u` its
 * x) line meets the border, as (lo, hi) along it; lo above hi when it misses the node. `shape`:
 * the half sides and the radius of the corners. In closed form, with no loop and no call to
 * shapeDistance(): a compiler copies a function into each place that calls it and a loop into
 * each of its steps, and a phone's compiler is slow (a search here took a page 30 s to start).
 */
export const BORDER_ACROSS = `
  vec2 borderAcross(float kind, float axis, float u, vec3 shape) {
    float along = axis > 0.5 ? shape.y : shape.x, across = axis > 0.5 ? shape.x : shape.y;
    if (min(along, across) <= 0.0 || abs(u) >= across) return vec2(1.0, -1.0);
    float t = abs(u) / across, reach;
    if (kind < 2.5) {
      float r = clamp(shape.z, 0.0, min(shape.x, shape.y));
      float into = abs(u) - (across - r);
      reach = into > 0.0 ? along - r + sqrt(max(r * r - into * into, 0.0)) : along;
    } else if (kind < 3.5) {
      reach = along * sqrt(max(1.0 - t * t, 0.0));
    } else if (kind < 4.5) {
      reach = along * (1.0 - t);
    } else if (kind < 5.5) {
      reach = axis > 0.5 ? along * min(1.0, 2.0 * (1.0 - t)) : along * (1.0 - 0.5 * t);
    } else {
      if (axis > 0.5) return vec2(-shape.y, shape.y * (1.0 - 2.0 * t));
      reach = 0.5 * shape.x * (1.0 - u / shape.y);
    }
    return vec2(-reach, reach);
  }
`;
