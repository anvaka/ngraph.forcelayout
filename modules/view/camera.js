// The camera as an input handler: pointers nobody else claimed pan, zoom and turn it, and so do
// the wheel and keys. The camera itself is orbit.js, put in place of the scene's own controls
// (and of their mouse, touch and keyboard listeners); this handler drives it.
//
// A drawing with depth is an object in the hand: a drag on the background turns it, about the
// screen's axes, so what is under the pointer follows it. Two fingers pan and pinch, and twist
// it about their centre; the right button, Alt and the middle button pan. A flat drawing is a
// map: a drag pans, and it doesn't turn under the user's hands (the fit module may still turn
// it to the screen's shape).
//
// What a gesture is about is found when it begins. A turn is about the middle of the nodes that
// show, so what is in view stays in view while the drawing turns, also when a panel covers a
// part of the canvas and the drawing is beside it. A pan or a pinch of a drawing with depth is
// about the nodes near the fingers: the camera's pivot goes to their depth (the camera itself
// stays where it is), so they follow the fingers exactly.
//
// A drawing that loses its depth (a 3D layout is replaced by a 2D one) is seen again as it was
// before the depth came: how it was turned in 3D would stay for good where the user can't turn
// the view.
//
// Motion that only eases (a double tap's zoom, the glide after a fling) is skipped when the user
// prefers reduced motion.
import {mapControls} from 'w-gl';
import {createOrbit} from './orbit.js';
import {wheelPans, checkWheel} from './wheel.js';
import {createTwoFingers} from './twoFingers.js';

const DEFAULTS = {
  // What a scroll does. 'zoom': every scroll zooms about the pointer, as on a map. 'pan': every
  // scroll pans, as in a drawing tool. 'auto': a mouse wheel zooms and a trackpad's two-finger
  // scroll (one that moves sideways) pans. A pinch and Cmd/Ctrl + wheel zoom in all three.
  wheel: 'zoom',
  // Turning a 3D view (where the scene allows rotation): a drag, a two-finger twist, Q E R F.
  // 'always': a 2D view turns too, by a right or Alt drag and a twist. false: never.
  rotate: true,
  doubleTapZoom: true,
  twoFingerTapZoom: true,
  inertia: true,
  keys: true,
  // Keep the drawing in reach (limits.js): no zoom out past half the size at which it fills
  // what shows, no zoom in past the smallest node filling it, no pan that leaves it out of view.
  // false: the camera goes anywhere
  limits: true,
  // Degrees the view turns for each pixel of a drag. In pixels of the page, so a phone's dense
  // screen turns as fast as any other: half a turn takes 450 pixels
  rotateSpeed: 0.4,
  // Pixels of arc two fingers twist before the view rolls, so a pinch doesn't roll it by the
  // little that fingers always twist
  rotateArc: 25
};

const KEYS = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  Equal: 'in', NumpadAdd: 'in', '+': 'in', '=': 'in',
  Minus: 'out', NumpadSubtract: 'out', '-': 'out', '_': 'out',
  KeyQ: 'turnRight', KeyE: 'turnLeft',
  KeyR: 'tiltUp', KeyF: 'tiltDown'
};
const ROTATING = {turnRight: true, turnLeft: true, tiltUp: true, tiltDown: true};
// Radians a held key adds to the turn each frame: it settles at ten times that, a degree a frame
const KEY_TURN = Math.PI / 1800;
// ms without a scroll after which the next one starts a new gesture
const SCROLL_GAP = 200;

/**
 * Takes over camera input of `scene`. Returns {handler, stop, dispose, getOptions, setOptions,
 * depthChanged, controls}: add `handler` to the input, `stop()` stops the inertia,
 * `setOptions(change)` changes options while the camera runs, `depthChanged()` is for the view
 * to call when its layout changes, `controls` is the camera (orbit.js), and `dispose()` gives the
 * scene back its own controls.
 * `env`: {is3D() (whether the drawing has depth; default true), depthAt(clientX, clientY) (how
 * far from the camera the nodes near that point are, or null), shownAt() (the middle of the
 * nodes that show: {clientX, clientY, depth}, or null), limits() (what to keep in reach, see
 * limits.js, or null), now(), reducedMotion(), requestAnimationFrame, cancelAnimationFrame}, for
 * the view and for tests.
 */
