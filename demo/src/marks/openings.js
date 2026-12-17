// A few well known chess openings for the marks page, each linked to the shortest line before
// it: a small tree of the first moves.

const LINES = [
  ['Starting position', ''],
  ["King's Pawn", '1. e4'],
  ["Queen's Pawn", '1. d4'],
  ['English Opening', '1. c4'],
  ['Open Game', '1. e4 e5'],
  ['Sicilian Defense', '1. e4 c5'],
  ['French Defense', '1. e4 e6'],
  ['Caro-Kann Defense', '1. e4 c6'],
  ['Ruy Lopez', '1. e4 e5 2. Nf3 Nc6 3. Bb5'],
  ['Italian Game', '1. e4 e5 2. Nf3 Nc6 3. Bc4'],
  ["King's Gambit", '1. e4 e5 2. f4'],
  ['Najdorf Variation', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6'],
  ['Dragon Variation', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6'],
  ["Queen's Gambit", '1. d4 d5 2. c4'],
  ['Slav Defense', '1. d4 d5 2. c4 c6'],
  ["Queen's Gambit Declined", '1. d4 d5 2. c4 e6'],
  ["King's Indian Defense", '1. d4 Nf6 2. c4 g6'],
  ['Nimzo-Indian Defense', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4']
];

const plies = moves => moves.split(/\s+/).filter(token => token && !/^\d+\.$/.test(token));

/** The family of an opening, by its first move: what colors its card */
export const FAMILIES = {
  start: {name: 'Start', color: 0xb9c3d2ff},
  e4: {name: '1. e4', color: 0x7cb4ffff},
  d4: {name: '1. d4', color: 0xd9b86cff},
  c4: {name: '1. c4', color: 0x5fd0c0ff}
};

/** Adds the openings to `graph`: nodes with {label, moves, family} */
export function addOpenings(graph) {
  let all = LINES.map(([label, moves]) => ({id: 'opening:' + (moves || 'start'), label, moves, plies: plies(moves)}));
  for (let line of all) graph.addNode(line.id, {label: line.label, moves: line.moves, family: line.plies[0] || 'start'});
  for (let line of all) {
    // The longest other line that this one continues
    let before = null;
    for (let other of all) {
      if (other === line || other.plies.length >= line.plies.length) continue;
      if (other.plies.every((ply, i) => line.plies[i] === ply) && (!before || other.plies.length > before.plies.length)) before = other;
    }
    if (before) graph.addLink(before.id, line.id);
  }
}
