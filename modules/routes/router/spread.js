// Wire spreading: the post-route step of chip routing that moves wires off the tracks the router
// left them on, into the middle of the free space around them, to cut the "critical area" where
// a defect would short two wires (yield-driven wire spreading). Here the defect is the eye's:
// a line beside a table border reads as the border, and two lines side by side are hard to tell
// apart.
//
// The routes are cut into runs (straight pieces); each run may slide sideways, perpendicular to
// itself, and its corners follow. This is one-dimensional compaction with a constraint graph,
// done in x for the vertical runs, then in y for the horizontal runs, and again:
//   - hard limits, in this order: the rules (a stub keeps the length the rules ask, an end stays
//     in its row's band), then the topology the router chose (two runs side by side never pass
//     or come nearer than SEP, nor a run of another net nearer than DOT_SEP to a junction dot),
//     then the walls (a run never moves into a table or an end mark, nor nearer than TIP past a
//     crow's foot's tip). Every pass starts from a place where the rules and the topology hold
//     (the constraint graph's longest paths, both ways), and every move keeps them: a run only
//     ever moves within limits measured from where its neighbours are now.
//   - soft forces spread them: a table border or a neighbouring run nearer than the wanted
//     clearance pushes a run off, a weak spring pulls it back to where the router put it. Two
//     runs of different nets that lie one after the other on nearly one line, with a short gap
//     between them, push each other off that line: a reader would follow one into the other.
//     A run at a row's end (its stub) is held by a firm spring, so it leaves the middle only to
//     get out of such a line.
// Each run in turn takes the position of least energy within its limits (Gauss-Seidel); the
// energy is convex in that one position, so a short bisection finds it.
// What the grid placed so that no position keeps every limit (two runs that two stubs push
// toward each other, a run through a dot's cell or a mark's tip) is reported back: the router
// routes those nets again (see index.js).
//
// "Side by side" is decided with closed extents plus a margin: a run whose end touches another
// run's line counts, so a corner can not slide past another run's end either. That is what keeps
// every crossing, and every non-crossing, as the router drew it.

const SEP = 0.5;        // hard: runs side by side never nearer than this (or than they are)
const SEP_SAME = 0.6;   // ... runs of one net (a junction stays off its trunk's corner)
const DOT_SEP = 0.5;    // hard: another net's run never nearer a junction dot than this
const WALL_SEP = 0.3;   // hard: a run beside a table stays this far off it (or as far as it is)
const D_RUN = 1.0;      // soft: runs nearer than this push each other apart
const SPRING = 0.04;    // soft: the pull back to where the router put it
const END_SPRING = 1;   // ... firmer for a run at an end: it leaves its row's middle only if pushed
const HELD_SPRING = 6;  // ... and for a run of a net kept through a drag: it stays where it was drawn
const LINE_GAP = 3;     // runs on one line with a gap shorter than this between them read as one
const D_LINE = 1.2;     // soft: ... so they push each other off the line, toward this far apart
const PULL_OUT = 4;     // soft: a run the router had to lead through a table, out of it
const JOG = 1;          // a run shorter than this between two parallel runs is a jog
const JOG_PULL = 1.5;   // soft: the pull of a jog's two runs into line
const MARGIN = 0.6;     // runs whose extents come this near count as side by side
const REACH = 3;        // the most a run moves in one pass
const WINDOW = 2 * REACH + 0.6;
const PASSES = 4;       // x, y, x, y
const SWEEPS = 40;
const SLACK = 0.05;     // a limit missed by less than this is kept (half a pixel at 10 px a unit)

/**
 * vars: [{axis (0: horizontal, u is its y; 1: vertical, u is its x), u, home, end, ends, held,
 *   net}]: `end` for a run at a row's end (its stub), held home more firmly, `ends` the outlines
 *   it ends on; `held` for a run kept through a drag, held where it was drawn
 * runs: [{v, a, b}]: a run of var v between nodes a and b. A node is {h, v, x, y}: the
 *   horizontal and vertical var through it (-1 at a border, where x is fixed; y likewise).
 * bounds: [{v, lo, hi}]: hard bounds of a var (a stub's least length, an end's band): the rules.
 * obstacles(): [{left, top, right, bottom, net, push, keep: [x, y], outline}]: tables (net -1)
 *   and end marks (they keep off other nets only); `push` is the clearance wanted from it, `keep`
 *   the clearance a run past its side keeps in x and in y, `outline` a table's outline (see
 *   outline.js: a run keeps off the outline, not the box). A function: marks move with their
 *   stubs.
 * dots: [{h, v, net}]: junction dots, at the crossing of two vars of their net.
 * Moves the vars' u in place. Returns what it could not keep: [{kind: 'sep' | 'dot' | 'wall',
 *   v, w (the other var, for 'sep' and 'dot'), o (the obstacle, for 'wall')}].
 */
