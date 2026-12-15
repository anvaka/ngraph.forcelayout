// Mind map: the central topic is a filled pill; every other topic is underlined, and the
// underline is its outline. Links run from a parent's end into the child's underline end, in the
// branch's colour and as thick as the child's underline.
// Scale: 1 scene unit = 10 px of the design (the root is 20 units wide).
import {shape, text, picture, stack, around, pin, textSize} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'root', data: {text: 'Q3 Product Launch', depth: 0, icon: 'rocket', branchColor: null}},
  {id: 'marketing', data: {text: 'Marketing', depth: 1, icon: 'megaphone', branchColor: '#f08a24', priority: 1, collapsed: false, hiddenChildren: 0}},
  {id: 'engineering', data: {text: 'Engineering', depth: 1, icon: 'code', branchColor: '#3f9b6e', priority: null, collapsed: true, hiddenChildren: 4}},
  {id: 'landing', data: {text: 'Landing page', depth: 2, icon: null, branchColor: '#f08a24', task: {done: false, progress: '3/5'}}}
];
export const links = [['root', 'marketing'], ['root', 'engineering'], ['marketing', 'landing']];

const BACKGROUND = '#fffdf6', INK = '#2d3047';
const PRIORITY = {1: '#e5484d', 2: '#f5a524', 3: '#8c8c8c'};
const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`;
const ICONS = {
  rocket: () => svg('-7 -10 14 21', '<g fill="none" stroke="#ffd166" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M0,-9 C5,-6 6,0 3,6 H-3 C-6,0 -5,-6 0,-9 Z"/><circle cy="-2" r="1.8"/><path d="M-3,3 L-6,7 L-3,6 M3,3 L6,7 L3,6 M0,7 V10"/></g>'),
  megaphone: color => svg('0 0 13 14', `<path fill="${color}" d="M0,5 H4 L13,0 V14 L4,9 H0 Z M3,9.5 L4.5,14 H7 L6,9.5 Z"/>`),
  code: color => svg('0 0 18 16', `<path fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M6,3 L1,8 L6,13 M12,3 L17,8 L12,13 M10.5,1 L7.5,15"/>`)
};
const ICON_SIZES = {rocket: [1.4, 2.1], megaphone: [1.3, 1.4], code: [1.8, 1.6]};

// A colour mixed with another: a lighter tint of a branch, or its dark shade
const mix = (color, other, share) => '#' + [1, 3, 5].map(i => {
  let a = parseInt(color.slice(i, i + 2), 16), b = parseInt(other.slice(i, i + 2), 16);
  return Math.round(a + (b - a) * share).toString(16).padStart(2, '0');
}).join('');
const lineOf = data => ({color: data.depth > 1 ? mix(data.branchColor, '#ffffff', 0.25) : data.branchColor, width: data.depth > 1 ? 0.2 : 0.3});

export function look(node) {
  return node.data.depth === 0 ? centralTopic(node.data) : branchTopic(node.data);
}

function centralTopic(data) {
  let row = stack('right', [
    picture(ICONS[data.icon](), {size: ICON_SIZES[data.icon]}),
    text(data.text, {size: 1.5, weight: 700, color: '#ffffff'})
  ], {gap: 1});
  let pill = around(shape('box', {size: [0, 4.4], corner: 1.4, color: INK}), row, [2, 0]);
  // Links leave from the middle of either side, a little under the pill
  for (let side of ['inside-left', 'inside-right']) pin(shape('rect', {size: 0, end: 'end'}), pill, side, {gap: 0.4, anchor: 'center'});
  return pill;
}

function branchTopic(data) {
  let {color: branch} = data, line = lineOf(data);
  let deep = data.depth > 1;
  let words = {size: deep ? 1.3 : 1.4, weight: deep ? 400 : 600};
  let name = text(data.text, {...words, color: INK});
  // What comes before the name (an icon or a task's box) and after it (priority, progress)
  let lead = data.task
    ? shape('box', {size: 1.1, corner: 0.25, color: data.task.done ? data.branchColor : '#ffffff', stroke: {width: 0.15, color: data.branchColor}})
    : data.icon ? picture(ICONS[data.icon](data.branchColor), {size: ICON_SIZES[data.icon]}) : null;
  let trail = [];
  if (data.priority) {
    let dot = shape('disc', {size: 1.5, color: PRIORITY[data.priority]});
    pin(text(data.priority, {size: 1, weight: 700, color: '#ffffff'}), dot, 'center');
    trail.push({mark: dot, gap: 0.6, width: 1.5});
  }
  if (data.task && data.task.progress) {
    // (the branch at 20% on the background, mixed here: over a see-through chip a text has a halo)
    let chip = shape('pill', {size: [3, 1.3], color: mix(data.branchColor, BACKGROUND, 0.8)});
    pin(text(data.task.progress, {size: 0.95, weight: 700, color: mix(data.branchColor, '#000000', 0.25)}), chip, 'center');
    trail.push({mark: chip, gap: 0.8, width: 3});
  }
  // The underline runs under all of it: measure before making
  let leadWidth = lead ? lead.size[0] + 0.6 : 0;
  let width = 0.3 + leadWidth + textSize(data.text, words)[0] + trail.reduce((sum, t) => sum + t.gap + t.width, 0) + 0.4;
  let underline = shape('rect', {size: [width, line.width], color: line.color});
  pin(name, underline, 'top', {anchor: 'baseline', offset: [0, 0.45], axis: 'y'});
  if (lead) {
    pin(lead, underline, 'inside-left', {gap: 0.3, axis: 'x'});
    pin(lead, name, 'center', {axis: 'y'});
    pin(name, lead, 'right', {gap: 0.6, axis: 'x'});
  } else {
    pin(name, underline, 'inside-left', {gap: 0.3, axis: 'x'});
  }
  trail.reduce((before, t) => pin(t.mark, before, 'right', {gap: t.gap}), name);
  if (data.collapsed && data.hiddenChildren) {
    let count = shape('disc', {size: 1.8, color: BACKGROUND, stroke: {width: 0.2, color: branch || line.color}});
    pin(text(data.hiddenChildren, {size: 1, weight: 700, color: line.color}), count, 'center');
    pin(count, underline, 'right');
  }
  // Links end at either end of the underline, whichever is nearer the other topic
  for (let side of ['left', 'right']) pin(shape('rect', {size: 0, end: 'end'}), underline, side, {anchor: 'center'});
  return underline;
}

const byId = Object.fromEntries(nodes.map(node => [node.id, node.data]));

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkArrow: 'none',
  linkColor: link => parseInt(lineOf(byId[link.toId]).color.slice(1) + 'ff', 16) >>> 0,
  // A topic's subtopics grow to its right, as the links leave the underlines' ends
  flow: 'right',
  springLength: 16,
  margin: 2,
  view: {
    linkWidth: link => ({scene: lineOf(byId[link.toId]).width}),
    // The ends face left and right, so each link is an S that leaves one underline (or the
    // pill) sideways and runs on into the next
    linkPath: 'curve',
    linkEnd: () => 'end'
  }
};
