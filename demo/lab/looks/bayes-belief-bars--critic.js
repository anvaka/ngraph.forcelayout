// Critic probe: (1) does a shape of width 0 draw anything; (2) does textSize() agree with the
// drawn text's width. Node 'zero': three tracks, the middle one with a 0-wide red bar at its
// left. (The frame is made first: a port made after its content hides it.) Node 'measure': a text over a box exactly textSize() wide.
import {shape, text, pin, stack, textSize} from 'ngraph.forcelayout.view';

export const nodes = [{id: 'zero'}, {id: 'measure'}];
export const links = [['zero', 'measure']];

function zero() {
  let frame = shape('rect', {size: [8, 5], color: '#ffffff'});
  let tracks = [0, 1, 2].map(() => shape('rect', {size: [6.6, 1], color: '#efe8d8'}));
  let column = stack('down', tracks, {gap: 0.5});
  pin(shape('rect', {size: [0, 1], color: '#ff0000', name: 'zero-wide'}), tracks[1], 'inside-left');
  pin(shape('rect', {size: [0.0001, 1], color: '#0000ff', name: 'hair'}), tracks[2], 'inside-left');
  pin(column, frame);
  return frame;
}

function measure() {
  let frame = shape('rect', {size: [36, 9], color: '#ffffff'});
  let options = {size: 2, font: 'serif', weight: 400};
  let value = 'Pollution Smoker Cancer';
  let [w, h] = textSize(value, options);
  let box = shape('rect', {size: [w, h], color: '#bfe3ff'});
  pin(text(value, {...options, color: '#000000'}), box);
  let mono = {size: 2, font: 'monospace', weight: 700};
  let value2 = 'MSKU 4471 · ETA 18 Mar';
  let [w2, h2] = textSize(value2, mono);
  let box2 = shape('rect', {size: [w2, h2], color: '#ffd6bf'});
  pin(text(value2, {...mono, color: '#000000'}), box2);
  pin(stack('down', [box, box2], {gap: 1}), frame);
  return frame;
}

export function look(node) {
  return node.id === 'zero' ? zero() : measure();
}

export const options = {theme: 'light', background: '#f4f1ea', linkArrow: 'none', springLength: 20};
