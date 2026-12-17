/**
 * Nodes with a size, for ngraph.forcelayout. The layout sees a node as a point. With this
 * module a node is a disc or a box around its position, and the layout makes room for it:
 *
 *  - a link is as long as the part of it that shows between its two nodes: the length of a
 *    spring is measured from border to border, along the link;
 *  - a larger node pushes the others harder, so that a layout of large nodes keeps the
 *    proportions that the same layout has with points;
 *  - two nodes that overlap push each other apart, the harder the deeper they overlap. The push
 *    is soft: while the layout untangles, nodes can still pass through each other, and in a
 *    dense group, where many springs pull against it, nodes still overlap while the layout runs;
 *  - when the layout has settled, the nodes that still overlap are moved apart until none
 *    does (`separate()`). This is what makes a drawing free of overlaps;
 *  - when the module is added and the nodes are closer together than they can ever be with
 *    their sizes, their positions are spread out about their center (`spread()`).
 *
 * The springs and the charges are formulas of the simulator (a link formula in place of the
 * springs, a node formula that sets the charges), so they work in any number of dimensions and
 * on every engine that runs formulas. The push is a pair formula too, and the CPU has two ways
 * to find its pairs. While all nodes are about the same size it uses the simulator's grid, as
 * any pair formula. When some nodes are more than twice as large as others, one grid would
 * need cells as large as the largest node, with most of the small nodes in a few cells: the
 * CPU then sorts nodes into levels by their size (see createLevels() below), and other engines
 * still run the formula. `separate()` is JavaScript and always uses the levels.
 *
 * Sizes are in layout units, the units of `springLength`. A box has its sides along the axes.
 *
 * A node may also have a room (`options.room`): the box that no other node may cover, when it
 * is not the node's own size, such as a disc with its name under it. The room can lie off the
 * node's middle. Springs then still run from border to border of the node's size (where links
 * end), and the push, separate() and spread() keep the rooms apart, along the line between the
 * middles of the rooms.
 *
 * What was tried and did not work:
 *  - moving nodes that overlap apart on every step, as hard contact, from the start (nodes can
 *    no longer pass through each other, and the layout stays tangled: four times the crossings
 *    on dense graphs), only between nodes that have slowed down, or only after the layout has
 *    settled (one pass per step does not hold against the springs of a dense group);
 *  - a stiff push (ten spring coefficients): nodes that touch several others shake, about one
 *    unit of length per step on dense graphs, and the layout never comes to rest. The
 *    integrator takes a contact about as stiff as a spring, see STIFFNESS;
 *  - springs that give way where their nodes are crowded. Weaker pulls by how deep the nodes
 *    overlap (the first version of this module had it) leave a third of the overlaps of a
 *    dense group, but one unit of overlap takes most of the pull of all springs of a hub away:
 *    the neighbors fly out, the pull comes back, and they shake for good. With the overlap
 *    averaged over a hundred steps the layout drifts instead of settling, and with an easing
 *    that only grows the drawing gets three times as large. Springs that get longer slowly
 *    while their nodes overlap blow the layout up: the nodes cannot move apart as fast as the
 *    springs grow. The numbers are in the README;
 *  - springs of a node as long as the ring that its neighbors need to stand side by side: a
 *    tenth fewer overlaps on a graph with hubs, and a larger drawing that is no better.
 */
// The angles turn() tries: every degree of a half turn, the smallest first (a turn by 180
// degrees takes the same room, and turns the drawing upside down)
const ANGLES = [0];
for (let d = 1; d <= 90; d++) ANGLES.push(d, -d);

