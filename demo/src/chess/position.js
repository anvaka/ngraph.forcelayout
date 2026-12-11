// The position after a line of moves, as the page needs it to draw a board: which piece is on
// each square, and the squares of the last move.
//
// The openings are written as people write them ("1. e4 c5 2. Nf3 d6"): a move names the piece
// and the square it goes to, and leaves out where it comes from. So the moves are played on a
// board: the piece that goes is the one of that kind that can get there (and, when two can, the
// one that does not leave its own king attacked).

const START = 'RNBQKBNRPPPPPPPP' + ' '.repeat(32) + 'pppppppprnbqkbnr';
const MOVE = /^([KQRBN])?([a-h])?([1-8])?(x)?([a-h])([1-8])(?:=?([QRBN]))?$/;
const KNIGHT = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const AROUND = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const STRAIGHT = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const DIAGONAL = [[1, 1], [-1, 1], [-1, -1], [1, -1]];

/**
 * Plays `moves` ("1. e4 e5 2. Nf3", numbers and marks like "+" or "!" are skipped) from the
 * starting position. Returns {squares, from, to, plies, fen}: `squares` has 64 characters, a1
 * first and h8 last, a capital for a white piece (KQRBNP), a small letter for a black one and a
 * space for an empty square; `from` and `to` are the squares of the last move (-1 before any);
 * `fen` is the position as chess programs read it (Forsyth-Edwards Notation).
 * Throws when a move can't be played.
 */
