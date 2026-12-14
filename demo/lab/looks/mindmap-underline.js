// Mind map: a filled pill for the central topic; every other topic stands on an underline in
// its branch colour, with an icon or a task checkbox before it and a priority, a progress chip
// or a count of hidden children after it. 1 scene unit = 5 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const BACKGROUND = '#fffdf6';
const px = value => value / 5;

const ROCKET = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -10 14 21" fill="none" stroke="#ffd166" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M0,-9 C5,-6 6,0 3,6 H-3 C-6,0 -5,-6 0,-9 Z"/><circle cx="0" cy="-2" r="1.8"/><path d="M-3,3 L-6,7 L-3,6 M3,3 L6,7 L3,6 M0,7 V10"/></svg>';
// Pictograms drawn in one colour (the branch's): [source, width, height in px]
const ICONS = {
  megaphone: ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="353 90 13 14"><path d="M353,95 H357 L366,90 V104 L357,99 H353 Z"/><path d="M356,99.5 L357.5,104 H360 L359,99.5 Z"/></svg>', 13, 14],
  code: ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="352 221 18 16"><path d="M358,224 L353,229 L358,234 M364,224 L369,229 L364,234 M362.5,222 L359.5,236" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>', 18, 16]
};
const TICK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M2 5.2 L4.2 7.4 L8 2.8" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PRIORITY = {1: '#e5484d', 2: '#f5a524', 3: '#8c8c8c'};

export const nodes = [
  {id: 'root', data: {text: 'Q3 Product Launch', depth: 0, icon: 'rocket', branchColor: null}},
  {id: 'marketing', data: {text: 'Marketing', depth: 1, icon: 'megaphone', branchColor: '#f08a24', priority: 1, collapsed: false, hiddenChildren: 0}},
  {id: 'engineering', data: {text: 'Engineering', depth: 1, icon: 'code', branchColor: '#3f9b6e', priority: null, collapsed: true, hiddenChildren: 4}},
  {id: 'landing', data: {text: 'Landing page', depth: 2, icon: null, branchColor: '#f08a24', task: {done: false, progress: '3/5'}}}
];
export const links = [['root', 'marketing'], ['root', 'engineering'], ['marketing', 'landing']];

// `a` mixed with `b`: share 0 is a, 1 is b
function mix(a, b, share) {
  let channel = (color, i) => parseInt(color.slice(1 + 2 * i, 3 + 2 * i), 16);
  return '#' + [0, 1, 2].map(i => Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * share).toString(16).padStart(2, '0')).join('');
}
// The underline's colour: the branch's at depth 1, a lighter tint deeper
const lineColor = data => (data.depth === 1 ? data.branchColor : mix(data.branchColor, '#ffffff', 0.25));

export function look(node) {
  let d = node.data;
  if (d.depth === 0) {
    let row = stack('right', [picture(ROCKET, {size: [px(14), px(21)]}), text(d.text, {size: px(15), weight: 700, color: '#ffffff'})], {gap: px(8)});
    return around(shape('box', {corner: px(14), color: '#2d3047'}), row, [px(18), px(11)]);
  }
  let branch = d.branchColor;
  let thick = d.depth === 1 ? 3 : 2;
  // Before the text: a task's checkbox, or the topic's icon
  let lead = null, leadGap = 3;
  if (d.task) {
    lead = shape('box', {size: px(12.5), corner: px(3.25), color: d.task.done ? branch : '#ffffff', stroke: {width: px(1.5), color: branch}});
    if (d.task.done) pin(picture(TICK, {size: px(9), color: '#ffffff'}), lead, 'center');
    leadGap = 1.75;
  } else if (ICONS[d.icon]) {
    let [source, w, h] = ICONS[d.icon];
    lead = picture(source, {size: [px(w), px(h)], color: branch});
  }
  let name = text(d.text, {size: px(d.depth === 1 ? 14 : 13), weight: d.depth === 1 ? 600 : 400, color: '#2d3047'});
  let row = stack('right', lead ? [lead, name] : [name], {gap: px(6)});
  // After the text: the priority, or the task's progress, centred on the text
  // (the underline runs under all of them, so their widths are added up as they are made)
  let last = name, width = px(leadGap + 4) + name.size[0] + (lead ? lead.size[0] + px(6) : 0);
  if (PRIORITY[d.priority]) {
    let dot = shape('disc', {size: px(15), color: PRIORITY[d.priority]});
    pin(text(d.priority, {size: px(10), weight: 700, color: '#ffffff'}), dot, 'center');
    stack('right', [last, dot], {gap: px(6)});
    last = dot;
    width += px(6 + 15);
  }
  if (d.task && d.task.progress) {
    let label = text(d.task.progress, {size: px(9.5), weight: 700, color: mix(branch, '#000000', 0.25)});
    let chip = around(shape('pill', {color: mix(BACKGROUND, branch, 0.18)}), label, [px(7), px(1.4)]);
    stack('right', [last, chip], {gap: px(8)});
    width += px(8 + 14) + label.size[0];
  }
  // The port is a clear box over the text with the underline as its bottom edge: a branch from
  // below ends on the underline, and none crosses the text
  let above = px(6) + 0.36 * name.size[1] / 1.2 + name.size[1] / 2;
  let port = shape('rect', {size: [width, above + px(thick) / 2], color: 0});
  let rule = shape('rect', {size: [width, px(thick)], color: lineColor(d)});
  pin(rule, port, 'inside-bottom');
  pin(row, rule, 'inside-left', {gap: px(leadGap), axis: 'x'});
  pin(row, rule, 'center', {anchor: 'baseline', offset: [0, px(6)], axis: 'y'});
  if (d.collapsed && d.hiddenChildren > 0) {
    let count = shape('disc', {size: px(20), color: BACKGROUND, stroke: {width: px(2), color: branch}});
    pin(text(d.hiddenChildren, {size: px(10), weight: 700, color: branch}), count, 'center');
    pin(count, rule, 'right', {gap: px(-1)});
  }
  return port;
}

// A branch is drawn in its child's underline colour
const colorOf = new Map(nodes.map(node => [node.id, node.data.depth > 0 ? lineColor(node.data) : '#2d3047']));
const branchColor = link => (parseInt(colorOf.get(link.toId).slice(1), 16) * 256 + 255) >>> 0;

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkColor: branchColor,
  // Heads at both ends, too small to be drawn: the branches then stop at the ports' borders
  linkArrow: 'both',
  springLength: 20,
  view: {linkWidth: 4, linkArrowSize: 0.01}
};