export default function addSizes(layout, options = {}) {
  const simulator = layout.simulator;
  const graph = layout.graph;
  const store = simulator.store;
  const D = store.D;
  const sizeOf = options.size;
  if (typeof sizeOf !== 'function') throw new Error('Sizes need a size(node) function');
  const roomOf = options.room;
  if (roomOf !== undefined && typeof roomOf !== 'function') throw new Error('room should be a function room(node)');
  const rooms = typeof roomOf === 'function';
  const margin = options.margin === undefined ? 1 : options.margin;
  if (!(margin >= 0 && margin < Infinity)) throw new Error('The margin between nodes should be a finite number that is not negative');
  const stiffness = options.stiffness === undefined ? STIFFNESS : options.stiffness;
  // How the CPU finds the close pairs of the push: 'grid' (the simulator's) or 'levels' (by size)
  const pairs = options.pairs === undefined ? 'auto' : options.pairs;
  if (pairs !== 'auto' && pairs !== 'grid' && pairs !== 'levels') throw new Error('pairs should be auto, grid or levels');

  // Half of every side of a node (the radius of a disc on every axis), whether it is a disc,
  // the mean of its sides, and the charge it pushes others with
  store.define('sizeHalf', Float64Array, D, 0);
  store.define('sizeRound', Float64Array, 1, 0);
  store.define('sizeSide', Float64Array, 1, 0);
  store.define('sizeCharge', Float64Array, 1, 1);
  // With rooms: half of every side of a node's room, where its middle is from the node's
  // position, and whether it is a disc (a node with no room of its own: its size)
  if (rooms) {
    store.define('roomHalf', Float64Array, D, 0);
    store.define('roomShift', Float64Array, D, 0);
    store.define('roomRound', Float64Array, 1, 0);
  }
  // Two nodes can overlap only when the middles of their rooms are closer than the sum of their
  // extents. `reach` is twice the largest extent and shift: no two positions of nodes that
  // overlap are farther apart.
  let extent = new Float64Array(0);
  let reach = 0;
  // The middles of the rooms (positions plus shifts), when rooms are off the positions
  let middles = new Float64Array(0);
  let shifted = false;
  const levels = createLevels(D);
  // The form of the push that is in the step now
  let pushes = null;
  // What grow() keeps between its calls
  let clumps = null;

  const stages = [];
  const chargeBefore = simulator.settings.repulsionCharge;
  if (options.charge !== false) {
    // A layout that is L times larger needs L^3 times the repulsion to keep its shape: springs
    // grow with L, the push of two charges falls with L^2. So a node whose springs are L times
    // longer because of its size gets L^1.5 times the charge.
    simulator.addNodeFormula('sizeCharge', {
      before: 'repulsion',
      formula: `sizeCharge = ${chargeBefore} * ((unit + sizeSide) / unit)^1.5`
    });
    simulator.repulsionCharge('sizeCharge');
    stages.push('sizeCharge');
  }
  if (options.springs !== false) {
    simulator.addLinkFormula('sizeSprings', { replace: 'springs', formula: springFormula(D), params: { tiny: TINY } });
    stages.push('sizeSprings');
  }
  simulator.applyEdits();
  refresh();
  if (options.spread !== false) spread();
  simulator.on('topology', refresh);
  if (options.separate !== false) layout.on('stable', onStable);

  return {
    /**
     * Reads the sizes of all nodes again. Call it when sizes changed; nodes that are added to
     * the graph are read without it.
     */
    refresh,

    /**
     * Moves the nodes that overlap, or are closer than the margin, until none is: each pair by
     * the shortest way apart, half of it each (a pinned node stays, and the other one moves all
     * the way); groups of nodes that keep overlapping grow as a whole. Returns
     * `{sweeps, overlaps}`: how many times it went over the pairs, and how many pairs still
     * overlap (0, unless `maxSweeps`, 1000 by default, was not enough or pinned nodes overlap).
     * It runs when the layout settles, unless the module was added with `separate: false`.
     */
    separate,

    /** The number of pairs of nodes that overlap or are closer than the margin */
    overlaps,

    /**
     * Spreads the positions out about their center when the nodes are closer together than
     * their sizes allow: until the nodes take at most half of the room. Pinned nodes stay.
     * Returns how many times farther apart the nodes are now (1: they had room). It runs once
     * when the module is added, unless it was added with `spread: false`.
     */
    spread,

    /**
     * Turns the drawing about its middle to the angle at which it shows largest in a frame of
     * the given shape: `width / height`, or `[width, height]`. A force layout has no up, so on a
     * phone held upright a drawing that settled wide stands up, and on a wide screen a tall one
     * lies down. Only the positions turn: boxes and rooms stay level, so names still read, and
     * the nodes are separated again afterwards. The springs and the repulsion don't change with a
     * turn, so a settled layout stays settled. It turns only when that shows the drawing at least
     * `gain` (1.1) times larger, and not in 3D or with pinned nodes. Returns the angle it turned,
     * in radians (counterclockwise).
     */
    turn,

    /**
     * Brings together the parts of the graph that no link joins (its connected components). A
     * force layout pushes them apart without end: a file of a code base whose folders don't
     * import each other settles as islands a screen apart. Each part moves as a whole, so it
     * keeps its shape, and they go in rows, the tallest first, left to right and top to bottom,
     * `gap` apart (the layout's spring length), in the row width that shows them largest in a
     * frame of the given shape (`width / height`, or `[width, height]`; 1 without it). Not in 3D
     * or with pinned nodes. Returns the number of parts it packed (0 when it moved nothing).
     */
    pack,

    /** 'grid' or 'levels': how the CPU finds the close pairs of the push now; null when there is no push */
    pairs: () => pushes,

    /** Takes the module out of the layout: its stages, its columns and its listeners */
    dispose() {
      layout.off('stable', onStable);
      simulator.off('topology', refresh);
      stages.forEach(name => simulator.removeStage(name));
      if (pushes) simulator.removeStage('sizePush');
      if (options.charge !== false) simulator.repulsionCharge(chargeBefore);
      ['sizeHalf', 'sizeRound', 'sizeSide', 'sizeCharge'].forEach(name => store.remove(name));
      if (rooms) ['roomHalf', 'roomShift', 'roomRound'].forEach(name => store.remove(name));
    }
  };

  // What the push and separate() keep apart: the rooms, or the sizes when there are no rooms
  function apart() {
    if (!rooms) return { half: store.sizeHalf, round: store.sizeRound, shift: null };
    return { half: store.roomHalf, round: store.roomRound, shift: shifted ? store.roomShift : null };
  }

  // The middles of the rooms: the positions themselves, or a copy moved by the shifts. What is
  // moved in the copy goes back to the positions with putBack()
  function middlesOf(shift) {
    const pos = store.pos;
    if (!shift) return pos;
    const length = store.n * D;
    if (middles.length < length) middles = new Float64Array(Math.max(length, (store.capacity || 0) * D));
    for (let i = 0; i < length; i++) middles[i] = pos[i] + shift[i];
    return middles;
  }

  function putBack(centers, shift) {
    if (centers === store.pos) return;
    const pos = store.pos;
    for (let i = 0, length = store.n * D; i < length; i++) pos[i] = centers[i] - shift[i];
  }

  function refresh() {
    const half = store.sizeHalf;
    const round = store.sizeRound;
    const side = store.sizeSide;
    const bodies = simulator.bodies;
    const n = store.n;
    if (extent.length < n) extent = new Float64Array(Math.max(n, store.capacity || 0));
    // The margin is kept along every axis, half of it by each of the two nodes
    const around = margin * Math.sqrt(D) / 2;
    let largest = 0;
    for (let row = 0; row < n; row++) {
      const node = graph.getNode(bodies[row].id);
      const size = sizeOf(node);
      let sum = 0;
      let diagonal = 0;
      if (Array.isArray(size)) {
        if (size.length !== D) throw new Error(`A box in ${D} dimensions has ${D} sides, not ${size.length}`);
        for (let k = 0; k < D; k++) {
          if (!(size[k] >= 0 && size[k] < Infinity)) throw new Error('A side of a node should be a finite number that is not negative');
          half[row * D + k] = size[k] / 2;
          sum += size[k];
          diagonal += size[k] * size[k] / 4;
        }
        round[row] = 0;
        // The centers of two boxes that touch at their corners are two half diagonals apart
        diagonal = Math.sqrt(diagonal);
      } else {
        // A number is the diameter of a disc, and nothing is a point
        const diameter = size === undefined || size === null ? 0 : size;
        if (!(diameter >= 0 && diameter < Infinity)) throw new Error('The size of a node should be a finite number, or an array of its sides');
        for (let k = 0; k < D; k++) half[row * D + k] = diameter / 2;
        round[row] = 1;
        sum = diameter * D;
        diagonal = diameter / 2;
      }
      side[row] = sum / D;
      extent[row] = diagonal + around;
      // How far from its position a node can touch another: its extent, and with a room off its
      // middle, how far the room's middle is
      let far = extent[row];
      if (rooms) far = readRoom(row, node, around);
      if (far > largest) largest = far;
    }
    reach = 2 * largest;
    store.changed('sizeHalf');
    store.changed('sizeRound');
    store.changed('sizeSide');
    if (rooms) {
      shifted = false;
      const shift = store.roomShift;
      for (let i = 0; i < n * D; i++) if (shift[i] !== 0) shifted = true;
      store.changed('roomHalf');
      store.changed('roomShift');
      store.changed('roomRound');
    }
    const count = levels.assign(extent, n, rooms ? store.roomHalf : half, margin);
    if (stiffness > 0) pushWith(pairs === 'auto' ? (count > 1 ? 'levels' : 'grid') : pairs);
  }

  // Reads the room of the node in `row` into the room columns, after its size was read: the
  // room's half sides, its middle from the position, and its extent (with `around`, the margin's
  // share). Without a room of its own a node keeps its size. The room's mean side is the side
  // the charge grows with: a disc with a long name under it takes the room of the two.
  // Returns how far from the node's position its room can touch another.
  function readRoom(row, node, around) {
    const half = store.roomHalf;
    const shift = store.roomShift;
    const box = roomOf(node);
    if (box === undefined || box === null) {
      for (let k = 0; k < D; k++) {
        half[row * D + k] = store.sizeHalf[row * D + k];
        shift[row * D + k] = 0;
      }
      store.roomRound[row] = store.sizeRound[row];
      return extent[row];
    }
    if (!Array.isArray(box) || box.length !== 2 * D) {
      throw new Error(`A room in ${D} dimensions is [${D} lowest coordinates, ${D} highest], from the node's position`);
    }
    let diagonal = 0, offset = 0, sum = 0;
    for (let k = 0; k < D; k++) {
      const low = box[k], high = box[D + k];
      if (!(low <= high && low > -Infinity && high < Infinity)) throw new Error('A room goes from its lowest to its highest coordinate, both finite');
      half[row * D + k] = (high - low) / 2;
      shift[row * D + k] = (high + low) / 2;
      diagonal += half[row * D + k] * half[row * D + k];
      offset += shift[row * D + k] * shift[row * D + k];
      sum += high - low;
    }
    store.roomRound[row] = 0;
    store.sizeSide[row] = sum / D;
    extent[row] = Math.sqrt(diagonal) + around;
    return extent[row] + Math.sqrt(offset);
  }

  // Puts the push into the step in one of its two forms
  function pushWith(form) {
    if (pushes === form) return;
    if (pushes) simulator.removeStage('sizePush');
    pushes = form;
    // One formula in both forms. With levels the CPU finds the pairs its own way (`run`), and
    // an engine that runs formulas (WebGPU) still runs the formula over one grid, which is fast
    // there: the layout stays on that engine whatever the sizes are
    simulator.addPairFormula('sizePush', {
      radius: () => reach,
      params: { margin, hard: context => stiffness * context.springCoefficient(), tiny: TINY },
      formula: rooms ? roomPushFormula(D) : pushFormula(D),
      run: form === 'levels' ? pushOverLevels : undefined
    });
  }

  // What pushFormula() says, for the pairs that the levels find.
  //
  // Where nodes are far too crowded (many of them on one spot, the middle of a layout of points
  // that just got its sizes), nearly every node overlaps every other, and going over all pairs
  // would cost as much as there are pairs. So a node is pushed by its first PARTNERS partners
  // only: enough to make room, at a cost that does not grow with the crowd.
  function pushOverLevels() {
    const { half, round, shift } = apart();
    // (the middles of the rooms: the push runs along the line between them)
    const pos = middlesOf(shift);
    const force = store.force;
    const hard = stiffness * simulator.springCoefficient();
    levels.build(pos, store.n);
    levels.forEachPair((i, j) => {
      const a = i * D;
      const b = j * D;
      const discs = round[i] && round[j];
      let r = 0;
      // The least, over the axes, of (how far apart the centers have to be) / (how far they are)
      let ratio = Infinity;
      for (let k = 0; k < D; k++) {
        const d = Math.abs(pos[b + k] - pos[a + k]);
        r += d * d;
        if (discs) continue;
        const h = half[a + k] + half[b + k] + margin;
        if (d >= h) return;
        const q = h / (d > TINY ? d : TINY);
        if (q < ratio) ratio = q;
      }
      r = Math.sqrt(r);
      // Nodes on one spot have no direction to push along; the repulsion takes them apart
      if (r === 0) return;
      const need = discs ? half[a] + half[b] + margin : r * ratio;
      if (!(need > r)) return;
      const s = hard * (need - r) / r;
      for (let k = 0; k < D; k++) {
        const f = s * (pos[b + k] - pos[a + k]);
        force[a + k] -= f;
        force[b + k] += f;
      }
    }, PARTNERS);
  }

  function spread() {
    const n = store.n;
    if (n < 2) return 1;
    const { half, shift } = apart();
    const pos = middlesOf(shift);
    const pinned = store.pinned;
    const center = new Float64Array(D);
    for (let i = 0; i < n * D; i++) center[i % D] += pos[i] / n;
    const variance = new Float64Array(D);
    for (let i = 0; i < n * D; i++) variance[i % D] += (pos[i] - center[i % D]) * (pos[i] - center[i % D]) / n;
    // The room the positions take: nodes spread evenly over a box with a side of sqrt(12) * d
    // are d from its middle on average (the standard deviation), along that side. Unlike the
    // box around all positions, this does not grow with a few nodes that are far out.
    let room = 1;
    for (let k = 0; k < D; k++) room *= Math.sqrt(12 * variance[k]);
    let taken = 0;
    for (let row = 0; row < n; row++) {
      let own = 1;
      for (let k = 0; k < D; k++) own *= 2 * half[row * D + k] + margin;
      taken += own;
    }
    const factor = Math.pow(ROOM * taken / room, 1 / D);
    // Nodes on one spot or on one line have no room that grows with them: the layout parts them
    if (!(factor > 1) || !Number.isFinite(factor)) return 1;
    for (let row = 0; row < n; row++) {
      if (pinned[row]) continue;
      for (let k = 0; k < D; k++) pos[row * D + k] = center[k] + (pos[row * D + k] - center[k]) * factor;
    }
    putBack(pos, shift);
    store.changed('pos');
    return factor;
  }

  function turn(frame, { gain = 1.1 } = {}) {
    const ratio = Array.isArray(frame) ? frame[0] / frame[1] : frame;
    if (!(ratio > 0 && ratio < Infinity)) throw new Error('turn() takes the shape of the frame: width / height, or [width, height]');
    const n = store.n;
    if (D !== 2 || n < 2) return 0;
    const pinned = store.pinned;
    for (let row = 0; row < n; row++) if (pinned[row]) return 0;
    const pos = store.pos;
    const { half, shift } = apart();
    let cx = 0, cy = 0;
    for (let row = 0; row < n; row++) {
      cx += pos[row * 2] / n;
      cy += pos[row * 2 + 1] / n;
    }
    // How large the drawing shows in the frame when its positions are turned by `angle`: the
    // box around the rooms, each at its turned position and as level as it was
    const scaleAt = angle => {
      const cos = Math.cos(angle), sin = Math.sin(angle);
      let left = Infinity, right = -Infinity, low = Infinity, high = -Infinity;
      for (let row = 0; row < n; row++) {
        const dx = pos[row * 2] - cx, dy = pos[row * 2 + 1] - cy;
        const x = cx + dx * cos - dy * sin + (shift ? shift[row * 2] : 0);
        const y = cy + dx * sin + dy * cos + (shift ? shift[row * 2 + 1] : 0);
        left = Math.min(left, x - half[row * 2]);
        right = Math.max(right, x + half[row * 2]);
        low = Math.min(low, y - half[row * 2 + 1]);
        high = Math.max(high, y + half[row * 2 + 1]);
      }
      return Math.min(ratio / Math.max(right - left, 1e-9), 1 / Math.max(high - low, 1e-9));
    };
    const now = scaleAt(0);
    let best = 0, largest = now;
    // (a degree that shows it barely larger than a smaller turn does is not worth taking)
    for (const degrees of ANGLES) {
      const scale = scaleAt(degrees * Math.PI / 180);
      if (scale > largest * 1.01) {
        largest = scale;
        best = degrees;
      }
    }
    if (largest < gain * now) return 0;
    const angle = best * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    for (let row = 0; row < n; row++) {
      const dx = pos[row * 2] - cx, dy = pos[row * 2 + 1] - cy;
      pos[row * 2] = cx + dx * cos - dy * sin;
      pos[row * 2 + 1] = cy + dx * sin + dy * cos;
    }
    store.changed('pos');
    separate();
    return angle;
  }

  function pack(frame = 1, { gap } = {}) {
    const ratio = Array.isArray(frame) ? frame[0] / frame[1] : frame;
    if (!(ratio > 0 && ratio < Infinity)) throw new Error('pack() takes the shape of the frame: width / height, or [width, height]');
    const space = gap === undefined ? simulator.settings.springLength : gap;
    if (!(space >= 0 && space < Infinity)) throw new Error('The gap between the parts should be a finite number that is not negative');
    const n = store.n;
    if (D !== 2 || n < 2) return 0;
    const pinned = store.pinned;
    for (let row = 0; row < n; row++) if (pinned[row]) return 0;
    const bodies = simulator.bodies;
    const rowOf = new Map();
    for (let row = 0; row < n; row++) rowOf.set(bodies[row].id, row);
    // The parts: rows joined by links, each named by one of its rows
    const parent = new Int32Array(n);
    for (let row = 0; row < n; row++) parent[row] = row;
    const find = row => {
      while (parent[row] !== row) row = parent[row] = parent[parent[row]];
      return row;
    };
    graph.forEachLink(link => {
      const a = rowOf.get(link.fromId), b = rowOf.get(link.toId);
      if (a !== undefined && b !== undefined) parent[find(a)] = find(b);
    });
    const byRoot = new Map();
    const pos = store.pos;
    const { half, shift } = apart();
    for (let row = 0; row < n; row++) {
      const root = find(row);
      let part = byRoot.get(root);
      if (!part) byRoot.set(root, part = { rows: [], left: Infinity, right: -Infinity, low: Infinity, high: -Infinity });
      part.rows.push(row);
      const x = pos[row * 2] + (shift ? shift[row * 2] : 0), y = pos[row * 2 + 1] + (shift ? shift[row * 2 + 1] : 0);
      part.left = Math.min(part.left, x - half[row * 2]);
      part.right = Math.max(part.right, x + half[row * 2]);
      part.low = Math.min(part.low, y - half[row * 2 + 1]);
      part.high = Math.max(part.high, y + half[row * 2 + 1]);
    }
    if (byRoot.size < 2) return 0;
    // The tallest first, then the widest (next fit by decreasing height)
    const parts = [...byRoot.values()];
    parts.forEach(part => {
      part.width = part.right - part.left + space;
      part.height = part.high - part.low + space;
    });
    parts.sort((a, b) => b.height - a.height || b.width - a.width);
    // Where each part goes in rows no wider than `width`: the left of its box, and its top
    // below the top of the first row (y grows up)
    const place = width => {
      const at = [];
      let x = 0, top = 0, rowHeight = 0, widest = 0;
      for (const part of parts) {
        if (x > 0 && x + part.width > width) {
          top += rowHeight;
          x = 0;
          rowHeight = 0;
        }
        at.push([x, top]);
        x += part.width;
        widest = Math.max(widest, x);
        rowHeight = Math.max(rowHeight, part.height);
      }
      // (without the gap after the last part of a row and under the last row)
      return { at, width: widest - space, height: top + rowHeight - space };
    };
    // The row width that shows them largest in the frame: from the widest part to all in a row
    let total = 0, widest = 0;
    parts.forEach(part => {
      total += part.width;
      widest = Math.max(widest, part.width);
    });
    let best = null, largest = -Infinity;
    for (let i = 0; i <= 40; i++) {
      const tried = place(widest * Math.pow(total / widest, i / 40) * (1 + 1e-9));
      const scale = Math.min(ratio / tried.width, 1 / tried.height);
      if (scale > largest * (1 + 1e-9)) {
        largest = scale;
        best = tried;
      }
    }
    // They stay about the middle of the largest part
    const first = parts[0];
    const left0 = (first.left + first.right) / 2 - best.width / 2, top0 = (first.low + first.high) / 2 + best.height / 2;
    parts.forEach((part, i) => {
      const dx = left0 + best.at[i][0] - part.left;
      const dy = top0 - best.at[i][1] - part.high;
      for (const row of part.rows) {
        pos[row * 2] += dx;
        pos[row * 2 + 1] += dy;
      }
    });
    store.changed('pos');
    return parts.length;
  }

  function onStable(isStable) {
    if (isStable) separate();
  }

  function separate({ maxSweeps = 1000 } = {}) {
    if (store.n < 2) return { sweeps: 0, overlaps: 0 };
    // The rooms are moved by their middles, and the positions follow at the end
    const { half, round, shift } = apart();
    const pos = middlesOf(shift);
    const pinned = store.pinned;
    // Nodes end up a little farther apart than the margin, so that rounding never leaves them closer
    const slack = 1e-9 * reach;
    let sweeps = 0;
    let stuck = 0;
    // Sweeps over the pairs that are left before the clumps grow again, and growths in a row
    let pairSweeps = 0;
    let growths = 0;
    for (; sweeps < maxSweeps; sweeps++) {
      let moved = 0;
      stuck = 0;
      // Clumps of nodes that overlap grow first, and as long as that makes much room: growing
      // keeps the arrangement of a clump, while two nodes that are deep in each other and part
      // all the way jump over their neighbors. Pairs that part half of the way each would also
      // need as many sweeps as a row of nodes is long, squared, to make room in its middle.
      if (!pairSweeps) {
        const grew = grow(pos, half, round);
        if (!grew) break;
        growths++;
        if (grew < MUCH_GROWTH || growths === MOST_GROWTHS) {
          pairSweeps = PAIR_SWEEPS;
          growths = 0;
        }
        continue;
      }
      pairSweeps--;
      levels.build(pos, store.n);
      levels.forEachPair((i, j) => {
        const a = i * D;
        const b = j * D;
        const discs = round[i] && round[j];
        // Two boxes are apart as soon as they are apart along one axis, and the axis along which
        // they are the least into each other is the shortest way apart
        let over = Infinity;
        let axis = -1;
        let sign = 1;
        let r = 0;
        for (let k = 0; k < D; k++) {
          const d = pos[b + k] - pos[a + k];
          r += d * d;
          if (discs) continue;
          const into = half[a + k] + half[b + k] + margin - Math.abs(d);
          if (into <= 0) return;
          if (into < over) {
            over = into;
            axis = k;
            sign = d >= 0 ? 1 : -1;
          }
        }
        if (discs) {
          r = Math.sqrt(r);
          over = half[a] + half[b] + margin - r;
          if (over <= 0) return;
        }
        if (pinned[i] && pinned[j]) {
          stuck++;
          return;
        }
        moved++;
        const move = over + slack;
        // The share of the way that the first of the two goes
        const first = pinned[i] ? 0 : pinned[j] ? 1 : 0.5;
        if (axis >= 0) {
          pos[a + axis] -= sign * move * first;
          pos[b + axis] += sign * move * (1 - first);
        } else if (r > 0) {
          for (let k = 0; k < D; k++) {
            const step = (pos[b + k] - pos[a + k]) / r * move;
            pos[a + k] -= step * first;
            pos[b + k] += step * (1 - first);
          }
        } else {
          // Two discs on one spot have no line between them: any axis will do
          pos[a] -= move * first;
          pos[b] += move * (1 - first);
        }
      });
      if (!moved) break;
    }
    if (sweeps) {
      putBack(pos, shift);
      store.changed('pos');
    }
    return { sweeps, overlaps: sweeps < maxSweeps ? stuck : overlaps() };
  }

  // Nodes that overlap, directly or through others, are a clump. Every clump of three nodes or
  // more grows about its center, along each axis by what its pairs that have to part along that
  // axis need on average (two discs part along all axes). A pair counts with MAX_GROWTH at
  // most, so that a few deep pairs do not blow up a clump of many, and a pair that needs more
  // than DEEP does not count: nodes on one spot never part by growing.
  //
  // Moving pairs apart leaves a long tail of pairs that overlap by very little: every move
  // makes another pair touch. When no pair needs more than LAST_GROWTH, all nodes grow apart
  // about the center of the layout by what the worst pair needs, which ends it: growing all
  // nodes apart makes no new overlaps.
  //
  // Returns 0 when no nodes overlapped, and otherwise the most that a clump grew (at least 1).
  // `pos` has the middles of the rooms (or the positions), `half` and `round` what separate() keeps apart
  function grow(pos, half, round) {
    const n = store.n;
    const pinned = store.pinned;
    if (!clumps || clumps.parent.length < n) {
      clumps = { parent: new Int32Array(n), count: new Int32Array(n), center: new Float64Array(n * D), need: new Float64Array(n * D), pairs: new Int32Array(n * D) };
    }
    const { parent, count, center, need, pairs: pairsOf } = clumps;
    for (let i = 0; i < n; i++) parent[i] = i;
    const rootOf = i => {
      while (parent[i] !== i) {
        parent[i] = parent[parent[i]];
        i = parent[i];
      }
      return i;
    };
    // [first node, axis or -1 for all axes, how many times farther apart] of every pair that overlaps
    const found = [];
    // What the worst pair needs along every axis
    const worst = new Float64Array(D).fill(1);
    let deep = false;
    levels.build(pos, n);
    levels.forEachPair((i, j) => {
      const a = i * D;
      const b = j * D;
      const discs = round[i] && round[j];
      let axis = -1;
      let ratio = Infinity;
      let r = 0;
      for (let k = 0; k < D; k++) {
        const d = Math.abs(pos[b + k] - pos[a + k]);
        r += d * d;
        if (discs) continue;
        const h = half[a + k] + half[b + k] + margin;
        if (d >= h) return;
        // The axis along which the two are the least into each other
        if (axis < 0 || h - d < ratio) {
          ratio = h - d;
          axis = k;
        }
      }
      let times;
      if (discs) {
        r = Math.sqrt(r);
        const h = half[a] + half[b] + margin;
        if (r >= h) return;
        times = h / r;
      } else {
        const d = Math.abs(pos[b + axis] - pos[a + axis]);
        times = (half[a + axis] + half[b + axis] + margin) / d;
      }
      parent[rootOf(i)] = rootOf(j);
      if (times <= DEEP) found.push(i, axis, times < MAX_GROWTH ? times : MAX_GROWTH);
      else deep = true;
      // Two pinned nodes that overlap stay as they are, whatever the others do
      if (pinned[i] && pinned[j]) return;
      for (let k = 0; k < D; k++) if ((axis < 0 || axis === k) && times > worst[k]) worst[k] = times;
    });
    if (!found.length) return deep ? 1 : 0;
    if (worst.every(times => times <= LAST_GROWTH)) {
      const middle = new Float64Array(D);
      for (let i = 0; i < n * D; i++) middle[i % D] += pos[i] / n;
      for (let i = 0; i < n; i++) {
        if (pinned[i]) continue;
        // A little more than needed, so that rounding leaves no pair closer than the margin
        for (let k = 0; k < D; k++) pos[i * D + k] = middle[k] + (pos[i * D + k] - middle[k]) * worst[k] * (1 + 1e-9);
      }
      return 1;
    }
    count.fill(0, 0, n);
    center.fill(0, 0, n * D);
    need.fill(0, 0, n * D);
    pairsOf.fill(0, 0, n * D);
    for (let i = 0; i < n; i++) {
      const root = rootOf(i);
      count[root]++;
      for (let k = 0; k < D; k++) center[root * D + k] += pos[i * D + k];
    }
    for (let f = 0; f < found.length; f += 3) {
      const root = rootOf(found[f]);
      const axis = found[f + 1];
      for (let k = 0; k < D; k++) {
        if (axis >= 0 && axis !== k) continue;
        need[root * D + k] += found[f + 2];
        pairsOf[root * D + k]++;
      }
    }
    let most = 1;
    for (let i = 0; i < n; i++) {
      const root = rootOf(i);
      if (count[root] < 3 || pinned[i]) continue;
      for (let k = 0; k < D; k++) {
        if (!pairsOf[root * D + k]) continue;
        const times = need[root * D + k] / pairsOf[root * D + k];
        const middle = center[root * D + k] / count[root];
        pos[i * D + k] = middle + (pos[i * D + k] - middle) * times;
        if (times > most) most = times;
      }
    }
    return most;
  }

  function overlaps() {
    if (store.n < 2) return 0;
    const { half, round, shift } = apart();
    const pos = middlesOf(shift);
    let count = 0;
    levels.build(pos, store.n);
    levels.forEachPair((i, j) => {
      const a = i * D;
      const b = j * D;
      if (round[i] && round[j]) {
        let r = 0;
        for (let k = 0; k < D; k++) r += (pos[b + k] - pos[a + k]) * (pos[b + k] - pos[a + k]);
        if (half[a] + half[b] + margin - Math.sqrt(r) > 0) count++;
        return;
      }
      for (let k = 0; k < D; k++) {
        if (half[a + k] + half[b + k] + margin - Math.abs(pos[b + k] - pos[a + k]) <= 0) return;
      }
      count++;
    });
    return count;
  }
}

