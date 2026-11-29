// How wide a text is, without a font to ask: for pictures made where there is no canvas (Node).
// An estimate for a sans-serif UI font, a little on the wide side, so labels placed by it don't
// run into each other.

const NARROW = /[iljtfrI.,:;'`!|()[\]{} ]/;
const WIDE = /[mwMW@%]/;

/** Width in pixels of `text` in `font` (CSS: '600 16px system-ui, sans-serif') */
export function estimateWidth(text, font) {
  let size = 12, weight = 400;
  let match = /(\d+(?:\.\d+)?)px/.exec(font || '');
  if (match) size = +match[1];
  match = /(?:^|\s)(\d{3}|bold)(?:\s|$)/.exec(font || '');
  if (match) weight = match[1] === 'bold' ? 700 : +match[1];
  let em = 0;
  for (let ch of String(text)) {
    let code = ch.codePointAt(0);
    if (code >= 0x1100 && isWide(code)) em += 1;
    else if (NARROW.test(ch)) em += 0.32;
    else if (WIDE.test(ch)) em += 0.88;
    else if (code >= 48 && code <= 57) em += 0.6;
    else if (ch !== ch.toLowerCase()) em += 0.68;
    else em += 0.56;
  }
  return em * size * (weight >= 600 ? 1.05 : 1);
}

// East Asian wide and fullwidth characters, and emoji: about a square each
function isWide(code) {
  return (code >= 0x1100 && code <= 0x115f) || (code >= 0x2e80 && code <= 0xa4cf) ||
    (code >= 0xac00 && code <= 0xd7a3) || (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe30 && code <= 0xfe4f) || (code >= 0xff00 && code <= 0xff60) ||
    (code >= 0xffe0 && code <= 0xffe6) || (code >= 0x1f300 && code <= 0x1faff) ||
    (code >= 0x20000 && code <= 0x3fffd);
}
