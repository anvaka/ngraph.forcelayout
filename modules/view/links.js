// How each link is drawn: its width, its dashes and the length of its heads. Each is one value
// for every link, or `link => value`, as linkColor is. A length is a number of CSS pixels (it
// keeps its size on the screen at any zoom), or `{scene: n}`, scene units (it grows and shrinks
// with the nodes: the width of a lane on a map, of a pass between two players).
//
// The GPU gets four numbers per link, `look`: width, head length, dash on, dash off. Pixels are
// positive and scene units negative; a head of 0 takes the default (HEAD_SIZE, or 4 widths), a
// dash of 0 is a solid line. When no option is a function the four are one constant for all
// links and no buffer is made.

/** The default length of a head in CSS pixels, when it is not under 4 widths */
export const HEAD_SIZE = 9;

/** The options this file reads, with what each takes, for errors */
export const LINK_LOOK = {
  linkWidth: 'a width: CSS pixels, {scene: n}, or link => one of those',
  linkArrowSize: 'the length of a head: CSS pixels, {scene: n}, or link => one of those',
  linkDash: '[on, off] in CSS pixels, {scene: [on, off]}, null (solid), or link => one of those',
  linkGap: 'room between a link and its node: CSS pixels, or {scene: n}'
};

/**
 * A length as the GPU takes it: CSS pixels as they are, scene units negative. `what` names the
 * value in an error.
 */
export function lengthOf(value, what) {
  if (typeof value === 'number' && value >= 0 && value < Infinity) return value;
  if (value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 1) {
    let scene = value.scene;
    if (typeof scene === 'number' && scene >= 0 && scene < Infinity) return -scene;
  }
  throw new Error(`${what} is a number of CSS pixels or {scene: n}, n scene units, not ${show(value)}`);
}

/** [on, off] of a dash as the GPU takes them, [0, 0] for a solid line */
export function dashOf(value, what) {
  if (value === null || value === undefined || value === false) return [0, 0];
  let scene = value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 1 && Array.isArray(value.scene);
  let pair = scene ? value.scene : value;
  if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(v => typeof v === 'number' && v >= 0 && v < Infinity) || !(pair[0] > 0)) {
    throw new Error(`${what} is [on, off] in CSS pixels or {scene: [on, off]}, on above 0, or null for a solid line, not ${show(value)}`);
  }
  return scene ? [-pair[0], -pair[1]] : [pair[0], pair[1]];
}

/**
 * The look of every link from the settings: {constant, of(link, out, at)}. `constant` is the
 * four numbers when they are the same for every link (then `of` is null); `of` writes a link's
 * four numbers into `out` at `at`. Values are checked here (a constant) or per link (a function).
 */
export function linkLook(settings) {
  let width = settings.linkWidth === undefined ? 1 : settings.linkWidth;
  let head = settings.linkArrowSize;
  let dash = settings.linkDash;
  let fixed = [width, head, dash].every(value => typeof value !== 'function');
  let headOf = value => (value === undefined || value === null || value === 0 ? 0 : lengthOf(value, 'linkArrowSize'));
  if (fixed) {
    let [on, off] = dashOf(dash, 'linkDash');
    return {constant: new Float32Array([lengthOf(width, 'linkWidth'), headOf(head), on, off]), of: null};
  }
  let at = (value, link) => (typeof value === 'function' ? value(link) : value);
  return {
    constant: null,
    of(link, out, i) {
      out[i] = lengthOf(at(width, link), `linkWidth of link ${link.fromId} → ${link.toId}`);
      let size = at(head, link);
      out[i + 1] = size === undefined || size === null || size === 0 ? 0 : lengthOf(size, `linkArrowSize of link ${link.fromId} → ${link.toId}`);
      let [on, off] = dashOf(at(dash, link), `linkDash of link ${link.fromId} → ${link.toId}`);
      out[i + 2] = on;
      out[i + 3] = off;
    }
  };
}

/** The gap between links and their nodes as the GPU takes it (0: none) */
export function gapOf(value) {
  return value === undefined || value === null ? 0 : lengthOf(value, 'linkGap');
}

/**
 * Pixels of a length as linkLook() wrote it, where a scene unit is `scale` pixels and a CSS pixel
 * `ratio` of them
 */
export function pixelsOf(length, scale, ratio = 1) {
  return length < 0 ? -length * scale : length * ratio;
}

/** A head's length in pixels from its look: its own, or the default for a line `width` pixels wide */
export function headPixels(head, width, scale, ratio = 1) {
  return head ? pixelsOf(head, scale, ratio) : Math.max(HEAD_SIZE * ratio, 4 * width);
}

/** The same for the shaders, which have `pixelRatio` (device pixels per CSS pixel) */
export const LINK_LENGTHS = `
  uniform float pixelRatio;
  // Device pixels of a length as linkLook() writes it, where a scene unit is \`scale\` of them
  float pixelsOf(float length, float scale) {
    return length < 0.0 ? -length * scale : length * pixelRatio;
  }
`;

function show(value) {
  if (typeof value === 'function') return 'a function';
  try {
    return JSON.stringify(value);
  } catch (e) {
    return String(value);
  }
}