export function spread(vars, runs, bounds, obstacles, dots = []) {
  const along = (node, axis) => axis === 0 ? (node.v >= 0 ? vars[node.v].u : node.x) : (node.h >= 0 ? vars[node.h].u : node.y);
  let missed = [];
  for (let pass = 0; pass < PASSES; ++pass) {
    const axis = pass % 2 === 0 ? 1 : 0;
    const mine = vars.filter(v => v.axis === axis);
    // extents: along the run, from the vars of the other axis at its ends (fixed in this pass)
    for (const v of mine) { v.a = Infinity; v.b = -Infinity; }
    for (const r of runs) {
      const v = vars[r.v];
      if (v.axis !== axis) continue;
      const p = along(r.a, axis), q = along(r.b, axis);
      v.a = Math.min(v.a, p, q); v.b = Math.max(v.b, p, q);
    }
    const free = mine.filter(v => v.a <= v.b);
    if (!free.length) continue;
    for (const v of free) {
      v.pass = pass;
      v.ruleLo = -Infinity; v.ruleHi = Infinity;
      v.below = []; v.above = []; v.limits = []; v.walls = []; v.jogs = []; v.inLine = [];
    }
    for (const b of bounds) {
      const v = vars[b.v];
      if (v.pass !== pass) continue;
      v.ruleLo = Math.max(v.ruleLo, b.lo); v.ruleHi = Math.min(v.ruleHi, b.hi);
    }
    // Jogs: a short run between two parallel runs of one route is a step the grid needed and the
    // drawing may not: the two pull into line (jog elimination, as in layout compaction). Only
    // what lies between them, which the order below keeps there, holds them apart.
    const partners = new Set();
    for (const r of runs) {
      if (vars[r.v].axis === axis || !r.before || !r.after) continue;
      const p = axis === 1 ? r.a.v : r.a.h, q = axis === 1 ? r.b.v : r.b.h;
      if (p < 0 || q < 0 || p === q) continue;
      if (Math.abs(vars[p].u - vars[q].u) >= JOG) continue;
      // a Z (the runs go on to opposite sides of the step) straightens; a U turn does not
      const at = vars[r.v].u, side = node => along(node, axis) - at;   // (the corners, across the step)
      if (side(r.before) * side(r.after) >= 0) continue;
      if (vars[p].pass === pass) vars[p].jogs.push(vars[q]);
      if (vars[q].pass === pass) vars[q].jogs.push(vars[p]);
      partners.add(p + ',' + q).add(q + ',' + p);
    }
    // runs side by side: the order they are in now is kept (sorted is an order every constraint
    // goes up in: the lower run of each pair comes first)
    const sorted = free.slice().sort((p, q) => p.u - q.u);
    const index = new Map(vars.map((v, i) => [v, i]));
    const constraints = [];
    // p below q, `want` apart; `span` is where along them
    const order = (p, q, want, push, kind, dot, span) => {
      const c = {p, q, want, push, kind, dot, span};
      p.above.push(c); q.below.push(c);
      constraints.push(c);
    };
    for (let i = 0; i < sorted.length; ++i) {
      const p = sorted[i];
      for (let j = i + 1; j < sorted.length; ++j) {
        const q = sorted[j];
        if (q.u - p.u > WINDOW) break;
        const gap = Math.max(p.a - q.b, q.a - p.b);
        if (gap > MARGIN) {
          // one after the other on nearly one line: soft, they may still meet if pushed together
          if (gap < LINE_GAP && q.u - p.u < D_LINE && p.net !== q.net) {
            p.inLine.push({v: q, side: 1});
            q.inLine.push({v: p, side: -1});
          }
          continue;
        }
        const jog = partners.has(index.get(p) + ',' + index.get(q));
        const want = jog ? 0 : p.net === q.net ? SEP_SAME : SEP;
        const inner = [Math.max(p.a, q.a), Math.min(p.b, q.b)];
        order(p, q, want, !jog, 'sep', null, [Math.min(...inner), Math.max(...inner)]);
      }
    }
    // Junction dots: a run of another net that passes the dot (its extent reaches within DOT_SEP
    // of it, along the run) keeps DOT_SEP off it across: a crossing beside a dot, or a line
    // grazing it, reads as one more branch. The dot moves with its net's var on this axis.
    for (const dot of dots) {
      const d = vars[axis === 1 ? dot.v : dot.h], at = vars[axis === 1 ? dot.h : dot.v].u;
      if (d.pass !== pass) continue;
      const span = [at - DOT_SEP, at + DOT_SEP];
      for (const w of free) {
        if (w.net === dot.net || w.a > at + DOT_SEP || w.b < at - DOT_SEP) continue;
        if (w.u < d.u || (w.u === d.u && index.get(w) < index.get(d))) order(w, d, DOT_SEP, true, 'dot', d, span);
        else order(d, w, DOT_SEP, true, 'dot', d, span);
      }
    }
    // tables and marks beside a run: never into them (keeping `keep` off them), pushed off when
    // near; a run the router led through one (rows nearer than a stub, tables on top of each
    // other) is pulled out by the nearer side, if that is near
    for (const o of obstacles()) {
      const a0 = axis === 1 ? o.top : o.left, a1 = axis === 1 ? o.bottom : o.right;
      const b0 = axis === 1 ? o.left : o.top, b1 = axis === 1 ? o.right : o.bottom;
      const keep = o.keep ? o.keep[axis === 1 ? 0 : 1] : WALL_SEP;
      for (const v of free) {
        if (o.net >= 0 && o.net === v.net) continue;
        if (v.a > a1 + 0.3 || v.b < a0 - 0.3) continue;
        // (a table with an outline reaches across the run only as far as the outline does beside
        // it: past a disc, the corner of its box is open room. A run that ends on the outline
        // starts within the box, and its own node is no wall to it, as a box's side is not)
        let c0 = b0, c1 = b1;
        if (o.outline && !o.outline.square) {
          if (v.ends && v.ends.includes(o.outline)) continue;
          const reach = o.outline.hull(axis === 1 ? 0 : 1, v.a - 0.3, v.b + 0.3);
          if (!reach) continue;
          [c0, c1] = reach;
        }
        const touching = v.a < a1 - 0.01 && v.b > a0 + 0.01;
        if (v.u <= c0) {
          if (touching) v.limits.push({side: 1, at: c0 - keep, o, span: [a0, a1]});
          v.walls.push({at: c0, side: 1, push: Math.max(o.push, keep)});
        } else if (v.u >= c1) {
          if (touching) v.limits.push({side: -1, at: c1 + keep, o, span: [a0, a1]});
          v.walls.push({at: c1, side: -1, push: Math.max(o.push, keep)});
        } else if (touching) {
          const out = v.u - c0 < c1 - v.u ? c0 - WALL_SEP : c1 + WALL_SEP;
          if (Math.abs(out - v.u) < 1.5) v.walls.push({at: out, side: 0, push: 0});
          if (o.net >= 0) v.limits.push({side: 0, at: [c0, c1], o, span: [a0, a1]});
        }
      }
    }
    project(sorted, constraints);
    // Gauss-Seidel: each run to its least energy within its limits, until nothing moves. The
    // limits, from where the runs are now: no nearer than wanted, or than they are
    for (const c of constraints) c.sep = Math.min(Math.max(0, c.q.u - c.p.u), c.want);
    for (const v of free) {
      v.lo = v.u - REACH; v.hi = v.u + REACH;
      v.wallLo = -Infinity; v.wallHi = Infinity;
      for (const l of v.limits) {
        if (l.side > 0) v.wallHi = Math.min(v.wallHi, Math.max(v.u, l.at));
        else if (l.side < 0) v.wallLo = Math.max(v.wallLo, Math.min(v.u, l.at));
      }
    }
    for (let sweep = 0; sweep < SWEEPS; ++sweep) {
      let moved = 0;
      for (const v of free) {
        let nLo = -Infinity, nHi = Infinity;
        for (const c of v.below) nLo = Math.max(nLo, c.p.u + c.sep);
        for (const c of v.above) nHi = Math.min(nHi, c.q.u - c.sep);
        const lo = Math.max(v.lo, v.ruleLo, v.wallLo, nLo), hi = Math.min(v.hi, v.ruleHi, v.wallHi, nHi);
        // (squeezed only where the projection found no place for the rules and the order both:
        // the rules win, and the run stays where it is within them)
        const u = lo <= hi ? settle(v, lo, hi) : clamp(v.u, v.ruleLo, v.ruleHi);
        moved = Math.max(moved, Math.abs(u - v.u));
        v.u = u;
      }
      if (moved < 0.004) break;
    }
    // what this pass could not keep (the last pass of each axis decides)
    missed = missed.filter(m => m.v.axis !== axis);
    for (const c of constraints) {
      if (c.q.u - c.p.u < c.want - SLACK) missed.push({kind: c.kind, v: c.p, w: c.q, dot: c.dot, at: c.span});
    }
    for (const v of free) {
      for (const l of v.limits) {
        if (l.o.net < 0) continue;   // (tables: a run under one is the overlap's, not the router's)
        const short = l.side > 0 ? v.u - l.at : l.side < 0 ? l.at - v.u : Math.min(v.u - l.at[0], l.at[1] - v.u);
        if (short > SLACK) missed.push({kind: 'wall', v, o: l.o, at: l.span});
      }
    }
  }
  return missed;
}

