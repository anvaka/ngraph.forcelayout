// The view's camera. It looks at a point of the scene (the pivot) from a distance, and it may be
// turned any way: about the screen's two axes, so that what is under the hand follows the hand
// from every side, and about its line of sight. A graph has no up, so the camera keeps none.
//
// For w-gl it is a camera controller (scene.setCameraController). It answers the calls of w-gl's
// map controls that the view and its modules make (pan, zoom about a point, redraw, the two
// glides), so they need not know which camera they drive. It listens to no input: camera.js
// drives it. It needs nothing of WebGL or of the page beyond what `scene` gives it, so it runs
// in tests (test/viewOrbit.js).
//
// It keeps the drawing in reach (limits.js) when the view tells it where the drawing is: a zoom
// stops where the drawing would get too small or the smallest node too large, and a pan stops
// where the drawing would leave what shows.

import {drawingOnScreen, zoomRoom, outOfReach, pullBack} from './limits.js';

const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
// How a glide fades: the speed at the release falls by e every GLIDE_TIME ms, and the glide
// starts at GLIDE_SHARE of it (what the per-frame steps of w-gl's glide add up to at 60 frames a
// second, here by the clock, so a faster screen glides as far)
const GLIDE_TIME = 342, GLIDE_SHARE = 0.6;
// ms an eased zoom takes
const ZOOM_TIME = 400;

/**
 * A camera for `scene` that starts where the scene's camera is. `env`: {now(),
 * requestAnimationFrame, cancelAnimationFrame} for tests, and `limits()`: what the camera keeps
 * in reach, {box, round, smallest, free} (see limits.js), or null when it may go anywhere.
 *
 * Angles are radians, and pixels are CSS pixels. Nothing here draws by itself, except the glides
 * and the eased zoom: call redraw() after a move.
 */
