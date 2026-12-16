// search: find a node by its label (or id) and go to it.
//
//   view.use(searchNodes);                  // '/' on the canvas opens a search box
//   const search = view.use(searchNodes);
//   search.open('Val');
//
// Typing lists the best matches: a node that is named exactly so, then labels that start with
// the text, then labels with a word that starts with it, then labels that contain it, then ids;
// nodes with more links first in each group. Case, accents and punctuation don't count: "caro
// kann" finds "Caro-Kann", "grunfeld" finds "Grünfeld". A name that doesn't fit its row wraps,
// since names often differ at their ends, and what stands beside it goes under it.
// Up and Down move through the list; Enter (or a click) goes to the node. With the
// navigate module the node gets keyboard focus (and its tooltip shows); without it, going to a
// node is a tap on it. The camera brings it into view. Escape closes the box and gives the keys
// back to the canvas.
//
// The box is an ARIA combobox with a listbox, so screen readers read the matches.
//
// Events: 'search' ({node, query}) when a node is picked.
// Options: `limit` (8; the list scrolls when they don't all fit), `key` ('/'), `placeholder`
// ('Find a node'), `label` (the box's name for screen readers, 'Find a node'), `text` (`node =>
// string or [strings]`: more of a node that search looks in, after its label: a description,
// the moves of a chess opening; a node comes first when one of them is exactly what was
// typed), `detail` (`(node, query) => string`: what a match shows beside its label, such as
// the part of `text` that matched; without it, its number of links), `style` (CSS for the box,
// after the theme's: a page that draws in lines can drop the shadow).
//
// Where fingers point (the device's main pointer is coarse) the box is as wide as the screen
// allows, its rows are 44 pixels high, and its text is 16 pixels: iOS zooms the page into a
// field with smaller text. The list ends above a soft keyboard.
// API: open(text, under) (`under`: the element it opens from, such as a page's own button: the
// box opens below it), close(), find(text) (the matching nodes), dispose().
//
// The box opens at the top of what shows of the canvas, beside a panel that covers part of it
// rather than under it (see the view's visible area).
import {placeOverCanvas} from '../visible.js';
import {paintPanel, themeValues} from '../theme.js';

// Space between the box and the window's edge, when it opens under an element (CSS pixels)
const UNDER_MARGIN = 12;
// Height kept free below the box's top for the list of matches (CSS pixels)
const RESULTS_ROOM = 260;
const ROOT_STYLE = 'position:fixed;z-index:2147483646;box-sizing:border-box;max-width:calc(100vw - 24px);padding:6px;' +
  'border-radius:4px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.4;touch-action:pan-y;';
const INPUT_STYLE = 'width:100%;box-sizing:border-box;border-radius:3px;color:inherit;font:inherit;outline-offset:1px;';
const LIST_STYLE = 'list-style:none;margin:4px 0 0;padding:0;overflow:auto;overscroll-behavior:contain;';
const STATUS_STYLE = 'opacity:0.65;font-size:12px;margin-top:3px;';
const HIDDEN_STYLE = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;';
// (a label and what stands beside it share a line when both fit; else the second goes under)
const OPTION_STYLE = 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;column-gap:8px;' +
  'box-sizing:border-box;border-radius:3px;cursor:pointer;';
// Sizes for a mouse, and for fingers
const FINE = {width: '300px', font: '13px', input: '5px 7px', option: '3px 6px', row: '0'};
const COARSE = {width: '420px', font: '16px', input: '9px 10px', option: '8px', row: '44px'};

let searchBoxes = 0;

