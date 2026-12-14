// Transit map stations: a tick for a stop, a ring where lines cross, a capsule where lines run
// side by side, a bullet with the line's letter at a terminus; the name placed per station
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

// ---- sample data (the design's spec) ---------------------------------------------------------
export const nodes = [
  {id: 'harbour-st', data: {name: 'Harbour St', kind: 'stop', lines: ['red'], stepFree: false, labelSide: 'right', labelAngle: 0, tickDirection: 'up-right'}},
  {id: 'central', data: {name: 'Central', kind: 'interchange', lines: ['red', 'blue'], linesParallel: true, stepFree: true, labelSide: 'top', labelAngle: 0}},
  {id: 'museum', data: {name: 'Museum', kind: 'interchange', lines: ['red', 'green'], linesParallel: false, stepFree: false, labelSide: 'bottom-left', labelAngle: -45}},
  {id: 'kingsbridge', data: {name: 'Kingsbridge', kind: 'terminus', lines: ['blue'], lineLetter: 'B', stepFree: false, labelSide: 'bottom', labelAngle: 0}}
];
export const links = [['harbour-st', 'central'], ['central', 'museum'], ['central', 'kingsbridge']];

// ---- the look -------------------------------------------------------------------------------
const K = 0.5;                        // scene units per pixel of the mockup
const px = value => value * K;
const FONT = 'system-ui, sans-serif';
const INK = '#1a1a1a';
const PAPER = '#f9f7f1';
const LINES = {red: '#e2231a', blue: '#0072ce', green: '#00a650'};
const WHEELCHAIR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><circle cx="7.6" cy="3.2" r="1.4"/><path d="M7.2,5 V8.4 H10 L11,11.2 M5.6,7 A3.2,3.2 0 1 0 9.6,11.6" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DIRECTIONS = {up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0], 'up-right': [1, 1], 'up-left': [-1, 1], 'down-right': [1, -1], 'down-left': [-1, -1]};

// A tick `length` long and `width` wide from the station along `direction` (y up): a turned
// rectangle, which no shape is, so it is a picture; with the point of it that sits on the station
function tick(direction, length, width) {
  let [dx, dy] = DIRECTIONS[direction] || DIRECTIONS.up;
  let n = Math.hypot(dx, dy);
  dx /= n; dy /= n;
  let [nx, ny] = [-dy * width / 2, dx * width / 2];
  let corners = [[nx, ny], [dx * length + nx, dy * length + ny], [dx * length - nx, dy * length - ny], [-nx, -ny]];
  let xs = corners.map(c => c[0]), ys = corners.map(c => c[1]);
  let [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  let path = corners.map(([x, y], i) => `${i ? 'L' : 'M'}${(x - x0).toFixed(2)},${(y1 - y).toFixed(2)}`).join(' ');
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(x1 - x0).toFixed(2)} ${(y1 - y0).toFixed(2)}"><path d="${path} Z"/></svg>`;
  return {svg, size: [x1 - x0, y1 - y0], anchor: [-x0 / (x1 - x0), -y0 / (y1 - y0)]};
}

function marker(d) {
  if (d.kind === 'terminus') {
    let bullet = shape('disc', {size: px(26.5), color: LINES[d.lines[0]], stroke: {width: px(2.5), color: PAPER}});
    return around(bullet, text(d.lineLetter, {size: px(13), weight: 800, font: FONT, color: '#ffffff'}));
  }
  if (d.kind === 'interchange' && d.linesParallel) {
    // The capsule's long side across the lines: one more line, 12px longer
    return shape('pill', {size: [px(23), px((d.lines.length - 1) * 12 + 25)], color: '#ffffff', stroke: {width: px(3), color: INK}});
  }
  if (d.kind === 'interchange') return shape('disc', {size: px(21), color: '#ffffff', stroke: {width: px(3), color: INK}});
  return null;
}

export function look(node) {
  let d = node.data;
  let port = marker(d);
  let mark = port;
  if (!port) {
    // A stop: a clear port on the line, and the tick sticking out of it
    port = shape('disc', {size: px(8), color: 0});
    let t = tick(d.tickDirection, px(12), px(5));
    mark = pin(picture(t.svg, {size: t.size, color: LINES[d.lines[0]]}), port, 'center', {anchor: t.anchor});
  }

  let interchange = d.kind !== 'stop';
  let name = text(d.name, {size: px(d.kind === 'stop' ? 12.5 : node.id === 'central' ? 14 : 13), weight: interchange ? 700 : 400, font: FONT, color: INK});
  let label = name;
  if (d.stepFree) {
    let badge = around(shape('box', {size: px(14), corner: px(2.5), color: '#0072ce'}), picture(WHEELCHAIR, {size: px(14), color: '#ffffff'}));
    label = stack('right', [name, badge], {gap: px(5)});
  }
  if (d.labelSide === 'right') {
    pin(label, mark, 'right', {axis: 'x', gap: px(3.7)});
    pin(label, mark, 'top', {axis: 'y', anchor: 'baseline', gap: px(1.7)});
  } else if (d.labelSide === 'top') {
    pin(label, mark, 'top', {anchor: 'baseline', gap: px(9.5)});
  } else if (d.labelSide === 'bottom') {
    pin(label, mark, 'bottom', {anchor: 'baseline', gap: px(31 - 13.25)});
  } else {
    pin(label, mark, d.labelSide, {anchor: d.labelSide.split('-').map(side => ({top: 'bottom', bottom: 'top', left: 'right', right: 'left'})[side]).join('-'), gap: px(3)});
  }
  return port;
}

// A link takes the color of a line that serves both of its stations
const byId = new Map(nodes.map(node => [node.id, node.data]));
function lineColor(link) {
  let from = byId.get(link.fromId).lines, to = byId.get(link.toId).lines;
  let shared = from.find(line => to.indexOf(line) >= 0) || from[0];
  return parseInt(LINES[shared].slice(1) + 'ff', 16);
}

export const options = {
  theme: 'light',
  background: PAPER,
  linkArrow: false,
  springLength: 70,
  margin: 6,
  // (CSS pixels, not scene units: 8px of the mockup at the zoom the lab fits to)
  view: {linkWidth: 15, linkColor: lineColor}
};
