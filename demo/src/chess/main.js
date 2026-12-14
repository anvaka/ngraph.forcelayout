// Chess openings, a board in every node: a page of its own, and an example of the icons module
// (modules/view) with thousands of pictures that are drawn from the data.
//
// The graph is the demo's "Chess openings": 3,866 named lines (lichess-org/chess-openings, CC0),
// each linked to the shorter named line it continues. A node is a board as large as the number
// of lines that continue it, the layout makes room for the boards (modules/sizes), and the
// picture in each is its position with its name under it: the moves are played (position.js)
// and the board and the name are drawn with a canvas (board.js, caption.js) at whatever size
// the view asks for.
//
// The layout is computed ahead of time (bake.mjs), so the map is there at once and is the same
// map for everyone. An opening that is selected fills the panel (panel.js): the line that
// leads to it and the lines that continue it, each a step to take.
import {createScene, isWebGLEnabled} from 'w-gl';
import createLayout from '../../../';
import addSizes from 'ngraph.forcelayout.sizes';
import placeNodes from 'ngraph.forcelayout.pivot';
import createView, {
  fitLayout, labelNodes, iconNodes, hoverNodes, selectNodes, inspectNodes, navigateNodes, searchNodes, pulseNodes, HOVERED
} from 'ngraph.forcelayout.view';
import loadLabelledGraph from '../lib/loadLabelledGraph.js';
import look from '../lib/look.js';
import {attachDrawing, labelOptions} from '../lib/drawing.js';
import {positionAfter} from './position.js';
import {drawBoard, loadPieces} from './board.js';
import {drawCaption} from './caption.js';
import {createLines} from './lines.js';
import {createPanel} from './panel.js';
import {SPRING, STRIP, sizeOf, createMapLayout} from './shape.js';

// A node wider than this many pixels shows its name itself; smaller ones get a label beside them
const READS = 140;
// ...and one narrower than this share of the canvas's shorter side gets none: the whole map
// names its landmarks, and the sidelines get their names as the camera comes closer
const NAMED = 0.0044;
// The side of the board in the card of a board that is pointed at, in CSS pixels
const CARD_BOARD = 200;
// How close a chosen opening comes: its board this many pixels wide, enough to read its name
// under it, but a layout unit no more than NEAR_UNIT pixels (a sideline is a small board, and
// the line it hangs from should stay in sight)
const NEAR = 150, NEAR_UNIT = 14;
// ...and where the panel has no room for a board of its own (a phone), the board on the map is
// the one that is read: it takes this share of the width and of the height that the panel
// leaves of the map, within these pixels
const READ_WIDTH = 0.56, READ_HEIGHT = 0.62, READ_MIN = 120, READ_MAX = 260;
// A board that a tap was at stays where it is when it shows whole and this large, of the size
// it would be brought to: the map doesn't move under the finger that explores it
const ENOUGH = 0.6;
// A board narrower than this many pixels is not what a finger chooses: it is smaller than a
// fingertip, several are in its reach, and what it shows can't be made out yet. A tap there
// opens nothing: the map comes CLOSER times closer about the finger (but not past where the
// board under the finger can be read)
const SEEN = 44, CLOSER = 4;
// ...and for this long (ms) the map is still on its way: a tap then is one more step closer,
// since a finger can't choose a board that moves under it
const SETTLES = 400;

const DATA = `${import.meta.env.BASE_URL}graphs/data/`;

if (isWebGLEnabled(document.createElement('canvas'))) {
  // (without the layout's file the page runs the layout itself)
  let baked = fetch(DATA + 'chess-openings.layout.json').then(answer => (answer.ok ? answer.json() : null)).catch(() => null);
  let pieces = loadPieces(`${import.meta.env.BASE_URL}pieces/cburnett/`);
  Promise.all([loadLabelledGraph('Chess openings'), baked, pieces]).then(([graph, map]) => show(graph, map));
} else {
  document.body.classList.add('no-webgl');
}

