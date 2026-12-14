// SBGN process description: macromolecules with state variables on their border, a complex that
// holds its subunits, a process square with two port stubs. Scale: 1 scene unit = 10 px.
import {shape, text, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'akt1-in', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: '', side: 'bottom', changed: false}]}},
  {id: 'p1', data: {class: 'process', label: null, orientation: 'horizontal'}},
  {id: 'akt1-out', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: 'P', side: 'bottom', changed: true}]}},
  {id: 'mtorc2', data: {class: 'complex', label: 'mTORC2', subunits: [{class: 'macromolecule', label: 'mTOR'}, {class: 'macromolecule', label: 'RICTOR'}]}}
];
export const links = [['akt1-in', 'p1'], ['p1', 'akt1-out'], ['mtorc2', 'p1']];
const arcClass = {'akt1-in->p1': 'consumption', 'p1->akt1-out': 'production', 'mtorc2->p1': 'catalysis'};

const WHITE = 0xffffffff, NAVY = 0x1a237eff, PURPLE = 0x6a1b9aff, INK = 0x333333ff;
const COLOR = {macromolecule: NAVY, process: INK, complex: PURPLE};

// A shape with an outline: one shape of the outline's color around another, sized by content or not
function outlined(kind, fill, stroke, width, content, pad, size) {
  let inner = shape(kind, {color: fill, size});
  if (content) around(inner, content, pad);
  return {inner, outer: around(shape(kind, {color: stroke}), inner, width)};
}

// A mark of no size at a corner of the target's box (pin() has one gap for both axes, so
// "on the top border, 0.8 in from the left" takes a corner and a second pin)
function corner(target, where) {
  let dot = shape('rect', {size: 0, color: 0});
  return pin(dot, target, 'inside-' + where);
}

function macromolecule(data) {
  let {outer, inner} = outlined('box', 0xe8f0feff, NAVY, 0.15, null, 0, [12, 5.2]);
  pin(text(data.label, {size: 1.4, weight: 700}), inner, 'center');
  let unit = data.unitsOfInformation && data.unitsOfInformation[0];
  if (unit) pin(outlined('rect', WHITE, NAVY, 0.12, text(unit, {size: 0.95}), [0.4, 0.17]).outer, corner(outer, 'top-left'), 'right', {gap: 0.8});
  for (let state of data.stateVariables || []) {
    let label = text(`${state.value}@${state.variable}`, {size: 0.95, weight: state.changed ? 700 : 400});
    let pill = outlined('pill', state.changed ? 0xfff59dff : WHITE, NAVY, 0.12, label, [0.7, 0.17]).outer;
    pin(pill, corner(outer, state.side + '-right'), 'left', {gap: 1.4});
  }
  return outer;
}

function complex(data) {
  let units = data.subunits.map(unit => outlined('box', 0xe8f0feff, NAVY, 0.12, null, 0, [6, 3.2]));
  units.forEach((unit, i) => pin(text(data.subunits[i].label, {size: data.subunits[i].label.length > 5 ? 1.1 : 1.2, weight: 700}), unit.inner, 'center'));
  let content = stack('down', [stack('right', units.map(u => u.outer), {gap: 0.6}), text(data.label, {size: 1.25, weight: 700})], {gap: 2.0});
  let {outer} = outlined('rect', 0xf3e5f5ff, PURPLE, 0.15, content, [1.2, 1.45]);
  // Cut corners: no octagon among the shapes, so a diamond of the background's color on each corner
  for (let where of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) pin(shape('diamond', {size: 2.4, color: WHITE}), corner(outer, where), 'center');
  return outer;
}

function process(data) {
  let {outer} = outlined('rect', WHITE, INK, 0.15, null, 0, 1.45);
  let sides = data.orientation === 'vertical' ? ['top', 'bottom'] : ['left', 'right'];
  for (let side of sides) pin(shape('rect', {size: side === 'top' || side === 'bottom' ? [0.15, 1.2] : [1.2, 0.15], color: INK}), outer, side);
  return outer;
}

export function look(node) {
  let d = node.data;
  return d.class === 'process' ? process(d) : d.class === 'complex' ? complex(d) : macromolecule(d);
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  nodeColor: node => COLOR[node.data.class],
  linkColor: INK,
  // Production gets a filled head; consumption none; catalysis would get an open circle (no such head)
  linkArrow: link => (arcClass[link.fromId + '->' + link.toId] === 'production' ? 'to' : 'none'),
  springLength: 10,
  margin: 3
};