export function createOrbit(scene, env = {}) {
  let drawContext = scene.getDrawContext();
  let view = drawContext.view;
  let options = (scene.getOptions && scene.getOptions()) || {};
  let clock = {
    now: env.now || (() => performance.now()),
    raf: env.requestAnimationFrame || (fn => requestAnimationFrame(fn)),
    cancelRaf: env.cancelAnimationFrame || (handle => cancelAnimationFrame(handle))
  };
  let allowRotation = options.allowRotation === undefined ? true : !!options.allowRotation;
  let allowPinchRotation = options.allowPinchRotation === undefined ? allowRotation : !!options.allowPinchRotation;
  // As w-gl names them: the nearest and the farthest the camera goes from its pivot
  let nearest = Number.isFinite(options.minZoom) ? options.minZoom : 0;
  let farthest = Number.isFinite(options.maxZoom) ? options.maxZoom : Infinity;

  // The pivot (the view's own array: modules that place the camera write to it), how far the
  // camera is from it, and which way the camera's axes point in the scene (a unit quaternion:
  // its x is the screen's right, its y the screen's top, its z points at the viewer)
  let center = view.center;
  let r = within(Math.hypot(view.position[0] - center[0], view.position[1] - center[1], view.position[2] - center[2]) || 1);
  let q = unit(Array.from(view.orientation));
  let transform = {drawContext, updated: false};
  // Where on the canvas the point is that the camera turns about, in pixels from the middle
  // (where the pivot shows), as far away as the pivot
  let about = [0, 0];
  // What the user has panned (pixels) and turned (radians about the screen's axes) in all: the
  // glides watch how fast these grow
  let panned = [0, 0], turned = [0, 0];
  let zooming = 0;
  // What an eased zoom that is on its way still has to do: the share of the distance it will
  // leave (1: none is on its way)
  let left = 1;
  // What the camera keeps in reach, and where the last redraw left it: a move is measured
  // against that, so it takes the drawing no farther out than it was
  let reachOf = env.limits || (() => null);
  let last = null;

  let panAnimation = createGlide(() => panned, (dx, dy) => {
    panByAbsoluteOffset(dx, dy);
    redraw();
  }, 0.05, 0.5, clock);
  let rotateAnimation = createGlide(() => turned, (aboutRight, aboutUp) => {
    turn(aboutRight, aboutUp, 0);
    redraw();
  }, 0.001, 0.002, clock);

  let api = {
    dispose,
    setViewBox,
    redraw,
    panByAbsoluteOffset,
    turn,
    turnAbout,
    rollAt,
    rotateByAngle,
    zoomCenterByScaleFactor,
    zoomToClientCoordinates,
    getOrientation: () => q.slice(),
    setOrientation,
    getDistance: () => r,
    setPivotDistance,
    sightToPlane,
    allowRotation,
    allowPinchRotation,
    panAnimation,
    rotateAnimation
  };
  return api;

  function dispose() {
    panAnimation.cancel();
    rotateAnimation.cancel();
    if (zooming) clock.cancelRaf(zooming);
    zooming = 0;
    left = 1;
    last = null;
  }

  /** Straight above the point of the plane z = 0 that the scene's camera is over, as far as it is */
  function setViewBox() {
    let p = view.position;
    center[0] = p[0];
    center[1] = p[1];
    center[2] = 0;
    r = within(Math.abs(p[2]) || 1);
    q = [0, 0, 0, 1];
    redraw();
    return api;
  }

  /** Puts the scene's camera where this one is, and draws */
  function redraw() {
    keepInReach();
    let back = rotate(q, Z), p = view.position, o = view.orientation;
    for (let i = 0; i < 3; ++i) p[i] = center[i] + r * back[i];
    for (let i = 0; i < 4; ++i) o[i] = q[i];
    view.update();
    transform.updated = false;
    scene.fire('transform', transform);
    if (transform.updated) {
      redraw();
      return;
    }
    scene.getRoot().scheduleMVPUpdate();
    scene.renderFrame();
  }

  // Units of the scene that a pixel covers at the pivot's distance
  function unitsPerPixel() {
    return 2 * r * Math.tan(drawContext.fov / 2) / (drawContext.height / drawContext.pixelRatio);
  }

  /** Moves the picture by (dx, dy) pixels: what is as far away as the pivot follows exactly */
  function panByAbsoluteOffset(dx, dy) {
    let k = unitsPerPixel(), right = rotate(q, X), up = rotate(q, Y);
    for (let i = 0; i < 3; ++i) center[i] += (dy * up[i] - dx * right[i]) * k;
    panned[0] += dx;
    panned[1] += dy;
  }

  /**
   * Turns the camera about its own axes: its right-hand side, its top and its line of sight
   * (which rolls the picture clockwise). It turns about the pivot, or about the point that
   * turnAbout() named.
   */
  function turn(aboutRight, aboutUp, aboutSight) {
    spin(about, aboutRight, aboutUp, aboutSight);
    turned[0] += aboutRight;
    turned[1] += aboutUp;
  }

  /**
   * From now on turn() is about what shows under the client point, as far away as the pivot:
   * that point of the scene stays where it shows. Without a point: about the pivot, in the
   * middle of the canvas.
   */
  function turnAbout(clientX, clientY) {
    about = clientX === undefined ? [0, 0] : pixelsFromMiddle(clientX, clientY);
  }

  /** Rolls the picture clockwise by `angle` about the point under (clientX, clientY), which stays under it */
  function rollAt(clientX, clientY, angle) {
    spin(pixelsFromMiddle(clientX, clientY), 0, 0, angle);
  }

  // Turns the camera about the point of the scene that shows `at` pixels from the middle of the
  // canvas, as far away as the pivot. The pivot goes round that point with the camera
  function spin(at, aboutRight, aboutUp, aboutSight) {
    let fixed = offsetOf(at);
    if (aboutRight) q = multiply(q, axisAngle(X, aboutRight));
    if (aboutUp) q = multiply(q, axisAngle(Y, aboutUp));
    if (aboutSight) q = multiply(q, axisAngle(Z, aboutSight));
    q = unit(q);
    let now = offsetOf(at);
    for (let i = 0; i < 3; ++i) center[i] += fixed[i] - now[i];
  }

  /**
   * As the map controls turn, for those who place the camera by angles: `turnChange` about the
   * scene's z axis, `tiltChange` away from straight above.
   */
  function rotateByAngle(turnChange, tiltChange) {
    if (turnChange) q = multiply(axisAngle(Z, turnChange), q);
    if (tiltChange) q = multiply(q, axisAngle(X, tiltChange));
    q = unit(q);
  }

  // A move takes the drawing no farther out of reach than it was: what it went too far along the
  // screen's axes is taken back
  function keepInReach() {
    let reach = reachOf();
    let before = last;
    last = {center: Array.from(center), r, q: q.slice()};
    if (!reach || !before) return;
    let now = drawingOnScreen(placed(center, r, q), reach);
    let then = drawingOnScreen(placed(before.center, before.r, before.q), reach);
    if (!now || !then) return;
    let back = pullBack(outOfReach(now, reach.free), outOfReach(then, reach.free));
    if (!back[0] && !back[1]) return;
    // Pixels of the canvas in the scene, as far away as the drawing's middle: it moves back by
    // exactly that much
    let k = 2 * now.depth * Math.tan(drawContext.fov / 2) / (drawContext.height / drawContext.pixelRatio);
    let right = rotate(q, X), up = rotate(q, Y);
    for (let i = 0; i < 3; ++i) center[i] += (back[0] * right[i] - back[1] * up[i]) * k;
    last.center = Array.from(center);
  }

  // The share of its distance `ratio` the camera may go to, as near or as far as the limits let
  // it from where it is
  function reachable(ratio) {
    let reach = reachOf();
    let shown = reach && drawingOnScreen(placed(center, r, q), reach);
    if (!shown) return ratio;
    let room = zoomRoom(shown, reach.free);
    return Math.max(1 / room.closer, Math.min(room.farther, ratio));
  }

  // A camera at `c`, `distance` from it, turned by the quaternion `way`, as limits.js takes it
  function placed(c, distance, way) {
    return {
      center: c, r: distance, right: rotate(way, X), up: rotate(way, Y), back: rotate(way, Z),
      width: drawContext.width / drawContext.pixelRatio, height: drawContext.height / drawContext.pixelRatio,
      fov: drawContext.fov
    };
  }

  // Zooms in by `scaleFactor` (the distance to the pivot becomes 1 - scaleFactor of itself) and
  // moves the pivot that share of `toward` (in the scene), so the point `toward` away stays put
  function zoomBy(scaleFactor, toward) {
    let next = within(r * reachable(1 - scaleFactor));
    if (next === r) return;
    let share = 1 - next / r;
    r = next;
    if (toward) for (let i = 0; i < 3; ++i) center[i] += toward[i] * share;
  }

  /** As the map controls zoom: (dx, dy) is where the fixed point is from the pivot, in the scene */
  function zoomCenterByScaleFactor(scaleFactor, dx, dy) {
    zoomBy(scaleFactor, dx || dy ? [dx, dy, 0] : null);
  }

  /**
   * Zooms in by `scaleFactor` (0.5 halves the distance, -1 doubles it) about what is under the
   * client point, as far away as the pivot. With `shouldAnimate` it eases there.
   */
  function zoomToClientCoordinates(clientX, clientY, scaleFactor, shouldAnimate) {
    let toward = offsetOf(pixelsFromMiddle(clientX, clientY));
    if (!shouldAnimate) {
      zoomBy(scaleFactor, toward);
      redraw();
      return;
    }
    // The point stays put while the zoom eases in steps, so it goes on through a pan or a turn
    let point = [center[0] + toward[0], center[1] + toward[1], center[2] + toward[2]];
    // Eased zooms add up: one that starts while another is on its way takes over what that one
    // still had to do, so two quick steps get as far as two slow ones
    let whole = within(r * reachable((1 - scaleFactor) * left)) / r;
    if (!(whole > 0)) return;
    if (zooming) clock.cancelRaf(zooming);
    zooming = 0;
    left = whole;
    if (whole === 1) return;
    let start = clock.now(), done = 0;
    let step = () => {
      let t = Math.min(1, (clock.now() - start) / ZOOM_TIME);
      let eased = 1 - Math.pow(1 - t, 3);
      zoomBy(1 - Math.pow(whole, eased - done), [point[0] - center[0], point[1] - center[1], point[2] - center[2]]);
      done = eased;
      left = t < 1 ? Math.pow(whole, 1 - eased) : 1;
      redraw();
      zooming = t < 1 ? clock.raf(step) : 0;
    };
    zooming = clock.raf(step);
  }

  // Where a client point is from the middle of the canvas, in pixels
  function pixelsFromMiddle(clientX, clientY) {
    let rect = drawContext.canvas.getBoundingClientRect();
    return [clientX - rect.left - rect.width / 2, clientY - rect.top - rect.height / 2];
  }

  // Where the point `at` pixels from the middle of the canvas is from the pivot, in the scene,
  // on the plane through the pivot that faces the camera
  function offsetOf(at) {
    let k = unitsPerPixel(), right = rotate(q, X), up = rotate(q, Y);
    return [0, 1, 2].map(i => (at[0] * right[i] - at[1] * up[i]) * k);
  }

  function setOrientation(orientation) {
    q = unit(Array.from(orientation));
  }

  /**
   * Moves the pivot along the line of sight to `distance` from the camera, which stays where it
   * is: the picture doesn't change, what the camera turns and zooms about does.
   */
  function setPivotDistance(distance) {
    if (!(distance > 0) || !Number.isFinite(distance)) return;
    let next = within(distance), back = rotate(q, Z);
    for (let i = 0; i < 3; ++i) center[i] += (r - next) * back[i];
    r = next;
  }

  /** How far along its line of sight the camera sees the plane z = 0; null when it looks away from it */
  function sightToPlane() {
    let back = rotate(q, Z);
    // (a line of sight that runs along the plane meets it nowhere, or all the way)
    if (Math.abs(back[2]) < 1e-9) return null;
    let distance = (center[2] + r * back[2]) / back[2];
    return distance > 0 && Number.isFinite(distance) ? distance : null;
  }

  function within(distance) {
    return Math.max(nearest, Math.min(farthest, distance));
  }
}

