// The openings as lines of play: which line each one continues, which continue it, the moves
// it adds, and what it is called on the map, in a caption and in an address.
//
// The graph links a named line to the longest shorter named line that it starts with, so every
// node but the starting position has one line that it continues (its parent here).
import {LINES} from './shape.js';

// A line that this many named lines continue keeps its whole name on the map: it is a landmark,
// read from far away, where "Najdorf Variation" alone would not say of what
const LANDMARK = 8;
// ...unless the whole name is longer than this: then it goes without its first part ("Winawer
// Variation, Advance Variation" of the French Defense), so its end, where it differs, is read
const LONG = 40;
// A name that says little away from the board it hangs from ("Main Line", "with Bf5") keeps
// the name before it
const BARE = /^with |(^| )Line$/;

export function createLines(graph) {
  let moves = new Map(), parents = new Map(), children = new Map(), byKey = new Map();
  graph.forEachNode(node => {
    moves.set(node.id, movesOf(node.data.moves));
    children.set(node.id, []);
  });
  graph.forEachLink(link => {
    let one = graph.getNode(link.fromId), other = graph.getNode(link.toId);
    let [parent, child] = moves.get(one.id).length < moves.get(other.id).length ? [one, other] : [other, one];
    parents.set(child.id, parent);
    children.get(parent.id).push(child);
  });
  let after = node => node.data[LINES] || 0;
  // The lines that most others continue first: the main lines, then the sidelines
  children.forEach(list => list.sort((a, b) => after(b) - after(a) || (a.data.moves < b.data.moves ? -1 : 1)));
  // (in braces: the graph stops at a callback that returns something)
  graph.forEachNode(node => { byKey.set(keyOf(moves.get(node.id)), node); });

  let parent = node => parents.get(node.id) || null;

  /** The moves that `node` adds to the line it continues, as they are written: "2. Nf3 d6", "1... c5" */
  function added(node) {
    let before = parent(node) ? moves.get(parent(node).id).length : 0;
    return write(moves.get(node.id).slice(before), before);
  }

  /**
   * How a line is named under its board: {family, name}. A line named after the one it
   * continues ("Sicilian Defense: Najdorf Variation" after "Sicilian Defense") is named by what
   * it adds, and one that has the very name of the line it continues, by its moves.
   */
  function names(node) {
    let label = node.data.label, above = parent(node);
    let aboveLabel = above && parent(above) ? above.data.label : '';
    if (aboveLabel && label === aboveLabel) return {family: label, name: added(node)};
    // ("King's Gambit Accepted" after "King's Gambit" is a name of its own: it stays whole)
    if (aboveLabel && (label.startsWith(aboveLabel + ': ') || label.startsWith(aboveLabel + ', '))) {
      return {family: aboveLabel, name: label.slice(aboveLabel.length + 2)};
    }
    let at = label.lastIndexOf(': ');
    return at > 0 ? {family: label.slice(0, at), name: label.slice(at + 2)} : {family: '', name: label};
  }

  return {
    parent,
    /** The named lines that continue `node`, the ones most others continue first */
    children: node => children.get(node.id) || [],
    /** The lines from the starting position to `node`, both included */
    path(node) {
      let path = [];
      for (let at = node; at; at = parent(at)) path.unshift(at);
      return path;
    },
    added,
    names,
    after,
    /**
     * The name beside a board on the map: whole for a landmark, else what the line adds. A line
     * that has the name of the one it continues gets its moves after the name.
     */
    short(node) {
      let label = node.data.label, above = parent(node);
      let same = above && above.data.label === label;
      let name;
      if (after(node) >= LANDMARK || !above) {
        let at = label.indexOf(': ');
        name = label.length > LONG && at > 0 ? label.slice(at + 2) : label;
      } else if (same) {
        name = tail(label);
      } else {
        let own = names(node);
        name = own.family && BARE.test(own.name) ? `${last(own.family)}, ${own.name}` : own.name;
      }
      return same ? `${name}, ${added(node)}` : name;
    },
    /** The name of a step in a list, where the moves stand beside it */
    step(node) {
      let above = parent(node);
      return above && above.data.label === node.data.label ? last(node.data.label) : names(node).name;
    },
    /** The moves without their numbers ("e4 c5 Nf3"), for search */
    plain: node => moves.get(node.id).join(' '),
    /** What names `node` in an address: its moves ("e4_c5_Nf3"), "start" for the starting position */
    key: node => keyOf(moves.get(node.id)),
    /** The line an address names: by its moves, or by its name (of several, the one most others continue) */
    find(text) {
      if (byKey.has(text)) return byKey.get(text);
      let found = null;
      graph.forEachNode(node => {
        if (node.data.label === text && (!found || after(node) > after(found))) found = node;
      });
      return found;
    }
  };
}

// The last part of a name: "Morphy Defense" of "Ruy Lopez: Morphy Defense", "English Attack" of
// "Sicilian Defense: Najdorf Variation, English Attack"
function last(label) {
  return label.slice(Math.max(label.lastIndexOf(': '), label.lastIndexOf(', ')) + 1).trim();
}

// The last part of a name, with the part before it when it says little alone: "Mieses-Kotroc
// Variation, with Bf5"
function tail(label) {
  let parts = label.split(/: |, /);
  let end = parts[parts.length - 1];
  return BARE.test(end) && parts.length > 1 ? `${parts[parts.length - 2]}, ${end}` : end;
}

// "1. e4 c5 2. Nf3" as ['e4', 'c5', 'Nf3']
function movesOf(text) {
  return String(text || '').split(/\s+/).map(token => token.replace(/^\d+\.+/, '')).filter(Boolean);
}

// Moves as they are written, after `before` moves have been played: "2. Nf3 d6", "1... c5 2. Nf3"
function write(moves, before) {
  return moves.map((move, index) => {
    let ply = before + index, number = (ply >> 1) + 1;
    if (ply % 2 === 0) return `${number}. ${move}`;
    return index === 0 ? `${number}... ${move}` : move;
  }).join(' ');
}

// Marks of check and mate say nothing about which line it is, and "#" and "+" read badly in an address
function keyOf(moves) {
  return moves.length ? moves.map(move => move.replace(/[+#!?]/g, '')).join('_') : 'start';
}
