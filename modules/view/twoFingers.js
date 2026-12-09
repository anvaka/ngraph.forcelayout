// What two fingers on the view mean, one move at a time: how far they pan, zoom, turn and tilt it.
// It knows nothing about a camera, so it can be tried without a page (test/viewTwoFingers.js);
// camera.js gives the answers to the controls.
//
// Two fingers pinch and pan at once, from their first move. Where the view may turn, they also:
//
// - turn it, when they twist around their centre: after `rotateArc` pixels of arc, so that a
//   pinch does not turn the view by the little that fingers always twist;
// - tilt it, when both go up or down together: after TILT_START pixels each, when each moves
//   more up or down than sideways (TILT_STEEP times) and neither much more than the other. From
//   then on going up or down tilts by `tiltSpeed` degrees a pixel and nothing pans or zooms, and
//   the pan that the fingers made before they were known to tilt is taken back.
//
// A turn and a tilt do not shut each other out: fingers that tilt may twist, and fingers that
// twisted may go up together, in one touch. A tilt is looked for all the time, from where the
// fingers last did something else (a pinch, a twist, a move sideways).

/** Pixels each finger goes up or down, together, before the view tilts */
export const TILT_START = 10;
/** How many times farther a finger goes up or down than sideways when it tilts */
export const TILT_STEEP = 2;
// Pixels of a move that is no tilt (sideways, or the fingers going opposite ways) after which a
// tilt is looked for from the place the fingers are in now
const TILT_AGAIN = 16;

/**
 * Reads a touch of two fingers that are at (ax, ay) and (bx, by), in pixels. `options`:
 * {rotateArc: pixels of arc before a twist turns, tiltSpeed: degrees a pixel}.
 *
 * `move(ax, ay, bx, by, can)` takes where the fingers are now and returns what the view does:
 * {cx, cy (the fingers' centre), panX, panY (pixels), zoom (the share to zoom in by about the
 * centre: 1 - distance before / distance after), turn, tilt (radians)}. `can`: {turn, tilt}, what
 * the view allows. `turns()` and `tilts()` say what the fingers were found to do.
 */
export function createTwoFingers(options, ax, ay, bx, by) {
  let last = {ax, ay, bx, by};
  // where a tilt is looked for from, and the pan made since
  let from = {ax, ay, bx, by}, panned = {x: 0, y: 0};
  let turned = 0, turning = false, tilting = false;

  return {move, turns: () => turning, tilts: () => tilting};

  function move(nax, nay, nbx, nby, can) {
    let before = Math.hypot(last.bx - last.ax, last.by - last.ay), after = Math.hypot(nbx - nax, nby - nay);
    let twist = Math.atan2(nby - nay, nbx - nax) - Math.atan2(last.by - last.ay, last.bx - last.ax);
    if (twist > Math.PI) twist -= 2 * Math.PI;
    if (twist < -Math.PI) twist += 2 * Math.PI;
    turned += twist;
    if (!turning && can.turn && Math.abs(turned) * after / 2 > options.rotateArc) turning = true;

    let step = {cx: (nax + nbx) / 2, cy: (nay + nby) / 2, panX: 0, panY: 0, zoom: 0, turn: turning && can.turn ? twist : 0, tilt: 0};
    let dx = step.cx - (last.ax + last.bx) / 2, dy = step.cy - (last.ay + last.by) / 2;
    if (!tilting && can.tilt) {
      tilting = startsTilt(nax, nay, nbx, nby);
      if (tilting) {
        // what the fingers panned while they were not yet known to tilt
        step.panX = -panned.x;
        step.panY = -panned.y;
        dy = 0;
      }
    }
    if (tilting) {
      // fingers that go up tip the view over, as on a map
      step.tilt = -dy * options.tiltSpeed * Math.PI / 180;
    } else {
      step.panX = dx;
      step.panY = dy;
      panned.x += dx;
      panned.y += dy;
      if (before > 0 && after > 0) step.zoom = 1 - before / after;
    }
    last = {ax: nax, ay: nay, bx: nbx, by: nby};
    return step;
  }

  function startsTilt(nax, nay, nbx, nby) {
    let va = nay - from.ay, vb = nby - from.by, ha = Math.abs(nax - from.ax), hb = Math.abs(nbx - from.bx);
    let together = va * vb > 0, far = Math.max(Math.abs(va), Math.abs(vb)), near = Math.min(Math.abs(va), Math.abs(vb));
    if (together && near >= TILT_START && Math.abs(va) > TILT_STEEP * ha && Math.abs(vb) > TILT_STEEP * hb && far - near <= far / 2) return true;
    // The fingers do something else: a tilt may still begin, from here
    if (Math.max(ha, hb) > TILT_AGAIN || (!together && near > TILT_AGAIN / 2)) {
      from = {ax: nax, ay: nay, bx: nbx, by: nby};
      panned = {x: 0, y: 0};
    }
    return false;
  }
}
