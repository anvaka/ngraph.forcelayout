// The text of a name: its parts, how wide it is, the box that goes around it, and how it fits a
// box. Everything is in ems (1 em: the font's size), so it holds at any size.
//
// Text is measured part by part (a part is a letter with its accents, or an emoji), and a name is
// as wide as its parts together: no kerning, no shaping. That is what the names module draws (one
// glyph per part, from an atlas), so a box made here fits the name drawn there exactly. Scripts
// that join their letters (Arabic, Devanagari) come out as separate letters.
//
// In a browser the parts are measured with a canvas. Without one (Node) they are estimated, so a
// layout computed there has boxes of about the right size.

/** A box is this many times as high as its letters */
import {kindOf, nameRoom} from '../shapes.js';

export const LINE = 1.6;
/** Room at each end of a name in its box, in letter heights */
export const PAD = 0.6;
export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export const WEIGHT = 500;
/** Glyphs are drawn into the atlas at this many pixels per em */
export const RASTER = 48;
// Advances are measured at a size text is read at: a font with optical sizes (system-ui on macOS)
// spaces its letters wider at small sizes, and a box measured at RASTER would be about 8% too
// narrow for the browser's text at 13 px
const MEASURE = 14;

let segmenter;

/** The parts of `text` that are each drawn as one glyph: letters with their accents, emoji */
export function graphemes(text) {
  text = String(text);
  if (segmenter === undefined) {
    segmenter = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, {granularity: 'grapheme'}) : null;
  }
  if (!segmenter) return Array.from(text);
  let parts = [];
  for (let part of segmenter.segment(text)) parts.push(part.segment);
  return parts;
}

let measures = new Map();
let ruler;

/**
 * How wide the parts of a text are in `font` (a CSS font family) at `weight`:
 * {advance(part): ems, capHeight: ems, measured}. `measured` is false when there is no canvas
 * and the widths are estimates. One per font and weight, kept.
 */
export function measureFor(font = FONT, weight = WEIGHT) {
  let key = weight + ' ' + font;
  let known = measures.get(key);
  if (known) return known;
  let pen = rulerContext();
  let advances = new Map();
  let css = `${weight} ${MEASURE}px ${font}`;
  let measure = {
    measured: !!pen,
    capHeight: 0.72,
    advance(part) {
      let width = advances.get(part);
      if (width !== undefined) return width;
      if (pen) {
        pen.font = css;
        width = pen.measureText(part).width / MEASURE;
      } else {
        width = estimate(part);
      }
      advances.set(part, width);
      return width;
    }
  };
  if (pen) {
    pen.font = `${weight} ${RASTER}px ${font}`;
    let ascent = pen.measureText('H').actualBoundingBoxAscent;
    if (ascent > 0) measure.capHeight = ascent / RASTER;
  }
  measures.set(key, measure);
  return measure;
}

function rulerContext() {
  if (ruler !== undefined) return ruler;
  ruler = null;
  if (typeof document !== 'undefined' && document.createElement) {
    ruler = document.createElement('canvas').getContext('2d');
  } else if (typeof OffscreenCanvas !== 'undefined') {
    ruler = new OffscreenCanvas(1, 1).getContext('2d');
  }
  return ruler;
}

// Without a canvas: an average sans-serif. Wide scripts (CJK, kana, hangul, emoji) take an em
function estimate(part) {
  let code = part.codePointAt(0);
  if (code >= 0x1100 && (code <= 0x115f || (code >= 0x2e80 && code <= 0xa4cf) || (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) || (code >= 0xff00 && code <= 0xff60) || code >= 0x1f000)) return 1;
  if (part === ' ') return 0.28;
  if ('iljI.,:;!|\'`'.indexOf(part) >= 0) return 0.28;
  if ('mwMW@'.indexOf(part) >= 0) return 0.85;
  return code >= 0x41 && code <= 0x5a ? 0.66 : 0.55;
}

/** The width of `text` in ems, in `options.font` at `options.weight` */
export function textWidth(text, options = {}) {
  let measure = measureFor(options.font, options.weight);
  let parts = graphemes(text), width = 0;
  for (let i = 0; i < parts.length; ++i) width += measure.advance(parts[i]);
  return width;
}

/**
 * The box around a name: `[width, height]` for letters `letters` high (1 by default), in the
 * units of `letters`. A box is `line` (1.6) letters high and has `pad` (0.6) letters of room at
 * each end. `options`: `font`, `weight`, `pad`, `line`, as the names module takes them, and
 * `shape`: the node's shape when it is not a box ('ellipse', 'diamond', 'hexagon'...). A name
 * takes only a part of such a shape, so its box is larger.
 *
 * Give the same function to the layout and to the view, and the names fit their boxes:
 *
 *   const size = node => nameBox(node.data.label, 4);
 *   addSizes(layout, {size});                       // modules/sizes
 *   createView(scene, {graph, layout, nodeSize: size});
 */
export function nameBox(text, letters = 1, options = {}) {
  let pad = options.pad === undefined ? PAD : options.pad;
  let line = options.line === undefined ? LINE : options.line;
  let room = nameRoom(kindOf(options.shape, true));
  return [(textWidth(text, options) + 2 * pad) * letters / room[0], line * letters / room[1]];
}

/**
 * The room a name has in a node `width` by `height` of `kind` (KINDS of shapes.js):
 * {width, height, lift}, with `lift` how far above the node's middle the name stands
 */
export function roomFor(kind, width, height) {
  let room = nameRoom(kind);
  return {width: width * room[0], height: height * room[1], lift: height * room[2]};
}

/**
 * How `text` goes into a box `width` by `height`: letters as high as the box allows (`line`), and
 * lower when the name is too wide for it. Returns {letters, parts, advances, total}: `letters`
 * is the height of the letters in the box's units (0: nothing to draw), `parts` the glyphs,
 * `advances` their widths and `total` the name's width, in ems.
 */
export function fitText(text, width, height, measure, options = {}) {
  let pad = options.pad === undefined ? PAD : options.pad;
  let line = options.line === undefined ? LINE : options.line;
  let parts = graphemes(text);
  let advances = new Float32Array(parts.length);
  let total = 0;
  for (let i = 0; i < parts.length; ++i) {
    advances[i] = measure.advance(parts[i]);
    total += advances[i];
  }
  if (!(total > 0) || !(width > 0) || !(height > 0)) return {letters: 0, parts, advances, total};
  // A hair under the width a box of nameBox() gives, so rounding never makes a name too wide
  let letters = Math.min(height / line, width / (total + 2 * pad));
  return {letters, parts, advances, total};
}