export default {
  name: 'search',
  attach(ctx, options = {}) {
    let limit = options.limit || 8;
    let openKey = options.key || '/';
    let canvas = ctx.scene.getDrawContext().canvas;
    let index = null;
    let box = null;
    // The last pointer on the page: after a touch or a pen, Enter is a soft keyboard's Go key, and
    // the canvas takes focus without the keyboard's ring (as after a tap on a result)
    let lastPointer = 'mouse';
    let notePointer = e => { lastPointer = e.pointerType || 'mouse'; };
    window.addEventListener('pointerdown', notePointer, true);
    let listId = 'graph-search-' + (++searchBoxes);

    ctx.input.add({
      name: 'search',
      priority: 35,
      key(e) {
        if (e.key !== openKey || e.ctrlKey || e.metaKey || e.altKey) return false;
        open('');
        return true;
      }
    });
    ctx.graph.on('changed', forget);
    // A turned phone or a resized window: the box goes again where the canvas shows
    let onResize = () => {
      if (!box || box.root.style.display === 'none') return;
      setTimeout(() => {
        place();
        fitList();
      }, 300);
    };
    window.addEventListener('resize', onResize);
    // (a soft keyboard opens or closes: the window keeps its size, what shows of it doesn't)
    if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);

    return {
      open,
      close: () => close(false),
      find: text => findNodes(getIndex(), text, limit).map(match => match.node),
      dispose() {
        close(false);
        ctx.graph.off('changed', forget);
        window.removeEventListener('resize', onResize);
        if (window.visualViewport) window.visualViewport.removeEventListener('resize', onResize);
        window.removeEventListener('pointerdown', notePointer, true);
      }
    };

    function forget() {
      index = null;
    }

    function getIndex() {
      if (!index) index = buildSearchIndex(ctx.graph, ctx.labelOf, options.text);
      return index;
    }

    function open(text, under) {
      if (!box) createBox();
      box.under = under || null;
      // The view's theme of now. A list to read is opaque: the drawing's labels don't show through
      let name = ctx.view.getTheme();
      box.theme = themeValues(name);
      paintPanel(box.root, name);
      box.root.style.background = opaque(box.theme.panel);
      box.input.style.border = '1px solid ' + box.theme.fieldBorder;
      box.input.style.background = box.theme.field;
      if (options.style) box.root.style.cssText += ';' + options.style;
      box.input.value = text || '';
      box.root.style.display = 'block';
      place();
      box.input.focus({preventScroll: true});
      update();
      fitList();
    }

    // Under the element it was opened from, on that element's side of the window; else at the top
    // of what shows of the canvas, not under a panel, with room for the results below it
    function place() {
      let under = box.under && box.under.isConnected ? box.under.getBoundingClientRect() : null;
      if (!under) {
        placeOverCanvas(box.root, canvas, ctx.visibleArea(), 'top', RESULTS_ROOM);
        return;
      }
      let width = box.root.offsetWidth, room = window.innerWidth;
      let x = under.left + under.width / 2 > room / 2 ? under.right - width : under.left;
      box.root.style.left = Math.max(UNDER_MARGIN, Math.min(x, room - width - UNDER_MARGIN)) + 'px';
      box.root.style.top = (under.bottom + UNDER_MARGIN / 2) + 'px';
    }

    // The list is as high as the window below it allows, less what a soft keyboard covers
    function fitList() {
      if (!box || box.root.style.display === 'none' || !box.list.getBoundingClientRect) return;
      let visual = window.visualViewport;
      let bottom = visual ? visual.offsetTop + visual.height : window.innerHeight;
      let room = bottom - box.list.getBoundingClientRect().top - 32;
      box.list.style.maxHeight = Math.max(88, Math.min(0.6 * bottom, room)) + 'px';
    }

    // `byPointer`: the pick was a click or a tap, so the canvas takes focus without the keyboard's
    // focus ring (browsers that ignore focusVisible decide themselves)
    function close(backToCanvas, byPointer) {
      if (!box || box.root.style.display === 'none') return;
      box.root.style.display = 'none';
      box.input.setAttribute('aria-expanded', 'false');
      box.input.removeAttribute('aria-activedescendant');
      if (backToCanvas && canvas.focus) canvas.focus(byPointer ? {preventScroll: true, focusVisible: false} : {preventScroll: true});
    }

    function createBox() {
      let coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
      let sizes = coarse ? COARSE : FINE;
      let root = document.createElement('div');
      root.style.cssText = ROOT_STYLE + `width:${sizes.width};font-size:${sizes.font};`;
      root.setAttribute('role', 'search');
      root.setAttribute('data-graph-overlay', '');
      let input = document.createElement('input');
      input.type = 'search';
      input.style.cssText = INPUT_STYLE + `padding:${sizes.input};`;
      input.placeholder = options.placeholder || 'Find a node';
      input.setAttribute('role', 'combobox');
      input.setAttribute('aria-label', options.label || 'Find a node');
      input.setAttribute('aria-autocomplete', 'list');
      input.setAttribute('aria-expanded', 'false');
      input.setAttribute('aria-controls', listId);
      input.autocomplete = 'off';
      input.spellcheck = false;
      let list = document.createElement('ul');
      list.id = listId;
      list.setAttribute('role', 'listbox');
      list.setAttribute('aria-label', 'Matching nodes');
      list.style.cssText = LIST_STYLE;
      let status = document.createElement('div');
      status.setAttribute('aria-live', 'polite');
      status.style.cssText = STATUS_STYLE;
      root.appendChild(input);
      root.appendChild(list);
      root.appendChild(status);
      document.body.appendChild(root);

      input.addEventListener('input', update);
      input.addEventListener('keydown', onKey);
      root.addEventListener('focusout', () => {
        // Closes when focus leaves the box (Tab, a click elsewhere)
        setTimeout(() => { if (box && !box.root.contains(document.activeElement)) close(false); }, 0);
      });
      // A click on an option keeps focus in the input until the pick
      list.addEventListener('pointerdown', e => e.preventDefault());
      list.addEventListener('click', e => {
        let option = e.target.closest('[role=option]');
        if (option) pick(+option.dataset.index, true);
      });
      box = {root, input, list, status, sizes, matches: [], active: -1, theme: null};
    }

    function update() {
      let query = box.input.value;
      let matches = findNodes(getIndex(), query, limit);
      box.matches = matches;
      box.active = matches.length ? 0 : -1;
      render(query);
    }

    function render(query) {
      let {list, input, status, matches} = box;
      list.textContent = '';
      matches.forEach((match, i) => {
        let option = document.createElement('li');
        option.id = `${listId}-${i}`;
        option.setAttribute('role', 'option');
        option.dataset.index = i;
        option.style.cssText = OPTION_STYLE + `padding:${box.sizes.option};min-height:${box.sizes.row};`;
        let label = document.createElement('span');
        label.textContent = match.label;
        label.style.cssText = 'min-width:0;overflow-wrap:anywhere;';
        let links = document.createElement('span');
        links.textContent = options.detail ? options.detail(match.node, query) || '' :
          match.degree === 1 ? '1 link' : `${match.degree} links`;
        links.style.cssText = 'opacity:0.65;font-size:0.9em;min-width:0;overflow-wrap:anywhere;';
        option.appendChild(label);
        option.appendChild(links);
        list.appendChild(option);
      });
      input.setAttribute('aria-expanded', matches.length ? 'true' : 'false');
      highlight();
      let total = matches.total || 0;
      status.textContent = !query.trim() ? '' :
        total === 0 ? 'No matches' :
        total > matches.length ? `${total.toLocaleString('en-US')} matches, the first ${matches.length} shown` :
        total === 1 ? '1 match' : `${total} matches`;
      // A count of the rows in plain sight is for screen readers only
      status.style.cssText = total > 0 && total <= matches.length ? HIDDEN_STYLE : STATUS_STYLE;
    }

    function highlight() {
      let items = box.list.children;
      for (let i = 0; i < items.length; ++i) {
        let on = i === box.active;
        items[i].setAttribute('aria-selected', on ? 'true' : 'false');
        items[i].style.background = on ? box.theme.chosen : '';
      }
      if (box.active >= 0) {
        box.input.setAttribute('aria-activedescendant', `${listId}-${box.active}`);
        if (items[box.active] && items[box.active].scrollIntoView) items[box.active].scrollIntoView({block: 'nearest'});
      } else {
        box.input.removeAttribute('aria-activedescendant');
      }
    }

    function onKey(e) {
      let count = box.matches.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!count) return;
        box.active = (box.active + (e.key === 'ArrowDown' ? 1 : -1) + count) % count;
        highlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (box.active >= 0) pick(box.active, lastPointer === 'touch' || lastPointer === 'pen');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close(true);
      }
    }

    function pick(i, byPointer) {
      let match = box.matches[i];
      if (!match) return;
      let query = box.input.value;
      close(true, byPointer);
      let node = match.node;
      let focus = ctx.get('focus');
      if (focus) focus.set(node, 'search');
      else ctx.reveal(node);
      // Found reads as picked: the node is selected as a tap would (its ring, its links lit, the
      // rest dimmed, the tooltip kept), so it stands out on any graph
      ctx.input.tap(node, {});
      ctx.emit('search', {node, id: node.id, query});
    }
  }
};

