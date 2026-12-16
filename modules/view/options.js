// The options of createView() and setDrawing(), checked when they are given, so a name the view
// doesn't know or a value it can't use is an error that says what it takes, not a drawing that is
// silently wrong. A function is checked per node or link when the view calls it.
import {lengthOf, dashOf, pathOf, LINK_LOOK} from './links.js';
import {arrowCode} from './arrows.js';
import {SHAPES, ALIASES} from './shapes.js';

const isFunction = value => typeof value === 'function';
const isNumber = (value, low = 0, high = Infinity) => typeof value === 'number' && value >= low && value <= high && value < Infinity;
const isColor = value => value === null || isFunction(value) || (Number.isInteger(value) && value >= 0 && value <= 0xffffffff);
const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);
const passes = check => value => {
  try {
    check(value);
    return true;
  } catch (e) {
    return false;
  }
};

// Per option: whether a value is one it takes, and what it takes
const CHECKS = {
  graph: [isObject, 'an ngraph.graph'],
  layout: [isObject, 'an ngraph.forcelayout layout'],
  theme: [value => value === 'dark' || value === 'light', "'dark' or 'light'"],
  nodeColor: [isColor, '0xRRGGBBAA, or node => color'],
  linkColor: [isColor, '0xRRGGBBAA, or link => color'],
  linkWidth: [value => isFunction(value) || passes(v => lengthOf(v))(value), LINK_LOOK.linkWidth],
  linkArrowSize: [value => value === null || value === 0 || isFunction(value) || passes(v => lengthOf(v))(value), LINK_LOOK.linkArrowSize],
  linkDash: [value => isFunction(value) || passes(v => dashOf(v))(value), LINK_LOOK.linkDash],
  linkGap: [value => value === null || passes(v => lengthOf(v))(value), LINK_LOOK.linkGap],
  linkArrow: [value => isFunction(value) || passes(arrowCode)(value), "true, 'to', 'from', 'both', 'none' (false, null), or link => one of those"],
  linkEnd: [value => value === null || isFunction(value), "(link, side) => the name of an end of the node's marks, or null"],
  linkPath: [value => isFunction(value) || (!(value && value.through) && passes(v => pathOf(v))(value)), "null (straight), one or two points [along, across] that links run through, 'curve', 'elbow', or link => one of those or {through: [[x, y], ...]} (points of the scene the link runs through: a route)"],
  linkCorner: [value => value === null || passes(v => lengthOf(v))(value), "the radius of an elbow's corners: CSS pixels or {scene: n}"],
  nodeSize: [value => isFunction(value) || isNumber(value) || (Array.isArray(value) && value.length === 2 && value.every(v => isNumber(v))), 'a diameter, [width, height], or node => one of those'],
  nodeShape: [value => value === null || isFunction(value) || SHAPES.indexOf(value) >= 0 || Object.prototype.hasOwnProperty.call(ALIASES, value), `one of ${SHAPES.join(', ')}, null, or node => one of those`],
  nodeCorner: [value => isFunction(value) || isNumber(value, 0, 0.5), 'a share of the shorter side from 0 to 0.5, or node => that'],
  nodeLabel: [isFunction, 'node => text'],
  nodeMinSize: [value => isNumber(value), 'CSS pixels, 0 or more'],
  nodeRoom: [value => isNumber(value), 'a share, 0 (off) or more'],
  blend: [value => value === 'normal' || value === 'add', "'normal' or 'add'"],
  fog: [value => isNumber(value, 0, 1), 'a share of alpha from 0 to 1'],
  styles: [isObject, 'an object of styles (see STYLES in index.js)'],
  camera: [isObject, 'camera options (see camera.js)'],
  input: [value => value === false || isObject(value), 'input options (see input.js), or false'],
  reach: [isObject, '{mouse, pen, touch, touchMax} in pixels'],
  occlusion: [value => typeof value === 'boolean' || isFunction(value), 'true, false, or (x, y) => boolean']
};

/** What createView() takes */
export const VIEW_OPTIONS = Object.keys(CHECKS);

/** What setDrawing() takes */
export const DRAWING_OPTIONS = ['nodeSize', 'nodeShape', 'nodeCorner', 'linkWidth', 'linkArrow', 'linkArrowSize', 'linkDash', 'linkGap', 'linkEnd', 'linkPath', 'linkCorner', 'nodeRoom', 'fog', 'blend'];

/** Throws when `options` has a name not in `names`, or a value its option doesn't take */
export function checkOptions(options, names, where) {
  if (!isObject(options)) throw new Error(`${where} takes its options as an object`);
  for (let name of Object.keys(options)) {
    if (names.indexOf(name) < 0) throw new Error(`${where} has no option ${name}. Its options: ${names.join(', ')}`);
    let value = options[name];
    if (value === undefined) continue;
    let [takes, what] = CHECKS[name];
    if (!takes(value)) throw new Error(`${where}: ${name} is ${what}, not ${show(value)}`);
  }
}

function show(value) {
  if (isFunction(value)) return 'a function';
  if (typeof value === 'string') return `'${value}'`;
  try {
    return JSON.stringify(value);
  } catch (e) {
    return String(value);
  }
}
