// Mind map: a filled central topic, and branch topics that are a line with the topic standing on it.
// Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin, nameBox} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'root', data: {text: 'Q3 Product Launch', depth: 0, icon: 'rocket', branchColor: null}},
  {id: 'marketing', data: {text: 'Marketing', depth: 1, icon: 'megaphone', branchColor: '#f08a24', priority: 1, collapsed: false, hiddenChildren: 0}},
  {id: 'engineering', data: {text: 'Engineering', depth: 1, icon: 'code', branchColor: '#3f9b6e', priority: null, collapsed: true, hiddenChildren: 4}},
  {id: 'landing', data: {text: 'Landing page', depth: 2, icon: null, branchColor: '#f08a24', task: {done: false, progress: '3/5'}}}
];
export const links = [['root', 'marketing'], ['root', 'engineering'], ['marketing', 'landing']];

const BACKGROUND = '#fffdf6';
const ICONS = {
  rocket: () => '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="22" viewBox="-8 -11 16 22" fill="none" stroke="#ffd166" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M0,-9 C5,-6 6,0 3,6 H-3 C-6,0 -5,-6 0,-9 Z"/><circle cx="0" cy="-2" r="1.8"/><path d="M-3,3 L-6,7 L-3,6 M3,3 L6,7 L3,6 M0,7 V10"/></svg>',
  megaphone: color => `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="14" viewBox="352 90 16 14" fill="${color}"><path d="M353,95 H357 L366,90 V104 L357,99 H353 Z"/><path d="M356,99.5 L357.5,104 H360 L359,99.5 Z"/></svg>`,
  code: color => `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="16" viewBox="352 221 18 16" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M358,224 L353,229 L358,234 M364,224 L369,229 L364,234 M362.5,222 L359.5,236"/></svg>`
};
const PRIORITY = {1: 0xe5484dff, 2: 0xf5a524ff, 3: 0x8c8c8cff};

const hex = color => (parseInt(color.slice(1), 16) << 8 | 0xff) >>> 0;
// A lighter tint of a branch color, for topics below the main branches
const tint = (color, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(color.slice(i, i + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, '0')).join('');
export const lineColor = data => (data.depth >= 2 ? tint(data.branchColor, 0.25) : data.branchColor);

function root(data) {
  let row = stack('right', [
    picture(ICONS[data.icon](), {size: [1.4, 1.9]}),
    text(data.text, {size: 1.5, weight: 700})
  ], {gap: 0.7});
  return around(shape('box'), row, [1.7, 1.3]);
}

function branch(data) {
  let color = data.branchColor;
  let size = data.depth === 1 ? 1.4 : 1.3;
  let weight = data.depth === 1 ? 600 : 400;
  // What stands on the line, and how wide it is (the line is that wide, and no relation sizes one axis)
  let items = [], width = 0, put = (mark, w, gap) => { items.push({mark, gap}); width += w + (items.length > 1 ? gap : 0); };
  if (data.icon) put(picture(ICONS[data.icon](color), {size: [1.6, 1.4]}), 1.6);
  if (data.task) {
    let box = shape('box', {size: 1.25, color: hex(color)});
    pin(shape('box', {size: 0.95, color: data.task.done ? hex(color) : 0xffffffff}), box, 'center');
    put(box, 1.25);
  }
  put(text(data.text, {size, weight}), nameBox(data.text, size, {weight, pad: 0})[0], 0.6);
  if (data.priority) {
    let badge = around(shape('disc', {size: 1.5, color: PRIORITY[data.priority]}), text(data.priority, {size: 1.0, weight: 700}));
    put(badge, 1.5, 0.6);
  }
  if (data.task && data.task.progress) {
    put(around(shape('pill', {size: [3.0, 1.3], color: 0xfde9d4ff}), text(data.task.progress, {size: 0.95, weight: 700})), 3.0, 0.8);
  }
  // One gap per pair: a stack of stacks
  let row = items[0].mark;
  for (let i = 1; i < items.length; ++i) row = stack('right', [row, items[i].mark], {gap: items[i].gap});
  let thick = data.depth === 1 ? 0.3 : 0.2;
  let line = shape('rect', {size: [width + 0.7, thick]});
  pin(row, line, 'top', {gap: 0.25});
  if (data.collapsed) {
    let count = around(shape('disc', {size: 1.6, color: hex(BACKGROUND)}), text(data.hiddenChildren, {size: 1.0, weight: 700}));
    pin(around(shape('disc', {color: hex(color)}), count, 0.2), line, 'right');
  }
  // Links end at the port's middle: a speck at the line's left end, where the ribbon comes in
  let port = shape('rect', {size: thick});
  pin(line, port, 'inside-left');
  return port;
}

export function look(node) {
  return node.data.depth === 0 ? root(node.data) : branch(node.data);
}

const byId = new Map(nodes.map(n => [n.id, n.data]));
export const options = {
  theme: 'light',
  background: BACKGROUND,
  nodeColor: node => (node.data.depth === 0 ? 0x2d3047ff : hex(lineColor(node.data))),
  linkColor: link => hex(lineColor(byId.get(link.toId))),
  linkArrow: false,
  springLength: 12,
  margin: 3
};
