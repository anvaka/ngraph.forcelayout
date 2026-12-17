// routeLinks: links that keep off the nodes and apart from each other, found again whenever the
// nodes move. A link runs in right angles around the other nodes, turns with round corners, and
// the links that end at one place join one line (a trunk) on the way to it. The router is router/
// (see its IDEA.md); this module feeds it the view's nodes and links and draws what it finds with
// the view's linkPath ({through: points}).
//
//   import {routeLinks} from 'ngraph.forcelayout.routes';
//   view.use(routeLinks);                    // any graph: links end on the nodes' outlines
//
//   view.use(markNodes, {marks});            // or named ends: shape(kind, {end: name}) on a side
//   view.setDrawing({linkEnd: (link, side) => link.data[side]});
//   view.use(routeLinks, {kind: link => (link.data.optional ? 'optional' : 'required')});
//
// Every node with a size is in the way by the outline the view draws it with (a disc as a disc:
// the corners of its box are open room), and every link whose two nodes are there is routed,
// loops and links between one pair of nodes too. An end where the link names an end shape of its
// node (linkEnd) leaves the side that shape faces straight out (a shape that faces no way: the
// side it is on), at the shape's place; a shape that faces aslant takes the side nearest its way.
// An end that names none ends wherever on its node's outline the router finds best, on any side,
// and the view meets the outline where the line comes in straight. Links the router could not
// route are drawn as `otherwise` says (straight).
//
// When nodes move (a drag, a layout step), the links are routed again, starting from the last
// routes (the router keeps the links the move did not touch), at most as often as routing allows:
// after a routing that took t ms the next waits 2t, so it takes a third of the time at most. A
// drag that ends is routed once more.
//
// Routing takes time that grows faster than the graph: about 10 ms for a schema of 22 keys, a
// quarter of a second for 100 nodes and 150 links, near a second for 200 nodes and 300 links
// (README.md has the numbers). So it is done at the speed a page can afford:
// - A routing while the nodes may move (the first one too: a layout may have just begun) is given
//   up past BUDGET ms, and done once they have kept still a while.
// - A routing slower than BUDGET ms is not repeated while the nodes move, as it would stall each
//   frame it ran in: it waits until they have kept still for twice its time, or a drag ends.
//   Meanwhile a link whose node has moved since is drawn as `otherwise` (a route for where the
//   node was would end in the wrong place); the others keep their routes.
// - A graph of more than `most` links is not routed at all (its first routing alone would stall
//   the page); its links are drawn as `otherwise`.
//
// Options:
// - `kind`: link => a string. Links into one row join one line only when their kinds are the
//   same (their end marks look alike). Default: all the same.
// - `otherwise`: the linkPath of links that are not routed (null: straight).
// - `dot`: the radius of the dots where links join a line they share (0.3 scene units; 0: none).
//   A dot has the color of the links that meet there.
// - `most`: the most links routed (MOST); a graph with more is drawn as `otherwise`.
// - `patterns`: an experiment (router/patterns.js). A link that a straight line, an L or a Z fits
//   takes it, without a search; only the links left are searched, and `most` counts those. The
//   lines that share a track are spread across it.
// Events: 'routes' ({ms, routed, junctions, skipped}) after each routing (`skipped`: the links
// not routed because there are more than `most`). With `patterns` also `patterns` (links routed
// by a pattern), `searched`, `waiting` (links the search has not reached yet: `late` is then
// true, and it goes on), and `patternMs`, `searchMs`, `nudgeMs`: the time of each step (the
// search's over all `slices` since it last finished).
// API: route() routes now; through(link): its points (null: not routed); junctions(): where
// trunks join, [{x, y}] in the scene; dispose(): the links are drawn as they were before.
import {createRouter} from './router/index.js';
import {shapeName, cornerRadius} from '../view/shapes.js';

// A routing that takes longer than this (ms) waits for the nodes to keep still
const BUDGET = 30;
// With patterns: the nodes keep still when they have not moved for this long (ms); until then
// only patterns are routed, then the search goes on in slices of BUDGET ms, a frame apart
const CALM = 150;
const SLICE_GAP = 16;
// The most links routed: about a quarter of a second for the first routing of a plain graph
const MOST = 150;

// The dots where links join: a disc in the scene, as many pixels as the scene's units there
const DOT_VERTEX = `
  precision highp float;
  uniform mat4 modelViewProjection;
  attribute vec2 corner;  // -1..1
  attribute vec3 dot;     // x, y, radius (scene units)
  attribute vec4 color;
  varying vec2 vAt;
  varying vec4 vColor;
  void main() {
    vAt = corner;
    vColor = color;
    gl_Position = modelViewProjection * vec4(dot.xy + corner * dot.z, 0.0, 1.0);
  }`;
