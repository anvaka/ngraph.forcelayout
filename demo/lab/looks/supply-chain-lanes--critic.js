// Critic probe: a link look that throws (textSize() given a color, as text() takes). Is the error
// reported, and are the nodes still drawn?
import {shape, text, pin, textSize} from 'ngraph.forcelayout.view';

export const nodes = [{id: 'a', data: {name: 'Shenzhen'}}, {id: 'b', data: {name: 'Rotterdam'}}];
export const links = [['a', 'b', {days: 30}]];

export function look(node) {
  let card = shape('box', {size: [20, 8], color: '#16232f'});
  pin(text(node.data.name, {size: 2.4, color: '#e8eef4'}), card);
  return card;
}

export function linkLook(link) {
  let options = {size: 1.4, color: '#e8eef4'};
  let width = textSize(`${link.data.days} d`, options)[0];
  return {mark: text(`${link.data.days} d`, options), at: 0.5, offset: [0, width]};
}

export const options = {theme: 'dark', springLength: 20};
