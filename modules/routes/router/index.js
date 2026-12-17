// chips: foreign keys routed the way a chip router routes wires.
//
// The drawing is a two-layer routing grid in the "reserved layer" model of channel routing:
// horizontal runs live on one layer, vertical runs on the other, and a bend is a via between them.
// Two lines on one layer in one cell are a short (one line hides the other); a horizontal and a
// vertical line in one cell are legal (a right-angle crossing, the cheap kind to read). Tables are
// blockages (by their outlines: a box, or any shape the view draws, outline.js), row ends are
// pins (on any side of a table; a link end that names no row may end anywhere on the outline),
// end marks are keep-out zones, and links that point at the same key row with the same end mark
// are one net, routed as a Steiner tree (a trunk with junction dots).
// Nets negotiate for the gaps between tables as in PathFinder (McMurchie and Ebeling): at first
// they may share cells, then a price that grows on crowded cells, and a history that remembers
// them, push nets apart until no cell is shared. A pair that still crosses twice is untangled.
// Last, wire spreading moves every run off its track into the middle of the room around it,
// keeping the topology the router chose. See IDEA.md.
import {createGrid, COST, LATE} from './grid.js';
import {outlineOf, kindNamed, SIDES} from './outline.js';
import {buildNets, negotiate, refine, untangle, repair, tangleCount, crowded} from './nets.js';
import {keep, memoOf} from './keep.js';
import {draw, RADIUS} from './draw.js';

const REPAIRS = 2;       // rounds of the drawing check
const SPREADS = 3;       // after a drag: how many times the nets to route may take in fixed ones

/**
 * A router that keeps its grid's arrays between calls: one per view. route(scene, options) is a
 * pure function of the scene and options.previous (see IDEA.md for the interface): given the
 * result of the call before (as a table is dragged), the nets the change can not have touched
 * are kept as they were, and the others prefer their previous routes (keep.js).
 */
export function createRouter() {
  const grid = createGrid();
  grid.deadline = Infinity;
  // options.deadline: a time (as performance.now() has it) past which the routing is given up:
  // it then returns null. A page whose nodes still move routes only what it can afford to.
  return function routeScene(scene, options = {}) {
    grid.deadline = options.deadline === undefined ? Infinity : options.deadline;
    try {
      return routeNow(scene, options);
    } catch (error) {
      if (error === LATE) return null;
      throw error;
    } finally {
      grid.deadline = Infinity;
    }
  };

  function routeNow(scene, options) {
    // (options.phase, if given, hears the time and the search work each phase took)
    let clock = performance.now(), work = 0;
    const phase = name => {
      // (a routing that is done is kept, late or not)
      if (name !== 'check' && performance.now() > grid.deadline) throw LATE;
      if (!options.phase) return;
      const now = performance.now();
      options.phase(name, now - clock, grid.work - work);
      clock = now;
      work = grid.work;
    };
    const {tables, links} = clean(scene);
    if (!tables.size) return withMemo({routes: {}, junctions: [], lines: {}, radius: RADIUS, unrouted: []}, null);
    const outlines = new Map([...tables].map(([id, t]) => [id, outlineOf(t, kindNamed(t.shape), t.corner, grid.profiles)]));
    grid.reset([...outlines.values()]);
    grid.debug = options.debug || null;
    grid.fails = 0;
    grid.freeWork = 0;
    const nets = buildNets({links}, grid, outlines);
    const memo = options.previous && options.previous.memo;
    const movable = memo ? keep(grid, nets, outlines, memo) : null;
    phase('grid');
    negotiate(grid, nets, movable);
    // (a net to route that could only get through by sharing a kept net's state: that net moves too)
    for (let round = 0; movable && round < SPREADS; ++round) {
      const stuck = crowded(grid, nets).filter(net => !movable.has(net));
      if (!stuck.length) break;
      for (const net of stuck) movable.add(net);
      negotiate(grid, nets, movable);
    }
    phase('negotiate');
    // One more pass with everything in place: nets routed early now see the ones routed after them
    refine(grid, nets, movable);
    phase('refine');
    untangle(grid, nets, movable);
    phase('untangle');
    if (options.inspect) options.inspect(grid, nets);   // (for tools: the grid routes before drawing)
    // (after a drag only the nets being routed may move for the check)
    const ours = list => movable ? list.filter(f => movable.has(nets[f.net])) : list;
    let faults = [];
    let result = draw(grid, nets, faults);
    let drawn = nets.map(net => net.drawn);   // (where the kept drawing put each run, for the memo)
    faults = ours(faults);
    phase('draw');
    // The drawing check: nets the drawing could not keep apart are routed again where the drawing
    // failed, and the new drawing is kept if it has fewer faults, no more tangles and the routes
    // cost no more than two crossings per fault gone
    for (let round = 0; round < REPAIRS && faults.length; ++round) {
      const tangled = tangleCount(grid, nets);
      const {price, undo} = repair(grid, nets, faults, movable);
      // (dearer than even a drawing with no fault left may be: not worth drawing)
      if (price > 2 * COST.cross * faults.length) { undo(); break; }
      let again = [];
      const next = draw(grid, nets, again);
      again = ours(again);
      if (grid.debug) {
        const list = f => f.map(x => `${x.kind} ${nets[x.net].items[0].link.id} (${x.at.map(n => n.toFixed(1))})`).join(', ');
        grid.debug(`check ${round}: faults ${faults.length} -> ${again.length}, price ${price.toFixed(1)}: ${list(faults)} -> ${list(again)}`);
      }
      if (again.length < faults.length && tangleCount(grid, nets) <= tangled && price <= 2 * COST.cross * (faults.length - again.length)) {
        result = next;
        faults = again;
        drawn = nets.map(net => net.drawn);
      } else {
        undo();
        break;
      }
    }
    nets.forEach((net, i) => { net.drawn = drawn[i]; });
    phase('check');
    // (only if no route was found at all: on an open grid one always is)
    result.unrouted = [];
    for (const link of links) if (!result.routes[link.id]) fallback(link, tables, result);
    if (options.stats) options.stats({fails: grid.fails, work: grid.work, searches: grid.searches, freeWork: grid.freeWork, tiles: grid.tiles, routed: movable ? movable.size : nets.length, nets: nets.length});
    return withMemo(result, memoOf(grid, nets, outlines));
  }
}

