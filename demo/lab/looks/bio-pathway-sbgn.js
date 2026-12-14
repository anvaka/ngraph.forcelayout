// SBGN process description: macromolecules with a unit of information and state variables on
// their border, a complex (cut-corner box) holding its subunits, a process square with two port
// stubs. Scale: 1 scene unit = 10 px of the design.
import {shape, text, textSize, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'akt1-in', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: '', side: 'bottom', changed: false}]}},
  {id: 'p1', data: {class: 'process', label: null, orientation: 'horizontal'}},
  {id: 'akt1-out', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: 'P', side: 'bottom', changed: true}]}},
  {id: 'mtorc2', data: {class: 'complex', label: 'mTORC2', subunits: [{class: 'macromolecule', label: 'mTOR'}, {class: 'macromolecule', label: 'RICTOR'}]}}
];
export const links = [['akt1-in', 'p1'], ['p1', 'akt1-out'], ['mtorc2', 'p1']];
const ARCS = {'akt1-in->p1': 'consumption', 'p1->akt1-out': 'production', 'mtorc2->p1': 'catalysis'};

const NAVY = '#1a237e';
const INK = '#0d1b5e';
const DARK = '#333333';

// A macromolecule glyph: a round-cornered box with its name in the middle
function macromolecule(label, size, corner, line, em) {
  let body = shape('box', {size, corner, color: '#e8f0fe', stroke: {width: line, color: NAVY}});
  pin(text(label, {size: em, weight: 700, color: INK}), body, 'center');
  return body;
}

// A tag that sits on the body's border, half in and half out
function tag(outline, label, fill, weight, color, padX) {
  let words = text(label, {size: 0.95, weight, color});
  return around(shape(outline, {color: fill, stroke: {width: 0.12, color: NAVY}}), words, [padX, (1.6 - 1.14) / 2]);
}

// There is no cut-corner box: two filled bands, four quarters of diamonds for the cut corners
// (their stroke is the cut) and four thin rects for the straight sides. The port is a clear rect.
function octagon([w, h], cut, fill, stroke, line) {
  let port = shape('rect', {size: [w, h], color: 0});
  pin(shape('rect', {size: [w, h - 2 * cut], color: fill}), port, 'center');
  pin(shape('rect', {size: [w - 2 * cut, h], color: fill}), port, 'center');
  for (let [sx, sy, sweep] of [[-1, 1, [270, 360]], [1, 1, [0, 90]], [1, -1, [90, 180]], [-1, -1, [180, 270]]]) {
    let corner = shape('diamond', {size: [2 * cut, 2 * cut], color: fill, stroke: {width: line, color: stroke}, sweep});
    pin(corner, port, 'center', {offset: [sx * (w / 2 - cut), sy * (h / 2 - cut)]});
  }
  for (let side of ['top', 'bottom']) pin(shape('rect', {size: [w - 2 * cut, line], color: stroke}), port, 'inside-' + side);
  for (let side of ['left', 'right']) pin(shape('rect', {size: [line, h - 2 * cut], color: stroke}), port, 'inside-' + side);
  return port;
}

function entity(d) {
  let body = macromolecule(d.label, [12, 5.2], 1.0, 0.15, 1.4);
  (d.unitsOfInformation || []).slice(0, 1).forEach(unit => {
    pin(tag('rect', unit, '#ffffff', 400, NAVY, 0.4), body, [0, 1], {anchor: 'left', offset: [0.8, 0]});
  });
  for (let v of d.stateVariables || []) {
    let pill = tag('pill', `${v.value}@${v.variable}`, v.changed ? '#fff59d' : '#ffffff', v.changed ? 700 : 400, v.value ? NAVY : '#8a93b8', 0.7);
    pin(pill, body, [1, v.side === 'top' ? 1 : 0], {anchor: 'right', offset: [-1.4, 0]});
  }
  return body;
}

function complex(d) {
  let n = d.subunits.length;
  let body = octagon([2 * 1.2 + n * 6 + (n - 1) * 0.6, 9.6], 1.2, '#f3e5f5', '#6a1b9a', 0.15);
  let subunits = d.subunits.map(s => {
    let em = textSize(s.label, {size: 1.2, weight: 700})[0] > 4.4 ? 1.1 : 1.2;
    return macromolecule(s.label, [6, 3.2], 0.8, 0.12, em);
  });
  pin(stack('right', subunits, {gap: 0.6}), body, [0, 1], {anchor: 'top-left', offset: [1.2, -1.4]});
  pin(text(d.label, {size: 1.25, weight: 700, color: '#4a148c'}), body, [0.5, 0], {anchor: 'baseline', offset: [0, 1.8]});
  return body;
}

// The port spans the square and its two stubs: level arcs end at the stubs' outer ends
function processNode() {
  let port = shape('rect', {size: [1.6 + 2 * 1.2, 1.6], color: 0});
  let square = shape('rect', {size: 1.6, color: '#ffffff', stroke: {width: 0.15, color: DARK}});
  pin(square, port, 'center');
  for (let side of ['left', 'right']) pin(shape('rect', {size: [1.2, 0.15], color: DARK}), square, side);
  return port;
}

export function look(node) {
  let d = node.data;
  if (d.class === 'process') return processNode();
  if (d.class === 'complex') return complex(d);
  return entity(d);
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  linkColor: 0x333333ff,
  springLength: 10,
  margin: 2,
  view: {
    linkWidth: 1.5,
    linkArrowSize: 10,
    // production: a filled head; consumption: none; catalysis should end in an open circle
    linkArrow: link => ARCS[`${link.fromId}->${link.toId}`] === 'production' ? 'to' : 'none'
  }
};