// A distance that stands for zero where a distance along an axis is divided by
const TINY = 1e-12;
// How hard two nodes that overlap push apart, in spring coefficients per unit of overlap. A node
// in a crowd touches several others at once, and the integrator's step is as long as the springs
// allow: with a push a few times stiffer than a spring, such nodes overshoot on every step and
// shake. Measured on a dense graph (360 nodes in groups, 1,505 links) after 600 steps, nodes
// move 0.04 units per step without sizes, 0.07 with this stiffness, 0.10 with 3 and 0.94 with 10.
const STIFFNESS = 1;
// The push over levels tests a node against this many partners at most
const PARTNERS = 48;
// spread() leaves the nodes this many times the room they take
const ROOM = 2;
// In separate(), a pair of a clump asks for no more growth than this at once...
const MAX_GROWTH = 1.5;
// ...and a pair that has to be more than this many times farther apart asks for none
const DEEP = 8;
// Clumps grow again right away while one of them grew at least this much, but no more than
// MOST_GROWTHS times in a row. Then the pairs that are left part, in PAIR_SWEEPS sweeps.
const MUCH_GROWTH = 1.1;
const MOST_GROWTHS = 8;
const PAIR_SWEEPS = 3;
// When no pair has to be more than this many times farther apart, the whole layout grows by it
const LAST_GROWTH = 1.03;

