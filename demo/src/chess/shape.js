// What the map is made of, for the page (main.js) and for the script that computes the layout
// ahead of time (bake.mjs): how large a board is, and the layout that makes room for the boards.

/** The field that counts the named lines that continue a line */
export const LINES = 'named lines after it';
/** A link is this long between two boards (layout units) */
export const SPRING = 10;
/** The strip under a board that holds its name, as a share of the board's side */
export const STRIP = 0.34;
// The side of a line that nothing continues, and how much every doubling of the lines after it adds
const SMALLEST = 9, GROWTH = 2.2;

/**
 * [width, height] of the node of an opening, in layout units: a board with a strip for its name
 * under it. A line that many others continue is a larger board: the Sicilian shows before its
 * sidelines do.
 */
export function sizeOf(node) {
  let side = SMALLEST + GROWTH * Math.log2(1 + (node.data[LINES] || 0));
  return [side, side * (1 + STRIP)];
}

/**
 * The layout of the map. `library` has what makes it: {createLayout (ngraph.forcelayout),
 * placeNodes (the pivot add-on), addSizes (the sizes add-on)}; the page and the script import
 * them in their own ways.
 */
export function createMapLayout(graph, library) {
  let layout = library.createLayout(graph, {springLength: SPRING, nbody: 'dualtree'});
  library.placeNodes(graph, layout);
  library.addSizes(layout, {size: sizeOf, margin: 1});
  return layout;
}