function show(graph, map) {
  let lines = createLines(graph);
  let positions = new Map(), drawers = new Map();
  let positionOf = node => {
    if (!positions.has(node.id)) positions.set(node.id, positionAfter(node.data.moves));
    return positions.get(node.id);
  };
  // One function per node, kept: the icons module knows a picture by its source. It draws the
  // board, and under it the name
  let pictureOf = node => {
    if (drawers.has(node.id)) return drawers.get(node.id);
    let names = lines.names(node);
    let draw = (context, width, height) => {
      drawBoard(context, width, positionOf(node));
      drawCaption(context, 0, width, width, height - width, names.family, names.name);
    };
    draw.aspect = 1 / (1 + STRIP);
    drawers.set(node.id, draw);
    return draw;
  };

  let layout = createMapLayout(graph, {createLayout, placeNodes, addSizes});
  let placed = place(graph, layout, map);

  let canvas = document.getElementById('cnv');
  let scene = createScene(canvas, {wglContextOptions: {antialias: false}});
  let view = createView(scene, {graph, layout});
  // The demo's colors (by volume of the Encyclopaedia of Chess Openings), with the nodes drawn
  // at the size the layout has for them: a rectangle that the board and its name nearly fill
  let drawing = attachDrawing(view, graph, {springLength: SPRING});
  drawing.setNodeSize(sizeOf, () => 'rect');
  // (a board the camera is close to is drawn again with up to 1024 texels a side)
  view.use(iconNodes, {icon: pictureOf, size: 0.94, minPixels: 8, fullPixels: 14, maxCell: 1024});

  let fit = view.use(fitLayout);
  view.use(hoverNodes);
  let selection = view.use(selectNodes, {box: false});
  // Pointing at a board shows it large; choosing it fills the panel, so a tap keeps no card
  let shown = null;
  let inspect = view.use(inspectNodes, {content: node => (node === shown ? null : cardOf(node)), tap: false, style: look.inspect.style + 'max-width:none;'});
  view.use(navigateNodes, {label: 'A map of 3,866 chess openings, each a board'});
  // An opening is found by its name, by its moves with or without their numbers, and by its
  // code; a match shows its moves, since many lines share a name
  let search = view.use(searchNodes, {
    placeholder: 'A name or moves: Najdorf, e4 c5',
    label: 'Find an opening',
    limit: 24,
    text: node => [lines.plain(node), node.data.moves, node.data.eco],
    detail: node => node.data.moves
  });
  view.use(pulseNodes, {color: 0x7fe7efff});
  // Names beside the boards that are too small to show their own, and never over a board
  let shorter = Math.min(canvas.clientWidth, canvas.clientHeight) || 800;
  view.use(labelNodes, {...labelOptions(graph), text: lines.short, maxLength: 56, clear: 20, from: NAMED * shorter, upTo: READS});

  let panel = createPanel(document.getElementById('line'), {
    lines,
    positionOf,
    colorOf: node => css(drawing.colorOf(node)),
    go: node => choose(node),
    point,
    close: () => choose(null)
  });

  let fingers = e => e.pointerType === 'touch' || e.pointerType === 'pen';
  let reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // What the last tap did: 'opened' a board, came 'closer', or nothing. And the steps closer:
  // when the last one began, and the pixels per layout unit once they are done
  let did = null, cameCloser = -Infinity, heading = 0;
  view.on('tap', e => {
    // The second of two quick taps on a board that the first one opened: the camera is on its
    // way there, and whatever passes under the pointer was not chosen
    if (e.count > 1 && did === 'opened') {
      e.preventDefault();
      return;
    }
    did = e.node ? 'opened' : null;
    if (!fingers(e)) return;
    let onTheWay = performance.now() - cameCloser < SETTLES;
    let small = e.node && !(e.hit && e.hit.label) && widthOnScreen(e.node) < SEEN;
    if (small || onTheWay) {
      e.preventDefault();
      did = 'closer';
      let scale = onTheWay ? heading : unitOnScreen();
      let step = e.node ? Math.min(CLOSER, readingWidth(e.node) / (sizeOf(e.node)[0] * scale)) : CLOSER;
      if (step > 1) {
        heading = scale * step;
        cameCloser = performance.now();
        view.getCamera().zoomToClientCoordinates(e.clientX, e.clientY, 1 - 1 / step, !reducedMotion());
      }
    } else if (!e.node) {
      // A finger misses a board easily: its miss closes nothing (the close button and Back do)
      e.preventDefault();
    }
  });
  // Two quick taps zoom in where one tap does nothing (beside the boards). Where the first one
  // opened a board or came closer, the two have done what they do
  view.on('doubletap', e => {
    if (did) e.preventDefault();
  });
  // (a board that was pointed at on the map: see ENOUGH)
  view.on('select', () => setTimeout(() => open(selection.get()[0] || null, undefined, true)));
  view.on('search', e => { if (e.node) choose(e.node); });
  document.getElementById('search').addEventListener('click', () => search.open(''));
  // The keys of the map, also while the keyboard is not on it: / searches, Escape closes
  window.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === '/') {
      e.preventDefault();
      search.open('');
    } else if (e.key === 'Escape' && shown) {
      choose(null);
    }
  });
  document.getElementById('surprise').addEventListener('click', () => {
    let all = [];
    graph.forEachNode(node => { if (node.data.moves) all.push(node); });
    choose(all[Math.floor(Math.random() * all.length)]);
  });
  document.querySelectorAll('[data-whole]').forEach(button => button.addEventListener('click', () => fit.fit()));
  // Closer and farther about the middle of what shows of the map
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    let rect = canvas.getBoundingClientRect(), free = freeArea();
    view.getCamera().zoomToClientCoordinates(rect.left + free.x + free.width / 2, rect.top + free.y + free.height / 2,
      button.dataset.zoom === 'in' ? 0.5 : -1, !reducedMotion());
  }));
  document.querySelectorAll('[data-line]').forEach(button => {
    button.addEventListener('click', () => choose(lines.find(button.dataset.line)));
  });
  legend(document.getElementById('legend'), drawing.legend);

  // For whoever opens the console
  window.view = view;
  window.layout = layout;

  if (placed) {
    // The camera has to fit the map before it can go from there to an opening
    requestAnimationFrame(() => requestAnimationFrame(() => fromAddress(0)));
  } else {
    let settled = false;
    layout.on('stable', isStable => {
      let first = isStable && !settled;
      settled = isStable;
      if (!isStable) requestAnimationFrame(frame);
      else if (first) fromAddress(0);
    });
    let frame = () => {
      if (settled) return;
      // As many steps as fit in 8 ms: the layout should not make the page slow to answer
      for (let i = 0, start = performance.now(); i < 10 && performance.now() - start < 8; ++i) layout.step();
      requestAnimationFrame(frame);
    };
    frame();
  }
  window.addEventListener('hashchange', () => fromAddress());

  // The opening the address names (its moves, "#e4_c5", or its name), if it is not shown already
  function fromAddress(duration) {
    let text = decodeURIComponent(location.hash.slice(1));
    let node = text ? lines.find(text) : null;
    if (node !== shown) choose(node, duration);
  }

  // Selects `node` (or nothing) and brings it close: what a step in the panel, a search and an
  // address do
  function choose(node, duration) {
    point(null);
    // (the card of a board that search or the keyboard went to: the panel shows it now)
    inspect.hide();
    selection.set(node ? [node] : []);
    open(node, duration);
  }

  // Shows `node` in the panel and in the address, and brings its board close enough to read.
  // `pointedAt`: the visitor chose it on the map itself
  function open(node, duration = 450, pointedAt = false) {
    if (node === shown) return;
    shown = node;
    document.body.classList.toggle('reading', !!node);
    // (who has opened one knows what the map is: a small screen then drops its introduction)
    if (node) document.body.classList.add('visited');
    if (node) panel.show(node);
    else panel.clear();
    // A step of its own in the browser's history, so Back returns to the opening before
    let address = node ? '#' + lines.key(node) : location.pathname + location.search;
    if (location.hash !== (node ? address : '')) history.pushState(null, '', address);
    document.title = node ? `${node.data.label} · Chess openings` : 'Chess openings: a map of 3,866 named lines';
    if (node) fit.zoomTo(node, {nodePixels: readingWidth(node), linkPixels: 0, exact: true, enough: pointedAt ? ENOUGH : 0, duration});
  }

  // How wide the board of an opening that is shown should be on the map
  function readingWidth(node) {
    if (panel.showsBoard()) return Math.min(NEAR, sizeOf(node)[0] * NEAR_UNIT);
    let free = freeArea();
    return Math.max(READ_MIN, Math.min(READ_MAX, READ_WIDTH * free.width, READ_HEIGHT * free.height / (1 + STRIP)));
  }

  // The part of the canvas that the panel leaves, as the page is now
  function freeArea() {
    let area = view.visibleArea(true);
    return (area && area.largestRect()) || {x: 0, y: 0, width: canvas.clientWidth, height: canvas.clientHeight};
  }

  function widthOnScreen(node) {
    let place = layout.getNodePosition(node.id);
    let at = view.toScreen(place.x, place.y);
    return at ? sizeOf(node)[0] * at.scale : Infinity;
  }

  // Pixels that a unit of the layout takes on the screen (the map is flat: the same everywhere)
  function unitOnScreen() {
    let at = view.toScreen(0, 0);
    return at ? at.scale : 1;
  }

  // A step of the panel under the pointer shows on the map as a board that is pointed at
  let pointed = null;
  function point(node) {
    if (pointed) view.flags.set(pointed.id, HOVERED, false);
    pointed = node;
    if (node) view.flags.set(node.id, HOVERED, true);
  }

  // The card of a board that is pointed at: its board, large, and what the line is
  function cardOf(node) {
    let card = element('div', 'opening');
    let board = card.appendChild(element('canvas'));
    let ratio = window.devicePixelRatio || 1;
    board.width = board.height = Math.round(CARD_BOARD * ratio);
    board.style.width = board.style.height = CARD_BOARD + 'px';
    drawBoard(board.getContext('2d'), board.width, positionOf(node));
    card.appendChild(element('div', 'name', node.data.label));
    if (node.data.moves) card.appendChild(element('div', 'moves', node.data.moves));
    return card;
  }
}

// Puts the nodes where the layout's file says they are. False when there is no file for these nodes
function place(graph, layout, map) {
  if (!map || !map.positions || map.positions.length !== 2 * graph.getNodesCount()) return false;
  let at = 0;
  graph.forEachNode(node => {
    layout.setNodePosition(node.id, map.positions[at], map.positions[at + 1]);
    at += 2;
  });
  return true;
}

// What the colors of the map mean: the five volumes of the Encyclopaedia of Chess Openings
function legend(list, colors) {
  if (!list || !colors) return;
  colors.items.slice().sort((a, b) => (a.label < b.label ? -1 : 1)).forEach(item => {
    let row = list.appendChild(element('li'));
    row.appendChild(element('span', 'dot')).style.background = css(item.color);
    row.appendChild(document.createTextNode(item.label));
  });
}

// A color of the view (0xRRGGBBAA, or CSS already) as CSS
function css(color) {
  return typeof color === 'number' ? '#' + (color >>> 8).toString(16).padStart(6, '0') : color;
}

function element(tag, className, text) {
  let made = document.createElement(tag);
  if (className) made.className = className;
  if (text) made.textContent = text;
  return made;
}