const axesOf = D => Array.from({ length: D }, (_, k) => k);
const along = (vector, k) => `dot(${vector}, axis(${k}))`;
const least = values => values.reduce((a, b) => `min(${a}, ${b})`);

// The stock spring, `pull = coefficient * (r - length)`, with the distance measured between the
// borders of the two nodes. From the center of a box to its border along the link it is
// r * the least over the axes of (half side / distance along the axis); for a disc, its radius.
function springFormula(D) {
  const axes = axesOf(D);
  const lines = ['d = pos_j - pos_i'];
  for (const k of axes) lines.push(`a${k} = max(abs(${along('d', k)}), tiny)`);
  for (const end of ['i', 'j']) {
    const box = least(axes.map(k => `${along(`sizeHalf_${end}`, k)} / a${k}`));
    lines.push(`reach${end} = sizeRound_${end} > 0.5 ? ${along(`sizeHalf_${end}`, 0)} : r * ${box}`);
  }
  lines.push('pull = coefficient * (r - length - reachi - reachj)');
  return lines.join('; ');
}

// Two nodes that overlap push apart along the line between their centers, by how much farther
// apart the centers have to be in that direction for the nodes to be the margin apart. For two
// boxes the centers have to be r * the least over the axes of (sum of half sides + margin) /
// (distance along the axis) apart. A disc next to a box counts as the box around it.
function pushFormula(D) {
  const axes = axesOf(D);
  const lines = ['d = pos_j - pos_i'];
  for (const k of axes) {
    lines.push(`h${k} = ${along('sizeHalf_i', k)} + ${along('sizeHalf_j', k)} + margin`);
    lines.push(`a${k} = max(abs(${along('d', k)}), tiny)`);
  }
  const boxes = least(axes.map(k => `h${k} / a${k}`));
  lines.push(`need = (sizeRound_i > 0.5 && sizeRound_j > 0.5) ? h0 : r * ${boxes}`);
  lines.push('push = hard * max(0, need - r)');
  return lines.join('; ');
}