export function createCamera(scene, options = {}, env = {}) {
  let settings = checked({...DEFAULTS, ...options});
  let raf = env.requestAnimationFrame || (fn => requestAnimationFrame(fn));
  let cancelRaf = env.cancelAnimationFrame || (handle => cancelAnimationFrame(handle));
  let now = env.now || (() => performance.now());
  let reach = env.limits || (() => null);
  scene.setCameraController(() => createOrbit(scene, {
    now, requestAnimationFrame: raf, cancelAnimationFrame: cancelRaf,
    limits: () => settings.limits ? reach() : null
  }));
  let controls = scene.getCameraController();

  let is3D = env.is3D || (() => true);
  let depthAt = env.depthAt || (() => null);
  let shownAt = env.shownAt || (() => null);
  let reducedMotion = env.reducedMotion || (() => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // The user turns the view: a 3D one (or any, with rotate: 'always')
  let canRotate = () => !!(settings.rotate && controls.allowRotation && (settings.rotate === 'always' || is3D()));
  let canTwist = () => canRotate() && !!controls.allowPinchRotation;
  // Whether the drawing has depth now, and how the camera was turned the last time it had none
  let deep = is3D();
  let flat = controls.getOrientation();

  // Pointers this camera owns, in the order they went down: id -> {p, x, y} (client coordinates
  // the last time the camera moved for them)
  let owned = new Map();
  let mode = null;      // one pointer: 'pan' or 'rotate'
  let pinch = null;     // two or more: what the fingers do
  let pinched = false;  // a pinch happened since the first pointer went down: no inertia after it
  let gliding = false;  // the pan or rotation records its speed, to glide on after the release
  let scroll = {pans: false, at: -Infinity}; // the scroll gesture going on: whether it pans
  let scrolled = -Infinity; // when the wheel last turned

  let held = new Map(); // key code -> action
  let keyFrame = 0;
  let motion = {x: 0, y: 0, turn: 0, tilt: 0, zoom: 0};

  let handler = {
    name: 'camera',
    priority: Infinity,
    press: p => p.button >= 0 && p.button <= 2,
    down(p) {
      owned.set(p.id, {p, x: p.clientX, y: p.clientY});
      if (owned.size >= 2) {
        pinched = true;
        stop();
        pinch = null;
      }
    },
    dragstart(p) {
      if (owned.size === 1) {
        // A drag turns a drawing with depth and pans a flat one; the right button or Alt does
        // the other, and the middle button pans
        let other = p.button === 2 || p.altKey;
        let rotate = canRotate() && p.button !== 1 && is3D() !== other;
        mode = rotate ? 'rotate' : 'pan';
        stop();
        if (rotate) aimAtMiddle();
        else aim(p.clientX, p.clientY);
        gliding = settings.inertia && !reducedMotion();
        if (gliding) (rotate ? controls.rotateAnimation : controls.panAnimation).start();
      }
    },
    drag: move,
    dragend: p => release(p, false),
    up: p => release(p, true),
    cancel: p => release(p, true),
    wheel,
    doubletap(e) {
      // Two quick Shift or Cmd taps add and toggle selection: they don't zoom
      if (!settings.doubleTapZoom || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return false;
      aim(e.clientX, e.clientY);
      controls.zoomToClientCoordinates(e.clientX, e.clientY, 0.5, !reducedMotion());
      return true;
    },
    twofingertap(e) {
      if (!settings.twoFingerTapZoom) return false;
      aim(e.clientX, e.clientY);
      controls.zoomToClientCoordinates(e.clientX, e.clientY, -1, !reducedMotion());
      return true;
    },
    key,
    keyup,
    blur: releaseKeys
  };

  return {
    handler,
    stop,
    dispose,
    depthChanged,
    controls,
    getOptions: () => ({...settings}),
    setOptions(change) {
      settings = checked({...settings, ...change});
      scroll.pans = false;
    }
  };

  function stop() {
    controls.panAnimation.cancel();
    controls.rotateAnimation.cancel();
  }

  // The drawing may have gained or lost its depth. With depth, how the flat view was turned is
  // kept; without it again, the camera turns back to that and looks at the drawing's plane, at
  // the point that is in the middle of the view.
  function depthChanged() {
    let has = is3D();
    if (has === deep) return;
    deep = has;
    if (deep) {
      flat = controls.getOrientation();
      return;
    }
    stop();
    controls.setOrientation(flat);
    let plane = controls.sightToPlane();
    if (plane) controls.setPivotDistance(plane);
    controls.redraw();
  }

  // A gesture begins at a point of the canvas: in a drawing with depth the pivot goes to the
  // depth of the nodes there. Nothing moves on the screen; what the camera turns and zooms
  // about does.
  function aim(clientX, clientY) {
    if (!is3D()) return;
    let depth = depthAt(clientX, clientY);
    if (depth > 0) controls.setPivotDistance(depth);
  }

  // A turn begins: it is about the middle of the nodes that show (the middle of the canvas when
  // none does)
  function aimAtMiddle() {
    let middle = shownAt();
    if (!middle) {
      controls.turnAbout();
      return;
    }
    if (is3D() && middle.depth > 0) controls.setPivotDistance(middle.depth);
    controls.turnAbout(middle.clientX, middle.clientY);
  }

  function move() {
    if (owned.size === 1) {
      let only = owned.values().next().value;
      let dx = only.p.clientX - only.x, dy = only.p.clientY - only.y;
      only.x = only.p.clientX;
      only.y = only.p.clientY;
      if (!dx && !dy) return;
      if (mode === 'rotate') {
        // What is under the pointer goes the way the pointer goes
        let speed = settings.rotateSpeed * Math.PI / 180;
        controls.turn(-dy * speed, -dx * speed, 0);
      } else {
        controls.panByAbsoluteOffset(dx, dy);
      }
      controls.redraw();
      return;
    }
    let iterator = owned.values();
    let a = iterator.next().value, b = iterator.next().value;
    // Two fingers pinch and pan, and where the view turns they twist it (twoFingers.js)
    if (!pinch) {
      pinch = createTwoFingers(settings, a.x, a.y, b.x, b.y);
      aim((a.x + b.x) / 2, (a.y + b.y) / 2);
    }
    let step = pinch.move(a.p.clientX, a.p.clientY, b.p.clientX, b.p.clientY, canTwist());
    if (step.panX || step.panY) controls.panByAbsoluteOffset(step.panX, step.panY);
    // About the fingers' centre: what is between them stays between them
    if (step.turn) controls.rollAt(step.cx, step.cy, step.turn);
    controls.redraw();
    // The distance between the fingers scales the view exactly
    if (step.zoom) controls.zoomToClientCoordinates(step.cx, step.cy, step.zoom);
    owned.forEach(state => {
      state.x = state.p.clientX;
      state.y = state.p.clientY;
    });
  }

  function release(p, abrupt) {
    if (!owned.delete(p.id)) return;
    pinch = null;
    if (owned.size) return;
    if (mode && gliding && !abrupt && !pinched) {
      (mode === 'rotate' ? controls.rotateAnimation : controls.panAnimation).stop();
    } else {
      stop();
    }
    mode = null;
    pinched = false;
    gliding = false;
  }

  function wheel(w) {
    stop();
    let time = now();
    if (time - scrolled > SCROLL_GAP) aim(w.clientX, w.clientY);
    scrolled = time;
    if (!w.ctrlKey && !w.metaKey && scrollPans(w)) {
      controls.panByAbsoluteOffset(-w.deltaX, -w.deltaY);
      controls.redraw();
      return true;
    }
    // Ctrl + wheel is a trackpad pinch in Chrome, Firefox and Safari: small deltas, finer steps
    let change = w.deltaY * (w.ctrlKey ? 0.01 : 0.002);
    change = Math.max(-0.5, Math.min(0.5, change));
    if (change) controls.zoomToClientCoordinates(w.clientX, w.clientY, 1 - Math.exp(change));
    return true;
  }

  function scrollPans(w) {
    return wheelPans(settings.wheel, w, scroll, now());
  }

  function key(e) {
    if (!settings.keys || e.ctrlKey || e.metaKey || e.altKey) return false;
    let action = KEYS[e.code] || KEYS[e.key];
    if (!action || (ROTATING[action] && !canRotate())) return false;
    if (!held.size && !keyFrame) aimAtMiddle();
    held.set(e.code || e.key, action);
    startKeys();
    return true;
  }

  function keyup(e) {
    // macOS drops other keys' keyup while Cmd is down
    if (e.key === 'Meta') held.clear();
    else held.delete(e.code || e.key);
  }

  function releaseKeys() {
    held.clear();
  }

  // Held keys move the camera with the same easing as w-gl's keyboard controls
  function startKeys() {
    if (!keyFrame) keyFrame = raf(keyStep);
  }

  function keyStep() {
    keyFrame = 0;
    let wants = {left: 0, right: 0, up: 0, down: 0, in: 0, out: 0, turnLeft: 0, turnRight: 0, tiltUp: 0, tiltDown: 0};
    held.forEach(action => { wants[action] = 1; });
    motion.x = settle(motion.x * 0.9 + wants.left - wants.right, 0.5);
    motion.y = settle(motion.y * 0.9 + wants.up - wants.down, 0.5);
    // As a drag to the right and a drag down turn the view
    motion.turn = settle(motion.turn * 0.9 + (wants.turnLeft - wants.turnRight) * KEY_TURN, KEY_TURN / 2);
    motion.tilt = settle(motion.tilt * 0.9 + (wants.tiltUp - wants.tiltDown) * KEY_TURN, KEY_TURN / 2);
    motion.zoom = settle(motion.zoom * 0.7 + wants.in - wants.out, 0.5);
    let moved = false;
    if (motion.x || motion.y) {
      controls.panByAbsoluteOffset(motion.x, motion.y);
      moved = true;
    }
    if (motion.turn || motion.tilt) {
      controls.turn(-motion.tilt, -motion.turn, 0);
      moved = true;
    }
    if (motion.zoom) {
      controls.zoomCenterByScaleFactor(Math.sign(motion.zoom) * 0.025, 0, 0);
      moved = true;
    }
    if (moved) {
      controls.redraw();
      startKeys();
    }
  }

  function dispose() {
    stop();
    if (keyFrame) cancelRaf(keyFrame);
    keyFrame = 0;
    owned.clear();
    held.clear();
    giveBack(scene);
  }
}

// The scene gets map controls of its own again, with the camera where it is (straight above:
// map controls start at distance 1 from the centre, and setViewBox() takes the distance from
// the camera's position instead)
function giveBack(scene) {
  let view = scene.getDrawContext().view;
  let position = [view.position[0], view.position[1], view.position[2]];
  scene.setCameraController(() => mapControls(scene));
  let controls = scene.getCameraController();
  view.position[0] = position[0];
  view.position[1] = position[1];
  view.position[2] = position[2];
  controls.setViewBox();
}

function settle(value, threshold) {
  return Math.abs(value) < threshold ? 0 : value;
}

function checked(settings) {
  checkWheel(settings.wheel);
  return settings;
}
