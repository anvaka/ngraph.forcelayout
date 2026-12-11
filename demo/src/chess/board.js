// Draws a chess position with a canvas 2D context: the squares, the last move, the pieces.
// The same function draws the small boards in the nodes (the view's icons module calls it with
// the size it needs, so a board is sharp at any zoom) and the large one beside the graph.
//
// The pieces are six outlines made for this page, each in a box of 100 by 100: plain enough to
// read when a square is a dozen pixels wide.

const BASE = 'M22 80H78V90H22Z';
const SHAPES = {
  P: 'M36 30a14 14 0 1 0 28 0a14 14 0 1 0-28 0Z M42 43H58C58 58 70 62 72 80H28C30 62 42 58 42 43Z M24 80H76V90H24Z',
  R: 'M24 14H36V23H44V14H56V23H64V14H76V36H24Z M31 36H69L72 80H28Z M20 80H80V90H20Z',
  N: 'M30 80C30 66 38 58 46 50L32 56C26 58 20 54 21 48L36 26V12L46 22C64 22 78 40 76 80Z M20 80H80V90H20Z',
  B: 'M44.5 13a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0Z M50 18C70 34 70 50 60 62H40C30 50 30 34 50 18Z M36 62H64V68H36Z M43 68H57C57 74 68 74 70 80H30C32 74 43 74 43 68Z ' + BASE,
  Q: 'M18 32L31 60L34 26L44 58L50 20L56 58L66 26L69 60L82 32L74 80H26Z ' +
    'M13 30a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z M29 23a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z M45 17a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z ' +
    'M61 23a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z M77 30a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z ' + BASE,
  K: 'M46 6H54V13H61V21H54V30H46V21H39V13H46Z M50 30C36 24 20 32 22 50C23 62 30 68 32 80H68C70 68 77 62 78 50C80 32 64 24 50 30Z ' + BASE
};
// What is drawn on a piece in the color of its outline: the knight's eye, the cut of the bishop
const MARKS = {
  N: 'M35.5 36a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0Z',
  B: 'M52 31L59 42L56 44L49 33Z'
};

export const COLORS = {
  light: '#f0d9b5',
  dark: '#b58863',
  // The two squares of the last move
  movedLight: '#cdd26a',
  movedDark: '#aaa23a',
  white: '#ffffff',
  whiteLine: '#20201e',
  black: '#262421',
  blackLine: '#d8d3c5'
};

// Squares narrower than this many pixels get dots for pieces
const DOTS = 5;

let paths = null;

/**
 * Draws `position` ({squares, from, to}, see positionAfter()) in a square of `size` at the
 * context's origin, white at the bottom. `options.coordinates` writes the letters of the files
 * and the numbers of the ranks in the squares along two edges.
 */
export function drawBoard(context, size, position, options = {}) {
  if (!paths) paths = outlines();
  let squares = position.squares;
  // Whole pixels, so that no line of the page shows between two squares
  let edge = index => Math.round(index * size / 8);
  context.fillStyle = COLORS.light;
  context.fillRect(0, 0, size, size);
  for (let rank = 0; rank < 8; ++rank) {
    for (let file = 0; file < 8; ++file) {
      let square = file + 8 * rank;
      let dark = (file + rank) % 2 === 0;
      let moved = square === position.from || square === position.to;
      if (!dark && !moved) continue;
      context.fillStyle = moved ? (dark ? COLORS.movedDark : COLORS.movedLight) : COLORS.dark;
      let x = edge(file), y = edge(7 - rank);
      context.fillRect(x, y, edge(file + 1) - x, edge(8 - rank) - y);
    }
  }
  let side = size / 8;
  if (options.coordinates) {
    // In the ink of the other kind of square, small in a corner, as printed boards have them
    context.font = `600 ${side * 0.21}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
    for (let i = 0; i < 8; ++i) {
      context.fillStyle = i % 2 === 0 ? COLORS.light : COLORS.dark;
      context.textBaseline = 'alphabetic';
      context.textAlign = 'right';
      context.fillText(String.fromCharCode(97 + i), (i + 1) * side - side * 0.07, size - side * 0.08);
      context.fillStyle = i % 2 === 0 ? COLORS.light : COLORS.dark;
      context.textBaseline = 'top';
      context.textAlign = 'left';
      context.fillText(String(i + 1), side * 0.07, (7 - i) * side + side * 0.07);
    }
  }
  context.lineJoin = 'round';
  for (let square = 0; square < 64; ++square) {
    let piece = squares[square];
    if (piece === ' ') continue;
    let kind = piece.toUpperCase(), white = piece === kind;
    // Too small for an outline: a dot of the piece's color says where the two sides stand
    if (side < DOTS) {
      context.fillStyle = white ? COLORS.white : COLORS.black;
      context.fillRect((square % 8 + 0.22) * side, (7 - (square >> 3) + 0.22) * side, 0.56 * side, 0.56 * side);
      continue;
    }
    context.save();
    context.translate((square % 8) * side, (7 - (square >> 3)) * side);
    context.scale(side / 100, side / 100);
    let line = white ? COLORS.whiteLine : COLORS.blackLine;
    context.fillStyle = white ? COLORS.white : COLORS.black;
    context.strokeStyle = line;
    context.lineWidth = white ? 4.5 : 2.5;
    context.fill(paths[kind]);
    context.stroke(paths[kind]);
    if (paths.marks[kind]) {
      context.fillStyle = line;
      context.fill(paths.marks[kind]);
    }
    context.restore();
  }
}

function outlines() {
  let made = {marks: {}};
  Object.keys(SHAPES).forEach(kind => { made[kind] = new Path2D(SHAPES[kind]); });
  Object.keys(MARKS).forEach(kind => { made.marks[kind] = new Path2D(MARKS[kind]); });
  return made;
}
