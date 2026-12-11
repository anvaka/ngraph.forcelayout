// The panel of the opening that is selected: its board, its name, the line that leads to it
// from the starting position and the named lines that continue it. Every step and every
// continuation is a button that goes there, so a line can be walked move by move.
import {drawBoard} from './board.js';

// The side of the board, in CSS pixels (the page's styles make it smaller on a phone)
const BOARD = 288;

/**
 * `root`: the element the panel fills. `options`: {lines (see lines.js), positionOf(node),
 * colorOf(node) (a CSS color), go(node) (a step or a continuation was chosen), point(node or
 * null) (the pointer or the keyboard is on a row, or has left it), close()}.
 * Returns {show(node), clear()}.
 */
export function createPanel(root, options) {
  let {lines, positionOf} = options;

  return {
    show(node) {
      root.textContent = '';
      let data = node.data, names = lines.names(node);

      let close = root.appendChild(element('button', 'close', '×'));
      close.type = 'button';
      close.setAttribute('aria-label', 'Close this opening');
      close.addEventListener('click', options.close);

      let words = root.appendChild(element('div', 'words'));
      if (names.family) words.appendChild(element('div', 'family', names.family));
      words.appendChild(element('h2', 'name', names.name));
      let facts = words.appendChild(element('p', 'facts'));
      if (data.eco) {
        let dot = facts.appendChild(element('span', 'dot'));
        dot.style.background = options.colorOf(node);
        facts.appendChild(document.createTextNode(`${data.eco} · ${String(data.volume || '').replace(/^\w:\s*/, '')}`));
      } else {
        facts.textContent = 'Where every game starts';
      }

      let position = positionOf(node);
      let board = root.appendChild(element('canvas', 'board'));
      let ratio = Math.min(3, window.devicePixelRatio || 1);
      board.width = board.height = Math.round(BOARD * ratio);
      board.setAttribute('role', 'img');
      board.setAttribute('aria-label', `The position after ${data.moves || 'no moves'}`);
      drawBoard(board.getContext('2d'), board.width, position, {coordinates: true});

      let path = lines.path(node);
      if (path.length > 1) {
        let steps = root.appendChild(element('section', 'steps'));
        steps.appendChild(element('h3', '', 'The line'));
        let list = steps.appendChild(element('ol'));
        path.forEach(step => list.appendChild(row(step, step === node)));
      }

      let next = lines.children(node);
      let after = root.appendChild(element('section', 'next'));
      let heading = after.appendChild(element('h3', '', next.length ? 'Continues with' : 'No named line continues it'));
      if (next.length) {
        heading.appendChild(element('span', 'count', String(next.length)));
        let list = after.appendChild(element('ul'));
        next.forEach(child => list.appendChild(row(child, false, true)));
      }

      let foot = root.appendChild(element('div', 'foot'));
      let play = foot.appendChild(element('a', '', 'Analyse on lichess'));
      play.href = 'https://lichess.org/analysis/standard/' + position.fen.replace(/ /g, '_');
      play.target = '_blank';
      play.rel = 'noopener';
      let copy = foot.appendChild(element('button', '', 'Copy link'));
      copy.type = 'button';
      copy.addEventListener('click', () => {
        let done = () => {
          copy.textContent = 'Copied';
          setTimeout(() => { copy.textContent = 'Copy link'; }, 1500);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => {});
      });
      root.scrollTop = 0;
    },
    clear() {
      root.textContent = '';
    }
  };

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
      count.title = `${more.toLocaleString('en')} named ${more === 1 ? 'line continues' : 'lines continue'} it`;
    }
    if (here) {
      item.setAttribute('aria-current', 'step');
      return item;
    }
    line.type = 'button';
    line.title = label;
    line.addEventListener('click', () => options.go(node));
    line.addEventListener('pointerenter', () => options.point(node));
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
