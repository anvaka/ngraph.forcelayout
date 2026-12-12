// The drawing's rules on a view: modules/view's style module with the demo's options (look.js),
// and the labels' options.
import {styleNodes} from 'ngraph.forcelayout.view';
import look, {hasNames, styleOptions} from './look.js';

// The view's options that Settings shows as values to change, as the code names them. `value` is
// the library's default (a changed value is lit and copied), `choices` the values of a select.
export const VIEW_OPTIONS = [
  {key: 'linkArrow', value: 'none', choices: ['none', 'to', 'from', 'both'], help: "Which end of a link has an arrow head: 'to' is where the link points."},
  {key: 'linkArrowSize', value: 9, help: 'The length of an arrow head in pixels.'},
];

/**
 * The value of each of VIEW_OPTIONS for this graph: what the visitor chose (`chosen`), else what
 * suits the graph. A graph whose data says its links have a direction gets arrow heads.
 */
export function viewSettings(graph, chosen) {
  let settings = {};
  VIEW_OPTIONS.forEach(option => { settings[option.key] = option.value; });
  if (isDirected(graph)) settings.linkArrow = 'to';
  return Object.assign(settings, chosen);
}

/**
 * Options for createView(): the graph, the layout and viewSettings(). The style module
 * (attachDrawing) sets colors and sizes.
 */
export function viewOptions(graph, layout, chosen) {
  return {options: Object.assign({graph, layout}, viewSettings(graph, chosen))};
}

/** Whether the graph's data says that a link points from its first node to its second */
export function isDirected(graph) {
  return !!(graph && graph.meta && graph.meta.directed);
}

/**
 * Options for the icons module, or null for a graph whose data has no icons: each node's
 * pictogram, in the ink that reads on the node's color. `plain(node)` says whether the node is
 * drawn with room for one (a box holds its name).
 */
export function iconOptions(graph, plain) {
  let icons = graph.meta && graph.meta.icons;
  if (!icons) return null;
  return {icon: node => (plain(node) && node.data && icons[node.data._icon]) || null, tint: 'auto'};
}

/** Options for the labels module: names only, the look's typography */
export function labelOptions(graph) {
  let meta = graph.meta || {};
  let options = Object.assign({}, look.labels);
  if (meta.importance) options.importance = meta.importance;
  // Ids are not names: a graph that has only ids gets no labels (the tooltip shows the id)
  if (!hasNames(graph)) options.text = () => '';
  return options;
}

/**
 * Colors, sizes and link alpha from the data, kept fitting what is on screen (styleNodes).
 * Returns {options, legend, colorOf(node), linkAlpha(), nodeMinSize(), setNodeSize(sizeOf, shapeOf),
 * dispose()}: `options` are the style module's, as the copied code can name them.
 */
export function attachDrawing(view, graph, {springLength} = {}) {
  let options = styleOptions(graph, springLength);
  let style = view.use(styleNodes, options);
  let sized = false;
  return {
    options,
    legend: style.legend(),
    colorOf: style.colorOf,
    linkAlpha: style.linkAlpha,
    nodeMinSize: style.nodeMinSize,
    /**
     * Sizes that an idea gives the nodes (`node => diameter`, or `node => [width, height]` for a
     * box, in layout units), drawn as they are:
     * no least size in pixels and no shrinking where nodes crowd, so that nodes that overlap are
     * seen to overlap. Without a function the sizes are the style module's again. `shapeOf`
     * (`node => name`, see the view's `nodeShape`) says what is drawn in that room; without it
     * a number is a disc and a pair is a box.
     */
    setNodeSize(sizeOf, shapeOf) {
      if (!sizeOf && !sized) return;
      sized = !!sizeOf;
      style.update(sized ? {minSize: 0, room: 0} : {minSize: look.nodeMinSize, room: look.nodeRoom});
      if (!sized) {
        view.setDrawing({nodeShape: null});
        return;
      }
      view.setDrawing({nodeSize: sizeOf, nodeShape: shapeOf || null});
      view.setNodeMinSize(0);
    },
    dispose() {
      if (style && style.dispose) style.dispose();
    }
  };
}
