// Flowchart: the outline says the step type, a numbered badge on the top-left of the bounding
// box, ports and a dashed box when selected. One design pixel is 0.1 scene units.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

const S = 0.1;
const SANS = 'system-ui, sans-serif';
const KINDS = {
  terminal: {shape: 'pill', size: [160, 40], fill: '#e8f5e9', stroke: '#2e7d32', ink: '#1b5e20'},
  process: {shape: 'box', size: [180, 56], corner: 4, fill: '#e3f2fd', stroke: '#1565c0', ink: '#0d3c61', muted: '#4a6785'},
  decision: {shape: 'diamond', size: [150, 90], fill: '#fff8e1', stroke: '#f9a825', ink: '#6d4c00', badge: '#e09b00', em: 12.5},
  io: {shape: 'parallelogram', size: [180, 50], fill: '#f3e5f5', stroke: '#7b1fa2', ink: '#4a148c', muted: '#6a4a7e'}
};
const ICONS = {
  envelope: stroke => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18.5 13.5" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"><rect x="0.75" y="0.75" width="17" height="12" rx="1.5"/><path d="M1.25 1.75 9.25 7.75 17.25 1.75"/></svg>`
};
// No shape is a parallelogram, and no shape has a stroke: the outline is a picture
const parallelogram = ({fill, stroke}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.75 -0.75 181.5 51.5"><path d="M20 0H180L160 50H0Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
// The selection box is dashed: a picture too
const DASHED = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 163 103"><rect x="0.5" y="0.5" width="162" height="102" fill="none" stroke="#1e88e5" stroke-dasharray="4 3"/></svg>';

export const nodes = [
  {id: 'start', data: {kind: 'terminal', label: 'Order received', detail: null, step: null, selected: false}},
  {id: 'validate', data: {kind: 'process', label: 'Validate payment', detail: 'Stripe API · 2 s timeout', step: 1, selected: false}},
  {id: 'ok', data: {kind: 'decision', label: 'Payment OK?', detail: null, step: 2, selected: true}},
  {id: 'receipt', data: {kind: 'io', label: 'Email receipt', detail: 'SendGrid · R-12', icon: 'envelope', step: 3, selected: false}}
];
export const links = [['start', 'validate'], ['validate', 'ok'], ['ok', 'receipt'], ['ok', 'validate']];

// A filled outline with a stroke of `width`: the stroke's colour is the port, the fill is a
// smaller copy over it (for a diamond, scaled so the stroke is as wide along its slanted sides)
function outlined(kind, [w, h], fill, stroke, width, corner) {
  if (kind === 'parallelogram') {
    let port = shape('rect', {size: [w * S, h * S], color: '#ffffff00'});
    pin(picture(parallelogram({fill, stroke}), {size: [(w + width) * S, (h + width) * S]}), port, 'center');
    return port;
  }
  let grow = kind === 'diamond' ? [w, h].map(side => side * (width / 2) * Math.hypot(w / 2, h / 2) / (w * h / 4)) : [width, width];
  let options = (sign, color) => {
    let size = [(w + sign * grow[0]) * S, (h + sign * grow[1]) * S];
    return corner === undefined ? {size, color} : {size, color, corner: (corner + sign * width / 2) * S};
  };
  let port = shape(kind, options(1, stroke));
  pin(shape(kind, options(-1, fill)), port, 'center');
  return port;
}

// A disc with a white or coloured ring: two discs
function ringed(diameter, ring, fill, color) {
  let outer = shape('disc', {size: (diameter + ring) * S, color});
  pin(shape('disc', {size: (diameter - ring) * S, color: fill}), outer, 'center');
  return outer;
}

export function look(node) {
  let {kind, label, detail, icon, step, selected} = node.data;
  let style = KINDS[kind];
  let dashed = selected ? picture(DASHED, {size: [16.3, 10.3]}) : null;
  let port = outlined(style.shape, style.size, style.fill, style.stroke, 1.5, style.corner);
  if (dashed) pin(dashed, port, 'center');

  let em = style.em || 13;
  let name = text(label, {size: em * S, font: SANS, weight: 600, color: style.ink});
  let row = icon ? stack('right', [picture(ICONS[icon](style.stroke), {size: [1.85, 1.35]}), name], {gap: 0.6}) : name;
  // With a detail line the label's baseline is 3 px above the middle, the detail's 16 px under it
  pin(row, port, 'center', {offset: [0, detail ? (3 + 0.35 * em) * S : 0]});
  if (detail) {
    pin(text(detail, {size: 1.05, font: SANS, weight: 400, color: style.muted}), port, 'center', {offset: [0, -(13 - 0.35 * 10.5) * S]});
  }
  if (selected) {
    for (let side of ['top', 'right', 'bottom', 'left']) pin(ringed(8, 1.5, '#ffffff', '#1e88e5'), port, side, {anchor: 'center'});
  }
  if (step !== null) {
    let badge = ringed(20, 2, style.badge || style.stroke, '#ffffff');
    pin(text(step, {size: 1.1, font: SANS, weight: 700, color: '#ffffff'}), badge, 'center');
    // On the corner of the bounding box, not of the outline
    pin(badge, port, [0, 1]);
  }
  return port;
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  linkColor: 0x607d8bff,
  linkArrow: true,
  springLength: 12,
  view: {linkWidth: 1.5, linkArrowSize: 8},
  marks: {maxCell: 512}
};