/**
 * Text as search compares it: case, accents and punctuation don't count, so what is typed
 * without them ("caro kann", "grunfeld", "kings gambit", "1.e4 e5") finds what is written with
 * them. Words are a space apart.
 */
export function searchable(text) {
  let plain = String(text).toLowerCase();
  // (most text is plain letters, digits and spaces already: it is only trimmed)
  if (!/[^a-z0-9 ]| {2}/.test(plain)) return plain.trim();
  return plain.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

/**
 * What search looks in: one entry per node with its label, its texts as search compares them
 * (the label first) and its links. `textOf` (`node => string or [strings]`, optional) gives
 * more texts to look in, after the label.
 */
export function buildSearchIndex(graph, labelOf, textOf) {
  let entries = [];
  graph.forEachNode(node => {
    let label = labelOf ? labelOf(node) : String(node.id);
    let more = textOf ? textOf(node) : null;
    let texts = [searchable(label)];
    (Array.isArray(more) ? more : [more]).forEach(text => {
      let plain = text ? searchable(text) : '';
      if (plain) texts.push(plain);
    });
    let links = 0;
    graph.forEachLinkedNode(node.id, () => { links += 1; });
    entries.push({node, label, texts, text: texts[0], id: searchable(node.id), degree: links});
  });
  return entries;
}

/**
 * The best `limit` matches of `query`: [{node, label, degree, rank, exact}] with `total`, the
 * number of all matches. Ranks: 0 the label starts with it, 1 a word of the label or of
 * another text does, 2 one of them contains it, 3 the id does. `exact`: the label or another
 * text is all of it; those come first. Then the rank, then more links first, then the label.
 */
export function findNodes(index, query, limit = 8) {
  let q = searchable(query || '');
  let best = [];
  best.total = 0;
  if (!q) return best;
  for (let i = 0; i < index.length; ++i) {
    let entry = index[i];
    let rank = rankOf(entry, q);
    if (rank < 0) continue;
    best.total += 1;
    let match = {node: entry.node, label: entry.label, text: entry.text, degree: entry.degree, rank, exact: entry.texts.indexOf(q) >= 0};
    // Keep the best `limit` so far, sorted (insertion into a short list)
    if (best.length === limit && !better(match, best[limit - 1])) continue;
    let at = best.length;
    while (at > 0 && better(match, best[at - 1])) at -= 1;
    best.splice(at, 0, match);
    if (best.length > limit) best.pop();
  }
  return best;
}

function rankOf(entry, q) {
  let rank = 4;
  for (let i = 0; i < entry.texts.length && rank > 0; ++i) {
    let text = entry.texts[i];
    let at = text.indexOf(q);
    if (at < 0) continue;
    // Only the label can start with it; in another text that is a word that does
    if (at === 0) {
      rank = Math.min(rank, i === 0 ? 0 : 1);
      continue;
    }
    let found = 2;
    for (; at > 0; at = text.indexOf(q, at + 1)) {
      if (text.charCodeAt(at - 1) === 32) {
        found = 1;
        break;
      }
    }
    rank = Math.min(rank, found);
  }
  if (rank < 4) return rank;
  return entry.id !== entry.text && entry.id.indexOf(q) >= 0 ? 3 : -1;
}

function better(one, other) {
  if (one.exact !== other.exact) return one.exact;
  if (one.rank !== other.rank) return one.rank < other.rank;
  if (one.degree !== other.degree) return one.degree > other.degree;
  return one.text < other.text;
}

// A color of the theme without its transparency: "rgba(9,22,44,0.96)" as "rgb(9,22,44)"
function opaque(color) {
  return String(color).replace(/^rgba\(([^)]*),[^,)]*\)$/, 'rgb($1)');
}