// Start each pass where the rules, the order and the walls hold: each run pushed up past its lower
// limits and the runs below it (longest paths in the constraint graph), then down below its upper
// limits and the runs above it. If any place keeps them all, the two sweeps find one (the least
// one above where the runs were, then the greatest below that). Per group of runs that hold each
// other, from the most wanted to the least: the walls and full separation; then the separation
// they have now (no nearer); then the rules and that alone. The rules always hold; what else does
// not is reported by the pass.
function project(sorted, constraints) {
  // groups: runs joined by constraints (union-find)
  const root = new Map(sorted.map(v => [v, v]));
  const find = v => { while (root.get(v) !== v) { root.set(v, root.get(root.get(v))); v = root.get(v); } return v; };
  for (const c of constraints) root.set(find(c.p), find(c.q));
  const groups = new Map();
  for (const v of sorted) {
    const r = find(v);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(v);
  }
  for (const c of constraints) c.now = Math.min(Math.max(0, c.q.u - c.p.u), c.want);
  for (const group of groups.values()) {
    const start = group.map(v => v.u);
    const levels = [[c => c.want, true], [c => c.now, true], [c => c.now, false]];
    for (const [sep, walls] of levels) {
      group.forEach((v, i) => { v.u = start[i]; });
      // (a wall never asks more than the run's own rules allow: within them, as near as it can)
      const lower = v => walls ? v.limits.reduce((m, l) => l.side < 0 ? Math.max(m, Math.min(l.at, v.ruleHi)) : m, v.ruleLo) : v.ruleLo;
      const upper = v => walls ? v.limits.reduce((m, l) => l.side > 0 ? Math.min(m, Math.max(l.at, v.ruleLo)) : m, v.ruleHi) : v.ruleHi;
      for (const v of group) {
        let u = Math.max(v.u, lower(v));
        for (const c of v.below) u = Math.max(u, c.p.u + sep(c));
        v.u = u;
      }
      for (let i = group.length - 1; i >= 0; --i) {
        const v = group[i];
        let u = Math.min(v.u, upper(v));
        for (const c of v.above) u = Math.min(u, c.q.u - sep(c));
        v.u = u;
      }
      const holds = group.every(v => v.u >= lower(v) - 1e-6 && v.below.every(c => v.u - c.p.u >= sep(c) - 1e-6));
      if (holds) break;
      if (!walls) for (const v of group) v.u = clamp(v.u, v.ruleLo, v.ruleHi);
    }
  }
}