// pushFormula() between rooms. A room's middle is the node's position moved by its shift, and
// two rooms push apart along the line between their middles: the stage's own push runs along
// the line between the positions, so this one adds into the forces itself.
function roomPushFormula(D) {
  const axes = axesOf(D);
  const lines = ['c = pos_j + roomShift_j - pos_i - roomShift_i', 'rc = max(length(c), tiny)'];
  for (const k of axes) {
    lines.push(`h${k} = ${along('roomHalf_i', k)} + ${along('roomHalf_j', k)} + margin`);
    lines.push(`a${k} = max(abs(${along('c', k)}), tiny)`);
  }
  const boxes = least(axes.map(k => `h${k} / a${k}`));
  lines.push(`need = (roomRound_i > 0.5 && roomRound_j > 0.5) ? h0 : rc * ${boxes}`);
  lines.push('s = hard * max(0, need - rc) / rc');
  lines.push('force_i -= s * c');
  lines.push('force_j += s * c');
  return lines.join('; ');
}

/**
 * Finds the pairs of bodies that may touch, when bodies have very different sizes.
 *
 * Every body has an extent: two bodies can touch only when their centers are closer than the
 * sum of their extents. Bodies are sorted into levels by their extent: the bodies of a level
 * are at most twice as large as each other. Each level has a grid of its own. Along every
 * axis its cells are as wide as the widest body of the level and of the levels below (and the
 * margin), so names that are long and flat get cells that are long and flat. A body and a
 * partner that is not in a lower level are then closer than one cell of the partner's level,
 * along every axis.
 *
 * Partners of the same level are found in the cells around a body. For two levels there are
 * two ways, and assign() picks one for every two levels:
 *  - down: a body of the higher level goes over the cells of the lower level that its box
 *    covers. The cells are small, so nearly all bodies it finds there do touch it. This is the
 *    usual way: there are fewer large bodies than small ones;
 *  - up: a body of the lower level looks into the cells around itself in the higher level. It
 *    finds more bodies that do not touch it, but it never looks into more than 3^D cells: the
 *    way to go when a few bodies are so large that they cover very many small cells.
 *
 * All levels share one table of buckets, as the simulator's own grid does.
 */
