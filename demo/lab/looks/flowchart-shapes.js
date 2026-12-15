// Flowchart: the outline says the step type, a numbered badge on the top-left corner of the
// node's box, four named side ports that links leave and enter by. One scene unit is 8 px.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const P = px => px / 8;
const PORT_BLUE = '#1e88e5';

export const nodes = [
  {id: 'start', data: {kind: 'terminal', label: 'Order received', detail: null, step: null, selected: false}},
  {id: 'validate', data: {kind: 'process', label: 'Validate payment', detail: 'Stripe API · 2 s timeout', step: 1, selected: false}},
  {id: 'ok', data: {kind: 'decision', label: 'Payment OK?', detail: null, step: 2, selected: true}},
  {id: 'receipt', data: {kind: 'io', label: 'Email receipt', detail: 'SendGrid · R-12', icon: 'envelope', step: 3, selected: false}}
];

// Every link is an elbow from port to port: the W-to-W link goes out to the left of both nodes,
// runs up and comes back in, as the spec's bracket does
export const links = [
  ['start', 'validate', {fromPort: 'S', toPort: 'N'}],
  ['validate', 'ok', {fromPort: 'S', toPort: 'N'}],
  ['ok', 'receipt', {fromPort: 'E', toPort: 'W', label: 'Yes'}],
  ['ok', 'validate', {fromPort: 'W', toPort: 'W', label: 'No', loop: true}]
];

const KINDS = {
  terminal: {size: [160, 40], fill: '#e8f5e9', stroke: '#2e7d32', ink: '#1b5e20'},
  process: {size: [180, 56], fill: '#e3f2fd', stroke: '#1565c0', ink: '#0d3c61', muted: '#4a6785'},
  decision: {size: [150, 90], fill: '#fff8e1', stroke: '#f9a825', ink: '#6d4c00', badge: '#e09b00'},
  io: {size: [180, 50], fill: '#f3e5f5', stroke: '#7b1fa2', ink: '#4a148c', muted: '#6a4a7e'}
};

const envelope = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 12" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"><rect x="0.75" y="0.75" width="15.5" height="10.5" rx="1.5"/><path d="M1.5,1.5 L8.5,7 L15.5,1.5"/></svg>`;
// The io outline: a parallelogram whose top edge is 20 px right of its bottom edge
const parallelogram = k => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 50"><path d="M20.75,0.75 H179.25 L159.25,49.25 H0.75 Z" fill="${k.fill}" stroke="${k.stroke}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

export function look(node) {
  let d = node.data;
  let k = KINDS[d.kind];
  let size = k.size.map(P);
  let stroke = {width: P(1.5), color: k.stroke};
  let port = d.kind === 'terminal' ? shape('pill', {size, color: k.fill, stroke})
    : d.kind === 'process' ? shape('rect', {size, color: k.fill, stroke, corner: P(4)})
    : d.kind === 'decision' ? shape('diamond', {size, color: k.fill, stroke})
    : shape('rect', {size, color: 0});
  if (d.kind === 'io') pin(picture(parallelogram(k), {size}), port, 'center');

  // The label (after its icon, as one row), and the detail line under it
  let label = text(d.label, {size: P(d.kind === 'decision' ? 12.5 : 13), weight: 600, color: k.ink});
  let row = d.icon ? stack('right', [picture(envelope(k.stroke), {size: [P(17), P(12)]}), label], {gap: P(6), align: 'baseline'}) : label;
  if (d.detail) {
    pin(row, port, 'center', {anchor: 'baseline', offset: [0, P(3)]});
    pin(text(d.detail, {size: P(10.5), weight: 400, color: k.muted}), port, 'center', {anchor: 'baseline', offset: [0, P(3 - 16)]});
  } else {
    pin(row, port, 'center');
  }

  // Ports at the middles of the box's sides (of the slanted sides for the parallelogram)
  let inset = d.kind === 'io' ? P(10) : 0;
  let sides = {N: [[0.5, 1], 0], E: [[1, 0.5], -inset], S: [[0.5, 0], 0], W: [[0, 0.5], inset]};
  for (let [name, [at, dx]] of Object.entries(sides)) {
    let dot = d.selected
      ? shape('disc', {size: P(9.5), color: '#ffffff', stroke: {width: P(1.5), color: PORT_BLUE}, end: name})
      : shape('disc', {size: P(1), color: 0, end: name});
    pin(dot, port, at, {offset: [dx, 0]});
  }
  if (d.selected) {
    let frame = shape('rect', {size: [size[0] + P(12), size[1] + P(12)], color: 0, stroke: {width: P(1), color: PORT_BLUE, dash: [P(4), P(3)]}});
    pin(frame, port, 'center');
  }

  // The step badge on the top-left corner of the box (outside a diamond or a parallelogram)
  if (d.step !== null && d.step !== undefined) {
    let badge = around(shape('disc', {size: P(22), color: k.badge || k.stroke, stroke: {width: P(2), color: '#ffffff'}}), text(d.step, {size: P(11), weight: 700, color: '#ffffff'}), 0);
    pin(badge, port, [0, 1]);
  }
  return port;
}

// 'Yes' and 'No' just after the source port, above the link's first run (its halo keeps it
// clear of anything under it)
export function linkLook(link) {
  let d = link.data;
  if (!d.label) return null;
  let yes = d.label === 'Yes';
  let word = text(d.label, {size: P(11), weight: 700, color: yes ? '#2e7d32' : '#c62828'});
  return {mark: word, at: 0, offset: [P(yes ? 36 : 28), P(yes ? 9.5 : -9.5)]};
}

export const options = {
  // Steps follow one another down the page; the loop back to an earlier step points up
  flow: {direction: 'down', link: link => (link.data.loop ? -1 : 1)},
  theme: 'light',
  background: '#ffffff',
  linkColor: 0x607d8bff,
  linkArrow: true,
  springLength: 20,
  margin: 3,
  view: {
    linkWidth: {scene: P(1.5)},
    linkArrowSize: {scene: P(8)},
    linkEnd: (link, side) => link.data[side === 'from' ? 'fromPort' : 'toPort'],
    // Right angles with sharp corners, as the spec draws them
    linkPath: 'elbow',
    linkCorner: 0
  }
};