const clamp = (u, lo, hi) => Math.max(lo, Math.min(hi, u));

// The slope of a run's energy at u: the spring home, the pushes of its neighbours, of runs in line
// with it, and of walls.
// It grows with u (every term is convex), so the least energy is where it crosses zero.
function slope(v, u) {
  let f = 2 * (v.held ? HELD_SPRING : v.end ? END_SPRING : SPRING) * (u - v.home);
  for (const n of v.inLine) {
    const d = (n.v.u - u) * n.side;
    if (d < D_LINE) f += n.side * 2 * (D_LINE - d);
  }
  for (const c of v.below) { const d = u - c.p.u; if (c.push && d < D_RUN) f -= 2 * (D_RUN - d); }
  for (const c of v.above) { const d = c.q.u - u; if (c.push && d < D_RUN) f += 2 * (D_RUN - d); }
  for (const p of v.jogs) f += 2 * JOG_PULL * (u - p.u);
  for (const w of v.walls) {
    if (w.side === 0) f += 2 * PULL_OUT * (u - w.at);
    else if (w.side > 0) { const d = w.at - u; if (d < w.push) f += 2 * (w.push - d); }
    else { const d = u - w.at; if (d < w.push) f -= 2 * (w.push - d); }
  }
  return f;
}

function settle(v, lo, hi) {
  if (slope(v, lo) >= 0) return lo;
  if (slope(v, hi) <= 0) return hi;
  let a = lo, b = hi;
  for (let i = 0; i < 24; ++i) {
    const m = (a + b) / 2;
    if (slope(v, m) > 0) b = m; else a = m;
  }
  return (a + b) / 2;
}