function createLevels(D) {
  const offsetCount = Math.pow(3, D);
  const offsets = new Int32Array(offsetCount * D);
  for (let o = 0; o < offsetCount; o++) {
    for (let k = 0, rest = o; k < D; k++, rest = (rest / 3) | 0) offsets[o * D + k] = (rest % 3) - 1;
  }
  // Of the 3^D cells around a body, the one in the middle is its own
  const ownCell = (offsetCount - 1) / 2;
  // Level of every body (-1: it touches nothing), and the size of a cell of every level along
  // every axis
  let level = new Int8Array(0);
  const cellSize = new Float64Array(MAX_LEVELS * D);
  // For every level, the levels above that its bodies look up into, and the levels below that
  // its bodies go down into
  const up = [];
  const down = [];
  let levelCount = 0;
  // Cell of every body in its own level, and the bodies sorted by bucket
  let cells = new Int32Array(0);
  let bucketOf = new Int32Array(0);
  let sorted = new Int32Array(0);
  let bucketStart = new Int32Array(1);
  let next = new Int32Array(0);
  let tableMask = 0;
  let pos = null;
  let half = null;
  let margin = 0;
  let n = 0;
  const cell = new Int32Array(D);
  const from = new Int32Array(D);
  const to = new Int32Array(D);

  return { assign, build, forEachPair };

  /**
   * Sorts `count` bodies into levels by `extent`. `halves` has half of every side of every body
   * (D numbers for a body), and `between` is the margin that two bodies keep. Returns the
   * number of levels that have bodies.
   */
  function assign(extent, count, halves, between) {
    if (level.length < count) level = new Int8Array(extent.length);
    let largest = 0;
    for (let i = 0; i < count; i++) if (extent[i] > largest) largest = extent[i];
    // The last level has the largest body and those that are at most twice as small, the level
    // below has the bodies that are two to four times as small, and so on. Bodies that are far
    // smaller than the largest share the first level, so levels never run out.
    const top = MAX_LEVELS - 1;
    const bodies = new Int32Array(MAX_LEVELS);
    cellSize.fill(0);
    half = halves;
    margin = between;
    for (let i = 0; i < count; i++) {
      if (!(extent[i] > 0)) {
        level[i] = -1;
        continue;
      }
      const l = Math.max(0, top - Math.floor(Math.log2(largest / extent[i])));
      level[i] = l;
      bodies[l]++;
      for (let k = 0; k < D; k++) {
        const wide = 2 * halves[i * D + k] + between;
        if (wide > cellSize[l * D + k]) cellSize[l * D + k] = wide;
      }
    }
    levelCount = 0;
    for (let l = 0; l < MAX_LEVELS; l++) {
      up[l] = [];
      down[l] = [];
      if (bodies[l]) levelCount++;
      // A cell is never narrower than a cell of the level below: a body that looks up stays
      // within the cells around it
      for (let k = 0; k < D; k++) {
        if (l > 0 && cellSize[(l - 1) * D + k] > cellSize[l * D + k]) cellSize[l * D + k] = cellSize[(l - 1) * D + k];
        // A level of points: any cell will do
        if (bodies[l] && !(cellSize[l * D + k] > 0)) cellSize[l * D + k] = 2 * largest;
      }
    }
    for (let low = 0; low < MAX_LEVELS; low++) {
      if (!bodies[low]) continue;
      for (let high = low + 1; high < MAX_LEVELS; high++) {
        if (!bodies[high]) continue;
        // Going down finds several times fewer bodies that do not touch, so it may look into
        // a few times more cells than looking up does
        let cellsDown = bodies[high];
        for (let k = 0; k < D; k++) cellsDown *= cellSize[high * D + k] / cellSize[low * D + k] + 2;
        const cellsUp = bodies[low] * offsetCount;
        if (cellsDown <= 4 * cellsUp) down[high].push(low);
        else up[low].push(high);
      }
    }
    return levelCount;
  }

  /** Sorts `count` bodies at `positions` into the cells of their levels */
  function build(positions, count) {
    pos = positions;
    n = count;
    if (cells.length < n * D) {
      cells = new Int32Array(n * D);
      bucketOf = new Int32Array(n);
      sorted = new Int32Array(n);
    }
    let tableSize = 1;
    while (tableSize < 2 * n) tableSize *= 2;
    if (bucketStart.length !== tableSize + 1) {
      bucketStart = new Int32Array(tableSize + 1);
      next = new Int32Array(tableSize);
    } else bucketStart.fill(0);
    tableMask = tableSize - 1;
    for (let i = 0; i < n; i++) {
      const l = level[i];
      if (l < 0) continue;
      for (let k = 0; k < D; k++) cells[i * D + k] = Math.floor(pos[i * D + k] / cellSize[l * D + k]);
      const bucket = hash(cells, i * D, l);
      bucketOf[i] = bucket;
      bucketStart[bucket + 1] += 1;
    }
    for (let b = 0; b < tableSize; b++) bucketStart[b + 1] += bucketStart[b];
    // A counting sort: `next` is the next free place of each bucket
    next.set(bucketStart.subarray(0, tableSize));
    for (let i = 0; i < n; i++) if (level[i] >= 0) sorted[next[bucketOf[i]]++] = i;
  }

  function hash(coordinates, offset, l) {
    let h = 0x165667b1 ^ Math.imul(l + 1, 0x9e3779b1);
    for (let k = 0; k < D; k++) {
      h = Math.imul(h ^ coordinates[offset + k], 0x27d4eb2d);
      h ^= h >>> 15;
    }
    return h & tableMask;
  }

  /**
   * Calls `fn(i, j)` once for every pair of bodies that may touch (and for some that do not:
   * `fn` tests them). Positions may change while it runs; pairs are found by the cells that
   * build() saw. With `limit`, a body gets no more partners than that (it can still be the
   * partner of others).
   */
  function forEachPair(fn, limit = Infinity) {
    for (let i = 0; i < n; i++) {
      const own = level[i];
      if (own < 0) continue;
      const at = i * D;
      let partners = 0;
      // Its own level. Every pair comes once: in its own cell a body takes the partners after
      // it, and of the cells around it only the half that comes after its own (the bodies of
      // the other half find it from their side).
      for (let o = ownCell; o < offsetCount; o++) {
        for (let k = 0; k < D; k++) cell[k] = cells[at + k] + offsets[o * D + k];
        partners = inCell(fn, i, own, o === ownCell ? i : -1, partners, limit);
      }
      const above = up[own];
      for (let u = 0; u < above.length && partners <= limit; u++) {
        const l = above[u];
        for (let k = 0; k < D; k++) from[k] = Math.floor(pos[at + k] / cellSize[l * D + k]);
        for (let o = 0; o < offsetCount; o++) {
          for (let k = 0; k < D; k++) cell[k] = from[k] + offsets[o * D + k];
          partners = inCell(fn, i, l, -1, partners, limit);
        }
      }
      const below = down[own];
      for (let u = 0; u < below.length && partners <= limit; u++) {
        const l = below[u];
        // Half of a body of that level and half of the margin are at most half of its cell:
        // farther than this from the center of the box, along any axis, it does not touch the box
        for (let k = 0; k < D; k++) {
          const size = cellSize[l * D + k];
          const far = half[at + k] + (margin + size) / 2;
          from[k] = Math.floor((pos[at + k] - far) / size);
          to[k] = Math.floor((pos[at + k] + far) / size);
          cell[k] = from[k];
        }
        for (;;) {
          partners = inCell(fn, i, l, -1, partners, limit);
          let k = 0;
          for (; k < D; k++) {
            if (++cell[k] <= to[k]) break;
            cell[k] = from[k];
          }
          if (k === D) break;
        }
      }
    }
  }

  // Gives the bodies of level `l` in `cell` to `fn` as partners of `i`: those after `after`,
  // while `i` has no more partners than `limit`. Returns the new number of partners.
  function inCell(fn, i, l, after, partners, limit) {
    if (partners > limit) return partners;
    const bucket = hash(cell, 0, l);
    for (let s = bucketStart[bucket], end = bucketStart[bucket + 1]; s < end; s++) {
      const j = sorted[s];
      // A bucket can hold bodies of other cells and levels too
      if (level[j] !== l || j <= after) continue;
      let same = true;
      for (let k = 0; k < D; k++) if (cells[j * D + k] !== cell[k]) same = false;
      if (!same) continue;
      if (++partners > limit) return partners;
      fn(i, j);
    }
    return partners;
  }
}

// More levels than sizes can need: the cells of the last one are a billion times the first
const MAX_LEVELS = 32;