const DOT_FRAGMENT = `
  #extension GL_OES_standard_derivatives : enable
  precision mediump float;
  varying vec2 vAt;
  varying vec4 vColor;
  void main() {
    float r = length(vAt);
    float edge = fwidth(r);
    float a = 1.0 - smoothstep(1.0 - edge, 1.0, r);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(vColor.rgb, vColor.a * a);
  }`;

export default {
  name: 'routes',
  attach(ctx, options = {}) {
    let kindOf = options.kind || (() => '');
    let otherwise = options.otherwise === undefined ? null : options.otherwise;
    let dotRadius = options.dot === undefined ? 0.3 : options.dot;
    let most = options.most === undefined ? MOST : options.most;
    let patterns = !!options.patterns;
    // (the links' paths before: put back when the module goes)
    let drawn = ctx.view.getDrawing ? ctx.view.getDrawing() : {linkPath: null, linkCorner: null};
    let dots = createDots();
    let router = createRouter();
    let last = null;
    let through = new Map();
    let junctions = [];
    let stale = true, timer = 0, readyAt = 0, disposed = false;
    // (what the last routing saw: the boxes and the ends; the same again is not routed again)
    let seen = '';
    // After a slow routing (`slow`: how long it took): where each node was routed for, the nodes
    // that have moved since, and when the nodes may be routed again if they keep still
    let slow = 0, routedAt = new Map(), moved = new Set(), restAt = 0;
    // (when the nodes last moved: with patterns, the search waits until they keep still; and the
    // time of the search's slices since it last finished)
    let movedAt = performance.now();
    let sliced = {ms: 0, count: 0};

    ctx.onFrame(change => {
      if (!change.positions && !change.structure && !change.nodes) return;
      stale = true;
      movedAt = performance.now();
      if (slow && !change.structure && !change.nodes) {
        restAt = performance.now() + 2 * slow;
        markMoved();
      }
      schedule();
    });
    ctx.on('dragend', () => {
      stale = true;
      restAt = 0;
      schedule();
    });
    // (the nodes may be about to move, as a layout that has just begun moves them: this routing
    // may take only BUDGET ms)
    route(false, false);

    return {
      /** Routes the links now, even where nothing moved, however long it takes */
      route: () => route(true, true),
      through: link => (through.has(link) ? through.get(link).through : null),
      junctions: () => junctions.slice(),
      dispose() {
        disposed = true;
        clearTimeout(timer);
        ctx.view.setDrawing({linkPath: drawn.linkPath, linkCorner: drawn.linkCorner});
      }
    };

    // A layer that draws the junctions' dots over the links, under the nodes, in the colors the
    // links have now
    function createDots() {
      let gl = ctx.gl;
      let program = null, buffer = null, list = [], radius = 0, data = new Float32Array(0);
      ctx.addLayer({
        order: -1,
        under: true,
        draw(frame) {
          if (!list.length || !(radius > 0)) return;
          if (!program) make();
          let shapes = ctx.linkShapes();
          let rowOf = new Map(shapes.links.map((link, i) => [link, i]));
          // six corners a dot: x, y, radius, r, g, b, a, and the corner
          if (data.length !== list.length * 6 * 9) data = new Float32Array(list.length * 6 * 9);
          let k = 0;
          list.forEach(j => {
            let row = j.links.length ? rowOf.get(j.links[0]) : undefined;
            let color = row === undefined ? 0x000000ff : shapes.colors[row];
            [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(c => {
              data.set([j.x, j.y, radius, ((color >>> 24) & 255) / 255, ((color >>> 16) & 255) / 255, ((color >>> 8) & 255) / 255, (color & 255) / 255, c[0], c[1]], k);
              k += 9;
            });
          });
          gl.disable(gl.DEPTH_TEST);
          gl.useProgram(program.id);
          gl.uniformMatrix4fv(program.mvp, false, frame.mvp);
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
          let stride = 9 * 4;
          [[program.dot, 3, 0], [program.color, 4, 3], [program.corner, 2, 7]].forEach(([at, size, offset]) => {
            gl.enableVertexAttribArray(at);
            gl.vertexAttribPointer(at, size, gl.FLOAT, false, stride, offset * 4);
          });
          gl.drawArrays(gl.TRIANGLES, 0, list.length * 6);
          [program.dot, program.color, program.corner].forEach(at => gl.disableVertexAttribArray(at));
        },
        dispose() {
          if (program) gl.deleteProgram(program.id);
          if (buffer) gl.deleteBuffer(buffer);
        }
      });
      return {
        set(points, r) {
          list = points;
          radius = r;
          ctx.requestFrame();
        }
      };

      function make() {
        gl.getExtension('OES_standard_derivatives');
        let id = gl.createProgram();
        [[gl.VERTEX_SHADER, DOT_VERTEX], [gl.FRAGMENT_SHADER, DOT_FRAGMENT]].forEach(([type, source]) => {
          let shader = gl.createShader(type);
          gl.shaderSource(shader, source);
          gl.compileShader(shader);
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('routeLinks: a dot shader does not compile: ' + gl.getShaderInfoLog(shader));
          gl.attachShader(id, shader);
          gl.deleteShader(shader);
        });
        gl.linkProgram(id);
        if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw new Error('routeLinks: the dot program does not link: ' + gl.getProgramInfoLog(id));
        program = {id, mvp: gl.getUniformLocation(id, 'modelViewProjection'), dot: gl.getAttribLocation(id, 'dot'), color: gl.getAttribLocation(id, 'color'), corner: gl.getAttribLocation(id, 'corner')};
        buffer = gl.createBuffer();
      }
    }

    function schedule() {
      if (timer || disposed) return;
      timer = setTimeout(() => {
        timer = 0;
        if (!stale || disposed) return;
        // (still moving: wait on)
        if (performance.now() < restAt) schedule();
        // (after a slow routing the nodes have kept still for twice its time: route them all)
        else route(false, slow > 0);
      }, Math.max(0, Math.max(readyAt, restAt) - performance.now()));
    }

    // The links whose nodes moved since a slow routing: drawn as `otherwise` until routed again
    function markMoved() {
      let layout = ctx.layout;
      let more = false;
      for (let [id, [x, y]] of routedAt) {
        if (moved.has(id)) continue;
        let at = layout && layout.getNodePosition(id);
        if (at && at.x === x && at.y === y) continue;
        moved.add(id);
        more = true;
      }
      if (more) draw(last ? last.radius : null);
    }

    // (`radius`: of the routes' corners, null with no routes)
    function draw(radius) {
      let drawing = {linkPath: link => (moved.has(link.fromId) || moved.has(link.toId) ? otherwise : through.get(link) || otherwise)};
      if (radius !== null) drawing.linkCorner = {scene: radius};
      ctx.view.setDrawing(drawing);
    }

    // `still`: the nodes keep still, so the routing may take as long as it needs. Otherwise it is
    // given up past BUDGET ms, and done once they keep still
    function route(again, still) {
      stale = false;
      let started = performance.now();
      let {scene, links} = sceneOf();
      if (links.length > most && !patterns) {
        // (too many links: none is routed, and this is not tried again until the graph changes)
        let key = 'more than most: ' + links.length;
        if (key === seen && again !== true) return;
        seen = key;
        last = null;
        through = new Map();
        junctions = [];
        moved = new Set();
        slow = 0;
        dots.set(junctions, dotRadius);
        draw(null);
        ctx.emit('routes', {ms: performance.now() - started, routed: 0, junctions: 0, skipped: links.length});
        return;
      }
      let key = JSON.stringify(scene);
      if (key === seen && again !== true) return;
      seen = key;
      // (with patterns the page never waits for the search: none while the nodes move, then a
      // slice at a time)
      let calm = performance.now() - movedAt > CALM;
      let deadline = patterns ? (calm ? started + BUDGET : started) : still ? Infinity : started + BUDGET;
      let result = router(scene, {previous: last, deadline, patterns, most});
      if (!result) {
        // (too slow to do while the nodes may move: again once they have kept still a while)
        seen = '';
        stale = true;
        slow = Math.max(slow, 2 * BUDGET);
        restAt = performance.now() + 2 * slow;
        // (the links whose nodes moved since the last routing are drawn as `otherwise` meanwhile)
        markMoved();
        schedule();
        return;
      }
      last = result;
      through = new Map();
      let unrouted = new Set(result.unrouted);
      links.forEach((link, i) => {
        let line = unrouted.has(i) ? null : result.lines[i];
        // (the points between its two ends, in the view's terms: y up, and the radius of each
        // corner: one radius where links share a corner, so their line is one; sharp at a join)
        if (line && line.length >= 2) {
          // The view finds the ends on the rows' sides, meeting each straight from the point
          // next to it. A line with no corners gives its middle, so it stays level where its
          // ends do, off the rows' middles
          let inner = line.length > 2 ? line.slice(1, -1) : [[(line[0][0] + line[1][0]) / 2, (line[0][1] + line[1][1]) / 2]];
          through.set(link, {through: inner.map(p => [p[0], -p[1]]), corners: inner.map(p => (p.length > 2 ? p[2] : null))});
        }
      });
      junctions = (result.junctions || []).map(j => ({x: j.x, y: -j.y, links: (j.links || []).map(id => links[id]).filter(Boolean)}));
      dots.set(junctions, dotRadius);
      moved = new Set();
      routedAt = new Map(scene.tables.map(t => [t.id, [t.x, -t.y]]));
      draw(result.radius);
      let ms = performance.now() - started;
      readyAt = performance.now() + 2 * ms;
      slow = ms > BUDGET && !patterns ? ms : 0;
      let stats = result.stats || {skipped: 0};
      if (stats.fresh) {
        sliced.ms += stats.searchMs;
        sliced.count += 1;
      }
      if (result.stats) stats = {...stats, searchMs: sliced.ms, slices: sliced.count};
      if (!result.late) sliced = {ms: 0, count: 0};
      if (result.late) {
        // (the patterns are drawn, and the links searched so far: the search goes on from where
        // it stopped, a frame later, or once the nodes keep still)
        seen = '';
        stale = true;
        readyAt = Math.max(performance.now() + SLICE_GAP, movedAt + CALM);
        schedule();
      }
      ctx.emit('routes', {ms, routed: through.size, junctions: junctions.length, ...stats, late: !!result.late});
    }

    // The router's scene: every node a table (its box, y down as the router's scene has it, and
    // its outline), and the links between them: a row is where a link ends at an end shape of a
    // node, an end with no row is the whole node
    function sceneOf() {
      let {nodes, shapes, kinds, corners} = ctx.nodeShapes();
      let layout = ctx.layout;
      let tables = new Map();
      nodes.forEach((node, row) => {
        let at = layout && layout.getNodePosition(node.id);
        if (!at) return;
        let width = shapes[2 * row], height = shapes[2 * row + 1];
        let boxed = height > 0;
        // (a dot is its shape in the square around it, as the view draws it)
        if (!boxed) height = width;
        if (!(width > 0)) return;
        let kind = kinds[row];
        let corner = cornerRadius(kind, width / 2, height / 2, corners ? corners[row] : 0);
        tables.set(node.id, {id: node.id, x: at.x, y: -at.y, width, height, rows: [], shape: shapeName(kind, boxed), corner});
      });
      let links = [], sceneLinks = [];
      ctx.graph.forEachLink(link => {
        let from = endOf(link, 'from', tables), to = endOf(link, 'to', tables);
        if (!from || !to) return;
        sceneLinks.push({id: links.length, from, to, kind: String(kindOf(link))});
        links.push(link);
      });
      return {scene: {tables: [...tables.values()], links: sceneLinks}, links};
    }

    // Where a link ends at a node: the row of its end's shapes, on the sides they face, or the
    // node itself (no row) when it names no end shape
    function endOf(link, side, tables) {
      let table = tables.get(side === 'to' ? link.toId : link.fromId);
      if (!table) return null;
      let shapes = ctx.linkEndShapes(link, side) || [];
      // (the first shape on each side; a side the row leaves from has it at the row's place: left
      // and right at its y, top and bottom at its x)
      let row = {sides: [], band: Infinity};
      for (let name of ['left', 'right', 'top', 'bottom']) {
        let level = name === 'left' || name === 'right';
        let shape = shapes.find(one => sideOf(one, table) === name);
        if (!shape) continue;
        let at = level ? table.y - shape.y : table.x + shape.x;
        let place = level ? 'y' : 'x';
        if (row[place] !== undefined && Math.abs(row[place] - at) > 1e-6) continue;
        row[place] = at;
        row.sides.push(name);
        // (an end that is a line along the side: a link may leave anywhere on it, as the view draws)
        row.band = Math.min(row.band, 0.5 * ((level ? shape.height : shape.width) || 0));
      }
      if (!row.sides.length) return {table: table.id};
      row.name = row.sides.join() + ' ' + [row.y, row.x].map(v => (v === undefined ? '' : Math.round(v * 1000))).join(' ');
      if (!table.rows.some(other => other.name === row.name)) table.rows.push(row);
      return {table: table.id, row: row.name};
    }
  }
};

// The side of its node an end shape is on: the way it faces (the nearest of the four, a level
// one when it faces between two evenly), or where it is when it faces none (as a share of the
// node's half sides); null at the node's middle
function sideOf(shape, table) {
  let [x, y] = shape.facing && (shape.facing[0] || shape.facing[1]) ? shape.facing : [2 * shape.x / table.width, 2 * shape.y / table.height];
  if (!(Math.abs(x) > 0 || Math.abs(y) > 0)) return null;
  // (y up, as the view has it)
  if (Math.abs(x) >= Math.abs(y)) return x < 0 ? 'left' : 'right';
  return y > 0 ? 'top' : 'bottom';
}
