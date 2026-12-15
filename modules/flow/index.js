/**
 * Links that point one way, for ngraph.forcelayout. A force layout has no up: a tree comes out
 * with its root anywhere, and the links of a flowchart run every way. With this module every
 * link (or the links you choose) turns until its to node lies the given way from its from node:
 * trees and org charts grow down, a process runs left to right, and a flowchart's steps follow
 * one another.
 *
 *   const flow = addFlow(layout, {direction: 'down'});
 *
 * It is a link formula of the simulator (the magnetic springs of Sugiyama and Misue, 1995, with
 * room to lean): a link that leans more than `lean` degrees away from the direction is pushed,
 * its to node along the direction and its from node against it, by how far the to node falls
 * short of where it would be at that angle. A link inside that cone feels nothing, so the nodes
 * under one parent still spread out side by side, as the springs and the repulsion place them.
 *
 * A link that closes a cycle (a loop back to an earlier step) can't point the same way as the
 * rest of it: by default it points back (`cycles`). Which link closes a cycle is found as the
 * layered drawings of Sugiyama, Tagawa and Toda (1981) find it: a walk along the links, depth
 * first from the nodes nothing points to, and a link that comes back to a node still on the walk
 * closes one.
 *
 * What was tried and did not work:
 *  - pulling every link toward the direction, however little it leans (`lean` 0): the children
 *    of one node line up under it in a column, and a tree gets five times taller than wide;
 *  - a cone of 60 degrees: links still run halfway sideways, and a tree doesn't read as one.
 */
const WAYS = {down: [0, -1], up: [0, 1], right: [1, 0], left: [-1, 0]};
// What a link that closes a cycle does: points back, follows no way, or keeps its way
const CYCLES = {back: -1, free: 0, keep: 1};

export default function addFlow(layout, options = {}) {
  const simulator = layout.simulator;
  const graph = layout.graph;
  const D = simulator.store.D;
  const springs = simulator.springStore;
  let way = wayOf(options.direction === undefined ? 'down' : options.direction, D);
  let strength = numberOf(options.strength, 1, 'strength');
  let lean = numberOf(options.lean, 25, 'lean');
  let closing = [];
  if (lean >= 90) throw new Error('lean is in degrees, less than 90: how far a link may lean before it is turned');
  const weightOf = options.link;
  if (weightOf !== undefined && typeof weightOf !== 'function') throw new Error('link is a function of a link that tells how it follows the flow: 1, 0 (not at all) or -1 (the other way)');
  const cycles = options.cycles === undefined ? 'back' : options.cycles;
  if (!(cycles in CYCLES)) throw new Error(`cycles is 'back', 'free' or 'keep': what a link that closes a cycle does, not ${JSON.stringify(cycles)}`);

  springs.define('flowWeight', Float64Array, 1, 1);
  const params = {
    k: context => strength * context.springCoefficient(),
    cone: () => Math.cos(lean * Math.PI / 180)
  };
  const axes = ['dx', 'dy', 'dz'].slice(0, D);
  axes.forEach((name, k) => { params[name] = () => way[k]; });
  const direction = axes.map((name, k) => `${name} * axis(${k})`).join(' + ');
  simulator.addLinkFormula('flow', {
    params,
    formula: `w = flowWeight; d = (${direction}) * w; short = abs(w) * max(0, cone * r - dot(pos_j - pos_i, d)); force_j += k * short * d; force_i -= k * short * d`
  });
  simulator.applyEdits && simulator.applyEdits();
  simulator.on('topology', refresh);
  refresh();

  return {
    // Sets the way links point: 'down', 'up', 'right', 'left', or a vector ([x, y] or [x, y, z])
    setDirection(next) {
      way = wayOf(next, D);
      wake();
    },
    // Reads link(link) again for every link (after its data changed), and finds the cycles again
    refresh() {
      refresh();
      wake();
    },
    // The links that close a cycle, as last found
    closing() {
      return closing.map(item => item.link);
    },
    dispose() {
      simulator.off('topology', refresh);
      simulator.removeStage('flow');
    }
  };

  // A layout that has settled steps again (it listens to the simulator's settings)
  function wake() {
    simulator.fire('settings', 'flow', way);
  }

  function refresh() {
    const weight = springs.flowWeight;
    const given = [];
    graph.forEachLink(link => {
      const spring = layout.getSpring(link);
      if (!spring) return;
      let value = weightOf ? weightOf(link) : 1;
      if (value === true || value === undefined || value === null) value = 1;
      else if (value === false) value = 0;
      if (!(value >= -1 && value <= 1)) throw new Error(`link() gives 1, 0 or -1 (or a number between them), not ${value}`);
      weight[spring.index] = value;
      if (value !== 0 && link.fromId !== link.toId) given.push({link, row: spring.index, value});
    });
    closing = closingLinks(graph, given);
    if (cycles === 'keep') return;
    // (back: -1 turns the link around, free: 0 lets it run any way)
    closing.forEach(({row, value}) => { weight[row] = CYCLES[cycles] * value; });
  }
}

// Of the links that point a way (`given`: {link, value}, a value below 0 points from its to node
// to its from node), those that close a cycle: a walk depth first from the nodes nothing points
// to (in the graph's order, then from any node it has not reached), and a link that comes back to
// a node still on the walk closes one. Without cycles, none.
function closingLinks(graph, given) {
  const index = new Map();
  graph.forEachNode(node => { index.set(node.id, index.size); });
  const n = index.size;
  const out = Array.from({length: n}, () => []);
  const into = new Int32Array(n);
  given.forEach(item => {
    let from = index.get(item.link.fromId), to = index.get(item.link.toId);
    if (item.value < 0) [from, to] = [to, from];
    out[from].push([to, item]);
    into[to] += 1;
  });
  // 0: not reached, 1: on the walk, 2: done
  const state = new Uint8Array(n);
  const found = [];
  const walk = start => {
    const stack = [[start, 0]];
    state[start] = 1;
    while (stack.length) {
      const top = stack[stack.length - 1];
      const [node, next] = top;
      if (next === out[node].length) {
        state[node] = 2;
        stack.pop();
        continue;
      }
      top[1] += 1;
      const [to, item] = out[node][next];
      if (state[to] === 1) found.push(item);
      else if (state[to] === 0) {
        state[to] = 1;
        stack.push([to, 0]);
      }
    }
  };
  for (let i = 0; i < n; i++) if (!state[i] && !into[i]) walk(i);
  for (let i = 0; i < n; i++) if (!state[i]) walk(i);
  return found;
}

function wayOf(direction, D) {
  let vector = typeof direction === 'string' ? WAYS[direction] : direction;
  if (!Array.isArray(vector) || vector.length < 2 || vector.length > D || !vector.every(v => typeof v === 'number' && isFinite(v))) {
    throw new Error(`direction is 'down', 'up', 'right', 'left' or a vector of up to ${D} numbers, not ${JSON.stringify(direction)}`);
  }
  const length = Math.hypot(...vector);
  if (!length) throw new Error('direction is a vector that is not 0');
  const way = [];
  for (let k = 0; k < D; k++) way.push((vector[k] || 0) / length);
  return way;
}

function numberOf(value, fallback, name) {
  if (value === undefined) return fallback;
  if (!(typeof value === 'number' && value >= 0 && isFinite(value))) throw new Error(`${name} is a number that is not negative, not ${value}`);
  return value;
}
