// chips: foreign keys routed the way a chip router routes wires.
//
// The drawing is a two-layer routing grid in the "reserved layer" model of channel routing:
// horizontal runs live on one layer, vertical runs on the other, and a bend is a via between them.
// Two lines on one layer in one cell are a short (one line hides the other); a horizontal and a
// vertical line in one cell are legal (a right-angle crossing, the cheap kind to read). Tables are
// blockages, row ends are pins, end marks are keep-out zones, and links that point at the same key
// row with the same end mark are one net, routed as a Steiner tree (a trunk with junction dots).
// Nets negotiate for the gaps between tables as in PathFinder (McMurchie and Ebeling): at first
// they may share cells, then a price that grows on crowded cells, and a history that remembers
// them, push nets apart until no cell is shared. A pair that still crosses twice is untangled.
// Last, wire spreading moves every run off its track into the middle of the room around it,
// keeping the topology the router chose. See IDEA.md.
import {createGrid, boxOf, COST} from './grid.js';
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
  return function routeScene(scene, options = {}) {
    // (options.phase, if given, hears the time and the search work each phase took)
    let clock = performance.now(), work = 0;
    const phase = name => {
      if (!options.phase) return;
      const now = performance.now();
      options.phase(name, now - clock, grid.work - work);
      clock = now;
      work = grid.work;
    };
    const {tables, links} = clean(scene);
    if (!tables.size) return withMemo({routes: {}, junctions: [], lines: {}, radius: RADIUS}, null);
    grid.reset([...tables.values()].map(boxOf));
    grid.debug = options.debug || null;
    grid.fails = 0;
    grid.freeWork = 0;
    const nets = buildNets({links}, grid, tables);
    const memo = options.previous && options.previous.memo;
    const movable = memo ? keep(grid, nets, tables, memo) : null;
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
    for (const link of links) if (!result.routes[link.id]) fallback(link, tables, result);
    if (options.stats) options.stats({fails: grid.fails, work: grid.work, searches: grid.searches, freeWork: grid.freeWork, tiles: grid.tiles, routed: movable ? movable.size : nets.length, nets: nets.length});
    return withMemo(result, memoOf(grid, nets, tables));
  };
}

// The memo the next call keeps routes by: on the result, but not enumerable (JSON leaves it out)
function withMemo(result, memo) {
  return Object.defineProperty(result, 'memo', {value: memo, enumerable: false});
}

/** Routes one scene with a router of its own (no state kept between calls) */
export default function route(scene, options = {}) {
  return createRouter()(scene, options);
}

// The tables and links the router can use: a table with a finite box, a link between rows that
// are there. Anything else is left out quietly (a link to a missing table or row gets no route).
function clean(scene) {
  const tables = new Map();
  const finite = v => typeof v === 'number' && Number.isFinite(v);
  for (const t of (scene && scene.tables) || []) {
    if (!t || t.id === undefined || !finite(t.x) || !finite(t.y) || !finite(t.width) || !finite(t.height) || t.width < 0 || t.height < 0) continue;
    if (!tables.has(t.id)) tables.set(t.id, t);
  }
  const rowOf = end => {
    const t = end && tables.get(end.table);
    return t && Array.isArray(t.rows) && t.rows.find(r => r && r.name === end.row && finite(r.y));
  };
  const links = [];
  const ids = new Set();
  for (const link of (scene && scene.links) || []) {
    if (!link || link.id === undefined || ids.has(link.id) || !rowOf(link.from) || !rowOf(link.to)) continue;
    ids.add(link.id);
    // (a link that does not say where its row is takes the row's middle)
    // (and how far off it a line may leave it: the row's band, or the rules' END_BAND)
    const at = end => ({...end, y: finite(end.y) ? end.y : rowOf(end).y, band: finite(rowOf(end).band) ? Math.max(0, rowOf(end).band) : -1});
    links.push({...link, from: at(link.from), to: at(link.to)});
  }
  return {tables, links};
}

// A plain S-curve from row to row, with its stubs
function fallback(link, tables, result) {
  const a = tables.get(link.from.table), b = tables.get(link.to.table);
  const x0 = a.x + a.width / 2, y0 = link.from.y, x1 = b.x - b.width / 2, y1 = link.to.y;
  result.routes[link.id] = [['M', x0, y0], ['L', x0 + 2, y0], ['C', x0 + 6, y0, x1 - 6, y1, x1 - 2, y1], ['L', x1, y1]];
  result.lines[link.id] = [[x0, y0], [x0 + 2, y0, 0], [x1 - 2, y1, 0], [x1, y1]];
}
