// Transit map stations: a tick on the line for a stop, a ring where lines cross, a capsule where
// they run side by side, a lettered bullet at a terminus; the name on the side the data says.
import {shape, text, picture, around, pin, stack} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'harbour-st', data: {name: 'Harbour St', kind: 'stop', lines: ['red'], stepFree: false, labelSide: 'right', labelAngle: 0, tickDirection: 'up-right'}},
  {id: 'central', data: {name: 'Central', kind: 'interchange', lines: ['red', 'blue'], linesParallel: true, stepFree: true, labelSide: 'top', labelAngle: 0}},
  {id: 'museum', data: {name: 'Museum', kind: 'interchange', lines: ['red', 'green'], linesParallel: false, stepFree: false, labelSide: 'bottom-left', labelAngle: -45}},
  {id: 'kingsbridge', data: {name: 'Kingsbridge', kind: 'terminus', lines: ['blue'], lineLetter: 'B', stepFree: false, labelSide: 'bottom', labelAngle: 0}}
];
export const links = [['harbour-st', 'central'], ['central', 'museum'], ['central', 'kingsbridge']];
const LINK_LINE = {'harbour-st->central': 'red', 'central->museum': 'red', 'central->kingsbridge': 'blue'};

// The design is in pixels; a scene unit is 4 of them
const px = v => v / 4;
const LINES = {red: '#e2231a', blue: '#0072ce', green: '#00a650'};
const hex = css => parseInt(css.slice(1), 16) * 256 + 255;
const INK = 0x1a1a1aff;
const PAPER = 0xf9f7f1ff;
const WHEELCHAIR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><circle cx="7.6" cy="3.2" r="1.4" fill="#fff"/><path d="M7.2,5 V8.4 H10 L11,11.2 M5.6,7 A3.2,3.2 0 1 0 9.6,11.6" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// A tick 12px long and 5px wide from the station along a diagonal, in the box it takes (so the
// box's far corner is its tip)
const DIAGONALS = {'up-right': [1, 1, 'top-right'], 'up-left': [-1, 1, 'top-left'], 'down-right': [1, -1, 'bottom-right'], 'down-left': [-1, -1, 'bottom-left']};
function tick(direction, color) {
  let [sx, sy] = DIAGONALS[direction];
  let a = 12 / Math.SQRT2, h = 2.5 / Math.SQRT2;
  let x0 = sx > 0 ? h : a + h, y0 = sy > 0 ? a + h : h;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a + 2 * h} ${a + 2 * h}"><path d="M${x0},${y0} l${sx * a},${-sy * a}" stroke="${color}" stroke-width="5"/></svg>`;
  return picture(svg, {size: px(a + 2 * h)});
}

// A shape of `outline` color with a smaller one of `fill` over it: a stroke. Returns the outer
function ringed(kind, outer, inner, outline, fill, port) {
  let edge = pin(shape(kind, {size: outer, color: outline}), port, 'center');
  pin(shape(kind, {size: inner, color: fill}), port, 'center');
  return edge;
}

export function look(node) {
  let {name, kind, lines, linesParallel, stepFree, labelSide, tickDirection, lineLetter} = node.data;
  let bold = kind !== 'stop';
  let label = text(name, {size: px(bold ? (kind === 'terminus' ? 13 : 14) : 12.5), weight: bold ? 700 : 400});
  if (stepFree) {
    let badge = around(shape('box', {size: px(14), color: hex(LINES.blue)}), picture(WHEELCHAIR, {size: px(14)}));
    label = stack('right', [label, badge], {gap: px(5)});
  }
  // The port is clear (nodeColor): the line runs through the station, under the marks
  let port, marker;
  if (kind === 'stop') {
    port = shape('disc', {size: px(8)});
    let corner = DIAGONALS[tickDirection][2];
    // The tick's middle 6px out along the diagonal: from the port's outline (4px), 2px more
    marker = pin(tick(tickDirection, LINES[lines[0]]), port, corner, {gap: px(2 / Math.SQRT2)});
  } else if (kind === 'interchange' && linesParallel) {
    let long = (lines.length - 1) * 12 + 22;
    port = shape('pill', {size: [px(23), px(long + 3)]});
    marker = ringed('pill', [px(23), px(long + 3)], [px(17), px(long - 3)], INK, 0xffffffff, port);
  } else if (kind === 'interchange') {
    port = shape('disc', {size: px(21)});
    marker = ringed('disc', px(21), px(15), INK, 0xffffffff, port);
  } else {
    port = shape('disc', {size: px(26.5)});
    let bullet = ringed('disc', px(26.5), px(21.5), PAPER, hex(LINES[lines[0]]), port);
    pin(text(lineLetter, {size: px(13), weight: 800}), bullet, 'center');
    marker = port;
  }
  place(label, marker, labelSide);
  return port;
}

// The name on its side of the marker. pin() centres a mark on a side or a corner, so a name that
// starts at a point (the tick's tip, the ring's corner) hangs from an empty text put there
function place(label, marker, side) {
  if (side === 'top') pin(label, marker, 'top', {gap: px(6)});
  else if (side === 'bottom') pin(label, marker, 'bottom', {gap: px(5)});
  else if (side === 'right') stack('right', [pin(text(''), marker, 'top-right'), label], {gap: px(4), align: 'end'});
  else if (side === 'bottom-left') stack('left', [pin(text(''), marker, 'bottom-left'), label], {gap: px(2), align: 'start'});
  else pin(label, marker, side, {gap: px(5)});
}

export const options = {
  theme: 'light',
  background: '#f9f7f1',
  nodeColor: () => 0xf9f7f100,
  linkColor: link => hex(LINES[LINK_LINE[`${link.fromId}->${link.toId}`]]),
  linkArrow: false,
  springLength: 30
};
