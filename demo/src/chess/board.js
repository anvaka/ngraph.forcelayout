// Draws a chess position with a canvas 2D context: the squares, the last move, the pieces.
// The same function draws the small boards in the nodes (the view's icons module calls it with
// the size it needs, so a board is sharp at any zoom) and the large one beside the graph.
//
// The pieces are RhosGFX's set from lichess (CC0), one SVG file each in public/pieces/rhosgfx,
// with the black pieces in charcoal instead of terracotta: red is hard to read on brown squares.
// loadPieces() draws each of them once at a few sizes, and a piece is drawn from the smallest of
// those that is as large as its square: a picture shrunk to a tenth of its size shimmers.

export const COLORS = {
  light: '#f0d9b5',
  dark: '#b58863',
  // The two squares of the last move
  movedLight: '#cdd26a',
  movedDark: '#aaa23a',
  // The dots that stand for pieces on squares too small for them, in the pieces' own colors
  white: '#fff2d4',
  black: '#2e2a28'
};

// Squares narrower than this many pixels get dots for pieces
const DOTS = 5;
// The sizes (in pixels) at which each piece is kept
const SIZES = [16, 32, 64, 128];

// 'wP' (a white pawn) ... 'bK' (a black king) => the piece at each of SIZES
let pieces = {};

/**
 * Loads the twelve pieces from `folder` (a URL that ends in '/'). The promise resolves when
 * they are ready to draw; a piece that fails to load is drawn as a dot.
 */
export function loadPieces(folder) {
  let names = [];
  for (let side of 'wb') for (let kind of 'PNBRQK') names.push(side + kind);
  return Promise.all(names.map(name => {
    let image = new Image();
    image.src = folder + name + '.svg';
    return image.decode().then(() => {
      pieces[name] = SIZES.map(size => {
        let canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        canvas.getContext('2d').drawImage(image, 0, 0, size, size);
        return canvas;
      });
    }).catch(() => {});
  }));
}

/**
 * Draws `position` ({squares, from, to}, see positionAfter()) in a square of `size` at the
 * context's origin, white at the bottom. `options.coordinates` writes the letters of the files
 * and the numbers of the ranks in the squares along two edges.
 */
export function drawBoard(context, size, position, options = {}) {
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
  for (let square = 0; square < 64; ++square) {
    let piece = squares[square];
    if (piece === ' ') continue;
    let kind = piece.toUpperCase(), white = piece === kind;
    let x = (square % 8) * side, y = (7 - (square >> 3)) * side;
    let sizes = pieces[(white ? 'w' : 'b') + kind];
    // Too small for a picture: a dot of the piece's color says where the two sides stand
    if (side < DOTS || !sizes) {
      context.fillStyle = white ? COLORS.white : COLORS.black;
      context.fillRect(x + 0.22 * side, y + 0.22 * side, 0.56 * side, 0.56 * side);
      continue;
    }
    let picture = sizes.find(canvas => canvas.width >= side) || sizes[sizes.length - 1];
    context.drawImage(picture, x, y, side, side);
  }
}
