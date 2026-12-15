// Supply chain lanes, a second rebuild: the cards and the lanes' marks of supply-chain-lanes.js,
// with lanes that attach as the spec says instead of bowing from the card's middle. Each lane has
// a port of its own on every edge of its two cards, spread along the edge, and the view takes the
// pair of ports that face each other: a lane leaves the bottom edge when the other facility is
// below, the right edge when it is to the right. Two lanes between the same pair never share a
// point. A 'curve' leaves and enters along the edges' ways, so the dock dot sits on the edge
// the lane leaves and the head points into the edge it reaches.
import {shape, pin} from 'ngraph.forcelayout.view';
import * as first from './supply-chain-lanes.js';

export const nodes = first.nodes;
export const links = first.links;
export const linkLook = first.linkLook;

// A lane's ports are named by its place in the list of links; a card's ports are in that order
const laneOf = new Map(links.map(([, , data], i) => [data, `lane ${i}`]));
const portsOf = {};
links.forEach(([from, to, data]) => [from, to].forEach(id => (portsOf[id] = portsOf[id] || []).push(laneOf.get(data))));

export function look(node) {
  let card = first.look(node);
  let ports = portsOf[node.id] || [];
  // (shares of the card's box, y up: along the top and bottom edges from the left, along the
  // sides from the top, so two cards' facing edges keep their ports in one order)
  ports.forEach((name, k) => {
    let share = (k + 1) / (ports.length + 1);
    for (let point of [[share, 1], [share, 0], [0, 1 - share], [1, 1 - share]]) {
      pin(shape('rect', {size: 0, color: 0, end: name, name: 'port ' + name}), card, point);
    }
  });
  return card;
}

export const options = {
  ...first.options,
  view: {
    ...first.options.view,
    linkPath: 'curve',
    linkEnd: link => laneOf.get(link.data)
  }
};
