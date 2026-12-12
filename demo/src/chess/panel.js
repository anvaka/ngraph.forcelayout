// The panel of the opening that is selected: its name, its board, the line that leads to it
// from the starting position and the named lines that continue it. Every step and every
// continuation is a button that goes there, so a line can be walked move by move.
//
// The page's styles decide what a screen has room for: on a small one the board is left to the
// map (showsBoard() says which), the line is one row of moves, and only the continuations scroll.
import {drawBoard} from './board.js';

// The side of the board, in CSS pixels
const BOARD = 288;

/**
 * `root`: the element the panel fills. `options`: {lines (see lines.js), positionOf(node),
 * colorOf(node) (a CSS color), go(node) (a step or a continuation was chosen), point(node or
 * null) (the pointer or the keyboard is on a row, or has left it), close()}.
 * Returns {show(node), clear(), showsBoard()}.
 */
export function createPanel(root, options) {
  let {lines, positionOf} = options;
  let board = null;

  return {
    show(node) {
      // A step chosen with the keyboard or a screen reader: its place goes on to the new name
      let hadFocus = root.contains(document.activeElement);
      root.textContent = '';
      let data = node.data, names = lines.names(node);

      let head = root.appendChild(element('header', 'head'));
      let words = head.appendChild(element('div', 'words'));
      if (names.family) words.appendChild(element('div', 'family', names.family));
      let name = words.appendChild(element('h2', 'name', names.name));
      name.tabIndex = -1;
      let facts = words.appendChild(element('p', 'facts'));
      if (data.eco) {
        let dot = facts.appendChild(element('span', 'dot'));
        dot.style.background = options.colorOf(node);
        facts.appendChild(document.createTextNode(data.eco));
        facts.appendChild(element('span', 'volume', ', ' + String(data.volume || '').replace(/^\w:\s*/, '')));
      } else {
        facts.textContent = 'Where every game starts';
      }

      let tools = head.appendChild(element('div', 'tools'));
      tools.appendChild(shareButton(node));
      let close = tools.appendChild(element('button', 'close', '×'));
      close.type = 'button';
      close.setAttribute('aria-label', 'Close this opening');
      close.addEventListener('click', options.close);

      let position = positionOf(node);
      board = root.appendChild(element('canvas', 'board'));
      let ratio = Math.min(3, window.devicePixelRatio || 1);
      board.width = board.height = Math.round(BOARD * ratio);
      board.setAttribute('role', 'img');
      board.setAttribute('aria-label', `The position after ${data.moves || 'no moves'}`);
      drawBoard(board.getContext('2d'), board.width, position, {coordinates: true});

      let path = lines.path(node);
      let strip = null;
      if (path.length > 1) {
        let steps = root.appendChild(element('section', 'steps'));
        steps.appendChild(element('h3', '', 'The line'));
        strip = steps.appendChild(element('ol'));
        path.forEach(step => strip.appendChild(row(step, step === node)));
      }

      let rest = root.appendChild(element('div', 'rest'));
      let next = lines.children(node);
      let after = rest.appendChild(element('section', 'next'));
      let heading = after.appendChild(element('h3', '', next.length ? 'Continues with ' : 'No named line continues it'));
      if (next.length) {
        heading.appendChild(element('span', 'count', String(next.length)));
        // (what the number at the end of a row counts)
        if (next.some(child => lines.after(child))) heading.appendChild(element('span', 'column', 'lines after'));
        let list = after.appendChild(element('ul'));
        next.forEach(child => list.appendChild(row(child, false, true)));
      }

      let foot = rest.appendChild(element('div', 'foot'));
      let play = foot.appendChild(element('a', '', 'Analyse on lichess'));
      play.href = 'https://lichess.org/analysis/standard/' + position.fen.replace(/ /g, '_');
      play.target = '_blank';
      play.rel = 'noopener';

      // Where the line is one row, its end (the opening that is shown) is the part in view
      if (strip) strip.scrollLeft = strip.scrollWidth;
      if (hadFocus) name.focus({preventScroll: true});
    },
    clear() {
      root.textContent = '';
      board = null;
    },
    /** Whether the panel shows the opening's board (a small screen leaves it to the map) */
    showsBoard() {
      return !!board && getComputedStyle(board).display !== 'none';
    }
  };

  // Hands the opening's address to the phone's share sheet, or copies it where there is none
  function shareButton(node) {
    let canShare = typeof navigator.share === 'function';
    let label = canShare ? 'Share' : 'Copy link';
    let share = element('button', 'share', label);
    share.type = 'button';
    share.addEventListener('click', () => {
      if (canShare) {
        navigator.share({title: node.data.label, url: location.href}).catch(() => {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(location.href).then(() => {
          share.textContent = 'Copied';
          setTimeout(() => { share.textContent = label; }, 1500);
        }, () => {});
      }
    });
    return share;
  }

  // One line of play in a list: the moves it adds, then its name; `counted` adds how many
  // named lines continue it. The line that is shown itself (`here`) is no button
  function row(node, here, counted) {
    let item = element('li');
    let moves = lines.added(node), label = node.data.label;
    let line = item.appendChild(element(here ? 'div' : 'button', 'row'));
    line.appendChild(element('span', 'moves', moves || label));
    if (moves) line.appendChild(element('span', 'what', lines.step(node)));
    let more = lines.after(node);
    if (counted && more) {
      let count = line.appendChild(element('span', 'more', `+${more.toLocaleString('en')}`));
      count.setAttribute('aria-label', `${more.toLocaleString('en')} named ${more === 1 ? 'line continues' : 'lines continue'} it`);
    }
    if (here) {
      item.setAttribute('aria-current', 'step');
      return item;
    }
    line.type = 'button';
    line.title = label;
    line.addEventListener('click', () => options.go(node));
    // (a finger points at nothing: only a mouse and the keyboard show the row's board on the map)
    line.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') options.point(node); });
    line.addEventListener('pointerleave', () => options.point(null));
    line.addEventListener('focus', () => options.point(node));
    line.addEventListener('blur', () => options.point(null));
    return item;
  }
}

function element(tag, className, text) {
  let made = document.createElement(tag);
  if (className) made.className = className;
  if (text) made.textContent = text;
  return made;
}
