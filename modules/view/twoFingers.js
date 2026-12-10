// What two fingers on the view mean, one move at a time: how far they pan, zoom and twist it.
// It knows nothing about a camera, so it can be tried without a page (test/viewTwoFingers.js);
// camera.js gives the answers to the camera.
//
// Two fingers pan from their first move. They also zoom and twist, each once it is clear that
// they mean to, so that fingers that only carry the view along don't change its size or roll it
// by the little that fingers always spread and twist:
//
// - they zoom once the distance between them has changed by ZOOM_START (a share of it);
// - they twist the view around their centre once they have turned `rotateArc` pixels of arc,
//   where the view may turn.
//
// What the fingers did before that is left out, so nothing jumps when a zoom or a twist begins.
// The three don't shut each other out: one touch may pan, zoom and twist.

/** How much the distance between the fingers changes, as a power of two, before they zoom */
export const ZOOM_START = 0.1;

/**
 * Reads a touch of two fingers that are at (ax, ay) and (bx, by), in pixels. `options`:
 * {rotateArc: pixels of arc before a twist turns the view}.
 *
 * `move(ax, ay, bx, by, canTurn)` takes where the fingers are now and returns what the view
 * does: {cx, cy (the fingers' centre), panX, panY (pixels), zoom (the share to zoom in by about
 * the centre: 1 - distance before / distance after), turn (radians, clockwise)}. `canTurn`:
 * whether the view may turn. `zooms()` and `turns()` say what the fingers were found to do.
 */
export function createTwoFingers(options, ax, ay, bx, by) {
  let last = {ax, ay, bx, by};
  let apart = Math.hypot(bx - ax, by - ay);
  let turned = 0, turning = false, zooming = false;

  return {move, zooms: () => zooming, turns: () => turning};

  function move(nax, nay, nbx, nby, canTurn) {
    let before = Math.hypot(last.bx - last.ax, last.by - last.ay), after = Math.hypot(nbx - nax, nby - nay);
    let twist = Math.atan2(nby - nay, nbx - nax) - Math.atan2(last.by - last.ay, last.bx - last.ax);
    if (twist > Math.PI) twist -= 2 * Math.PI;
    if (twist < -Math.PI) twist += 2 * Math.PI;
    turned += twist;
    let began = turning;
    if (!turning && canTurn && Math.abs(turned) * after / 2 > options.rotateArc) turning = true;
    let grew = zooming;
    if (!zooming && apart > 0 && after > 0 && Math.abs(Math.log2(after / apart)) >= ZOOM_START) zooming = true;

    let step = {
      cx: (nax + nbx) / 2, cy: (nay + nby) / 2,
      panX: (nax + nbx - last.ax - last.bx) / 2, panY: (nay + nby - last.ay - last.by) / 2,
      zoom: grew && before > 0 && after > 0 ? 1 - before / after : 0,
      turn: began && canTurn ? twist : 0
    };
    last = {ax: nax, ay: nay, bx: nbx, by: nby};
    return step;
  }
}
