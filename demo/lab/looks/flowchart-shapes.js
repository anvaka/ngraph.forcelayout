// Flowchart: the outline says the step type (stadium, box, diamond, parallelogram), a numbered
// badge on the top-left of the bounding box, and, when selected, a dashed box with four ports.
// Scale: 1 scene unit = 10 px of the design.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'start', data: {kind: 'terminal', label: 'Order received', detail: null, step: null, selected: false}},
  {id: 'validate', data: {kind: 'process', label: 'Validate payment', detail: 'Stripe API · 2 s timeout', step: 1, selected: false}},
  {id: 'ok', data: {kind: 'decision', label: 'Payment OK?', detail: null, step: 2, selected: true}},
  {id: 'receipt', data: {kind: 'io', label: 'Email receipt', detail: 'SendGrid · R-12', icon: 'envelope', step: 3, selected: false}}
];
export const links = [['start', 'validate'], ['validate', 'ok'], ['ok', 'receipt'], ['ok', 'validate']];

const ENVELOPE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="374 266 19 14" fill="none" stroke="#7b1fa2" stroke-width="1.5" stroke-linejoin="round"><rect x="375" y="267" width="17" height="12" rx="1.5"/><path d="M375.5,268 L383.5,274 L391.5,268"/></svg>';
const ICONS = {envelope: ENVELOPE};

const KINDS = {
  terminal: {shape: 'pill', size: [16, 4], fill: '#e8f5e9', stroke: '#2e7d32', ink: '#1b5e20'},
  process: {shape: 'box', size: [18, 5.6], corner: 0.4, fill: '#e3f2fd', stroke: '#1565c0', ink: '#0d3c61', muted: '#4a6785', raise: 0.3},
  decision: {shape: 'diamond', size: [15, 9], fill: '#fff8e1', stroke: '#f9a825', ink: '#6d4c00', badge: '#e09b00', em: 1.25},
  io: {skew: 2, size: [18, 5], fill: '#f3e5f5', stroke: '#7b1fa2', ink: '#4a148c', muted: '#6a4a7e', raise: 0.2}
};
const LINE = 0.15;
const SELECT = '#1e88e5';

// A parallelogram of `size` whose top is `skew` right of its bottom. There is no such shape: it is
// a rect, two quarters of diamonds for its slanted ends (their stroke is the slanted side), and
// two thin rects for its top and bottom sides. Its port is a clear rect between the middles of
// the slanted sides, so links that come in level end on them.
function parallelogram([w, h], skew, fill, stroke) {
  let port = shape('rect', {size: [w - skew, h], color: 0});
  let end = (sweep, x, y) => pin(shape('diamond', {size: [2 * skew, 2 * h], color: fill, stroke: {width: LINE, color: stroke}, sweep}), port, 'center', {offset: [x, y]});
  end([270, 360], -w / 2 + skew, -h / 2);
  end([90, 180], w / 2 - skew, h / 2);
  pin(shape('rect', {size: [w - 2 * skew, h], color: fill}), port, 'center');
  pin(shape('rect', {size: [w - skew, LINE], color: stroke}), port, 'inside-top', {offset: [skew / 2, 0]});
  pin(shape('rect', {size: [w - skew, LINE], color: stroke}), port, 'inside-bottom', {offset: [-skew / 2, 0]});
  return port;
}

export function look(node) {
  let d = node.data;
  let k = KINDS[d.kind];
  let port = k.skew
    ? parallelogram(k.size, k.skew, k.fill, k.stroke)
    : shape(k.shape, {size: k.size, color: k.fill, stroke: {width: LINE, color: k.stroke}, ...(k.corner ? {corner: k.corner} : {})});
  // (the bounding box's left edge, from the port's: a parallelogram's port is narrower)
  let wider = (k.size[0] - (k.skew ? k.size[0] - k.skew : k.size[0])) / 2;

  let label = text(d.label, {size: k.em || 1.3, weight: 600, color: k.ink});
  let icon = ICONS[d.icon] ? picture(ICONS[d.icon], {size: [1.9, 1.4]}) : null;
  let title = icon ? stack('right', [icon, label], {gap: 0.6}) : label;
  if (d.detail) {
    pin(title, port, 'center', {anchor: 'baseline', offset: [0, k.raise]});
    pin(text(d.detail, {size: 1.05, weight: 400, color: k.muted}), port, 'center', {anchor: 'baseline', offset: [0, k.raise - 1.6]});
  } else {
    pin(title, port, 'center');
  }

  if (d.selected) {
    pin(shape('rect', {size: [k.size[0] + 1.2, k.size[1] + 1.2], color: 0, stroke: {width: 0.1, color: SELECT, dash: [0.4, 0.3]}}), port, 'center');
    for (let side of ['top', 'right', 'bottom', 'left']) {
      pin(shape('disc', {size: 0.95, color: '#ffffff', stroke: {width: LINE, color: SELECT}}), port, side, {anchor: 'center'});
    }
  }
  if (d.step !== null && d.step !== undefined) {
    let badge = shape('disc', {size: 2.2, color: k.badge || k.stroke, stroke: {width: 0.2, color: '#ffffff'}});
    pin(text(d.step, {size: 1.1, weight: 700, color: '#ffffff'}), badge, 'center');
    pin(badge, port, [0, 1], {offset: [-wider, 0]});
  }
  return port;
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  linkColor: 0x607d8bff,
  linkArrow: true,
  springLength: 12,
  margin: 2,
  view: {linkWidth: 1.5, linkArrowSize: 8}
};
