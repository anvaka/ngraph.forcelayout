// Mind map: a filled pill for the central topic; branch topics are a row (icon or checkbox, the
// text, a priority dot or a progress chip) standing on an underline in the branch's color, which
// is the node's port. A collapsed topic has a count circle at the right end of its underline.
// Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'root', data: {text: 'Q3 Product Launch', depth: 0, icon: 'rocket', branchColor: null}},
  {id: 'marketing', data: {text: 'Marketing', depth: 1, icon: 'megaphone', branchColor: '#f08a24', priority: 1, collapsed: false, hiddenChildren: 0}},
  {id: 'engineering', data: {text: 'Engineering', depth: 1, icon: 'code', branchColor: '#3f9b6e', priority: null, collapsed: true, hiddenChildren: 4}},
  {id: 'landing', data: {text: 'Landing page', depth: 2, icon: null, branchColor: '#f08a24', task: {done: false, progress: '3/5'}}}
];
export const links = [['root', 'marketing'], ['root', 'engineering'], ['marketing', 'landing']];

const px = v => v / 10;
const BACKGROUND = '#fffdf6';
const INK = '#2d3047';
// Capitals of the system font are about this share of the font size high
const CAP = 0.72;
const PRIORITY = {1: '#e5484d', 2: '#f5a524', 3: '#8c8c8c'};
const ICONS = {
  rocket: {size: [px(14), px(21)], own: true, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -10.5 14 21" fill="none" stroke="#ffd166" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M0,-9 C5,-6 6,0 3,6 H-3 C-6,0 -5,-6 0,-9 Z"/><circle cx="0" cy="-2" r="1.8"/><path d="M-3,3 L-6,7 L-3,6 M3,3 L6,7 L3,6 M0,7 V10"/></svg>'},
  megaphone: {size: [px(14), px(14)], svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="352.5 90 14 14"><path d="M353,95 H357 L366,90 V104 L357,99 H353 Z"/><path d="M356,99.5 L357.5,104 H360 L359,99.5 Z"/></svg>'},
  code: {size: [px(18), px(16)], svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="352 221 18 16" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M358,224 L353,229 L358,234 M364,224 L369,229 L364,234 M362.5,222 L359.5,236"/></svg>'}
};
const TICK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5,5.2 L4.4,7 L7.6,3"/></svg>';

export function look(node) {
  let d = node.data;
  if (d.depth === 0) {
    let icon = ICONS[d.icon];
    let row = stack('right', [picture(icon.svg, {size: icon.size}), text(d.text, {size: px(15), weight: 700, color: '#ffffff'})], {gap: px(8)});
    return around(shape('box', {corner: px(14), color: INK}), row, [px(17), px(11.5)]);
  }
  let deep = d.depth > 1;
  let base = d.branchColor;
  let color = deep ? mix(base, '#ffffff', 0.25) : base;
  let size = px(deep ? 13 : 14);

  // The row: what leads (an icon or a task's checkbox), the text, what trails
  let lead = null;
  if (d.task) {
    let box = shape('box', {size: px(9.5), corner: px(1.75), color: d.task.done ? base : '#ffffff'});
    lead = around(shape('box', {size: px(12.5), corner: px(3.25), color: base}), d.task.done ? [box, picture(TICK, {size: px(9)})] : box);
  } else if (d.icon) {
    let icon = ICONS[d.icon];
    lead = picture(icon.svg, {size: icon.size, color: base});
  }
  let label = text(d.text, {size, weight: deep ? 400 : 600, color: INK});
  let trail = null;
  if (d.priority) {
    trail = around(shape('disc', {size: px(15), color: PRIORITY[d.priority]}), text(d.priority, {size: px(10), weight: 700, color: '#ffffff'}));
  } else if (d.task && d.task.progress) {
    trail = around(shape('pill', {size: [px(30), px(13)], color: mix(BACKGROUND, base, 0.2)}), text(d.task.progress, {size: px(9.5), weight: 700, color: mix(base, '#000000', 0.25)}));
  }
  if (lead) stack('right', [lead, label], {gap: px(6)});
  if (trail) stack('right', [label, trail], {gap: px(d.priority ? 6 : 8)});
  let first = lead || label, last = trail || label;

  // The port is the underline's left end, where a link comes in (a dot as thick as the line).
  // The line spans the row, to an empty mark 4 px after it: around() sizes it to the two
  let thick = px(deep ? 2 : 3);
  let port = shape('disc', {size: thick, color});
  let end = shape('rect', {size: 0});
  // The text's baseline 6 px above the line's middle: its capitals' middle a half cap higher
  pin(first, port, 'center', {anchor: 'left', offset: [px(3), px(6) + CAP * size / 2]});
  pin(end, last, 'right', {gap: px(4), axis: 'x'});
  pin(end, port, 'center', {axis: 'y'});
  let line = around(shape('rect', {color}), [port, end]);

  // A collapsed topic: the count in a ring at the line's right end
  if (d.collapsed && d.hiddenChildren) {
    let inner = around(shape('disc', {size: px(16), color: BACKGROUND}), text(d.hiddenChildren, {size: px(10), weight: 700, color: base}));
    pin(around(shape('disc', {size: px(20), color: base}), inner), line, 'right');
  }
  return port;
}

// `a` mixed with `b`: share 0 is a, 1 is b
function mix(a, b, share) {
  let channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  let [x, y] = [channels(a), channels(b)];
  return '#' + x.map((c, i) => Math.round(c + (y[i] - c) * share).toString(16).padStart(2, '0')).join('');
}

const byId = new Map(nodes.map(n => [n.id, n.data]));
const branchOf = id => {
  let d = byId.get(id);
  let color = d.depth > 1 ? mix(d.branchColor, '#ffffff', 0.25) : d.branchColor;
  return (parseInt(color.slice(1), 16) * 256 + 255) >>> 0;
};

export const options = {
  theme: 'light',
  background: BACKGROUND,
  // A link takes the color of the branch it feeds
  linkColor: link => branchOf(link.toId),
  linkArrow: false,
  springLength: 14,
  margin: 2,
  view: {linkWidth: 3}
};
