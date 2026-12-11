// Chess openings, a board in every node: a page of its own, and an example of the icons module
// (modules/view) with thousands of pictures that are drawn from the data.
//
// The graph is the demo's "Chess openings": 3,866 named lines (lichess-org/chess-openings, CC0),
// each linked to the shorter named line it continues. A node is a square as large as the number
// of lines that continue it, the layout makes room for the squares (modules/sizes), and the
// picture in each is its position with its name under it: the moves are played (position.js)
// and the board and the name are drawn with a canvas (board.js, caption.js) at whatever size
// the view asks for.
import {createScene, isWebGLEnabled} from 'w-gl';
import createLayout from '../../../';
import addSizes from 'ngraph.forcelayout.sizes';
import placeNodes from 'ngraph.forcelayout.pivot';
import createView, {
  fitLayout, labelNodes, iconNodes, hoverNodes, selectNodes, inspectNodes, navigateNodes, searchNodes, pulseNodes
} from 'ngraph.forcelayout.view';
import loadLabelledGraph from '../lib/loadLabelledGraph.js';
import look from '../lib/look.js';
import {attachDrawing, labelOptions} from '../lib/drawing.js';
import {positionAfter} from './position.js';
import {drawBoard} from './board.js';
import {drawCaption, captionOf} from './caption.js';

const LINES = 'named lines after it';
// A link is this long between two boards, and the smallest board is this wide (layout units)
const SPRING = 10, SMALLEST = 6;
// The strip under a board that holds its name, as a share of the board's side
const STRIP = 0.34;
// A node wider than this many pixels shows its name itself; smaller ones get a label beside them
const READS = 150;
// The side of the board in a node's card, in CSS pixels
const CARD_BOARD = 232;
// How close search and links bring a board: a link about this many pixels long
const CLOSE = 260;

if (isWebGLEnabled(document.createElement('canvas'))) loadLabelledGraph('Chess openings').then(show);
else document.body.classList.add('no-webgl');

function show(graph) {
  let positions = new Map(), drawers = new Map();
  let positionOf = node => {
    if (!positions.has(node.id)) positions.set(node.id, positionAfter(node.data.moves));
    return positions.get(node.id);
  };
  // One function per node, kept: the icons module knows a picture by its source. It draws the
  // board, and under it the name
  let pictureOf = node => {
    if (drawers.has(node.id)) return drawers.get(node.id);
    let caption = captionOf(node.data.label, parentLabel(graph, node));
    let draw = (context, width, height) => {
      drawBoard(context, width, positionOf(node));
      drawCaption(context, 0, width, width, height - width, caption.family, caption.name);
    };
    draw.aspect = 1 / (1 + STRIP);
    drawers.set(node.id, draw);
    return draw;
  };
  // A line that many others continue is a larger board: the Sicilian shows before its sidelines
  let sizeOf = node => {
    let side = SMALLEST + 3 * Math.log2(1 + (node.data[LINES] || 0));
    return [side, side * (1 + STRIP)];
  };

  let layout = createLayout(graph, {springLength: SPRING, nbody: 'dualtree'});
  placeNodes(graph, layout);
  addSizes(layout, {size: sizeOf, margin: 1});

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
  let selection = view.use(selectNodes);
  let inspect = view.use(inspectNodes, {content: cardOf, style: look.inspect.style + 'max-width:none;'});
  view.use(navigateNodes);
  let search = view.use(searchNodes, {placeholder: 'Search an opening'});
  view.use(pulseNodes, {color: 0x7fe7efff});
  // Names beside the boards that are too small to show their own, and never over a board
  view.use(labelNodes, {...labelOptions(graph), clear: 20, upTo: READS});

  // Search brings the board close enough to read; the address keeps the opening, to share it
  view.on('search', e => { if (e.node) fit.zoomTo(e.node, {linkPixels: CLOSE}); });
  view.on('select', () => setTimeout(() => {
    let node = selection.get()[0];
    history.replaceState(null, '', node ? '#' + encodeURIComponent(node.data.label) : location.pathname + location.search);
  }));
  document.getElementById('search').addEventListener('click', () => search.open(''));
  document.getElementById('whole').addEventListener('click', () => fit.fit());

  let settled = false, asked = decodeURIComponent(location.hash.slice(1));
  // For whoever opens the console
  window.view = view;
  window.layout = layout;
  layout.on('stable', isStable => {
    settled = isStable;
    if (!isStable) requestAnimationFrame(frame);
    else if (asked) goTo(asked);
  });
  frame();

  function frame() {
    if (settled) return;
    // As many steps as fit in 8 ms: the layout should not make the page slow to answer
    for (let i = 0, start = performance.now(); i < 10 && performance.now() - start < 8; ++i) layout.step();
    requestAnimationFrame(frame);
  }

  // The opening an address names, once the drawing has settled
  function goTo(label) {
    asked = '';
    let found = null;
    graph.forEachNode(node => {
      if (node.data.label === label && (!found || node.data[LINES] > found.data[LINES])) found = node;
    });
    if (!found) return;
    selection.set([found]);
    fit.zoomTo(found, {linkPixels: CLOSE});
    inspect.show(found);
  }

  // What a node's card shows: its board, large, its name, its moves, and where to play it
  function cardOf(node) {
    let data = node.data;
    let card = element('div', 'opening');
    let board = card.appendChild(element('canvas'));
    let ratio = window.devicePixelRatio || 1;
    board.width = board.height = Math.round(CARD_BOARD * ratio);
    board.style.width = board.style.height = CARD_BOARD + 'px';
    drawBoard(board.getContext('2d'), board.width, positionOf(node));
    card.appendChild(element('div', 'name', data.label));
    if (data.moves) card.appendChild(element('div', 'moves', data.moves));
    let lines = data[LINES] || 0;
    let facts = [data.eco, lines ? `${lines.toLocaleString('en')} named ${lines === 1 ? 'line continues' : 'lines continue'} it` : ''].filter(Boolean);
    if (facts.length) card.appendChild(element('div', 'facts', facts.join(' · ')));
    return card;
  }
}

// The name of the line that `node` continues: its neighbour with fewer moves
function parentLabel(graph, node) {
  let parent = null;
  graph.forEachLinkedNode(node.id, other => {
    if ((other.data.moves || '').length < (node.data.moves || '').length) parent = other;
  });
  return parent && parent.data.moves ? parent.data.label : '';
}

function element(tag, className, text) {
  let made = document.createElement(tag);
  if (className) made.className = className;
  if (text) made.textContent = text;
  return made;
}
