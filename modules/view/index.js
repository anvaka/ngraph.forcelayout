// createView(): draws a graph that an ngraph.forcelayout layout moves, on a w-gl scene, and lets
// modules add interaction on top of it.
//
//   const scene = createScene(canvas);
//   const view = createView(scene, { graph, layout });
//   view.use(hoverNodes);   // modules: hover, drag, select (see modules/)
//   layout.step();          // the view redraws on the layout's 'step' event
//   view.setLayout(next);   // a new layout of the same graph
//   view.dispose();
//
// Positions go to the GPU as a texture, filled in one pass over the layout's `store.pos`; nodes
// and edges read them there, so a frame costs one loop over the nodes and one upload, and nothing
// at all when no position changed. Frames are drawn only when something changed: a step of the
// layout, a camera move, a flag, or a call below.
//
// The view takes over camera input from the scene (see camera.js and input.js): pointers, the
// wheel and keys go through one input layer, which modules share with the camera.
import {Element} from 'w-gl';
import {getCapabilities, setBufferData, createFloatTexture} from './gl.js';
import {createNodeProgram, createLinkProgram} from './programs.js';
import {TEXTURE_WIDTH, textureRows, packPositions, collectNodes, collectEdges} from './positions.js';
import {shapeName, kindOf, KINDS} from './shapes.js';
import {arrowOf, MOST_ENDS} from './arrows.js';
import {linkLook, gapOf, linkPaths, isStraight, isRouted, isThroughAny, STRAIGHT} from './links.js';
import {checkOptions, VIEW_OPTIONS, DRAWING_OPTIONS} from './options.js';
import {createProjector, ORIGIN, Z_NORMAL} from './math.js';
import {pickNode, nodesInRect, projectAll, depthNear, shownMiddle} from './pick.js';
import {createFlags, layoutFlags, SELECTED} from './flags.js';
import * as FLAGS from './flags.js';
import {createInput, ViewEvent} from './input.js';
import {createCamera} from './camera.js';
import {createVisibility} from './visible.js';
import {computeRooms} from './room.js';
import {themeValues} from './theme.js';

const DEFAULTS = {
  // The text that stands for a node: in tooltips, search, announcements and labels
  nodeLabel: node => {
    let data = node.data;
    if (data && typeof data === 'object') {
      if (data.label !== undefined && data.label !== null) return String(data.label);
      if (data.name !== undefined && data.name !== null) return String(data.name);
    }
    return String(node.id);
  },
  // 'dark' or 'light': what the background is. It sets the colors that nothing else set: the
  // defaults of nodeColor, linkColor and the styles here, and of the modules (see theme.js)
  theme: 'dark',
  // By default the theme's: 0x90f8fcff and 0xffffff10 on dark
  nodeColor: undefined,
  linkColor: undefined,
  linkWidth: 1,
  linkArrow: undefined,
  linkArrowSize: undefined,
  linkDash: null,
  linkGap: 0,
  // (link, 'from' | 'to') => the name of an end a module gives the node (markNodes: a shape's
  // `end`), or null for the node itself
  linkEnd: null,
  // Points links run through, [along, across] (see linkPaths() of links.js), 'curve', 'elbow',
  // or link => one of those
  linkPath: null,
  // The radius of an elbow's corners: CSS pixels or {scene: n} (null: CORNER of links.js)
  linkCorner: null,
  // Size of a node in scene units: a number is the diameter of a disc, [width, height] a box
  nodeSize: node => (node.data && node.data.size) || 1,
  // How round a box's corners are: their radius as a share of its shorter side (0 to 0.5)
  nodeCorner: 0.25,
  // The outline of a node: a name of shapes.js, or node => name. Nothing: a disc, or a box when
  // the node's size has a width and a height
  nodeShape: undefined,
  // Smallest diameter of the smallest node in CSS pixels, at any zoom (0: nodes shrink with the
  // zoom). Bigger nodes keep their order: four times the size is at least twice as wide
  nodeMinSize: 0,
  // Where nodes crowd, no node is drawn wider than this share of the distance to its nearest
  // neighbour at least as big (see room.js), so small nodes give way to big ones. 0: off
  nodeRoom: 0,
  // How nodes and links mix with what is under them: 'normal' (alpha), or 'add' (light adds up,
  // so dense places glow; on a dark background). Highlights and layers always blend normally.
  blend: 'normal',
  // In 3D, what is farther from the camera fades to this share of its alpha (1: no fog)
  fog: 1
};

// How flagged nodes and links look. "Pointed" is hovered, dragged or focused. The colors here are
// the dark theme's; the light theme has its own pointedColor, selectedColor and ringHalo.
const STYLES = {
  pointedColor: 0xffffffff,
  pointedScale: 1.5,
  // Smallest diameter in CSS pixels, so a highlight shows at any zoom
  pointedMinSize: 8,
  selectedColor: 0xffc24bff,
  selectedScale: 1.25,
  selectedMinSize: 6,
  // Rings around pointed and selected nodes (0: none): a halo in `ringHalo` (best the background's
  // color) `ringGap` pixels wide, then the ring, `ringWidth` pixels. A ring reads on a node of any
  // color, so with rings the fill colors above can be 0 (the node keeps its own color).
  pointedRing: 0,
  selectedRing: 0,
  // A focused node's ring (the keyboard's place, or where search went); 0: pointedRing
  focusedRing: 0,
  ringHalo: 0x000000cc,
  ringGap: 2,
  ringWidth: 2,
  // Links that touch a selected or pointed node get at least this alpha, and this color (alpha
  // 0: they keep their own)
  litLinkAlpha: 0.8,
  litLinkColor: 0,
  // While something is selected, nodes and links away from it fade to this alpha
  dimAlpha: 0.15
};

// Pixels from a node's disc within which a pointer still picks it. For touch, half the finger's
// reported contact width when that is larger, up to `touchMax`.
const REACH = {mouse: 8, pen: 10, touch: 16, touchMax: 32};
// The hovered node gets this many more pixels, so hover doesn't flicker between neighbours
const STICKY = 4;
// Selected nodes are drawn on top while there are at most this many, with this many links
const ON_TOP_LIMITS = {nodes: 1000, links: 100000};

/**
 * Options:
 * - `graph`: the ngraph.graph to draw.
 * - `layout`: the ngraph.forcelayout layout of that graph that gives the positions.
 * - `nodeColor`: 0xRRGGBBAA, or `node => color` (0 or nothing means the default color).
 * - `linkColor`: 0xRRGGBBAA, or `link => color`.
 * - `nodeSize`: a size, or `node => size`, in scene units (default: `node.data.size` or 1). A
 *   number is the diameter of a dot. `[width, height]` is the box a node takes, drawn, picked
 *   and ringed by its outline. It is what the sizes module takes (modules/sizes), so one function
 *   can give the layout and the drawing the same sizes. The names module (nameNodes) writes a
 *   node's name in its box.
 * - `nodeShape`: the outline drawn in that room, a name or `node => name`: 'disc', 'pill', 'box',
 *   'rect', 'ellipse', 'diamond', 'hexagon' or 'triangle' (shapes.js). Without one a number is
 *   a disc and a pair is a box with round corners (`nodeCorner`: their radius as a share of the
 *   shorter side, 0.25, or `node => share`).
 * - `linkWidth`: width of links (1), `linkDash`: [on, off] for dashed links (null: solid),
 *   `linkArrowSize`: the length of an arrow head (9, or 4 link widths when that is more). Each
 *   is one value or `link => value`, and a length is CSS pixels or `{scene: n}`, scene units
 *   (links.js). `linkGap`: room between a link and its nodes (0).
 * - `linkEnd`: `(link, side) => name`, side 'from' or 'to': where the link ends at that node, by
 *   the name of a shape of its marks (shape(kind, {end: name}), see the marks module); null or
 *   nothing: the node itself.
 * - `linkPath`: how links bend: null (straight), one or two points [along, across] a link runs
 *   through (along: a share of the way from its from end to its to end; across: a share of that
 *   length to its left), 'curve' or 'elbow' (they follow the ways the link's ends face: see
 *   linkRoute() of arrows.js), or `link => one of those` or {through: [[x, y], ...]} (points of
 *   the scene the link runs through, from its from end to its to end: a router's route).
 *   `linkCorner`: the radius of an elbow's or a route's corners, CSS pixels or {scene: n} (6).
 * - `linkArrow`: which end of a link has an arrow head: true or 'to' (where the link points, its
 *   `toId`), 'from', 'both', or nothing; or `link => one of those`. Links are drawn from border to
 *   border of their nodes, whatever their shapes, and a head ends at the border (arrows.js).
 * - `nodeLabel`: `node => text` that stands for a node in tooltips, search and announcements
 *   (default: `data.label`, `data.name`, or the id).
 * - `styles`: how flagged nodes look (STYLES above).
 * - `theme`: 'dark' (default) or 'light', for the background the page gives the canvas: the
 *   colors that weren't set follow it, here and in the modules.
 * - `camera`: camera input options (see camera.js), `input`: thresholds (see input.js), or
 *   `input: false` to leave the scene's own controls alone (no modules then).
 * - `reach`: picking reach in pixels per pointer type (REACH above).
 * - `occlusion`: what hides parts of the canvas, so the camera brings nodes out from under it
 *   (see visible.js). true (default): any element on top of the canvas (a settings panel) or
 *   outside the window, found by hit testing; false: only the canvas edges; or a function
 *   `(x, y) => boolean` that says whether a canvas point (CSS pixels) is hidden.
 *
 * Functions are called once per node or link when the view builds its buffers (the first frame,
 * graph changes, setLayout(), setNodeColor(), refresh()), never on every frame. An option the view
 * doesn't take, or a value it can't use, is an error that says what it takes (options.js).
 */