export function positionAfter(moves) {
  let squares = START.split('');
  let white = true, from = -1, to = -1, plies = 0;
  // For the FEN: who may still castle, the square a pawn has just passed, and the moves since
  // a pawn moved or a piece was taken
  let castles = 'KQkq', passed = '-', quiet = 0;
  String(moves || '').split(/\s+/).forEach(token => {
    let text = token.replace(/^\d+\.+/, '').replace(/[+#!?]+$/, '');
    if (!text) return;
    let move = read(squares, text, white);
    if (!move) throw new Error(`Can't play ${token} after ${plies} moves of "${moves}"`);
    let pawn = squares[move.from].toUpperCase() === 'P';
    quiet = pawn || squares[move.to] !== ' ' ? 0 : quiet + 1;
    passed = pawn && Math.abs(move.to - move.from) === 16 ? nameOf((move.from + move.to) / 2) : '-';
    // A king or a rook that leaves its square, or a rook taken on it, ends that castling
    castles = castles.split('').filter(side => !CASTLE_SQUARES[side].some(square => square === move.from || square === move.to)).join('');
    play(squares, move);
    from = move.from;
    to = move.to;
    white = !white;
    plies += 1;
  });
  let rows = [];
  for (let row = 7; row >= 0; --row) rows.push(squares.slice(8 * row, 8 * row + 8).join('').replace(/ +/g, gap => gap.length));
  let fen = `${rows.join('/')} ${white ? 'w' : 'b'} ${castles || '-'} ${passed} ${quiet} ${(plies >> 1) + 1}`;
  return {squares: squares.join(''), from, to, plies, fen};
}

// The squares of the king and the rook of each castling: e1 and h1 for white's short one
const CASTLE_SQUARES = {K: [4, 7], Q: [4, 0], k: [60, 63], q: [60, 56]};

function nameOf(square) {
  return String.fromCharCode(97 + square % 8) + ((square >> 3) + 1);
}

/** The number of square `name` ("e4"): 0 is a1, 7 is h1, 63 is h8 */
export function squareOf(name) {
  return name.charCodeAt(0) - 97 + 8 * (name.charCodeAt(1) - 49);
}

// What `text` means on this board: {from, to, piece (what stands on `to` afterwards), also
// (a square that is emptied: a pawn taken in passing), rook ([from, to] when castling)}
function read(squares, text, white) {
  let rank = white ? 0 : 7;
  if (/^[O0]-[O0]-[O0]$/.test(text)) return {from: 4 + 8 * rank, to: 2 + 8 * rank, piece: white ? 'K' : 'k', rook: [8 * rank, 3 + 8 * rank]};
  if (/^[O0]-[O0]$/.test(text)) return {from: 4 + 8 * rank, to: 6 + 8 * rank, piece: white ? 'K' : 'k', rook: [7 + 8 * rank, 5 + 8 * rank]};
  let parts = MOVE.exec(text);
  if (!parts) return null;
  let kind = parts[1] || 'P';
  let piece = white ? kind : kind.toLowerCase();
  let to = squareOf(parts[5] + parts[6]);
  let file = parts[2] ? parts[2].charCodeAt(0) - 97 : -1;
  let row = parts[3] ? parts[3].charCodeAt(0) - 49 : -1;
  let takes = !!parts[4];
  let found = [];
  for (let from = 0; from < 64; ++from) {
    if (squares[from] !== piece) continue;
    if (file >= 0 && from % 8 !== file) continue;
    if (row >= 0 && (from >> 3) !== row) continue;
    if (reaches(squares, kind, from, to, white, takes)) found.push(from);
  }
  let moves = found.map(from => {
    let move = {from, to, piece: parts[7] ? (white ? parts[7] : parts[7].toLowerCase()) : piece};
    // A pawn that takes on an empty square takes the pawn that has just passed it
    if (kind === 'P' && takes && squares[to] === ' ') move.also = to + (white ? -8 : 8);
    return move;
  });
  if (moves.length > 1) moves = moves.filter(move => !leavesKingAttacked(squares, move, white));
  return moves.length === 1 ? moves[0] : null;
}

function play(squares, move) {
  squares[move.from] = ' ';
  squares[move.to] = move.piece;
  if (move.also !== undefined) squares[move.also] = ' ';
  if (move.rook) {
    squares[move.rook[1]] = squares[move.rook[0]];
    squares[move.rook[0]] = ' ';
  }
}

// Whether the piece of `kind` on `from` can go to `to`, by how it moves and what is in its way
function reaches(squares, kind, from, to, white, takes) {
  let dx = (to % 8) - (from % 8), dy = (to >> 3) - (from >> 3);
  if (kind === 'P') {
    let ahead = white ? 1 : -1;
    if (takes) return dy === ahead && Math.abs(dx) === 1;
    if (dx !== 0 || squares[to] !== ' ') return false;
    if (dy === ahead) return true;
    return dy === 2 * ahead && (from >> 3) === (white ? 1 : 6) && squares[from + 8 * ahead] === ' ';
  }
  if (kind === 'N') return Math.abs(dx * dy) === 2;
  if (kind === 'K') return Math.max(Math.abs(dx), Math.abs(dy)) === 1;
  let straight = dx === 0 || dy === 0, diagonal = Math.abs(dx) === Math.abs(dy);
  if (kind === 'R' && !straight) return false;
  if (kind === 'B' && !diagonal) return false;
  if (!straight && !diagonal) return false;
  let step = Math.sign(dx) + 8 * Math.sign(dy);
  for (let at = from + step; at !== to; at += step) if (squares[at] !== ' ') return false;
  return true;
}

function leavesKingAttacked(squares, move, white) {
  let after = squares.slice();
  play(after, move);
  let king = after.indexOf(white ? 'K' : 'k');
  return king >= 0 && attacked(after, king, !white);
}

// Whether a piece of the side `byWhite` attacks `square`
function attacked(squares, square, byWhite) {
  let x = square % 8, y = square >> 3;
  let own = letter => (byWhite ? letter : letter.toLowerCase());
  let at = (fx, fy) => (fx < 0 || fx > 7 || fy < 0 || fy > 7 ? '' : squares[fx + 8 * fy]);
  let behind = byWhite ? -1 : 1;
  if (at(x - 1, y + behind) === own('P') || at(x + 1, y + behind) === own('P')) return true;
  if (KNIGHT.some(([dx, dy]) => at(x + dx, y + dy) === own('N'))) return true;
  if (AROUND.some(([dx, dy]) => at(x + dx, y + dy) === own('K'))) return true;
  let along = (steps, kinds) => steps.some(([dx, dy]) => {
    for (let fx = x + dx, fy = y + dy; ; fx += dx, fy += dy) {
      let piece = at(fx, fy);
      if (piece === ' ') continue;
      return piece !== '' && kinds.includes(piece);
    }
  });
  return along(STRAIGHT, [own('R'), own('Q')]) || along(DIAGONAL, [own('B'), own('Q')]);
}
