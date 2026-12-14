// Nodes made of marks: a page that shows the marks of modules/view (marks/compose.js) on two
// small graphs. A look is a function of a node that makes its marks (a shape, texts, pictures),
// places them with relations (around, stack, pin) and returns its port. The layout makes room
// for all marks of a node (modules/sizes, `room`), and the links end at the port.
import {createScene, isWebGLEnabled} from 'w-gl';
import createGraph from 'ngraph.graph';
import createLayout from '../../../';
import addSizes from 'ngraph.forcelayout.sizes';
import createView, {markNodes, nodeMarks, fitLayout, hoverNodes, selectNodes, navigateNodes} from 'ngraph.forcelayout.view';
import {addFloods, KINDS} from './floods.js';
import {addOpenings, FAMILIES} from './openings.js';
import {iconAndName, iconBesideName, twoLines, withBadge, boardCard} from './looks.js';
import looksSource from './looks.js?raw';
import {positionAfter} from '../chess/position.js';
import {drawBoard, loadPieces} from '../chess/board.js';

// The wiring, the same for every look (shown on the page)
const WIRING = `const marks = nodeMarks(look);
const layout = createLayout(graph);
addSizes(layout, {
  size: marks.size,  // the port, where links end
  room: marks.room,  // around all of a node's marks
  margin: 1.5
});
const view = createView(scene, {
  graph, layout, linkArrow: true,
  nodeSize: marks.size, nodeShape: marks.shape
});
view.use(markNodes, {marks});`;

if (isWebGLEnabled(document.createElement('canvas'))) {
  loadPieces(`${import.meta.env.BASE_URL}pieces/cburnett/`).catch(() => {}).then(show);
} else {
  document.body.classList.add('no-webgl');
}

function show() {
  let graph = createGraph();
  let effectsOf = node => {
    let count = 0;
    graph.forEachLinkedNode(node.id, () => { count += 1; }, true);
    return count;
  };
  let boards = new Map();
  // One drawing function per board, kept: a picture is known by its source
  let boardOf = node => {
    if (!boards.has(node.id)) {
      let position = positionAfter(node.data.moves);
      boards.set(node.id, (context, width) => drawBoard(context, width, position));
    }
    return boards.get(node.id);
  };
  const LOOKS = [
    {id: 'icon', title: 'Icon in a disc, name under it', graph: 'floods', region: 'iconAndName', look: iconAndName},
    {id: 'pill', title: 'Icon beside the name', graph: 'floods', region: 'iconBesideName', look: iconBesideName},
    {id: 'lines', title: 'Two lines in a box', graph: 'floods', region: 'twoLines',
      use: 'twoLines(node => kindName(node))', look: twoLines(node => KINDS[node.data.kind].name)},
    {id: 'badge', title: 'A badge on another look', graph: 'floods', region: 'withBadge',
      use: '// the number of effects, on the first look\nwithBadge(iconAndName, effectsOf)', look: withBadge(iconAndName, effectsOf)},
    {id: 'card', title: 'A chess board on a card', graph: 'openings', region: 'boardCard',
      use: 'boardCard(node => drawBoardOf(node))', look: boardCard(boardOf)}
  ];
  let asked = new URLSearchParams(location.search).get('look');
  let chosen = LOOKS.find(entry => entry.id === asked) || LOOKS[0];
  let graphName = '';
  let running = 0;
  fill(chosen.graph);

  // The look can change: marks lays out each node with the chosen one
  let marks = nodeMarks(node => chosen.look(node));
  let layout = createLayout(graph, {springLength: 8});
  let sizes = addSizes(layout, {size: marks.size, room: marks.room, margin: 1.5, separate: false});
  let canvas = document.getElementById('cnv');
  let scene = createScene(canvas, {wglContextOptions: {antialias: false}});
  scene.setClearColor(14 / 255, 22 / 255, 36 / 255, 1);
  let view = createView(scene, {
    graph, layout,
    linkArrow: true,
    nodeSize: marks.size,
    nodeShape: marks.shape,
    nodeColor: node => (node.data.kind ? KINDS[node.data.kind] : FAMILIES[node.data.family]).color
  });
  let drawn = view.use(markNodes, {marks});
  let fit = view.use(fitLayout);
  view.use(hoverNodes);
  view.use(selectNodes, {box: false});
  view.use(navigateNodes, {label: 'A network of causes and effects; each node is made of marks'});
  // (for the console)
  Object.assign(window, {view, layout, sizes, marks, graph});

  let list = document.getElementById('looks');
  let code = document.getElementById('code');
  document.getElementById('wiring').textContent = WIRING;
  for (let entry of LOOKS) {
    let button = document.createElement('button');
    button.type = 'button';
    button.textContent = entry.title;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => choose(entry));
    entry.button = button;
    list.appendChild(button);
  }
  choose(chosen, true);
  document.getElementById('whole').addEventListener('click', () => fit.fit());

  function choose(entry, first) {
    chosen = entry;
    if (entry.graph !== graphName) fill(entry.graph);
    marks.refresh();
    sizes.refresh();
    view.setDrawing({nodeSize: marks.size, nodeShape: marks.shape});
    drawn.refresh();
    for (let other of LOOKS) other.button.setAttribute('aria-pressed', String(other === entry));
    code.textContent = regionOf(entry.region) + (entry.use ? `\n\n// This page uses it as\n${entry.use}` : '');
    if (!first) history.replaceState(null, '', `?look=${entry.id}`);
    fit.fit();
    settle();
  }

  function fill(name) {
    graphName = name;
    graph.beginUpdate();
    graph.clear();
    if (name === 'floods') addFloods(graph);
    else addOpenings(graph);
    graph.endUpdate();
  }

  // Runs the layout a few steps a frame, so the nodes are seen making room, and when it has
  // settled moves apart the nodes that still overlap
  function settle() {
    cancelAnimationFrame(running);
    let steps = 0;
    let frame = () => {
      let stable = false;
      for (let i = 0; i < 6 && !stable; ++i, ++steps) stable = layout.step();
      if (stable || steps > 3000) {
        sizes.separate();
        view.invalidate();
        return;
      }
      running = requestAnimationFrame(frame);
    };
    running = requestAnimationFrame(frame);
  }
}

// The code of a look in looks.js: what is between its region comments
function regionOf(name) {
  let start = looksSource.indexOf(`//#region ${name}\n`);
  let end = looksSource.indexOf('//#endregion', start);
  return looksSource.slice(looksSource.indexOf('\n', start) + 1, end).trim();
}