// The memo the next call keeps routes by: on the result, but not enumerable (JSON leaves it out)
function withMemo(result, memo) {
  return Object.defineProperty(result, 'memo', {value: memo, enumerable: false});
}

/** Routes one scene with a router of its own (no state kept between calls) */
export default function route(scene, options = {}) {
  return createRouter()(scene, options);
}

// The tables and links the router can use: a table with a finite box (and a shape the view has,
// if it names one), a link between ends that are there: rows of their tables, or tables (an end
// that names no row is the whole table: a free end). Anything else is left out quietly (a link to
// a missing table or row gets no route).
//
// Each end the links have is made one record, the same for every link that ends there: its
// table, an id (the row's, or the table's for a free end), the sides it may be left from, where
// on them (a row's y across a left or right side, its x across a top or a bottom), its band, and
// its middle (mx, my: where the end is, for ordering the links by how far they run).
function clean(scene) {
  const tables = new Map();
  const finite = v => typeof v === 'number' && Number.isFinite(v);
  for (const t of (scene && scene.tables) || []) {
    if (!t || t.id === undefined || !finite(t.x) || !finite(t.y) || !finite(t.width) || !finite(t.height) || t.width < 0 || t.height < 0) continue;
    if (kindNamed(t.shape) < 0 || (t.corner !== undefined && !finite(t.corner))) continue;
    if (!tables.has(t.id)) tables.set(t.id, t);
  }
  // The sides an end may be left from: its own (`sides` of a row, `side` of a link end: a name or
  // a list), each in the order SIDES has them; null where they name no side
  const sidesOf = (named, all) => {
    if (named === undefined || named === null) return all;
    const list = Array.isArray(named) ? named : [named];
    const known = Object.keys(SIDES).filter(side => list.includes(side));
    return known.length && known.length === new Set(list).size ? known : null;
  };
  const crossesLevel = sides => sides.includes('left') || sides.includes('right');
  const crossesUpright = sides => sides.includes('top') || sides.includes('bottom');
  const rowOf = end => {
    const t = end && tables.get(end.table);
    if (!t || !Array.isArray(t.rows)) return null;
    return t.rows.find(r => {
      if (!r || r.name !== end.row) return false;
      const sides = sidesOf(r.sides, ['left', 'right']);
      return sides && (!crossesLevel(sides) || finite(r.y)) && (!crossesUpright(sides) || finite(r.x));
    }) || null;
  };
  const endOf = end => {
    const t = end && tables.get(end.table);
    if (!t) return null;
    const free = end.row === undefined || end.row === null;
    const row = free ? null : rowOf(end);
    if (!free && !row) return null;
    const all = free ? Object.keys(SIDES) : sidesOf(row.sides, ['left', 'right']);
    const asked = sidesOf(end.side, all);
    const sides = asked && all.filter(side => asked.includes(side));
    if (!sides || !sides.length) return null;
    // (a link that does not say where its row is takes the row's place; a free end, and a row
    // that has no place across one way, is at the table's middle that way)
    const level = !free && crossesLevel(sides), upright = !free && crossesUpright(sides);
    const y = level ? (finite(end.y) ? end.y : row.y) : t.y;
    const x = upright ? (finite(end.x) ? end.x : row.x) : t.x;
    const id = String(t.id) + (free ? '\u0000*' : '\u0000.' + String(end.row));
    // (and how far off it a line may leave it: the row's band, or the rules' END_BAND; -1)
    const band = !free && finite(row.band) ? Math.max(0, row.band) : -1;
    return {...end, table: t.id, row: free ? null : end.row, free, id, sides, y, x, band, mx: x, my: y};
  };
  const links = [];
  const ids = new Set();
  for (const link of (scene && scene.links) || []) {
    if (!link || link.id === undefined || ids.has(link.id)) continue;
    const from = endOf(link.from), to = endOf(link.to);
    if (!from || !to) continue;
    ids.add(link.id);
    links.push({...link, from, to});
  }
  return {tables, links};
}

// A plain S-curve from end to end, with its stubs (out of the right side of the one and into the
// left side of the other); `unrouted` names the link, so a drawing may draw it its own way
function fallback(link, tables, result) {
  result.unrouted.push(link.id);
  const a = tables.get(link.from.table), b = tables.get(link.to.table);
  const x0 = a.x + a.width / 2, y0 = link.from.y, x1 = b.x - b.width / 2, y1 = link.to.y;
  result.routes[link.id] = [['M', x0, y0], ['L', x0 + 2, y0], ['C', x0 + 6, y0, x1 - 6, y1, x1 - 2, y1], ['L', x1, y1]];
  result.lines[link.id] = [[x0, y0], [x0 + 2, y0, 0], [x1 - 2, y1, 0], [x1, y1]];
}
