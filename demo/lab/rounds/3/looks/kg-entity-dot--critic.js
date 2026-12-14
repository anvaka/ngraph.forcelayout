// Critic's attempt at kg-entity-dot: the second line's baseline 14 px under the name's with
// pins only (no 0.36 em constant), and a check of text widths against the browser's canvas.
import {shape, text, pin, textSize} from 'ngraph.forcelayout.view';
export {nodes, links, options} from './kg-entity-dot.js';

const BACKGROUND = '#fbfaf7';
const TYPE_COLORS = {human: '#e4572e', award: '#e9a23b', 'chemical element': '#3a7ca5'};
const px = value => value / 2;

// How wide the browser draws a text, in px at `size` px (null outside a browser)
function browserWidth(value, size, weight, font) {
  if (typeof document === 'undefined') return null;
  let context = document.createElement('canvas').getContext('2d');
  context.font = `${weight} ${size}px ${font}`;
  return context.measureText(value).width;
}

export function look(node) {
  let {label, qid, type, sitelinks, focused} = node.data;
  let color = TYPE_COLORS[type] || '#8c8a84';
  let r = 4 + 0.65 * Math.sqrt(sitelinks);
  let port = shape('disc', {size: px(2 * (r + (focused ? 7 : 3))), color: 0});
  pin(shape('disc', {size: px(2 * (r + 1.25)), color, stroke: {width: px(2.5), color: BACKGROUND}}), port, 'center');
  if (focused) pin(shape('disc', {size: px(2 * (r + 6)), color: 0, stroke: {width: px(2), color}}), port, 'center');
  // Width check: the mark's width against the canvas's, both at 13 px, in the name of the mark
  let mine = textSize(label, {size: 13, weight: 600}) [0];
  let theirs = browserWidth(label, 13, 600, 'system-ui');
  let name = text(label, {size: px(13), weight: 600, color: '#1f2328', name: `name mark=${mine.toFixed(1)} canvas=${theirs && theirs.toFixed(1)}`});
  pin(name, port, 'right', {gap: px(11 - (focused ? 3 : 0) + (focused ? 4 : 0) - 1.25 + 1.25)});
  let about = text(`${qid} · ${type}`, {size: px(10), font: 'ui-monospace, Menlo, monospace', weight: 400, color: '#8c8a84'});
  // Baseline 14 px under the name's baseline, left edges together: two pins, no font metrics
  pin(about, name, 'baseline', {offset: [0, -px(14)], axis: 'y'});
  pin(about, name, 'inside-left', {axis: 'x'});
  return port;
}