export default function createView(scene, options = {}) {
  let gl = scene.getGL();
  let {instancing, maxTextureSize} = getCapabilities(gl);
  let graph = options.graph;
  if (!graph) throw new Error('createView() needs a graph');
  let canvas = scene.getDrawContext().canvas;

  checkOptions(options, VIEW_OPTIONS, 'createView()');
  let settings = {...DEFAULTS};
  Object.keys(DEFAULTS).forEach(name => {
    if (options[name] !== undefined) settings[name] = options[name];
  });
  let theme = themeValues(settings.theme);
  // The styles the page set; the rest are STYLES with the theme's colors
  let ownStyles = {...(options.styles || {})};
  let styles = {...STYLES, ...theme.styles, ...ownStyles};
  let reach = {...REACH, ...(options.reach || {})};
  let style = {
    pointedColor: new Float32Array(4), pointedSize: new Float32Array(2),
    selectedColor: new Float32Array(4), selectedSize: new Float32Array(2),
    pointedRing: new Float32Array(4), selectedRing: new Float32Array(4), focusedRing: new Float32Array(4), ringHalo: new Float32Array(4),
    ringSize: new Float32Array(2),
    litAlpha: 1, litColor: new Float32Array(4), dimAlpha: 1, minSize: 0, corner: 0.25, fog: new Float32Array([0, 1, 1]),
    // 2D: the box of the drawing out to its nodes' sides (left, bottom, right, top), which a link
    // that goes around its nodes stays inside when it can (endCost() of arrows.js). Empty in 3D
    drawing: new Float32Array([0, 0, -1, -1])
  };

  let nodeProgram = createNodeProgram(gl, instancing);
  let linkProgram = createLinkProgram(gl, instancing);
  // What a link has to know of the nodes it ends at, a row per node as the positions: width,
  // height (0: a dot), shape and room
  let outlines = {texture: null, rows: 0, data: null, stale: true};
  // The shapes links end at when linkEnd names them (see endsOf())
  let endShapes = {texture: null, width: TEXTURE_WIDTH, rows: 0, of: null, uploaded: 0};
  // The points links run through (linkPath's {through: points}), and the paths as linkPaths()
  // gave them, for the links drawn on top (they share the points)
  let routePoints = {texture: null, width: TEXTURE_WIDTH, rows: 0, paths: null};
  // `hasDepth`: the layout has a third axis, so nodes are drawn with depth (see programs.js)
  let positions = {texture: null, width: TEXTURE_WIDTH, rows: 0, data: null, hasDepth: false};
  // `rooms` is set while `roomBuffer` holds a room for every node
  let nodes = {count: 0, rows: gl.createBuffer(), shapes: gl.createBuffer(), kinds: gl.createBuffer(), colors: gl.createBuffer(), rooms: null, rowCount: 0};
  let roomBuffer = gl.createBuffer();
  // Rooms of the nodes (room.js), when they were measured, what that took, and a timer for the
  // measure after the drawing stopped moving
  let rooms = {data: new Float32Array(0), reach: new Float32Array(0), cache: {}, at: -Infinity, ms: 0, timer: 0, stale: true};
  // The box of the drawn positions (for the fog, the rooms and the camera's limits): its middle,
  // half its diagonal and its sides. `at`: the positions it was measured for (see `packed`)
  let bounds = {cx: 0, cy: 0, cz: 0, radius: 0, box: [0, 0, 0, 0, 0, 0], at: -1, found: false};
  // How many times the positions were packed for the GPU
  let packed = 0;
  // Links as programs.js draws them: `heads`, which ends any link has a head at (0: none, see
  // collectEdges); `arrows` and `looks`, buffers, or null when every link has no head or `look`
  let edges = createEdges();
  // Nodes and links drawn again on top (see flags.js)
  let top = {
    nodes: {count: 0, rows: gl.createBuffer(), shapes: gl.createBuffer(), kinds: gl.createBuffer(), colors: gl.createBuffer()},
    edges: createEdges()
  };
  // What the last build read: the node of each row, sizes, shapes and colors (see collectNodes)
  let nodeData = {nodes: [], sizes: new Float32Array(0), shapes: new Float32Array(0), kinds: new Float32Array(0), corners: new Float32Array(0),
    outlines: new Float32Array(0), colors: new Uint32Array(0), maxSize: 0, smallest: 0, boxed: 0, cornered: 0, extent: {x: 0, y: 0}};
  // Counts the builds of the nodes, for modules that draw something per node (names)
  let nodesBuilt = 0;
  // What the last build of the links read (see collectEdges), and how many builds there were
  let linkData = {links: [], ends: new Float32Array(0), colors: new Uint32Array(0), places: null};
  let linksBuilt = 0;

  // What the next frame has to bring up to date
  let structureDirty = true, nodesDirty = true, edgesDirty = true, positionsDirty = true;
  let flagsDirty = true, textureDirty = false, cameraMoved = false;
  // The graph changed and the layout may still hold rows of removed bodies
  let editsPending = false;
  let layout = null;

  let flags = createFlags(() => {
    flagsDirty = true;
    scene.renderFrame();
  });
  // Flag of each row as drawn, and the rows that have one
  let rowBits = new Uint8Array(0);
  let flaggedRows = [];

  let events = createEmitter();
  let projector = createProjector();
  let frameHooks = new Set();
  let cameraHooks = new Set();
  // APIs modules share with each other (ctx.provide / ctx.get)
  let services = new Map();
  // What modules draw after the nodes (labels), and whether one wants the next frame too
  let layers = [];
  let animating = false;
  let revealFrame = 0;
  let modules = [];
  let savedCursor = canvas.style ? canvas.style.cursor : '';

  let element = new Element();
  element.type = 'GraphView';
  element.draw = draw;
  element.dispose = disposeGL;
  scene.appendChild(element);

  let visibility = options.occlusion === false ? null :
    createVisibility(canvas, typeof options.occlusion === 'function' ? options.occlusion : null);

  let camera = null, input = null;
  if (options.input !== false) {
    // The user turns only a drawing with depth: a 2D one stays as it is under the hands
    camera = createCamera(scene, options.camera, {is3D: () => !!layout && layout.simulator.store.D >= 3, depthAt, shownAt, limits: toKeep});
    input = createInput(canvas, {
      pick: pressHit,
      emit: (name, e) => events.emit(name, e),
      hasListeners: name => events.has(name),
      scenePoint,
      onPress: () => camera.stop(),
      settings: options.input
    });
    input.add(camera.handler);
  }

  scene.on('transform', onTransform);
  graph.on('changed', onGraphChanged);
  setLayout(options.layout);

  let api = {
    setLayout,
    setNodeColor,
    /** The node color as the page gave it (a color, a function, or undefined: the theme's) */
    getNodeColor: () => settings.nodeColor,
    setLinkColor,
    setNodeMinSize,
    setDrawing,
    /** The drawing as the view has it now: the options setDrawing() takes, each with its value */
    getDrawing: () => Object.fromEntries(DRAWING_OPTIONS.map(name => [name, settings[name]])),
    setStyles,
    getStyles: () => ({...styles}),
    setTheme,
    getTheme: () => settings.theme,
    invalidate,
    refresh,
    use,
    /** The API of the attached module with this name (the last one attached), or null */
    getModule(name) {
      for (let i = modules.length - 1; i >= 0; --i) {
        if (modules[i].module.name === name && modules[i].result) return modules[i].result;
      }
      return null;
    },
    on: (name, fn) => { events.on(name, fn); return api; },
    off: (name, fn) => { events.off(name, fn); return api; },
    pick,
    flags,
    labelOf,
    reveal,
    visibleArea,
    toScreen,
    getLayout: () => layout,
    /** Whether a node has a width and a height (its `nodeSize` is [width, height]), whatever its shape */
    hasBoxes() {
      if (layout) build();
      return nodeData.boxed > 0;
    },
    /**
     * Whether a node's outline has a way up: a node with sides, or a dot that is not a disc. The
     * fit module does not turn such a drawing.
     */
    staysLevel() {
      if (layout) build();
      return nodeData.boxed > 0 || nodeData.cornered > 0;
    },
    /**
     * How far any node reaches past its middle along x and along y, in scene units: {x, y}.
     * Half the widest and the highest node, or more where a module draws parts of nodes beside
     * them (the marks module: a name under a disc)
     */
    nodeExtent() {
      if (layout) build();
      return reachOfNodes();
    },
    getCamera: () => camera && camera.controls,
    /** The camera's input options now (see camera.js); null when the view takes no input */
    getCameraOptions: () => camera && camera.getOptions(),
    /** Changes camera input options while the view runs: setCameraOptions({wheel: 'pan'}) */
    setCameraOptions(change) {
      if (camera) camera.setOptions(change);
      return api;
    },
    dispose,
    getElement: () => element
  };
  return api;

  /** Draw positions of another layout of the same graph (e.g. after a reset) */
  function setLayout(newLayout) {
    if (!newLayout) throw new Error('createView() needs a layout');
    if (layout) unsubscribe(layout);
    layout = newLayout;
    layout.on('step', invalidate);
    // Rows of bodies move when bodies come and go
    layout.simulator.on('topology', onTopology);
    // Body order of the new layout may differ from the old one
    structureDirty = true;
    // A layout of other dimensions: a flat drawing is seen from where it was before it had depth
    if (camera) camera.depthChanged();
    scene.renderFrame();
  }

  /**
   * New drawing settings, any of `nodeSize`, `nodeShape`, `nodeCorner`, `linkWidth`, `linkArrow`,
   * `linkArrowSize`, `linkDash`, `linkGap`, `linkEnd`, `linkPath`, `linkCorner`, `nodeRoom`, `fog`, `blend` (as in the options): what they change is built
   * again at the next frame. `nodeShape: null` takes the shapes back to discs and boxes, and
   * `linkArrow: null` takes the heads off the links.
   */
  function setDrawing(drawing) {
    checkOptions(drawing, DRAWING_OPTIONS, 'setDrawing()');
    DRAWING_OPTIONS.forEach(name => {
      if (drawing[name] !== undefined) settings[name] = drawing[name];
    });
    if (drawing.nodeSize !== undefined || drawing.nodeShape !== undefined || drawing.nodeCorner !== undefined) nodesDirty = true;
    if (['linkWidth', 'linkArrow', 'linkArrowSize', 'linkDash', 'linkGap', 'linkEnd', 'linkPath', 'linkCorner'].some(name => drawing[name] !== undefined)) edgesDirty = true;
    rooms.stale = true;
    outlines.stale = true;
    scene.renderFrame();
  }

  function setNodeColor(color) {
    checkOptions({nodeColor: color}, ['nodeColor'], 'setNodeColor()');
    settings.nodeColor = color;
    nodesDirty = true;
    scene.renderFrame();
  }

  function setLinkColor(color) {
    checkOptions({linkColor: color}, ['linkColor'], 'setLinkColor()');
    settings.linkColor = color;
    edgesDirty = true;
    scene.renderFrame();
  }

  /** Smallest diameter of a node in CSS pixels (0: none) */
  function setNodeMinSize(pixels) {
    settings.nodeMinSize = pixels || 0;
    scene.renderFrame();
  }

  /** New styles for flagged nodes and links (any of STYLES) */
  function setStyles(newStyles) {
    Object.assign(ownStyles, newStyles);
    Object.assign(styles, newStyles);
    scene.renderFrame();
  }

  /**
   * 'dark' or 'light', for the background the canvas has now. The colors that the page didn't
   * set change with it (nodes, links, highlights), and modules follow: listeners of the 'theme'
   * event at once, panels the next time they show.
   */
  function setTheme(name) {
    theme = themeValues(name);
    if (name === settings.theme) return;
    settings.theme = name;
    styles = {...STYLES, ...theme.styles, ...ownStyles};
    if (settings.nodeColor === undefined) nodesDirty = true;
    if (settings.linkColor === undefined) edgesDirty = true;
    events.emit('theme', {theme: name});
    scene.renderFrame();
  }

  /** Positions changed outside of a layout step (setNodePosition(), a GPU sync, ...) */
  function invalidate() {
    positionsDirty = true;
    scene.renderFrame();
  }

  /** Call the color and size functions again, e.g. when what they read has changed */
  function refresh() {
    nodesDirty = edgesDirty = positionsDirty = true;
    scene.renderFrame();
  }

  /**
   * Attaches a module: an object with `attach(ctx, options)` that returns its API (or nothing).
   * Returns that API with a `dispose()` that also removes everything the module registered
   * through `ctx`.
   */
  function use(module, moduleOptions) {
    if (!module || typeof module.attach !== 'function') throw new Error('view.use() needs a module with attach(ctx, options)');
    if (!input) throw new Error(`The ${module.name || ''} module needs input, but this view was created with input: false`);
    let record = {module, cleanups: [], cursor: null, disposed: false};
    modules.push(record);
    let result;
    try {
      result = module.attach(createContext(record), moduleOptions || {}) || {};
    } catch (e) {
      release(record);
      throw e;
    }
    let ownDispose = result.dispose;
    result.dispose = () => {
      if (record.disposed) return;
      if (ownDispose) ownDispose.call(result);
      release(record);
    };
    record.result = result;
    return result;
  }

  function release(record) {
    record.disposed = true;
    for (let i = record.cleanups.length - 1; i >= 0; --i) record.cleanups[i]();
    record.cleanups = [];
    let index = modules.indexOf(record);
    if (index >= 0) modules.splice(index, 1);
    updateCursor();
  }

  // What a module gets. Everything it registers here is removed when it is disposed.
  function createContext(record) {
    let cleanups = record.cleanups;
    return {
      view: api,
      scene,
      graph,
      get layout() { return layout; },
      flags,
      FLAGS,
      input: {
        add(handler) {
          let remove = input.add(handler);
          cleanups.push(remove);
          return remove;
        },
        cancel: pointerId => input.cancel(pointerId),
        dragging: () => input.dragging(),
        busy: () => input.busy(),
        claimant: p => input.claimant(p),
        hoverPoint: () => input.hoverPoint(),
        /**
         * A tap on `node` that came from somewhere else than a pointer (Enter on a focused node):
         * the app and every module see it as a tap. `fields` adds modifier keys and the like.
         */
        tap(node, fields) {
          let row = rowOf(node.id);
          let at = row >= 0 ? toScreenOf(node) : null;
          return input.tap({node, row, inside: true, clear: true}, Object.assign({
            x: at ? at.x : 0, y: at ? at.y : 0, pointerType: 'keyboard', button: 0
          }, fields));
        },
        settings: input.settings
      },
      labelOf,
      reveal,
      /** Stops a reveal() that is still gliding: a camera move asked for after it takes over */
      stopReveal() {
        if (revealFrame) cancelAnimationFrame(revealFrame);
        revealFrame = 0;
      },
      visibleArea,
      /** Every node's place on the canvas this frame: {nodes, x, y, onScreen} (see screenPositions) */
      screenPositions,
      /** Makes `api` available to other modules as `ctx.get(name)` while this module is attached */
      provide(name, value) {
        services.set(name, value);
        cleanups.push(() => { if (services.get(name) === value) services.delete(name); });
      },
      get: name => services.get(name) || null,
      pick,
      nodesInRect: (x0, y0, x1, y1) => {
        let state = pickState();
        if (!state) return [];
        return nodesInRect(state, x0, y0, x1, y1).map(row => nodeData.nodes[row]).filter(Boolean);
      },
      toScreen,
      fromScreen,
      /**
       * Where `nodes` are drawn now, for a few of them (one read of the camera for all):
       * [{x, y, radius, scale} or null], in CSS pixels; `radius` is the disc's as sized (not as
       * flags enlarge it), `scale` the CSS pixels a scene unit takes there. A box has `width` and `height` too, and its radius is half its diagonal.
       * Null behind the camera or for nodes that have no row.
       */
      discsOf(list) {
        updateProjector();
        let out = {x: 0, y: 0, w: 0};
        return list.map(node => {
          let row = rowOf(node.id);
          if (row < 0 || !layout) return null;
          let pos = layout.getNodePosition(node.id);
          if (!pos || !projector.toScreen(pos.x, pos.y || 0, pos.z || 0, out)) return null;
          let size = row < nodeData.sizes.length ? nodeData.sizes[row] : 1;
          let scale = projector.pixelsPerUnit(out.w);
          let disc = {x: out.x, y: out.y, radius: size * 0.5 * scale, scale};
          // A node with sides: those in pixels too (its radius is that of the circle around it)
          let sided = nodeData.shapes[2 * row + 1] > 0;
          if (sided) {
            disc.width = nodeData.shapes[2 * row] * scale;
            disc.height = nodeData.shapes[2 * row + 1] * scale;
          }
          disc.shape = shapeName(nodeData.kinds[row], sided);
          return disc;
        });
      },
      /**
       * The nodes as the view draws them: {nodes, shapes, kinds, corners, colors, boxed,
       * version}. Per row, `shapes` has a dot's diameter and 0, or a node's width and height
       * (scene units), `kinds` its outline (KINDS of shapes.js), `corners` the radius of a box's
       * corners as a share of its shorter side (nodeCorner; cornerRadius() of shapes.js gives the
       * radius) and `colors` the node's 0xRRGGBBAA. `version` changes whenever they were read
       * again (a frame hook's `change.nodes` says so too).
       */
      nodeShapes() {
        if (layout) build();
        return {nodes: nodeData.nodes, shapes: nodeData.shapes, kinds: nodeData.kinds, corners: nodeData.corners, colors: nodeData.colors, boxed: nodeData.boxed, version: nodesBuilt};
      },
      /**
       * The links as the view draws them: `links` in order, the rows of their nodes (`ends`, two
       * per link), their `colors`, `places` (four per link, where they end: see LINK_SPAN of
       * arrows.js; null when every link ends at its nodes) and `paths` (four per link, how they
       * bend; null: `path` for every link). `version` changes when they do. Read inside a frame
       * (onFrame), when they are up to date
       */
      linkShapes() {
        return {links: linkData.links, ends: linkData.ends, colors: linkData.colors, places: linkData.places, paths: edges.paths ? linkData.paths : null, path: edges.path, version: linksBuilt};
      },
      /**
       * Where `link` ends at its `side` ('from' or 'to') as linkEnd names it: the shapes of its
       * node's marks that are that end ({x, y, width, height, facing, ...}, from the node's middle,
       * y up), or null where it ends at the node itself
       */
      linkEndShapes(link, side) {
        let name = settings.linkEnd ? settings.linkEnd(link, side) : null;
        let endOf = services.get('nodeEnd');
        if (name === null || name === undefined || !endOf) return null;
        let node = graph.getNode(side === 'to' ? link.toId : link.fromId);
        return node ? endOf(node, name) : null;
      },
      /** An event for the app's listeners (returned, so the module can check defaultPrevented) */
      emit(name, fields) {
        let e = new ViewEvent(name, null, fields);
        events.emit(name, e);
        return e;
      },
      on(name, fn) {
        events.on(name, fn);
        cleanups.push(() => events.off(name, fn));
      },
      /**
       * `fn(change)` runs inside every frame, before flags and positions go to the GPU, so what
       * it flags shows in this frame. `change`: {positions, camera, structure, nodes} tells what
       * moved (`nodes`: sizes and colors were read again).
       */
      onFrame(fn) {
        frameHooks.add(fn);
        cleanups.push(() => frameHooks.delete(fn));
      },
      /**
       * `fn()` runs when what covers the canvas may have changed (a click, a key, a resize, a
       * scroll, the end of a transition): a module that avoids covers (labels) looks again
       */
      onVisibleAreaChange(fn) {
        if (!visibility) return;
        cleanups.push(visibility.onChange(fn));
      },
      /** `fn()` runs after every camera move */
      onCamera(fn) {
        cameraHooks.add(fn);
        cleanups.push(() => cameraHooks.delete(fn));
      },
      /** WebGL of the scene, for layers: the context and ANGLE_instanced_arrays */
      gl,
      instancing,
      /**
       * Draws `layer.draw(frame)` after the nodes, in `layer.order` (default 0). `frame` has gl,
       * instancing, positions (the texture, see positions.js), nodes (the view's buffers with a
       * row, a shape and a room per node, and their count), mvp, drawContext, style and time.
       * A layer with `top: true` is drawn after the highlighted nodes, which are drawn over the
       * other layers. One with `under: true` is drawn before the nodes instead, over the links
       * (with `top: true` too: before the highlighted nodes). `layer.dispose()` runs when the
       * module goes.
       */
      addLayer(layer) {
        if (layer.order === undefined) layer.order = 0;
        layers.push(layer);
        layers.sort((a, b) => a.order - b.order);
        cleanups.push(() => {
          let index = layers.indexOf(layer);
          if (index >= 0) layers.splice(index, 1);
          if (layer.dispose) layer.dispose();
          scene.renderFrame();
        });
      },
      /** Asks for another frame after this one (an animation, such as a fade, is running) */
      animate() {
        animating = true;
        scene.renderFrame();
      },
      /** The cursor this module wants (null: none). The highest `priority` wins. */
      setCursor(value, priority = 1) {
        record.cursor = value ? {value, priority} : null;
        updateCursor();
      },
      requestFrame: () => scene.renderFrame()
    };
  }

  function updateCursor() {
    if (!canvas.style) return;
    let best = null;
    modules.forEach(record => {
      if (record.cursor && (!best || record.cursor.priority >= best.priority)) best = record.cursor;
    });
    canvas.style.cursor = best ? best.value : savedCursor;
  }

  /**
   * The node under a canvas point (CSS pixels from its top left corner), or null. `options`:
   * `pointerType` ('mouse', 'pen', 'touch') and `width` (contact width) set the reach; `reach`
   * sets it in pixels; `sticky` (a node) gets a few more pixels; `labels: false` looks at the
   * discs only (a label module makes each label's text pick its node).
   *
   * Returns {node, row, distance, inside, covers, clear, gap, x, y, radius, label}: `label` is true
   * when the point is on the node's label and not right on a disc (then `clear` is false: a press there
   * moves the camera, a tap picks the node, a long press grabs it). `distance` from the
   * disc's edge in pixels, the disc on the canvas. `clear`: the point is on this disc and no
   * other, or the next nearest node is at least half the reach farther (`gap` pixels). Where nodes
   * crowd or overlap, a pick is not clear. The same for every pointer: hovering (`sticky`) helps a
   * node win, but doesn't make it clear.
   */
  function pick(x, y, pickOptions = {}) {
    let state = pickState();
    if (!state || !state.count) return null;
    let distance = pickOptions.reach !== undefined ? pickOptions.reach : reachFor(pickOptions.pointerType, pickOptions.width);
    let margin = distance / 2;
    let stickyRow = pickOptions.sticky ? rowOf(pickOptions.sticky.id) : -1;
    let hit = pickNode(state, x, y, distance, stickyRow, stickyRow >= 0 ? STICKY : 0, margin);
    // A label is part of its node: a point on a label's text picks that node, unless it is right
    // on a disc that shows through the text (the inner half of it: a dot under a letter doesn't
    // take the word). A label in front (the pointed node's) is above everything. Not clear: a
    // press on a label moves the camera, as on a map
    let labels = pickOptions.labels === false ? null : services.get('labelTargets');
    let labelled = labels ? labels.at(x, y) : null;
    let onDisc = hit && hit.inside && Math.hypot(x - hit.x, y - hit.y) <= Math.max(1.5, hit.radius * 0.5);
    if (labelled && (labelled.front || !onDisc)) {
      let row = rowOf(labelled.node.id);
      if (row >= 0 && nodeData.nodes[row]) {
        return {node: nodeData.nodes[row], row, distance: 0, inside: true, covers: 1, clear: false, gap: 0,
          x: labelled.x, y: labelled.y, radius: labelled.radius, label: true};
      }
    }
    // A mark of a node (marks module: its name, its badge) is part of the node, as its outline is
    let marks = hit && hit.inside ? null : services.get('markTargets');
    let marked = marks ? marks.at(x, y) : null;
    if (marked) {
      let row = rowOf(marked.node.id);
      if (row >= 0 && nodeData.nodes[row]) {
        return {node: nodeData.nodes[row], row, distance: 0, inside: true, covers: 1, clear: true, gap: 0,
          x: marked.x, y: marked.y, radius: marked.radius, mark: true};
      }
    }
    if (!hit) return null;
    hit.node = nodeData.nodes[hit.row];
    hit.clear = (hit.inside && hit.covers === 1) || hit.gap >= margin;
    return hit.node ? hit : null;
  }

  function reachFor(pointerType, width) {
    if (pointerType === 'touch') return Math.max(reach.touch, Math.min(reach.touchMax, (width || 0) / 2));
    if (pointerType === 'pen') return reach.pen;
    return reach.mouse;
  }

  function pickState() {
    if (!layout) return null;
    build();
    let store = layout.simulator.store;
    updateProjector();
    return {
      pos: store.pos, D: store.D, count: Math.min(store.n, nodes.count),
      sizes: nodeData.sizes, maxSize: nodeData.maxSize, projector,
      shapes: nodeData.boxed ? nodeData.shapes : null,
      kinds: nodeData.kinds, corners: nodeData.corners,
      // Discs as drawn: at least nodeMinSize pixels wide, at most their room (see pick.js)
      minPixels: settings.nodeMinSize || 0, baseSize: nodeData.minSize || 1,
      rooms: settings.nodeRoom > 0 && nodes.rooms ? rooms.data : null
    };
  }

  // How far from the camera the nodes near a client point are, for the camera to turn and zoom
  // about them: those within a quarter of the canvas of the point
  function depthAt(clientX, clientY) {
    let state = pickState();
    if (!state) return null;
    let rect = canvas.getBoundingClientRect();
    return depthNear(state, clientX - rect.left, clientY - rect.top, 0.25 * Math.min(rect.width, rect.height));
  }

  // The middle of the nodes that show, for the camera to turn about: {clientX, clientY, depth}
  function shownAt() {
    let state = pickState();
    let middle = state && shownMiddle(state);
    if (!middle) return null;
    let rect = canvas.getBoundingClientRect();
    return {clientX: middle.x + rect.left, clientY: middle.y + rect.top, depth: middle.depth};
  }

  function updateProjector() {
    let drawContext = scene.getDrawContext();
    let rect = canvas.getBoundingClientRect();
    projector.set(drawContext.projection, drawContext.view.matrix, element.worldModel, rect.width, rect.height);
  }

  // What a press at (x, y) takes. What lights up is what a press takes: a mouse or pen takes the
  // node it lit (the hover module says which), a finger the node nearest to it
  function pressHit(x, y, p) {
    if (p.pointerType !== 'touch') {
      let litAt = services.get('litAt');
      let lit = litAt ? litAt(x, y) : null;
      if (lit && lit.node && rowOf(lit.node.id) >= 0) return lit;
    }
    return pick(x, y, {pointerType: p.pointerType, width: p.width});
  }

  function rowOf(id) {
    let body = layout && layout.getBody(id);
    return body && body.index < nodes.count ? body.index : -1;
  }

  /**
   * Pans the camera so `node` is in view: inside the canvas and out from under what covers it (a
   * panel over the canvas, see the `occlusion` option), `margin` (a share of the smaller side,
   * 0.15) away from both. It glides there (about 200 ms) unless the user prefers reduced motion
   * or `animate` is false. Returns false when the node was in view already.
   *
   * The camera pans the plane z = 0; a node at another depth moves by a different amount, so
   * every step measures again where the node is and how far it still has to go.
   */
  function reveal(node, revealOptions = {}) {
    let controls = camera && camera.controls;
    if (!controls || !node) return false;
    let margin = revealOptions.margin !== undefined ? revealOptions.margin : 0.15;
    let area = coversNear(node, margin) ? visibility.area() : null;
    let first = remaining(node, margin, area);
    if (!first || (!first.x && !first.y)) return false;
    if (revealFrame) cancelAnimationFrame(revealFrame);
    revealFrame = 0;
    let reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || revealOptions.animate === false) {
      for (let i = 0, left = first; i < 6 && left && (Math.abs(left.x) > 0.5 || Math.abs(left.y) > 0.5); ++i) {
        controls.panByAbsoluteOffset(left.x, left.y);
        controls.redraw();
        left = remaining(node, margin, area);
      }
      return true;
    }
    let frames = 0;
    let step = () => {
      let left = remaining(node, margin, area);
      frames += 1;
      if (!left || (Math.abs(left.x) <= 0.5 && Math.abs(left.y) <= 0.5) || frames > 40) {
        if (left && (left.x || left.y)) {
          controls.panByAbsoluteOffset(left.x, left.y);
          controls.redraw();
        }
        revealFrame = 0;
        return;
      }
      // A third of the way each frame: about 200 ms to arrive at 60 fps
      controls.panByAbsoluteOffset(left.x / 3, left.y / 3);
      controls.redraw();
      revealFrame = requestAnimationFrame(step);
    };
    revealFrame = requestAnimationFrame(step);
    return true;
  }

  // How far (pixels) the camera still has to move `node` to have it `margin` inside the canvas,
  // and, with the visible `area`, as far from what covers it
  function remaining(node, margin, area) {
    let at = toScreenOf(node);
    if (!at) return null;
    let rect = canvas.getBoundingClientRect();
    let inset = Math.min(rect.width, rect.height) * margin;
    let spot = area && area.anyHidden ? area.nearest(at.x, at.y, inset) : null;
    if (!spot) spot = {x: clamp(at.x, inset, rect.width - inset), y: clamp(at.y, inset, rect.height - inset)};
    return {x: spot.x - at.x, y: spot.y - at.y};
  }

  // Whether something covers the canvas near where `node` would go without covers: a quick look
  // (25 points) before measuring the whole visible area
  function coversNear(node, margin) {
    if (!visibility) return false;
    let at = toScreenOf(node);
    if (!at) return false;
    let rect = canvas.getBoundingClientRect();
    let inset = Math.min(rect.width, rect.height) * margin;
    let x = clamp(at.x, inset, rect.width - inset), y = clamp(at.y, inset, rect.height - inset);
    let around = Math.max(inset, 8);
    return visibility.coveredIn(Math.max(0, x - around), Math.max(0, y - around),
      Math.min(rect.width, x + around), Math.min(rect.height, y + around), around / 2);
  }

  /**
   * The part of the canvas the user can see (see visible.js): {isHidden(x, y), nearest(x, y,
   * margin), center(), anyHidden, ...}, measured by hit testing (about 3 ms) or a moment ago.
   * `fresh`: measured now, for when the page has just changed what covers the canvas.
   * Null with `occlusion: false`.
   */
  function visibleArea(fresh) {
    return visibility ? visibility.area(fresh) : null;
  }

  function labelOf(node) {
    let label = settings.nodeLabel(node);
    return label === undefined || label === null || label === '' ? String(node.id) : String(label);
  }

  /** Where a node is on the canvas now: {x, y} in CSS pixels, or null */
  function toScreenOf(node) {
    let pos = layout && layout.getBody(node.id) ? layout.getNodePosition(node.id) : null;
    return pos ? toScreen(pos.x, pos.y || 0, pos.z || 0) : null;
  }

  /**
   * Where every node is on the canvas: {nodes, x, y, radius, onScreen, width, height, sizes}. `x`,
   * `y` (CSS pixels) and `radius` (of the disc, pixels) are per row; `onScreen[row]` is 1 when the
   * node is in front of the camera and inside the canvas; `sizes` are the nodes' diameters in
   * scene units (of a box: its diagonal). One pass over the nodes (about 0.6 ms at 100k).
   */
  function screenPositions() {
    let state = pickState();
    if (!state) return {nodes: [], x: new Float32Array(0), y: new Float32Array(0), onScreen: new Uint8Array(0), width: 0, height: 0};
    let projected = projectAll(state);
    projected.nodes = nodeData.nodes;
    projected.sizes = nodeData.sizes;
    return projected;
  }

  /**
   * Where a point of the scene is on the canvas: {x, y, scale} in CSS pixels, or null behind the
   * camera. `scale`: pixels per unit of the scene there.
   */
  function toScreen(x, y, z = 0) {
    updateProjector();
    let out = {x: 0, y: 0, w: 0, scale: 0};
    if (!projector.toScreen(x, y, z, out)) return null;
    out.scale = projector.pixelsPerUnit(out.w);
    return out;
  }

  /**
   * The point of the scene under a canvas point: on the plane z = 0, or, with `through` ([x, y, z]),
   * on the plane through that point that faces the camera. Null when the ray misses the plane.
   */
  function fromScreen(x, y, through) {
    updateProjector();
    let out = [0, 0, 0];
    if (!through) return projector.onPlane(x, y, ORIGIN, Z_NORMAL, out) ? out : null;
    let normal = [0, 0, 0];
    if (!projector.forward(normal)) return null;
    return projector.onPlane(x, y, through, normal, out) ? out : null;
  }

  function scenePoint(x, y) {
    let point = fromScreen(x, y);
    return point ? {x: point[0], y: point[1], z: point[2]} : null;
  }

  function onTransform() {
    cameraMoved = true;
    cameraHooks.forEach(fn => fn());
  }

  function onGraphChanged(changes) {
    // The layout updates its bodies on the same event; rebuild at the next frame, after it did
    editsPending = true;
    if (changes) {
      changes.forEach(change => {
        if (change.changeType === 'remove' && change.node) flags.drop(change.node.id);
      });
    }
    onTopology();
  }

  function onTopology() {
    structureDirty = true;
    scene.renderFrame();
  }

  function unsubscribe(oldLayout) {
    oldLayout.off('step', invalidate);
    oldLayout.simulator.off('topology', onTopology);
  }

  function drawLayers(frame, under, onTop) {
    layers.forEach(layer => { if (!layer.under === !under && !layer.top === !onTop) layer.draw(frame); });
  }

  function draw(_gl, drawContext) {
    prepare();
    updateStyle(drawContext);
    // w-gl clears only colors between frames. Nodes test depth (in 3D a nearer node covers a
    // farther one), so depth from the last frame's positions must not hide this frame's nodes.
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    let mvp = element.modelViewProjection;
    let add = settings.blend === 'add';
    if (add) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    linkProgram.drawLines(edges, positions, outlines.texture, mvp, drawContext, style, 0);
    // Nodes cover the links under them, also in additive light (no spokes inside a disc)
    if (add) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    // The links of highlighted nodes go over the other nodes, so a dot on their way doesn't cut
    // them. Boxes are read, not passed over: with boxes they stay under every node
    if (nodeData.boxed) linkProgram.drawLines(top.edges, positions, outlines.texture, mvp, drawContext, style, 1);
    // (`links`: what marks on links read of them, see marks/anchor.js)
    let frame = layers.length ? {gl, instancing, nodes, positions, mvp, drawContext, style, links: {outlines: outlines.texture, endShapes: edges.endShapes, through: edges.through}, time: performance.now()} : null;
    drawLayers(frame, true, false);
    nodeProgram.draw(nodes, positions, mvp, drawContext, style, 0);
    if (!nodeData.boxed) linkProgram.drawLines(top.edges, positions, outlines.texture, mvp, drawContext, style, 1);
    drawLayers(frame, false, false);
    // Heads go over what modules draw on nodes (a badge, a name), so a link's direction shows
    // where a badge sits on the border it points at
    linkProgram.drawHeads(edges, positions, outlines.texture, mvp, drawContext, style, 0);
    linkProgram.drawHeads(top.edges, positions, outlines.texture, mvp, drawContext, style, 1);
    // Highlighted nodes last, over the labels too: a found or selected node is never under a label
    drawLayers(frame, true, true);
    nodeProgram.draw(top.nodes, positions, mvp, drawContext, style, 1);
    // ...and what belongs on them (a name in a highlighted box)
    drawLayers(frame, false, true);
    // A frame hook (or an app listener it called) changed something after it was read, or a
    // layer animates: the scene ignores renderFrame() inside a frame, so ask again once it's over
    if (structureDirty || nodesDirty || edgesDirty || positionsDirty || flagsDirty || cameraMoved || animating) {
      animating = false;
      Promise.resolve().then(() => scene.renderFrame());
    }
  }

  function createEdges() {
    return {
      count: 0, ends: gl.createBuffer(), colors: gl.createBuffer(), arrows: null, looks: null, places: null, paths: null,
      look: new Float32Array([1, 0, 0, 0]), path: new Float32Array(STRAIGHT), curved: false, routed: false, heads: 0, gap: 0
    };
  }

  // A buffer of `edges`, made when it is first needed and deleted when it is not
  function edgeBuffer(list, name, data) {
    if (!data) {
      if (list[name]) gl.deleteBuffer(list[name]);
      list[name] = null;
      return;
    }
    if (!list[name]) list[name] = gl.createBuffer();
    setBufferData(gl, list[name], data);
  }

  function prepare() {
    let structureChanged = structureDirty;
    let builtBefore = nodesBuilt;
    build();
    if (edgesDirty) buildEdges();
    let change = {positions: positionsDirty, camera: cameraMoved, structure: structureChanged, nodes: nodesBuilt !== builtBefore};
    let moved = cameraMoved;
    // A hook may move the camera (a fit that follows the layout): that move belongs to the next
    // frame, so it is cleared before the hooks run, not after
    cameraMoved = false;
    if (frameHooks.size) frameHooks.forEach(fn => fn(change));
    if (flagsDirty) writeFlags();
    if (positionsDirty) {
      packPositions(layout.simulator.store.pos, layout.simulator.store.D, Math.min(layout.simulator.store.n, nodes.count), positions.data);
      positions.hasDepth = layout.simulator.store.D >= 3;
      packed += 1;
      if (positions.hasDepth && settings.fog < 1) updateBounds();
      textureDirty = true;
      positionsDirty = false;
      rooms.stale = true;
    }
    // Rooms depend on the zoom too: the smallest size is in pixels
    if (moved) rooms.stale = true;
    if (settings.nodeRoom > 0 && rooms.stale) measureRooms();
    if (textureDirty) uploadTexture();
    if (edges.count && outlines.stale) uploadOutlines();
  }

  // What links read of their nodes: the sizes, shapes and rooms the nodes are drawn with
  function uploadOutlines() {
    let rows = positions.rows;
    if (!outlines.texture || outlines.rows !== rows) {
      if (outlines.texture) gl.deleteTexture(outlines.texture);
      outlines.texture = createFloatTexture(gl, TEXTURE_WIDTH, rows);
      outlines.rows = rows;
      outlines.data = new Float32Array(TEXTURE_WIDTH * rows * 4);
    }
    let data = outlines.data, count = Math.min(nodes.count, nodeData.kinds.length);
    let room = settings.nodeRoom > 0 && nodes.rooms ? rooms.data : null;
    for (let i = 0; i < count; ++i) {
      data[4 * i] = nodeData.shapes[2 * i];
      data[4 * i + 1] = nodeData.shapes[2 * i + 1];
      data[4 * i + 2] = nodeData.outlines[i];
      data[4 * i + 3] = room ? room[i] : 0;
    }
    let used = textureRows(count);
    gl.bindTexture(gl.TEXTURE_2D, outlines.texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, TEXTURE_WIDTH, used, gl.RGBA, gl.FLOAT, data.subarray(0, TEXTURE_WIDTH * used * 4));
    outlines.stale = false;
  }

  // Brings rows and node buffers up to date (also before picking, between frames)
  function build() {
    if (structureDirty) {
      if (editsPending) {
        // Drop the rows of removed bodies now rather than at the next step, so rows are dense.
        // It may fire 'topology', which only marks what is rebuilt here.
        editsPending = false;
        layout.simulator.applyEdits();
      }
      nodesDirty = edgesDirty = positionsDirty = flagsDirty = true;
      structureDirty = false;
    }
    if (nodesDirty) buildNodes();
  }

  function buildNodes() {
    let size = settings.nodeSize;
    let sizeOf = typeof size === 'function' ? size : () => size;
    let color = settings.nodeColor === undefined ? theme.nodeColor : settings.nodeColor;
    let colorOf = typeof color === 'function' ? color : null;
    let defaultColor = colorOf ? theme.nodeColor : color;
    let shape = settings.nodeShape;
    let shapeOf = typeof shape === 'function' ? shape : shape ? () => shape : null;
    let built = collectNodes(graph, layout, colorOf, sizeOf, defaultColor, shapeOf, settings.nodeCorner);
    let count = built.sizes.length;
    // What the shaders know a node's outline by: its kind, and for a box the share of its shorter
    // side that its corners take (0 to 0.5) after the point
    built.outlines = new Float32Array(count);
    for (let i = 0; i < count; ++i) built.outlines[i] = built.kinds[i] + (built.kinds[i] === KINDS.box ? built.corners[i] : 0);

    if (count > nodes.rowCount) {
      // Row numbers 0..n-1: node i of the drawing is body i of the layout
      let rows = new Float32Array(count);
      for (let i = 0; i < count; ++i) rows[i] = i;
      setBufferData(gl, nodes.rows, rows);
      nodes.rowCount = count;
    }
    setBufferData(gl, nodes.shapes, built.shapes);
    setBufferData(gl, nodes.kinds, built.outlines);
    setBufferData(gl, nodes.colors, built.colors);
    nodes.count = count;
    nodesBuilt += 1;
    // Links that end at marks of the nodes end where those are now
    if (settings.linkEnd) edgesDirty = true;
    nodes.rooms = null;
    outlines.stale = true;
    let smallest = Infinity;
    // The smallest disc: the one drawn nodeMinSize pixels wide (boxes have their own rule)
    for (let i = 0; i < count; ++i) {
      if (built.sizes[i] > 0 && built.sizes[i] < smallest && !(built.shapes[2 * i + 1] > 0)) smallest = built.sizes[i];
    }
    built.minSize = Number.isFinite(smallest) ? smallest : 1;
    // The smallest node of any shape, for the camera's closest zoom (0: none has a size)
    let least = Infinity;
    for (let i = 0; i < count; ++i) if (built.sizes[i] > 0 && built.sizes[i] < least) least = built.sizes[i];
    built.smallest = Number.isFinite(least) ? least : 0;
    rooms.stale = true;
    nodeData = built;
    ensureTexture(count);
    nodesDirty = false;
    // Nodes drawn on top copy their sizes and colors
    flagsDirty = true;
  }

  // Measures every node's room (room.js) at most every 400 ms, or less often when it takes long,
  // and once more after the drawing stops moving
  function measureRooms() {
    let now = performance.now();
    let wait = Math.max(400, 20 * rooms.ms) - (now - rooms.at);
    if (wait > 0 && nodes.rooms) {
      if (!rooms.timer) rooms.timer = setTimeout(() => { rooms.timer = 0; scene.renderFrame(); }, wait);
      return;
    }
    rooms.stale = false;
    rooms.at = now;
    let n = Math.min(nodes.count, nodeData.sizes.length);
    if (!n) return;
    if (rooms.data.length < n) {
      rooms.data = new Float32Array(n);
      rooms.reach = new Float32Array(n);
    }
    // A node is drawn at least nodeMinSize pixels wide: in scene units at the middle of the drawing
    updateBounds();
    updateProjector();
    let at = {x: 0, y: 0, w: 1};
    let ppu = projector.toScreen(bounds.cx, bounds.cy, bounds.cz, at) ? projector.pixelsPerUnit(at.w) : 0;
    let smallest = ppu > 0 ? (settings.nodeMinSize || 0) / ppu : 0;
    let share = settings.nodeRoom, sizes = nodeData.sizes, radius = rooms.reach;
    let base = nodeData.minSize || 1;
    for (let i = 0; i < n; ++i) radius[i] = Math.max(sizes[i], smallest * Math.sqrt(Math.max(sizes[i] / base, 1))) / share;
    computeRooms(positions.data, n, sizes, radius, positions.hasDepth, rooms.data, rooms.cache);
    for (let i = 0; i < n; ++i) rooms.data[i] *= share;
    setBufferData(gl, roomBuffer, rooms.data.subarray(0, n));
    nodes.rooms = roomBuffer;
    outlines.stale = true;
    rooms.ms = performance.now() - now;
  }

  // The box around the drawn positions: its middle and half its diagonal
  function updateBounds() {
    let data = positions.data, n = Math.min(nodes.count, layout ? layout.simulator.store.n : 0);
    let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0, o = 0; i < n; ++i, o += 4) {
      let x = data[o], y = data[o + 1], z = data[o + 2];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    bounds.at = packed;
    bounds.found = maxX >= minX;
    if (!bounds.found) return;
    let box = bounds.box;
    box[0] = minX; box[1] = minY; box[2] = minZ;
    box[3] = maxX; box[4] = maxY; box[5] = maxZ;
    bounds.cx = (minX + maxX) / 2;
    bounds.cy = (minY + maxY) / 2;
    bounds.cz = (minZ + maxZ) / 2;
    bounds.radius = 0.5 * Math.hypot(maxX - minX, maxY - minY, maxZ - minZ);
  }

  // What the camera keeps in reach (see limits.js): the box around the nodes out to their sides,
  // the smallest node, and the part of the canvas that shows, as last measured (measuring takes
  // milliseconds, and a gesture can't wait for it). Null before anything is drawn
  // The node extent, and what modules that draw parts of nodes add to it (service 'nodeReach':
  // () => {x, y})
  function reachOfNodes() {
    let more = services.get('nodeReach');
    let parts = more ? more() : null;
    return {x: Math.max(nodeData.extent.x, parts ? parts.x : 0), y: Math.max(nodeData.extent.y, parts ? parts.y : 0)};
  }

  function toKeep() {
    if (!layout || !nodes.count || !packed) return null;
    if (bounds.at !== packed) updateBounds();
    if (!bounds.found) return null;
    let b = bounds.box;
    // Nodes reach past their middles: in 2D boxes lie along the axes, in 3D they face the viewer
    let side = positions.hasDepth ? nodeData.maxSize / 2 : 0;
    let parts = reachOfNodes();
    let x = Math.max(parts.x, side), y = Math.max(parts.y, side);
    let drawContext = scene.getDrawContext();
    let width = drawContext.width / drawContext.pixelRatio, height = drawContext.height / drawContext.pixelRatio;
    let area = visibility && visibility.last();
    let open = area && area.largestRect();
    return {
      box: [b[0] - x, b[1] - y, b[2] - side, b[3] + x, b[4] + y, b[5] + side],
      round: positions.hasDepth,
      smallest: nodeData.smallest,
      free: open && open.width > 0 && open.height > 0 ? open : {x: 0, y: 0, width, height}
    };
  }

  // The box a link that goes around its nodes stays inside when it can (style.drawing)
  function updateDrawingBox() {
    let box = style.drawing;
    // (only links that choose among ends read it)
    let choose = edges.places && !positions.hasDepth;
    if (choose && layout && nodes.count && packed && bounds.at !== packed) updateBounds();
    if (!choose || !bounds.found) {
      box[0] = box[1] = 0;
      box[2] = box[3] = -1;
      return;
    }
    let parts = reachOfNodes(), b = bounds.box;
    box[0] = b[0] - parts.x;
    box[1] = b[1] - parts.y;
    box[2] = b[3] + parts.x;
    box[3] = b[4] + parts.y;
  }

  // Fog runs from the nearest to the farthest point of the drawing's box, as the camera sees it
  function updateFog() {
    let fog = style.fog;
    if (!positions.hasDepth || !(settings.fog < 1) || !(bounds.radius > 0)) {
      fog[0] = 0;
      fog[1] = 1;
      fog[2] = 1;
      return;
    }
    updateProjector();
    let at = {x: 0, y: 0, w: 1};
    if (!projector.toScreen(bounds.cx, bounds.cy, bounds.cz, at)) return;
    fog[0] = at.w - bounds.radius;
    fog[1] = at.w + bounds.radius;
    fog[2] = settings.fog;
  }

  function buildEdges() {
    let colorOf = linkColorOf();
    let look = linkLook(settings);
    endShapes.of = endsOf();
    endShapes.uploaded = 0;
    let path = linkPaths(settings.linkPath, settings.linkCorner);
    routePoints.paths = path;
    let built = collectEdges(graph, layout, colorOf, theme.linkColor, arrowOf(settings.linkArrow), look.of, endShapes.of, path.of);
    setBufferData(gl, edges.ends, built.ends);
    setBufferData(gl, edges.colors, built.colors);
    edgeBuffer(edges, 'arrows', built.heads ? built.arrows : null);
    edgeBuffer(edges, 'looks', built.looks);
    edgeBuffer(edges, 'places', built.places);
    // (when no link bends, every link is drawn straight in one piece)
    let curved = path.of ? bends(built.paths) : path.curved;
    edgeBuffer(edges, 'paths', curved ? built.paths : null);
    edges.path = top.edges.path = path.constant || new Float32Array(STRAIGHT);
    edges.curved = top.edges.curved = curved;
    // (and only when some link follows the ways its ends face do the shaders have that code)
    edges.routed = top.edges.routed = path.of ? isRouted(built.paths) : path.routed;
    uploadEndShapes();
    uploadThrough(path.of && curved && isThroughAny(built.paths) ? path.through : null);
    linkData = built;
    linksBuilt += 1;
    // The links drawn on top have heads at the same ends, and look the same
    edges.heads = top.edges.heads = built.heads;
    if (look.constant) edges.look = top.edges.look = look.constant;
    edges.gap = top.edges.gap = gapOf(settings.linkGap);
    edges.count = built.count;
    outlines.stale = true;
    edgesDirty = false;
    flagsDirty = true;
  }

  // Writes where a link ends, for collectEdges(): at each of its nodes the first of the shapes
  // it may end at and how many there are (0: the node itself), into `places` from `at`. Those
  // shapes are listed once per node and name, in `data` (8 floats each: x, y, width, height,
  // outline, and the way it faces: x, y), for the texture the shaders read. Null without linkEnd. The names come from a
  // module's 'nodeEnd' (markNodes)
  function endsOf() {
    let nameOf = settings.linkEnd;
    if (!nameOf) return null;
    let endOf = services.get('nodeEnd');
    if (!endOf) throw new Error('linkEnd names where a link ends among the marks of a node, and no module gives nodes such ends: markNodes does (shape(kind, {end: name}))');
    let listed = new Map();
    let data = [];
    let write = (link, places, at) => {
      for (let side = 0; side < 2; ++side) {
        let name = nameOf(link, side ? 'to' : 'from');
        let id = side ? link.toId : link.fromId;
        if (name === null || name === undefined) {
          places[at + 2 * side] = places[at + 2 * side + 1] = 0;
          continue;
        }
        if (typeof name !== 'string') throw new Error(`linkEnd of link ${link.fromId} → ${link.toId} gave ${String(name)} for its ${side ? 'to' : 'from'} end: it gives the name of an end (shape(kind, {end: name})), or null for the node itself`);
        let key = id + '\u0000' + name;
        let range = listed.get(key);
        if (!range) {
          let shapes = endOf(graph.getNode(id), name);
          if (shapes.length > MOST_ENDS) throw new Error(`Node ${id} has ${shapes.length} shapes that are the end ${name}: a link chooses among ${MOST_ENDS} at most`);
          listed.set(key, range = [data.length / 8, shapes.length]);
          shapes.forEach(shape => {
            // (a disc wider than high is a pill; a box has the share its corners take)
            let kind = kindOf(shape.kind === 'disc' ? 'pill' : shape.kind, true);
            let least = Math.min(shape.width, shape.height);
            let outline = kind + (kind === KINDS.box && least > 0 ? Math.min(shape.radius / least, 0.499) : 0);
            // (and the way it faces, y up: see facingOf() of marks/compose.js)
            let facing = shape.facing || [0, 0];
            data.push(shape.x, shape.y, shape.width, shape.height, outline, facing[0], facing[1], 0);
          });
        }
        places[at + 2 * side] = range[0];
        places[at + 2 * side + 1] = range[1];
      }
    };
    write.data = data;
    return write;
  }

  // The shapes links end at, two texels each, for both drawings of links
  function uploadEndShapes() {
    let data = endShapes.of ? endShapes.of.data : null;
    edges.endShapes = top.edges.endShapes = data && data.length ? endShapes : null;
    if (!data || !data.length || data.length === endShapes.uploaded) return;
    let rows = textureRows(data.length / 4);
    if (!endShapes.texture || endShapes.rows !== rows) {
      if (endShapes.texture) gl.deleteTexture(endShapes.texture);
      endShapes.texture = createFloatTexture(gl, TEXTURE_WIDTH, rows);
      endShapes.rows = rows;
    }
    let texels = new Float32Array(TEXTURE_WIDTH * rows * 4);
    texels.set(data);
    gl.bindTexture(gl.TEXTURE_2D, endShapes.texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, TEXTURE_WIDTH, rows, gl.RGBA, gl.FLOAT, texels);
    endShapes.uploaded = data.length;
  }

  // The points links run through, a texel each (x, y, z, 0), for both drawings of links
  function uploadThrough(data) {
    edges.through = top.edges.through = data && data.length ? routePoints : null;
    if (!edges.through) return;
    let rows = textureRows(data.length / 4);
    if (!routePoints.texture || routePoints.rows !== rows) {
      if (routePoints.texture) gl.deleteTexture(routePoints.texture);
      routePoints.texture = createFloatTexture(gl, TEXTURE_WIDTH, rows);
      routePoints.rows = rows;
    }
    let texels = new Float32Array(TEXTURE_WIDTH * rows * 4);
    texels.set(data);
    gl.bindTexture(gl.TEXTURE_2D, routePoints.texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, TEXTURE_WIDTH, rows, gl.RGBA, gl.FLOAT, texels);
  }

  function bends(paths) {
    for (let at = 0; at < paths.length; at += 4) if (!isStraight(paths, at)) return true;
    return false;
  }

  function linkColorOf() {
    let color = settings.linkColor === undefined ? theme.linkColor : settings.linkColor;
    return typeof color === 'function' ? color : () => color;
  }

  function ensureTexture(count) {
    let rows = textureRows(count);
    if (rows > maxTextureSize) throw new Error(`The view draws at most ${TEXTURE_WIDTH * maxTextureSize} nodes here`);
    if (rowBits.length < count) {
      rowBits = new Uint8Array(Math.max(count, 2 * rowBits.length));
      flaggedRows = [];
    }
    if (positions.texture && rows <= positions.rows) return;
    if (positions.texture) gl.deleteTexture(positions.texture);
    positions.texture = createFloatTexture(gl, TEXTURE_WIDTH, rows);
    positions.rows = rows;
    positions.data = new Float32Array(TEXTURE_WIDTH * rows * 4);
    // The new texture has no flags yet
    rowBits.fill(0);
    flaggedRows = [];
    flagsDirty = positionsDirty = true;
  }

  // Writes each row's flags into the fourth float of its texel, and the lists drawn on top
  function writeFlags() {
    let data = positions.data;
    for (let i = 0; i < flaggedRows.length; ++i) data[flaggedRows[i] * 4 + 3] = 0;
    let laid = layoutFlags(flags, graph, rowOf, rowBits, flaggedRows, ON_TOP_LIMITS);
    for (let i = 0; i < laid.rows.length; ++i) data[laid.rows[i] * 4 + 3] = rowBits[laid.rows[i]];
    flaggedRows = laid.rows;

    let topRows = laid.topNodes;
    let rows = new Float32Array(topRows.length);
    let shapes = new Float32Array(2 * topRows.length);
    let colors = new Uint32Array(topRows.length);
    let kinds = new Float32Array(topRows.length);
    for (let i = 0; i < topRows.length; ++i) {
      rows[i] = topRows[i];
      kinds[i] = nodeData.outlines[topRows[i]];
      shapes[2 * i] = nodeData.shapes[2 * topRows[i]];
      shapes[2 * i + 1] = nodeData.shapes[2 * topRows[i] + 1];
      colors[i] = nodeData.colors[topRows[i]];
    }
    setBufferData(gl, top.nodes.rows, rows);
    setBufferData(gl, top.nodes.shapes, shapes);
    setBufferData(gl, top.nodes.kinds, kinds);
    setBufferData(gl, top.nodes.colors, colors);
    top.nodes.count = topRows.length;

    let colorOf = linkColorOf();
    let arrow = edges.heads ? arrowOf(settings.linkArrow) : null;
    let look = edges.looks ? linkLook(settings).of : null;
    // (the same list of shapes as all links: these links are among them)
    let end = edges.places ? endShapes.of : null;
    // (the paths of all links: these links are among them, and share their points)
    let path = edges.paths && routePoints.paths ? routePoints.paths.of : null;
    let paths = path ? new Float32Array(laid.topLinks.length * 4) : null;
    let ends = new Float32Array(laid.topLinks.length * 2);
    let linkColors = new Uint32Array(laid.topLinks.length);
    let arrows = arrow ? new Float32Array(laid.topLinks.length) : null;
    let looks = look ? new Float32Array(laid.topLinks.length * 4) : null;
    let places = end ? new Float32Array(laid.topLinks.length * 4) : null;
    let k = 0;
    laid.topLinks.forEach(link => {
      let from = rowOf(link.fromId), to = rowOf(link.toId);
      if (from < 0 || to < 0) return;
      ends[2 * k] = from;
      ends[2 * k + 1] = to;
      linkColors[k] = colorOf(link) || theme.linkColor;
      if (arrows) arrows[k] = arrow(link);
      if (looks) look(link, looks, 4 * k);
      if (places) end(link, places, 4 * k);
      if (paths) path(link, paths, 4 * k);
      k += 1;
    });
    setBufferData(gl, top.edges.ends, ends.subarray(0, 2 * k));
    setBufferData(gl, top.edges.colors, linkColors.subarray(0, k));
    edgeBuffer(top.edges, 'arrows', arrows && arrows.subarray(0, k));
    edgeBuffer(top.edges, 'looks', looks && looks.subarray(0, 4 * k));
    edgeBuffer(top.edges, 'places', places && places.subarray(0, 4 * k));
    edgeBuffer(top.edges, 'paths', paths && paths.subarray(0, 4 * k));
    uploadEndShapes();
    top.edges.count = k;

    flagsDirty = false;
    textureDirty = true;
  }

  function uploadTexture() {
    let rows = textureRows(nodes.count);
    gl.bindTexture(gl.TEXTURE_2D, positions.texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, TEXTURE_WIDTH, rows, gl.RGBA, gl.FLOAT,
      positions.data.subarray(0, TEXTURE_WIDTH * rows * 4));
    textureDirty = false;
  }

  function updateStyle(drawContext) {
    let ratio = drawContext.pixelRatio || 1;
    toRGBA(styles.pointedColor, style.pointedColor);
    toRGBA(styles.selectedColor, style.selectedColor);
    style.pointedSize[0] = styles.pointedScale;
    style.pointedSize[1] = styles.pointedMinSize * ratio;
    style.selectedSize[0] = styles.selectedScale;
    style.selectedSize[1] = styles.selectedMinSize * ratio;
    style.minSize = (settings.nodeMinSize || 0) * ratio;
    style.baseSize = nodeData.minSize || 1;
    style.litAlpha = styles.litLinkAlpha;
    toRGBA(styles.litLinkColor || 0, style.litColor);
    toRGBA(styles.pointedRing || 0, style.pointedRing);
    toRGBA(styles.selectedRing || 0, style.selectedRing);
    toRGBA(styles.focusedRing || 0, style.focusedRing);
    toRGBA(styles.ringHalo || 0, style.ringHalo);
    style.ringSize[0] = (styles.ringGap || 0) * ratio;
    style.ringSize[1] = (styles.ringWidth || 0) * ratio;
    updateFog();
    updateDrawingBox();
    style.dimAlpha = flags.count(SELECTED) ? styles.dimAlpha : 1;
  }

  function disposeGL() {
    nodeProgram.dispose();
    linkProgram.dispose();
    if (outlines.texture) gl.deleteTexture(outlines.texture);
    if (endShapes.texture) gl.deleteTexture(endShapes.texture);
    if (routePoints.texture) gl.deleteTexture(routePoints.texture);
    clearTimeout(rooms.timer);
    [nodes.rows, nodes.shapes, nodes.kinds, nodes.colors, roomBuffer, edges.ends, edges.colors, edges.arrows, edges.looks, edges.places, edges.paths,
      top.nodes.rows, top.nodes.shapes, top.nodes.kinds, top.nodes.colors, top.edges.ends, top.edges.colors, top.edges.arrows, top.edges.looks, top.edges.places, top.edges.paths
    ].forEach(buffer => gl.deleteBuffer(buffer));
    if (positions.texture) gl.deleteTexture(positions.texture);
    positions.texture = null;
  }

  function dispose() {
    if (revealFrame) cancelAnimationFrame(revealFrame);
    modules.slice().reverse().forEach(record => record.result ? record.result.dispose() : release(record));
    if (input) input.dispose();
    if (camera) camera.dispose();
    if (visibility) visibility.dispose();
    if (canvas.style) canvas.style.cursor = savedCursor;
    scene.off('transform', onTransform);
    graph.off('changed', onGraphChanged);
    if (layout) unsubscribe(layout);
    scene.removeChild(element);
    disposeGL();
  }
}

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

