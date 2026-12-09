// The colours of code in Settings: a line of JavaScript as tokens, each with the kind of thing it
// is. It reads one line at a time and knows only what the page's own code has (no regular
// expressions, no comments or strings over several lines).

const KEYWORDS = new Set(('const let var function return if else for while do break continue await async ' +
  'import from export new typeof of in true false null undefined').split(' '));

// A comment to the end of the line, a string, a number, or a word
const TOKEN = /(\/\/.*$)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(\b(?:0x[\da-f]+|\d+(?:\.\d+)?)\b)|([A-Za-z_$][\w$]*)/gi;

/**
 * `line` as [{text, kind}], in order, where the texts together are the line. `kind` is
 * 'comment', 'str', 'num', 'kw' (a keyword), 'fn' (a name that is called), 'prop' (the name of
 * an option, before its colon), or '' for everything else.
 */
export function tokens(line) {
  let out = [], last = 0, match;
  TOKEN.lastIndex = 0;
  while ((match = TOKEN.exec(line))) {
    if (match.index > last) out.push({text: line.slice(last, match.index), kind: ''});
    let kind = match[1] ? 'comment' : match[2] ? 'str' : match[3] ? 'num' : wordKind(match[0], line, match.index, TOKEN.lastIndex);
    out.push({text: match[0], kind});
    last = TOKEN.lastIndex;
  }
  if (last < line.length) out.push({text: line.slice(last), kind: ''});
  return out;
}

function wordKind(word, line, start, end) {
  if (KEYWORDS.has(word) && line[start - 1] !== '.') return 'kw';
  let next = /^\s*(\S)/.exec(line.slice(end));
  if (next && next[1] === '(') return 'fn';
  // `name:` in an object, not the middle of `a ? b : c`
  if (next && next[1] === ':' && !line.slice(0, start).includes('?')) return 'prop';
  return '';
}