// A glide after a release, for something the user moves in steps (pixels panned, radians turned).
// `read()` gives the sums of the steps so far and `move(dx, dy)` makes one more. start() begins
// to watch how fast the sums grow; stop() lets go, and the glide carries on from that speed (per
// ms) when it is at least `least`, until less than `rest` is left to go. cancel() ends both.
function createGlide(read, move, least, rest, clock) {
  let watching = 0, gliding = 0;
  let last = [0, 0], at = 0, vx = 0, vy = 0;
  return {start, stop, cancel};

  function start() {
    cancel();
    let sums = read();
    last = [sums[0], sums[1]];
    at = clock.now();
    vx = vy = 0;
    watching = clock.raf(watch);
  }

  function watch() {
    let sums = read(), time = clock.now(), dt = Math.max(1, time - at);
    // a moving average: the last frames count most, and a hand that stopped has no speed left
    vx = 0.8 * (sums[0] - last[0]) / dt + 0.2 * vx;
    vy = 0.8 * (sums[1] - last[1]) / dt + 0.2 * vy;
    last = [sums[0], sums[1]];
    at = time;
    watching = clock.raf(watch);
  }

  function stop() {
    if (!watching) return;
    clock.cancelRaf(watching);
    watching = 0;
    if (Math.hypot(vx, vy) < least) return;
    vx *= GLIDE_SHARE;
    vy *= GLIDE_SHARE;
    at = clock.now();
    gliding = clock.raf(glide);
  }

  function glide() {
    let time = clock.now(), dt = Math.min(64, time - at);
    at = time;
    // how far a speed that fades by e every GLIDE_TIME gets in dt
    let fade = Math.exp(-dt / GLIDE_TIME), reach = GLIDE_TIME * (1 - fade);
    move(vx * reach, vy * reach);
    vx *= fade;
    vy *= fade;
    gliding = Math.hypot(vx, vy) * GLIDE_TIME > rest ? clock.raf(glide) : 0;
  }

  function cancel() {
    if (watching) clock.cancelRaf(watching);
    if (gliding) clock.cancelRaf(gliding);
    watching = gliding = 0;
  }
}

// Quaternions as [x, y, z, w]

function axisAngle(axis, angle) {
  let s = Math.sin(angle / 2);
  return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos(angle / 2)];
}

// The turn `b`, then the turn `a`
function multiply(a, b) {
  return [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]
  ];
}

function unit(a) {
  let length = Math.hypot(a[0], a[1], a[2], a[3]);
  return length > 0 ? [a[0] / length, a[1] / length, a[2] / length, a[3] / length] : [0, 0, 0, 1];
}

/** The vector `v` turned by the quaternion `a` */
export function rotate(a, v) {
  let x = a[0], y = a[1], z = a[2], w = a[3];
  // v + 2 w (a × v) + 2 a × (a × v)
  let cx = y * v[2] - z * v[1], cy = z * v[0] - x * v[2], cz = x * v[1] - y * v[0];
  return [
    v[0] + 2 * (w * cx + y * cz - z * cy),
    v[1] + 2 * (w * cy + z * cx - x * cz),
    v[2] + 2 * (w * cz + x * cy - y * cx)
  ];
}