function toRGBA(color, out) {
  out[0] = ((color >>> 24) & 255) / 255;
  out[1] = ((color >>> 16) & 255) / 255;
  out[2] = ((color >>> 8) & 255) / 255;
  out[3] = (color & 255) / 255;
}

// Listeners of the view's events, called in the order they were added
function createEmitter() {
  let listeners = new Map();
  return {
    on(name, fn) {
      if (typeof fn !== 'function') throw new Error(`view.on('${name}') needs a function`);
      if (!listeners.has(name)) listeners.set(name, []);
      listeners.get(name).push(fn);
    },
    off(name, fn) {
      let list = listeners.get(name);
      if (!list) return;
      let index = list.indexOf(fn);
      if (index >= 0) list.splice(index, 1);
    },
    has(name) {
      let list = listeners.get(name);
      return !!(list && list.length);
    },
    emit(name, e) {
      let list = listeners.get(name);
      if (list) list.slice().forEach(fn => fn(e));
      return e;
    }
  };
}

export {packPositions, collectNodes, collectEdges, isBox, textureRows, TEXTURE_WIDTH} from './positions.js';
export {SHAPES, KINDS, kindOf, shapeDistance} from './shapes.js';
export {FLAGS};
export {HOVERED, SELECTED, DRAGGED, FOCUSED, NEIGHBOR, CUSTOM_1, CUSTOM_2} from './flags.js';
export {default as hoverNodes} from './modules/hover.js';
export {default as dragNodes} from './modules/drag.js';
export {default as selectNodes} from './modules/select.js';
export {default as inspectNodes, describeNode} from './modules/inspect.js';
export {default as navigateNodes, nearestInDirection, neighboursOf} from './modules/navigate.js';
export {default as searchNodes, buildSearchIndex, findNodes, searchable} from './modules/search.js';
export {default as labelNodes} from './modules/labels.js';
export {default as nameNodes} from './modules/names.js';
export {default as iconNodes} from './modules/icons.js';
export {nameBox} from './names/text.js';
export {default as markNodes} from './modules/marks.js';
export {shape, text, textSize, picture, group, around, stack, pin, layOut, nodeMarks, linkMarks, mostTextSize} from './marks/compose.js';
export {default as pulseNodes} from './modules/pulse.js';
export {default as styleNodes, PALETTE, OTHER, colorsOf, sizeByLinks, linkCrowding, readable, parseColor} from './modules/style.js';
export {default as fitLayout, layoutBounds} from './modules/fit.js';
export {THEMES, themeOf} from './theme.js';
export {largestOpenRect} from './visible.js';
export {placeLabels} from './labels/place.js';
export {computeImportance, rankRows} from './labels/importance.js';
