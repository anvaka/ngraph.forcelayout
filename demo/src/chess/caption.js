// Writes the name of an opening under its board, with a canvas 2D context: the line it belongs
// to in small letters ("Sicilian Defense: Najdorf Variation"), then what this line adds to it
// ("English Attack") in larger ones, on as many lines as the strip has room for.

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export const CAPTION = {plate: 'rgba(14, 22, 36, 0.88)', name: '#f2f5f9', family: '#aab5c5'};

/**
 * `family` and `name` in the strip `width` by `height` whose top left corner is (x, y).
 * `family` may be empty: the name then has the whole strip.
 */
export function drawCaption(context, x, y, width, height, family, name) {
  context.fillStyle = CAPTION.plate;
  context.fillRect(x, y, width, height);
  // Letters lower than a few pixels are a smear: the plate alone
  if (height < 14) return;
  let pad = Math.max(1, width * 0.04);
  let room = width - 2 * pad;
  let small = height * 0.2, large = family ? height * 0.27 : height * 0.25;
  let step = large * 1.18, above = family ? small * 1.25 : 0;
  context.textBaseline = 'top';
  context.textAlign = 'center';
  let middle = x + width / 2;
  context.font = `600 ${large}px ${FONT}`;
  let most = Math.max(1, Math.floor((height * 0.93 - above) / step));
  let lines = wrap(context, name, room, most);
  // The lines together sit in the middle of the strip
  let top = y + Math.max(height * 0.05, (height - above - lines.length * step) / 2);
  context.fillStyle = CAPTION.name;
  lines.forEach((line, index) => context.fillText(line, middle, top + above + index * step));
  if (family) {
    context.font = `400 ${small}px ${FONT}`;
    context.fillStyle = CAPTION.family;
    context.fillText(cut(context, family, room), middle, top);
  }
}

/**
 * The name of a line as its caption has it: {family, name}. A line whose name starts with the
 * name of the line it continues ("Sicilian Defense" under "Sicilian Defense: Najdorf
 * Variation") is named by what it adds, and the rest is its family.
 */
export function captionOf(label, parentLabel) {
  if (parentLabel && label.startsWith(parentLabel)) {
    let rest = label.slice(parentLabel.length).replace(/^[:,]?\s+/, '');
    if (rest && rest !== label) return {family: parentLabel, name: rest};
  }
  let at = label.lastIndexOf(': ');
  return at > 0 ? {family: label.slice(0, at), name: label.slice(at + 2)} : {family: '', name: label};
}

// `text` on at most `most` lines no wider than `room`: broken between words, the last line cut
function wrap(context, text, room, most) {
  let words = text.split(/\s+/), lines = [], line = '';
  for (let i = 0; i < words.length; ++i) {
    let longer = line ? line + ' ' + words[i] : words[i];
    if (!line || context.measureText(longer).width <= room) line = longer;
    else {
      if (lines.length === most - 1) {
        line += ' ' + words.slice(i).join(' ');
        break;
      }
      lines.push(line);
      line = words[i];
    }
  }
  lines.push(line);
  lines[lines.length - 1] = cut(context, lines[lines.length - 1], room);
  return lines;
}

// `text`, shortened with an ellipsis until it is no wider than `room`
function cut(context, text, room) {
  if (context.measureText(text).width <= room) return text;
  let end = text.length;
  while (end > 1 && context.measureText(text.slice(0, end).trimEnd() + '…').width > room) end -= 1;
  return text.slice(0, end).trimEnd() + '…';
}
