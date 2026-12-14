// Flowchart steps: the outline says the kind of step (stadium, rectangle, diamond,
// parallelogram), a numbered badge on the top-left corner of the box, the label (with an icon
// and a detail line), and when selected a selection box and four port handles.
import {shape, text, picture, around, pin, stack} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'start', data: {kind: 'terminal', label: 'Order received', detail: null, step: null, selected: false}},
  {id: 'validate', data: {kind: 'process', label: 'Validate payment', detail: 'Stripe API · 2 s timeout', step: 1, selected: false}},
  {id: 'ok', data: {kind: 'decision', label: 'Payment OK?', detail: null, step: 2, selected: true}},
  {id: 'receipt', data: {kind: 'io', label: 'Email receipt', detail: 'SendGrid · R-12', icon: 'envelope', step: 3, selected: false}}
];
export const links = [['start', 'validate'], ['validate', 'ok'], ['ok', 'receipt'], ['ok', 'validate']];

// The design is in pixels; a scene unit is 6 of them
const px = v => v / 6;
const color = hex => parseInt(hex.slice(1), 16) * 256 + 255;
const SELECT = '#1e88e5';
const KINDS = {
  terminal: {outline: 'pill', size: [160, 40], fill: '#e8f5e9', stroke: '#2e7d32'},
  process: {outline: 'rect', size: [180, 56], fill: '#e3f2fd', stroke: '#1565c0'},
  decision: {outline: 'diamond', size: [150, 90], fill: '#fff8e1', stroke: '#f9a825', badge: '#e09b00', letters: 12.5},
  // There is no parallelogram among the shapes: a picture draws it over a box
  io: {outline: 'rect', size: [180, 50], fill: '#f3e5f5', stroke: '#7b1fa2'}
};

const parallelogram = ({fill, stroke}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 182 52"><path d="M20,0 H180 L160,50 H0 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const ICONS = {
  envelope: c => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.75 -0.75 18.5 13.5" fill="none" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"><rect width="17" height="12" rx="1.5"/><path d="M0.5,1 L8.5,7 L16.5,1"/></svg>`
};

// The size of an outline moved out by `d` (a stroke is half out, half in)
function grown(outline, [w, h], d) {
  if (outline !== 'diamond') return [px(w + 2 * d), px(h + 2 * d)];
  let edge = (w / 2) * (h / 2) / Math.hypot(w / 2, h / 2);
  let k = (edge + d) / edge;
  return [px(w * k), px(h * k)];
}

export function look(node) {
  let {kind, label, detail, icon, step, selected} = node.data;
  let k = KINDS[kind];
  // The port is the outline links end at; it is drawn clear (nodeColor), the marks draw it
  let port = shape(k.outline, {size: [px(k.size[0]), px(k.size[1])]});
  let layer = (outline, size, fill) => pin(shape(outline, {size, color: color(fill)}), port, 'center');
  if (selected) {
    // A 1px box 6px out (the design's is dashed), of four bars: a filled box inside another
    // would cover the heads of the links that end at the outline
    let [w, h] = k.size;
    for (let side of ['top', 'bottom', 'left', 'right']) {
      let size = side === 'top' || side === 'bottom' ? [px(w + 13), px(1)] : [px(1), px(h + 13)];
      pin(shape('rect', {size, color: color(SELECT)}), port, side, {gap: px(5.5)});
    }
  }
  if (kind === 'io') {
    pin(picture(parallelogram(k), {size: [px(182), px(52)]}), port, 'center');
  } else {
    // A 1.5px stroke: the stroke's color under the fill's
    layer(k.outline, grown(k.outline, k.size, 0.75), k.stroke);
    layer(k.outline, grown(k.outline, k.size, -0.75), k.fill);
  }
  let name = text(label, {size: px(k.letters || 13), weight: 600});
  let row = icon ? stack('right', [picture(ICONS[icon](k.stroke), {size: [px(18.5), px(13.5)]}), name], {gap: px(6)}) : name;
  let content = detail ? stack('down', [row, text(detail, {size: px(10.5), weight: 400})], {gap: px(2.8)}) : row;
  pin(content, port, 'center');
  if (step !== null) {
    // Centred on the top-left corner of the box, with a 2px white outline
    let outline = pin(shape('disc', {size: px(22), color: 0xffffffff}), port, 'inside-top-left', {gap: -px(11)});
    let badge = around(shape('disc', {size: px(18), color: color(k.badge || k.stroke)}), text(step, {size: px(11), weight: 700, ink: 'light'}));
    pin(badge, outline, 'center');
  }
  if (selected) {
    // The four ports, in the middle of the box's sides (the diamond's corners)
    for (let side of ['top', 'right', 'bottom', 'left']) {
      let handle = pin(shape('disc', {size: px(9.5), color: color(SELECT)}), port, side, {gap: -px(4.75)});
      pin(shape('disc', {size: px(6.5), color: 0xffffffff}), handle, 'center');
    }
  }
  return port;
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  // Clear: the outline is drawn by the marks (a port has no stroke)
  nodeColor: () => 0xffffff00,
  linkColor: 0x607d8bff,
  linkArrow: true,
  springLength: 25
};
