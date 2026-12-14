// Transit map stations: a stop is a tick on its line, an interchange where lines cross is a
// ring, one shared by parallel lines a capsule, a terminus the line's bullet. Routes are thick
// links in the line's colour that run through the stations' middles, under the markers.
// Scale: 1 scene unit = 2 px of the design (a ring is 10.5 units wide).
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'harbour-st', data: {name: 'Harbour St', kind: 'stop', lines: ['red'], stepFree: false, labelSide: 'right', labelAngle: 0, tickDirection: 'up-right'}},
  {id: 'central', data: {name: 'Central', kind: 'interchange', lines: ['red', 'blue'], linesParallel: true, stepFree: true, labelSide: 'top', labelAngle: 0}},
  {id: 'museum', data: {name: 'Museum', kind: 'interchange', lines: ['red', 'green'], linesParallel: false, stepFree: false, labelSide: 'bottom-left', labelAngle: -45}},
  {id: 'kingsbridge', data: {name: 'Kingsbridge', kind: 'terminus', lines: ['blue'], lineLetter: 'B', stepFree: false, labelSide: 'bottom', labelAngle: 0}}
];
export const links = [
  ['harbour-st', 'central', {line: 'red', color: '#e2231a', bends: [[160, 200]]}],
  ['central', 'museum', {line: 'red', color: '#e2231a', bends: []}],
  ['central', 'kingsbridge', {line: 'blue', color: '#0072ce', bends: [[320, 212], [400, 292]]}]
];

const BACKGROUND = '#f9f7f1', INK = '#1a1a1a';
const LINES = {red: '#e2231a', blue: '#0072ce', green: '#00a650'};
const SPACING = 6;   // between the middles of parallel lines (12 px)
const wheelchair = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><circle cx="7.6" cy="3.2" r="1.4" fill="#fff"/><path d="M7.2,5 V8.4 H10 L11,11.2 M5.6,7 A3.2,3.2 0 1 0 9.6,11.6" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function look(node) {
  let data = node.data;
  let marker = markerOf(data);
  let interchange = data.kind !== 'stop';
  let name = text(data.name, {size: interchange ? 7 : 6.25, weight: interchange ? 700 : 400, color: INK});
  let label = name;
  if (data.stepFree) {
    let badge = shape('box', {size: 7, corner: 1.25, color: LINES.blue});
    pin(picture(wheelchair, {size: 7}), badge, 'center');
    label = stack('right', [name, badge], {gap: 2.5});
  }
  // Where the cartographer set the label (no angle: a text can't be turned)
  let side = data.labelSide;
  if (side === 'right') pin(label, marker, 'right', {gap: data.kind === 'stop' ? 5 : 3, offset: [0, data.kind === 'stop' ? 8.5 : 0]});
  else if (side === 'top') pin(label, marker, 'top', {gap: 3.8});
  else if (side === 'bottom') pin(label, marker, 'bottom', {gap: 2.6});
  else if (side === 'bottom-left') pin(label, marker, 'bottom-left', {anchor: 'top-right', gap: 1});
  return marker;
}

// The station's marker, which is its port, and where each of its lines runs through it
function markerOf(data) {
  let {kind, lines} = data;
  if (kind === 'terminus') {
    // The route stops at the bullet's edge: the bullet is the end of its line
    let bullet = shape('disc', {size: 13.25, color: LINES[lines[0]], stroke: {width: 1.25, color: BACKGROUND}, end: lines[0]});
    pin(text(data.lineLetter, {size: 6.5, weight: 800, color: '#ffffff'}), bullet, 'center');
    return bullet;
  }
  let marker = kind === 'stop'
    ? shape('disc', {size: 4, color: 0})   // the tick is on the link (linkLook)
    : data.linesParallel
      ? shape('pill', {size: [11.5, SPACING * (lines.length - 1) + 12.5], color: '#ffffff', stroke: {width: 1.5, color: INK}})
      : shape('disc', {size: 10.5, color: '#ffffff', stroke: {width: 1.5, color: INK}});
  // Routes run through the middle, side by side where the lines are parallel (assumed level)
  lines.forEach((line, i) => {
    let across = data.linesParallel ? ((lines.length - 1) / 2 - i) * SPACING : 0;
    pin(shape('rect', {size: 0, end: line}), marker, 'center', {offset: [0, across]});
  });
  return marker;
}

// A stop's tick: from the middle of the line, 12 px out across it, on the side its tickDirection
// says: 'up-…' is the side of the line that is up on the screen ('readable' turns it so)
const byId = Object.fromEntries(nodes.map(node => [node.id, node.data]));
export function linkLook(link) {
  let stop = byId[link.fromId];
  if (stop.kind !== 'stop') return null;
  let up = !/^down/.test(stop.tickDirection || 'up');
  return {mark: shape('rect', {size: [2.5, 6], color: link.data.color}), at: 0, offset: [0, up ? 3 : -3], turn: 'readable'};
}

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkArrow: 'none',
  linkColor: link => (parseInt(link.data.color.slice(1) + 'ff', 16) >>> 0),
  springLength: 45,
  margin: 4,
  view: {
    linkWidth: {scene: 4},
    linkEnd: link => link.data.line
  }
};
