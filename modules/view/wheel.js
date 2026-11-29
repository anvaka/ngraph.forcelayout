// What a scroll does to the camera: the `wheel` option of the camera (see camera.js).

export const WHEEL_MODES = ['zoom', 'pan', 'auto'];

// Events of one scroll gesture come less than this many ms apart
const SCROLL_GAP = 200;

/**
 * Whether a scroll pans (otherwise it zooms). 'zoom': never. 'pan': always. 'auto': browsers don't
 * say which device scrolled, but only a trackpad (or a tilting wheel, or Shift + wheel, which want
 * to pan too) scrolls sideways. A scroll gesture (events less than SCROLL_GAP apart) that moves
 * sideways pans from then on, also where it goes straight up or down; a mouse wheel zooms.
 * `scroll`: {pans, at}, the gesture going on, kept between calls. `time`: now, in ms.
 */
export function wheelPans(mode, w, scroll, time) {
  if (mode === 'pan') return true;
  if (mode !== 'auto') return false;
  if (time - scroll.at > SCROLL_GAP) scroll.pans = false;
  scroll.at = time;
  if (w.deltaX) scroll.pans = true;
  return scroll.pans;
}

/** Throws on a `wheel` option that isn't a mode */
export function checkWheel(mode) {
  if (WHEEL_MODES.indexOf(mode) < 0) {
    throw new Error('Unknown `wheel` of the camera: ' + mode + '. Expected `zoom`, `pan` or `auto`');
  }
}
