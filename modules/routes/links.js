// routeLinks: links that keep off the nodes and apart from each other, found again whenever the
// nodes move. It routes links between named ends on the left and right sides of boxes (a table's
// rows): a link leaves its row straight out, runs in right angles around the other boxes, turns
// with round corners, and the links that end at one row join one line (a trunk) on the way to it.
// The router is router/ (see its IDEA.md); this module feeds it the view's nodes and links and
// draws what it finds with the view's linkPath ({through: points}).
//
//   import {routeLinks} from 'ngraph.forcelayout.routes';
//   view.use(markNodes, {marks});            // the ends: shape(kind, {end: name}) on both sides
//   view.setDrawing({linkEnd: (link, side) => link.data[side]});
//   view.use(routeLinks, {kind: link => (link.data.optional ? 'optional' : 'required')});
//
// Every node is in the way (a dot as the square around it); a link is routed when both its ends
// are named ends of a node with a box, with a shape on the node's left side or its right. Other
// links are drawn as `otherwise` says (straight).
//
// When nodes move (a drag, a layout step), the links are routed again, starting from the last
// routes (the router keeps the links the move did not touch), at most as often as routing allows:
// after a routing that took t ms the next waits 2t, so it takes a third of the time at most. A
// drag that ends is routed once more.
//
// Options:
// - `kind`: link => a string. Links into one row join one line only when their kinds are the
//   same (their end marks look alike). Default: all the same.
// - `otherwise`: the linkPath of links that are not routed (null: straight).
// - `dot`: the radius of the dots where links join a line they share (0.3 scene units; 0: none).
//   A dot has the color of the links that meet there.
// Events: 'routes' ({ms, routed, junctions}) after each routing.
// API: route() routes now; through(link): its points (null: not routed); junctions(): where
// trunks join, [{x, y}] in the scene; dispose().
import {createRouter} from './router/index.js';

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
    let dots = createDots();
    let router = createRouter();
    let last = null;
    let through = new Map();
    let junctions = [];
    let stale = true, timer = 0, readyAt = 0, disposed = false;
    // (what the last routing saw: the boxes and the ends; the same again is not routed again)
    let seen = '';

    ctx.onFrame(change => {
      if (!change.positions && !change.structure && !change.nodes) return;
      stale = true;
      schedule();
    });
    ctx.on('dragend', () => {
      stale = true;
      schedule();
    });
    route();

    return {
      /** Routes the links now, even where nothing moved */
      route: () => route(true),
      through: link => (through.has(link) ? through.get(link).through : null),
      junctions: () => junctions.slice(),
      dispose() {
        disposed = true;
        clearTimeout(timer);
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
        if (stale && !disposed) route();
      }, Math.max(0, readyAt - performance.now()));
    }

    function route(again) {
      stale = false;
      let started = performance.now();
      let {scene, links} = sceneOf();
      let key = JSON.stringify(scene);
      if (key === seen && again !== true) return;
      seen = key;
      let result = router(scene, {previous: last});
      last = result;
      through = new Map();
      links.forEach((link, i) => {
        let line = result.lines[i];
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
      ctx.view.setDrawing({
        linkPath: link => through.get(link) || otherwise,
        linkCorner: {scene: result.radius}
      });
      let ms = performance.now() - started;
      readyAt = performance.now() + 2 * ms;
      ctx.emit('routes', {ms, routed: through.size, junctions: junctions.length});
    }

    // The router's scene: every node a table (its box, y down as the router's scene has it), and
    // the links between rows: a row is where a link ends at a node, at the height of its shapes
    function sceneOf() {
      let {nodes, shapes} = ctx.nodeShapes();
      let layout = ctx.layout;
      let tables = new Map();
      nodes.forEach((node, row) => {
        let at = layout && layout.getNodePosition(node.id);
        if (!at) return;
        let width = shapes[2 * row], height = shapes[2 * row + 1];
        // (a dot is in the way as the square around it)
        if (!(height > 0)) height = width;
        if (!(width > 0)) return;
        tables.set(node.id, {id: node.id, x: at.x, y: -at.y, width, height, rows: [], boxed: shapes[2 * row + 1] > 0});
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

    // Where a link ends at a box: the row of its end's shapes on the box's left or right side
    function endOf(link, side, tables) {
      let table = tables.get(side === 'to' ? link.toId : link.fromId);
      if (!table || !table.boxed) return null;
      let shapes = ctx.linkEndShapes(link, side);
      let sideways = shapes && shapes.filter(shape => shape.facing && shape.facing[0] !== 0 && !shape.facing[1]);
      if (!sideways || !sideways.length) return null;
      let y = table.y - sideways[0].y;
      let name = String(Math.round(y * 1000));
      // (an end that is a line along the side: a link may leave anywhere on it, as the view draws)
      if (!table.rows.some(row => row.name === name)) table.rows.push({name, y, band: 0.5 * (sideways[0].height || 0)});
      return {table: table.id, row: name, y};
    }
  }
};
