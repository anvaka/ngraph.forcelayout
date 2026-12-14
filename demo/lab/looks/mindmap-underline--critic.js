// Critic's test: does a generic decorator (withBadge from demo/src/marks/looks.js, which pins a
// badge on the corner of any look's port) compose with a look whose port is not its body?
import {withBadge} from '../../src/marks/looks.js';
import {nodes, links, look as base, options} from './mindmap-underline.js';

export {nodes, links, options};
// Every node gets a count of 7
export const look = withBadge(base, () => 7);
