// SBGN-style pathway: macromolecules with state variables on the border, a complex holding
// subunits, a process node with ports
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'akt1-in', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: '', side: 'bottom', changed: false}]}},
  {id: 'p1', data: {class: 'process', label: null, orientation: 'horizontal'}},
  {id: 'akt1-out', data: {class: 'macromolecule', label: 'AKT1', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'T308', value: 'P', side: 'top', changed: false}, {variable: 'S473', value: 'P', side: 'bottom', changed: true}]}},
  {id: 'mtorc2', data: {class: 'complex', label: 'mTORC2', subunits: [{class: 'macromolecule', label: 'mTOR'}, {class: 'macromolecule', label: 'RICTOR'}]}}
];
export const links = [['akt1-in', 'p1'], ['p1', 'akt1-out'], ['mtorc2', 'p1']];
const linkData = {
  'akt1-in->p1': {class: 'consumption', toPort: 'left'},
  'p1->akt1-out': {class: 'production', fromPort: 'right'},
  'mtorc2->p1': {class: 'catalysis', toSide: 'top'}
};

// One pixel of the mockup in scene units
const S = 0.15;
const SANS = 'system-ui, sans-serif';
const BLUE = '#1a237e';
const CLEAR = '#00000000';

// A shape with an outline: the outline is a shape of its color, `line` larger, and the fill is
// a shape `line` smaller than the size, inside it (a stroke is centred on the outline)
function outlined(kind, size, corner, fill, stroke, line) {
  let outer = shape(kind, {size: [(size[0] + line) * S, (size[1] + line) * S], color: stroke, ...(corner === null ? {} : {corner: (corner + line / 2) * S})});
  let inner = shape(kind, {size: [(size[0] - line) * S, (size[1] - line) * S], color: fill, ...(corner === null ? {} : {corner: (corner - line / 2) * S})});
  return {outer, inner: pin(inner, outer, 'center')};
}

// A label on the border: text in a rect or a pill with a 1.2 outline, `extra` wider than the text
function onBorder(kind, string, extra, {fill = '#ffffff', color = BLUE, weight = 400} = {}) {
  let label = text(string, {size: 9.5 * S, font: SANS, weight, color});
  let inner = around(shape(kind, {color: fill}), label, [(extra - 1.2) / 2 * S, (16 - 1.2 - 11.4) / 2 * S]);
  return around(shape(kind, {color: BLUE}), inner, 1.2 * S);
}

function macromolecule({label, unitsOfInformation = [], stateVariables = []}) {
  let {outer: body} = outlined('box', [120, 52], 10, '#e8f0fe', BLUE, 1.5);
  pin(text(label, {size: 14 * S, font: SANS, weight: 700, color: '#0d1b5e'}), body, 'center');
  // The body's outline is 0.75 out of the mockup's edge: the decorations sit on that edge
  unitsOfInformation.slice(0, 1).forEach(unit => {
    let box = onBorder('rect', unit, 8);
    pin(box, body, 'inside-left', {gap: (8 - 0.6 + 0.75) * S, axis: 'x'});
    pin(box, body, 'top', {anchor: 'center', axis: 'y', offset: [0, -0.75 * S]});
  });
  stateVariables.forEach(({variable, value, side, changed}) => {
    let pill = onBorder('pill', `${value}@${variable}`, 14, {fill: changed ? '#fff59d' : '#ffffff', color: value ? BLUE : '#8a93b8', weight: changed ? 700 : 400});
    pin(pill, body, 'inside-right', {gap: (14 - 0.6 + 0.75) * S, axis: 'x'});
    pin(pill, body, side, {anchor: 'center', axis: 'y', offset: [0, (side === 'top' ? -0.75 : 0.75) * S]});
  });
  return body;
}

// The process: a square with a stub on each side; the port spans the stubs, so links that come
// from the left or the right end at the stubs' ends, and one from above at the square
function processNode() {
  let port = shape('rect', {size: [40 * S, 17.5 * S], color: CLEAR});
  pin(shape('rect', {size: [12 * S, 1.5 * S], color: '#333333'}), port, 'inside-left');
  pin(shape('rect', {size: [12 * S, 1.5 * S], color: '#333333'}), port, 'inside-right');
  let {outer} = outlined('rect', [16, 16], null, '#ffffff', '#333333', 1.5);
  pin(outer, port, 'center');
  return port;
}

// The complex: an octagon (12 cut corners) that holds its subunits in a row, its name under them.
// There is no octagon among the shapes, so the octagon is a picture, sized here from the count
function complex({label, subunits}) {
  let width = 24 + 60 * subunits.length + 6 * (subunits.length - 1), height = 96;
  let port = shape('rect', {size: [(width + 1.5) * S, (height + 1.5) * S], color: CLEAR});
  let w = width, h = height, c = 12;
  let octagon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2.75 -2.75 ${w + 5.5} ${h + 5.5}"><path d="M${c},0 H${w - c} L${w},${c} V${h - c} L${w - c},${h} H${c} L0,${h - c} V${c} Z" fill="#f3e5f5" stroke="#6a1b9a" stroke-width="1.5"/></svg>`;
  pin(picture(octagon, {size: [(w + 5.5) * S, (h + 5.5) * S]}), port, 'center');
  // A text over a picture takes it for the background, and gets a white halo: a rect of the
  // fill under the name tells it what it is on
  pin(shape('rect', {size: [(w - 1.5) * S, (h - 2 * c) * S], color: '#f3e5f5'}), port, 'center');
  let units = subunits.map(unit => {
    let {outer} = outlined('box', [60, 32], 8, '#e8f0fe', BLUE, 1.2);
    pin(text(unit.label, {size: (unit.label.length > 5 ? 11 : 12) * S, font: SANS, weight: 700, color: '#0d1b5e'}), outer, 'center');
    return outer;
  });
  let row = stack('right', units, {gap: (6 - 1.2) * S});
  pin(row, port, 'inside-top-left', {gap: (12 - 0.6 + 0.75) * S, offset: [0, -2 * S]});
  // Baseline 18 above the bottom edge
  pin(text(label, {size: 12.5 * S, font: SANS, weight: 700, color: '#4a148c'}), port, 'inside-bottom', {gap: (18 + 0.36 * 12.5 - 0.6 * 12.5 + 0.75) * S});
  return port;
}

export function look(node) {
  let kind = node.data.class;
  if (kind === 'process') return processNode();
  if (kind === 'complex') return complex(node.data);
  return macromolecule(node.data);
}

const classOf = link => (linkData[`${link.fromId}->${link.toId}`] || {}).class;

export const options = {
  theme: 'light',
  background: '#ffffff',
  linkColor: 0x333333ff,
  // Only production has a head (a filled triangle); a catalysis's open circle has no head shape
  view: {
    linkArrow: link => (classOf(link) === 'production' ? 'to' : 'none'),
    // linkWidth is in device pixels, the arrow's size in CSS pixels
    linkWidth: 1.5 * (globalThis.devicePixelRatio || 1),
    linkArrowSize: 10
  },
  springLength: 16,
  margin: 2
};
