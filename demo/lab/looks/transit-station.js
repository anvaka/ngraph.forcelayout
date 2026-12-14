// Transit map stations: a tick on the line for a stop, a ring where lines cross, a capsule where
// they run side by side, a lettered bullet at a terminus; the name placed per station.
// Scale: 1 scene unit = 1 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'harbour-st', data: {name: 'Harbour St', kind: 'stop', lines: ['red'], stepFree: false, labelSide: 'right', labelAngle: 0, tickDirection: 'up-right'}},
  {id: 'central', data: {name: 'Central', kind: 'interchange', lines: ['red', 'blue'], linesParallel: true, stepFree: true, labelSide: 'top', labelAngle: 0}},
  {id: 'museum', data: {name: 'Museum', kind: 'interchange', lines: ['red', 'green'], linesParallel: false, stepFree: false, labelSide: 'bottom-left', labelAngle: -45}},
  {id: 'kingsbridge', data: {name: 'Kingsbridge', kind: 'terminus', lines: ['blue'], lineLetter: 'B', stepFree: false, labelSide: 'bottom', labelAngle: 0}}
];
export const links = [['harbour-st', 'central'], ['central', 'museum'], ['central', 'kingsbridge']];
const linkData = {
  'harbour-st->central': {line: 'red', color: '#e2231a'},
  'central->museum': {line: 'red', color: '#e2231a'},
  'central->kingsbridge': {line: 'blue', color: '#0072ce'}
};

const BACKGROUND = '#f9f7f1';
const INK = '#1a1a1a';
const LINES = {red: '#e2231a', blue: '#0072ce', green: '#00a650'};
const CAP = 0.72;
const DIRECTIONS = {up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0], 'up-right': [1, 1], 'up-left': [-1, 1], 'down-right': [1, -1], 'down-left': [-1, -1]};
const WHEELCHAIR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><circle cx="7.6" cy="3.2" r="1.4" fill="#fff"/><path d="M7.2,5 V8.4 H10 L11,11.2 M5.6,7 A3.2,3.2 0 1 0 9.6,11.6" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function look(node) {
  let d = node.data;
  let line = LINES[d.lines[0]];
  let bold = d.kind !== 'stop';
  let name = text(d.name, {size: d.kind === 'stop' ? 12.5 : d.labelSide === 'top' ? 14 : 13, weight: bold ? 700 : 400, color: INK});

  if (d.kind === 'stop') {
    // The node lies on the line; the routes pass through it, under the tick
    let port = shape('disc', {size: 8, color: 0});
    // A tick 12 px long and 5 wide from the middle: along a diagonal, squares turned 45 degrees
    // (diamonds) one after another sweep a bar with square ends
    let [dx, dy] = DIRECTIONS[d.tickDirection];
    let diagonal = dx && dy;
    let unit = diagonal ? Math.SQRT1_2 : 1;
    let steps = diagonal ? [2.5, 5, 7.5, 9.5] : [6];
    for (let t of steps) {
      let size = diagonal ? 5 * Math.SQRT2 : (dx ? [12, 5] : [5, 12]);
      pin(shape(diagonal ? 'diamond' : 'rect', {size, color: line}), port, 'center', {offset: [dx * unit * t, dy * unit * t]});
    }
    // The name 6 px past the tick's tip, its baseline 4 px above it
    let tip = [dx * unit * 12, dy * unit * 12];
    pin(name, port, 'center', {anchor: dx < 0 ? 'right' : 'left', offset: [tip[0] + dx * 6, tip[1] + 4 + CAP * 12.5 / 2]});
    return port;
  }

  if (d.kind === 'terminus') {
    // The bullet, with a ring of the background that stops the route at its edge
    let port = shape('disc', {size: 26.5, color: BACKGROUND});
    pin(around(shape('disc', {size: 21.5, color: line}), text(d.lineLetter, {size: 13, weight: 800, color: '#ffffff'})), port);
    // The name's baseline 31 px under the middle
    pin(name, port, 'center', {offset: [0, -31 + CAP * 13 / 2]});
    return port;
  }

  // An interchange: a ring where lines cross, a capsule across lines that run side by side
  let long = (d.lines.length - 1) * 12 + 22;
  let port = d.linesParallel ? shape('pill', {size: [23, long + 3], color: INK}) : shape('disc', {size: 21, color: INK});
  pin(d.linesParallel ? shape('pill', {size: [17, long - 3], color: '#ffffff'}) : shape('disc', {size: 15, color: '#ffffff'}), port);
  let label = name;
  if (d.stepFree) {
    let badge = around(shape('box', {size: 14, corner: 2.5, color: '#0072ce'}), picture(WHEELCHAIR, {size: 14}));
    label = stack('right', [name, badge], {gap: 5});
  }
  if (d.labelSide === 'top') {
    // The baseline 11 px above the capsule's top
    pin(label, port, 'top', {gap: 9.5 - (1.2 - CAP) * 14 / 2});
  } else if (d.labelSide === 'bottom-left') {
    pin(label, port, 'bottom-left', {anchor: 'top-right', gap: 2});
  } else {
    pin(label, port, d.labelSide, {gap: 6});
  }
  return port;
}

const toNumber = color => (parseInt(color.slice(1), 16) * 256 + 255) >>> 0;

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkColor: link => toNumber(linkData[`${link.fromId}->${link.toId}`].color),
  linkArrow: false,
  // Links are as wide in pixels at any zoom, the stations in scene units: spread the map so
  // that it is drawn about 1.5 pixels per unit, where 12 px routes fit the 21 unit rings
  springLength: 280,
  margin: 20,
  view: {linkWidth: 12}
};
