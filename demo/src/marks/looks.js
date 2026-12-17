// The looks of the marks page. Each is a function of a node that makes the node's marks and
// returns its port, the shape its links end at. The page shows the code of each look from this
// file, between its region comments (so its lines are short).
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

//#region iconAndName
// The icon in a disc, the name under it
export function iconAndName(node) {
  let {icon, label} = node.data;
  let pictogram = picture(icon, {size: 5, tint: 'auto'});
  let disc = around(shape('disc'), pictogram, 1.6);
  let name = text(label, {size: 2.2});
  pin(name, disc, 'bottom', {gap: 0.7});
  return disc;
}
//#endregion

//#region iconBesideName
// The icon beside the name, both in a pill
export function iconBesideName(node) {
  let {icon, label} = node.data;
  let pictogram = picture(icon, {size: 3, tint: 'auto'});
  let name = text(label, {size: 2.2});
  let row = stack('right', [pictogram, name], {gap: 0.8});
  return around(shape('pill'), row, [1.6, 0.7]);
}
//#endregion

//#region twoLines
// Two lines in a box: the name, and a word about it
export const twoLines = about => node => {
  let {label} = node.data;
  let name = text(label, {size: 2.2, weight: 600});
  let more = text(about(node), {size: 1.6});
  let lines = stack('down', [name, more],
    {gap: 0.2, align: 'start'});
  return around(shape('box'), lines, [1.4, 0.9]);
};
//#endregion

//#region withBadge
// Any look, and a badge on the corner of its port
export const withBadge = (look, count) => node => {
  let port = look(node);
  let n = count(node);
  if (n > 0) {
    let number = text(n, {size: 1.5, weight: 700});
    let red = shape('disc', {color: 0xe5484dff});
    let badge = around(red, number, 0.3);
    pin(badge, port, 'top-right');
  }
  return port;
};
//#endregion

//#region boardCard
// A chess position on a card, its name under the board
export const boardCard = boardOf => node => {
  let board = picture(boardOf(node), {size: 14});
  let name = text(node.data.label, {size: 1.8});
  let card = stack('down', [board, name], {gap: 0.6});
  return around(shape('rect'), card, 0.7);
};
//#endregion
