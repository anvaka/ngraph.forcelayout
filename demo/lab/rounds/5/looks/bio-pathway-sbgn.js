// SBGN Process Description: macromolecules with units of information and state variables on
// their border, a complex (a cut-corner box) holding its subunits, a process square with two
// port stubs. Scale: 1 scene unit = 5 px of the mockup.
import {shape, text, textSize, around, stack, pin} from 'ngraph.forcelayout.view';

const u = px => px * 0.2;
const BG = '#ffffff';
const INK = '#1a237e';
// Arcs that modulate a process: they end at one of its free sides
const MODULATIONS = ['catalysis', 'stimulation', 'inhibition'];

export const nodes = [
  {id: 'akt1-in', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: '', side: 'bottom', changed: false}]}},
  {id: 'p1', data: {class: 'process', label: null, orientation: 'horizontal'}},
  {id: 'akt1-out', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: 'P', side: 'bottom', changed: true}]}},
  {id: 'mtorc2', data: {class: 'complex', label: 'mTORC2', subunits: [{class: 'macromolecule', label: 'mTOR'}, {class: 'macromolecule', label: 'RICTOR'}]}}
];

export const links = [
  ['akt1-in', 'p1', {class: 'consumption', toPort: 'left'}],
  ['p1', 'akt1-out', {class: 'production', fromPort: 'right'}],
  ['mtorc2', 'p1', {class: 'catalysis', toSide: 'top'}]
];

// A label in a small border decoration: 16 px high, `across` px of room at each end
function tag(outline, label, across, style) {
  let words = text(label, {size: u(9.5), weight: style.weight || 400, color: style.color || INK});
  return around(outline, words, [u(across), u(16 - 1.2 * 9.5) / 2]);
}

function macromolecule(d) {
  let body = shape('box', {size: [u(120), u(52)], corner: u(10), color: '#e8f0fe', stroke: {width: u(1.5), color: INK}});
  pin(text(d.label, {size: u(14), weight: 700, color: '#0d1b5e'}), body, 'center');
  let unit = (d.unitsOfInformation || [])[0];
  if (unit) {
    // A square box centred on the top border, 8 px in from the left
    let box = tag(shape('rect', {color: '#ffffff', stroke: {width: u(1.2), color: INK}}), unit, 4, {});
    pin(box, body, [0, 1], {anchor: [0, 0.5], offset: [u(8), 0]});
  }
  sideEnds(body);
  for (let state of d.stateVariables || []) {
    // A pill centred on its border, its right edge 14 px in from the right
    let fill = state.changed ? '#fff59d' : '#ffffff';
    let pill = tag(shape('pill', {color: fill, stroke: {width: u(1.2), color: INK}}), `${state.value}@${state.variable}`, 7,
      {color: state.value ? INK : '#8a93b8', weight: state.changed ? 700 : 400});
    pin(pill, body, [1, state.side === 'bottom' ? 0 : 1], {anchor: [1, 0.5], offset: [-u(14), 0]});
  }
  return body;
}

// Consumption and production arcs end at the middle of an entity's plain side, left or right,
// never under the decorations on its top and bottom borders
function sideEnds(body) {
  for (let side of ['left', 'right']) pin(shape('rect', {size: 0, color: 0, end: 'body'}), body, side, {anchor: 'center'});
}

function complex(d) {
  let subunits = d.subunits.map(sub => {
    let size = textSize(sub.label, {size: u(12), weight: 700})[0] > u(44) ? u(11) : u(12);
    let glyph = shape('box', {size: [u(60), u(32)], corner: u(8), color: '#e8f0fe', stroke: {width: u(1.2), color: INK}});
    return around(glyph, text(sub.label, {size, weight: 700, color: '#0d1b5e'}));
  });
  let name = text(d.label, {size: u(12.5), weight: 700, color: '#4a148c'});
  let content = stack('down', [stack('right', subunits, {gap: u(6)}), name], {gap: u(20)});
  let body = around(shape('rect', {size: [u(150), u(96)], color: '#f3e5f5', stroke: {width: u(1.5), color: '#6a1b9a'}}), content, [u(12), u(14)]);
  // The cut corners: the quarter of a diamond on each corner that lies in the box, in the
  // background's color, its outline the cut edge. (Its middle is 0.4 px out from the corner, so
  // the smoothed edges of the sweep lie outside the box and cover the box's stroke whole; it is
  // 1.6 px larger, so the cut still takes 12 px of each side)
  const corners = {'top-left': [90, 180, -1, 1], 'top-right': [180, 270, 1, 1], 'bottom-right': [270, 360, 1, -1], 'bottom-left': [0, 90, -1, -1]};
  for (let corner in corners) {
    let [from, to, dx, dy] = corners[corner];
    let cut = shape('diamond', {size: u(25.6), color: BG, stroke: {width: u(1.5), color: '#6a1b9a'}, sweep: [from, to]});
    pin(cut, body, corner, {offset: [dx * u(0.4), dy * u(0.4)]});
  }
  sideEnds(body);
  return body;
}

function processNode(d) {
  let square = shape('rect', {size: u(16), color: '#ffffff', stroke: {width: u(1.5), color: '#333333'}});
  let sides = d.orientation === 'vertical' ? ['top', 'bottom'] : ['left', 'right'];
  for (let side of sides) {
    let along = side === 'left' || side === 'right';
    let stub = shape('rect', {size: along ? [u(12), u(1.5)] : [u(1.5), u(12)], color: '#333333'});
    pin(stub, square, side);
    // The port: the outer end of the stub
    pin(shape('disc', {size: u(1.5), color: '#333333', end: side}), stub, side, {gap: -u(0.75)});
  }
  // Modulation arcs end on one of the two free sides, whichever is nearer
  for (let side of freeSides(sides)) {
    pin(shape('rect', {size: side === 'top' || side === 'bottom' ? [u(16), u(0.2)] : [u(0.2), u(16)], color: 0, end: 'free'}), square, 'inside-' + side);
  }
  return square;
}

function freeSides(sides) {
  return sides[0] === 'left' ? ['top', 'bottom'] : ['left', 'right'];
}

export function look(node) {
  let d = node.data;
  if (d.class === 'complex') return complex(d);
  if (d.class === 'process') return processNode(d);
  return macromolecule(d);
}

// Catalysis: an open circle whose edge touches the target
export function linkLook(link) {
  if (link.data.class !== 'catalysis') return null;
  let circle = shape('disc', {size: u(10), color: '#ffffff', stroke: {width: u(1.5), color: '#333333'}});
  return {mark: circle, at: 1, clear: true, turn: true};
}

export const options = {
  // The reaction runs left to right, substrate to product; a modulator comes in from the side
  flow: {direction: 'right', link: link => (link.data.class === 'consumption' || link.data.class === 'production' ? 1 : 0)},
  theme: 'light',
  background: BG,
  linkColor: 0x333333ff,
  linkArrow: link => (link.data.class === 'production' ? 'to' : 'none'),
  springLength: 30,
  view: {
    linkWidth: {scene: u(1.5)},
    linkArrowSize: {scene: u(10)},
    // Arcs are orthogonal, as SBGN draws them, but for a modulation, which comes straight in
    linkPath: link => (MODULATIONS.includes(link.data.class) ? null : 'elbow'),
    linkCorner: 0,
    linkEnd: (link, side) => {
      let d = link.data;
      let modulation = MODULATIONS.includes(d.class);
      if (side === 'from') return d.fromPort || (modulation ? null : 'body');
      if (d.toPort) return d.toPort;
      return modulation ? 'free' : 'body';
    }
  }
};
