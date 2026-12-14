// Critic's check for passing-network-player: what the view does with a per-link width function
// (the README documents a number only).
export {nodes, links, look} from './passing-network-player.js';
import {options as theirs} from './passing-network-player.js';

export const options = {...theirs, view: {...theirs.view, linkWidth: link => (link.fromId === 'okafor' ? 8 : 2)}};
