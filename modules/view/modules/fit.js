// fit: keeps the whole layout in view while it moves, inside the part of the canvas the user
// sees (out from under a panel), until the user moves the camera. fit() brings it back.
//
//   const fit = view.use(fitLayout);
//   fit.on(following => button.hidden = following);
//   button.onclick = () => fit.fit();       // or the 0 key on the canvas
//
// - The camera moves with the layout: when the drawing grows it backs off in the same frame
//   (nothing is cut off); when it shrinks it eases in (it snaps when the user prefers reduced
//   motion).
// - While a node is dragged (or lifted, held, moved by keys) the camera holds still: the drawing
//   doesn't shrink under the hand that moves it. It catches up when the node is let go, unless
//   the layout had settled before: then the visitor arranges the drawing by hand, and the fit
//   stops following, as after a pan.
// - Any other camera move stops following: a pan, the wheel, a pinch, keys, a double tap, or
//   reveal() for search and keyboard focus. The module remembers where it left the camera, and
//   a camera that is somewhere else was moved by someone else.
// - It changes only where the camera looks and how far it is, never its angles, so a 3D layout
//   keeps the tilt it has. It measures the projected corners of the layout's box, so perspective
//   is accounted for.
// - A 3D layout that is seen from straight above gets `tilt` once, so its depth shows, whether
//   the fit follows it or not. (The camera turns back by itself when the drawing is flat again.)
// - A new layout is a new drawing: while following, it is fitted at once.
// - With `leastScale` it moves no farther out than that: a drawing that would show smaller (three
//   tables side by side on a phone, too small to read) is framed at its middle at that zoom, and
//   the rest is a pan away. With `focus` it is framed at that node instead (the package a tree of
//   dependencies grows from, the paper whose citations these are), as near the middle as the
//   drawing's edges allow: no screen past them is empty.
// - It frames the bulk of the nodes: a few far pieces don't shrink the rest to a dot (`bulk`).
// - With labels on, it leaves room for them beside the outermost nodes (`labelRoom`).
// - What shows of the canvas changes (a panel opens or closes): it refits into the new free area,
//   except when that only grew a little and the drawing wouldn't get bigger in it (a line of a
//   phone's panel folding away): moving it a few pixels would only place every label again.
// - In 2D, once the layout settles, it turns the view so the drawing's long side runs along the
//   long side of what shows (`orient`), when that shows it clearly larger: a wide drawing on a
//   tall phone screen stands up. Force layouts have no up, so turning the view loses nothing.
//   Not while the visitor points at a node (hovered, focused, dragged or selected): the drawing
//   doesn't turn under them. And not while nodes are boxes (the view's `nodeSize` gives [width,
//   height]): boxes lie along the layout's axes and their names read level, so the view stays
//   level, and a turn this module made before the boxes came is taken back. (The sizes module's
//   turn() turns such a layout itself, and its boxes stay level.)
// - Boxes are wide: the frame leaves room for half the widest and half the highest of them.
// - zoomTo(node) glides to one node. To a node nearby the glide is straight; to one that is
//   screens away the camera moves out until both places show, goes across and comes in
//   (flight.js), and takes up to three times as long. The glide ends where it is as soon as the
//   user moves the camera. Boxes seen straight on keep the frame full of the drawing: a node at
//   its edge shows nearer the frame's edge than its middle.

import {HOVERED, SELECTED, DRAGGED, FOCUSED} from '../flags.js';
import {createFlight} from '../flight.js';

// Pixels the middle of the free area may move, as it grows, before the drawing follows it
const SMALL_SHIFT = 32;
// A glide to a node (zoomTo) takes the time it was given when its way is no longer than STEP (a
// pan of a screen and a half, or a zoom of 8 times: see flight.js), and longer in proportion
// when the way is longer, up to FAR times: what is far away is not reached in a blink
const STEP = 1.5, FAR = 3;

const DEFAULTS = {
  // pixels between the drawing and the edges of what shows
  padding: 24,
  // more pixels at the sides and at the top and bottom while labels are on
  labelRoom: {x: 60, y: 12},
  // closest zoom, in pixels per layout unit, so a graph of a few nodes isn't blown up
  maxScale: 12,
  // farthest zoom, in pixels per layout unit, or a function that gives it (0: none): a drawing
  // that would show smaller is framed at its middle at this zoom, and the rest is a pan away.
  // markNodes' readableScale() is the zoom at which the marks' texts show whole
  leastScale: 0,
  // where a drawing that leastScale keeps larger than the frame is framed: a node's id, [x, y],
  // or a function that gives one of them (null: its middle)
  focus: null,
  // share of the way to the target per frame when the camera moves in
  ease: 0.08,
  // frame the box that holds all but `bulk` of the nodes on each side of each axis...
  bulk: 0.01,
  // ...unless the box of every node is at most this much larger: a branch that reaches out stays
  // in the frame, pieces thrown far away don't
  bulkSlack: 2,
  // how the camera leans the first time it fits a 3D layout (radians from straight above, and
  // around the vertical axis); null keeps it as it is
  tilt: {theta: 0.6, phi: 0.5},
  // the key on the canvas that fits again (null: none)
  key: '0',
  // pixels the free area needs each way before the fit moves into it (a strip above a soft
  // keyboard isn't room for the drawing)
  minRoom: 120,
  // 2D: turn the view to the free area's long side when the layout settles, if the drawing then
  // shows at least this much larger by area (false: never turn)
  orient: 1.25,
  // ms the turn takes (it snaps when the user prefers reduced motion)
  orientTime: 400,
  follow: true
};

export default {
  name: 'fit',
  attach(ctx, options) {
    let settings = {...DEFAULTS, ...options};
    let following = !!settings.follow;
    let pending = following;  // fit at the next frame, without easing
    let mine = null;          // the camera as this module left it
    let easing = false;       // the camera is still on its way in
    let tiltedFor = null;     // the layout the 3D tilt was applied to
    let listeners = new Set();
    let canvas = ctx.scene.getDrawContext().canvas;
    let reduced = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    let watched = null;       // the layout whose 'stable' event this module listens to
    let usedFree = null;      // the free area the last fit used
    // What shows can change without a frame (a panel opens): look again now and then while following
    let areaTimer = setInterval(checkArea, 400);
    let turning = 0;          // the animation frame of a turn
    let turned = 0;           // how far orient() has turned the camera about the vertical, in all
    let asked = false;        // fit() was called: the next fit measures what shows anew
    let gliding = 0;          // the animation frame of a glide to a node (zoomTo)
    let tracking = null;      // after zoomTo: () => where the camera looks to keep the node in place
    let held = false;         // a fit waits for a dragged node to be let go
    let arranging = null;     // while a node is in a hand: whether the layout had settled when it was taken
    let calm = false;         // whether the layout had settled, as of the last frame no node was in a hand

    ctx.onFrame(change => {
      watch(ctx.layout);
      lean();
      if (turned && staysLevel()) level();
      if (tracking && !gliding) {
        // After zoomTo: the camera stays on the node while the layout still moves it, until the
        // user moves the camera
        if (mine && moved()) {
          tracking = null;
        } else if (change.positions) {
          place(tracking(), distance());
          mine = cameraState();
          ctx.animate();
        }
      }
      let dragging = !!(ctx.flags && ctx.flags.count && ctx.flags.count(DRAGGED));
      // (as of the last frame without a node in a hand: the first move of a drag may come in the
      // same frame as the press, and moving a node wakes the layout)
      if (!dragging) {
        arranging = null;
        calm = settled();
      }
      if (!following) return;
      if (mine && moved()) {
        setFollowing(false);
        return;
      }
      if (dragging) {
        if (arranging === null) arranging = calm;
        // A node moved by hand in a drawing that had settled: nothing else moves, so the visitor
        // arranges the drawing, and the camera stays where it is, as after a pan. (Catching up
        // would frame the drawing anew, and a drawing framed at its focus would follow the
        // focus node to where it was dropped.)
        if (arranging && change.positions) {
          setFollowing(false);
          return;
        }
        // A node is in someone's hand: the camera holds still until it is let go
        if (change.positions || change.structure || easing) held = true;
        return;
      }
      if (pending || change.positions || change.structure || easing || held) {
        held = false;
        let instant = pending;
        pending = false;
        fitNow(instant);
      }
    });

    if (settings.key) {
      ctx.input.add({
        name: 'fit',
        priority: 45,
        key(e) {
          if (e.key !== settings.key || e.ctrlKey || e.metaKey || e.altKey) return false;
          api.fit();
          return true;
        }
      });
    }

    let onResize = () => {
      if (!following) return;
      pending = true;
      mine = null;
      ctx.requestFrame();
    };
    window.addEventListener('resize', onResize);

    let api = {
      /** Fits the layout now, and follows it again until the user moves the camera */
      fit() {
        stopCamera();
        tracking = null;
        // (the app asks, perhaps right after it changed the page: what shows is measured anew)
        asked = true;
        pending = true;
        mine = null;
        setFollowing(true);
        ctx.requestFrame();
      },
      /** Turns following on or off without moving the camera now */
      follow(on) {
        setFollowing(!!on);
        if (on) {
          pending = true;
          mine = null;
          ctx.requestFrame();
        }
      },
      following: () => following,
      /**
       * Brings `node` to the middle of what shows, close enough that its links are about
       * `linkPixels` long on the screen and the node itself is `nodePixels` wide (0, the
       * default: its width does not matter; for nodes that hold something to read). It never
       * moves out: a node already that close is only centred. Following stops, as after any
       * camera move; fit() brings the whole drawing back.
       * `exact` (false): the camera also moves out, when the node shows larger than asked: for
       * going from node to node, each shown the same.
       * `enough` (0: off): a node that already shows whole, at this share or more of the size
       * asked for, stays where it is and the call returns false. For a node the user has just
       * pointed at: the drawing they are looking at doesn't move under them.
       * What shows of the canvas is measured anew, so a panel the app opened just before the
       * call is seen. It glides over `duration` ms, or jumps when the user prefers reduced motion.
       */
      zoomTo(node, how = {}) {
        return zoomTo(node, how);
      },
      /** The key that fits, for help texts */
      key: settings.key,
      /** `fn(following)` runs when following starts or stops. Returns a function that removes it. */
      on(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      dispose() {
        clearInterval(areaTimer);
        window.removeEventListener('resize', onResize);
        if (turning) cancelAnimationFrame(turning);
        if (gliding) cancelAnimationFrame(gliding);
        watch(null);
        listeners.clear();
      }
    };
    ctx.provide('fit', api);
    return api;

    // Settling is when the drawing's shape is known: the moment to turn it to the screen
    function watch(layout) {
      if (layout === watched) return;
      if (watched && watched.off) watched.off('stable', onStable);
      watched = layout && layout.on ? layout : null;
      if (watched) watched.on('stable', onStable);
      // The camera this module left was for the layout before (the view may have turned it since)
      if (following) {
        pending = true;
        mine = null;
      }
    }

    // A 3D layout seen from straight above: lean the camera once, so the depth shows
    function lean() {
      let layout = ctx.layout;
      if (!settings.tilt || !layout || tiltedFor === layout) return;
      tiltedFor = layout;
      let store = layout.simulator && layout.simulator.store;
      let cam = controls();
      if (!cam || !store || store.D < 3 || angles().theta >= 0.05) return;
      if (!turn(cam, settings.tilt.theta || 0, (settings.tilt.phi || 0) + angles().phi)) return;
      // The turn is this module's own, not a move of the user
      if (mine) mine = cameraState();
      if (following) pending = true;
    }

    function settled() {
      let layout = ctx.layout;
      return !!(layout && layout.getStability && layout.getStability().stable);
    }

    function onStable(isStable) {
      if (isStable && following && settings.orient) orient();
    }

    // Turns the view (2D) so the drawing's main axis runs along the free area's long side. Not
    // while the visitor points at something (a resting pointer, focus, a drag, a selection): the
    // drawing doesn't turn under them, and the turn is skipped
    function orient() {
      if (staysLevel()) return;
      if (ctx.flags && ctx.flags.ids(HOVERED | FOCUSED | DRAGGED | SELECTED).length) return;
      let cam = controls();
      let store = ctx.layout && ctx.layout.simulator && ctx.layout.simulator.store;
      if (!cam || !cam.allowRotation || !store || store.D !== 2 || store.n < 3 || angles().theta > 0.05) return;
      let axis = principalAxis(store);
      if (!axis) return;
      let rect = canvas.getBoundingClientRect();
      let area = ctx.visibleArea && ctx.visibleArea();
      let free = (area && area.largestRect()) || {width: rect.width, height: rect.height};
      if (Math.abs(free.width / free.height - 1) < 0.15) return;
      // The axis on the screen now, and where it should point: down a tall area, across a wide one
      let c = ctx.toScreen(axis.cx, axis.cy, 0), e = ctx.toScreen(axis.cx + axis.ux, axis.cy + axis.uy, 0);
      if (!c || !e) return;
      let now = Math.atan2(e.y - c.y, e.x - c.x);
      let want = free.height > free.width ? Math.PI / 2 : 0;
      let delta = want - now;
      // an axis has no direction: the shortest turn is at most a quarter
      while (delta > Math.PI / 2) delta -= Math.PI;
      while (delta < -Math.PI / 2) delta += Math.PI;
      if (Math.abs(delta) < 0.05) return;
      // Worth it? Compare how large the drawing could show along its axes now and turned
      let scaleNow = Math.min(free.width / axis.extent(now), free.height / axis.extent(now + Math.PI / 2));
      let scaleTurned = Math.min(free.width / axis.extent(want), free.height / axis.extent(want + Math.PI / 2));
      if (!(scaleTurned * scaleTurned >= settings.orient * scaleNow * scaleNow)) return;
      // phi turns the view about the vertical; which way the screen turns is measured, not assumed.
      // From straight above phi can't be read back from the camera, so the turn is applied in steps
      // that add up, and the probe is undone.
      cam.rotateByAngle(0.01, 0);
      cam.redraw();
      let e2 = ctx.toScreen(axis.cx + axis.ux, axis.cy + axis.uy, 0), c2 = ctx.toScreen(axis.cx, axis.cy, 0);
      cam.rotateByAngle(-0.01, 0);
      cam.redraw();
      if (!e2 || !c2) return;
      let shift = Math.atan2(e2.y - c2.y, e2.x - c2.x) - now;
      if (shift > Math.PI) shift -= 2 * Math.PI;
      if (shift < -Math.PI) shift += 2 * Math.PI;
      // phi by +0.01 turned the screen by `shift`: the turn in phi that gives `delta` on the screen
      let total = (Math.sign(shift) || 1) * delta;
      let applied = 0;
      let start = performance.now();
      let duration = reduced && reduced.matches ? 0 : settings.orientTime;
      if (turning) cancelAnimationFrame(turning);
      let step = () => {
        turning = 0;
        if (!following) return;
        let t = duration > 0 ? Math.min(1, (performance.now() - start) / duration) : 1;
        let eased = t < 1 ? 1 - Math.pow(1 - t, 3) : 1;
        let next = total * eased;
        cam.rotateByAngle(next - applied, 0);
        cam.redraw();
        turned += next - applied;
        applied = next;
        pending = true;
        fitNow(true);
        if (t < 1) turning = requestAnimationFrame(step);
      };
      step();
    }

    function hasBoxes() {
      return !!(ctx.view.hasBoxes && ctx.view.hasBoxes());
    }

    // Boxes, and dots that are not discs: their outlines have a way up
    function staysLevel() {
      return ctx.view.staysLevel ? ctx.view.staysLevel() : hasBoxes();
    }

    // Takes back the turns of orient(): nodes became boxes or other shapes, which are read level
    function level() {
      if (turning) cancelAnimationFrame(turning);
      turning = 0;
      let cam = controls();
      let back = turned;
      turned = 0;
      if (!cam || !cam.rotateByAngle) return;
      cam.rotateByAngle(-back, 0);
      cam.redraw();
      if (following) {
        pending = true;
        mine = null;
      }
    }

    function checkArea() {
      if (!following || !usedFree || (typeof document !== 'undefined' && document.hidden)) return;
      let area = ctx.visibleArea && ctx.visibleArea();
      let free = area && area.largestRect();
      if (!free) return;
      let change = Math.abs(free.x - usedFree.x) + Math.abs(free.y - usedFree.y) +
        Math.abs(free.width - usedFree.width) + Math.abs(free.height - usedFree.height);
      if (change > 16) {
        // A little more room and no bigger drawing (a line of a phone's panel folded away): the
        // camera stays, rather than move the drawing a few pixels and place every label again
        if (grewALittle(free)) {
          usedFree = free;
          return;
        }
        easing = true;
        ctx.requestFrame();
        // the free area's shape changed: a settled drawing may turn to its new long side
        let layout = ctx.layout;
        if (settings.orient && layout && layout.getStability && layout.getStability().stable) setTimeout(() => { if (following) orient(); }, 450);
      }
    }

    // The free area grew around the one the fit used, its middle moved less than SMALL_SHIFT
    // pixels, and the drawing would grow less than 5% in it
    function grewALittle(free) {
      let old = usedFree;
      let around = free.x <= old.x + 1 && free.y <= old.y + 1 && free.x + free.width >= old.x + old.width - 1 &&
        free.y + free.height >= old.y + old.height - 1;
      if (!around) return false;
      let shift = Math.hypot(free.x + free.width / 2 - old.x - old.width / 2, free.y + free.height / 2 - old.y - old.height / 2);
      if (shift > SMALL_SHIFT) return false;
      let layout = ctx.layout;
      let bounds = layout && layoutBounds(layout, settings.bulk, settings.bulkSlack);
      let screen = bounds && projectBox(bounds);
      if (!screen || !(screen.width > 0) || !(screen.height > 0)) return false;
      let fits = r => Math.min(r.width / screen.width, r.height / screen.height);
      return fits(free) < 1.05 * fits(old);
    }

    // A pan or pinch can leave the camera gliding (inertia): stop it before this module moves it
    function stopCamera() {
      let cam = controls();
      if (cam && cam.panAnimation) cam.panAnimation.cancel();
      if (cam && cam.rotateAnimation) cam.rotateAnimation.cancel();
    }

    function zoomTo(node, {linkPixels = 40, nodePixels = 0, exact = false, enough = 0, duration = 450} = {}) {
      let cam = controls(), layout = ctx.layout;
      if (!cam || !layout || !node || !layout.getBody(node.id)) return false;
      // Search reveals the node it found and then says so; a page that zooms to it then means
      // this glide, not the reveal's pan, which would stop the glide by moving the camera under it
      if (ctx.stopReveal) ctx.stopReveal();
      let p = layout.getNodePosition(node.id);
      // How long its links are: the median, in layout units
      let lengths = [];
      ctx.graph.forEachLinkedNode(node.id, other => {
        if (!layout.getBody(other.id)) return;
        let q = layout.getNodePosition(other.id);
        lengths.push(Math.hypot(q.x - p.x, (q.y || 0) - (p.y || 0), (q.z || 0) - (p.z || 0)));
      });
      lengths.sort((x, y) => x - y);
      let length = lengths.length ? lengths[Math.floor(lengths.length / 2)] : 0;
      if (!(length > 0)) length = (layout.simulator && layout.simulator.springLength && layout.simulator.springLength()) || 10;
      let rect = canvas.getBoundingClientRect();
      let fov = ctx.scene.getDrawContext().fov;
      let view = ctx.scene.getDrawContext().view;
      let from = {center: Array.from(view.center), r: distance()};
      // pixels per unit at the distance r, and the distance that gives `linkPixels` per link
      let ppu = r => (rect.height / 2) / (r * Math.tan(fov / 2));
      let want = linkPixels / length;
      // ...or the node itself as wide as asked, when that is closer
      let disc = ctx.discsOf ? ctx.discsOf([node])[0] : null;
      let wide = disc && nodePixels > 0 ? (disc.width || 2 * disc.radius) / ppu(from.r) : 0;
      if (wide > 0) want = Math.max(want, nodePixels / wide);
      let there = (rect.height / 2) / (want * Math.tan(fov / 2));
      let r = exact ? there : Math.min(from.r, there);
      if (!exact && ppu(from.r) >= want) r = from.r;
      // The node at the middle of the free area (out from under a panel), as the page is now
      let area = ctx.visibleArea && ctx.visibleArea(true);
      let free = (area && area.largestRect()) || {x: 0, y: 0, width: rect.width, height: rect.height};
      if (enough > 0 && disc && ppu(from.r) >= enough * want) {
        let halfWidth = (disc.width || 2 * disc.radius) / 2, halfHeight = (disc.height || 2 * disc.radius) / 2;
        let whole = disc.x - halfWidth >= free.x && disc.x + halfWidth <= free.x + free.width &&
          disc.y - halfHeight >= free.y && disc.y + halfHeight <= free.y + free.height;
        if (whole) return false;
      }
      let dx = -(free.x + free.width / 2 - rect.width / 2) / ppu(r);
      let dy = -(free.y + free.height / 2 - rect.height / 2) / ppu(r);
      let m = Array.from(view.cameraWorld);
      // A node near the edge of the drawing comes as near the middle as the drawing's edges
      // allow, so the frame stays full of the drawing (boxes, seen straight on)
      let bounds = staysLevel() && straightOn(m) ? drawnBounds(layout) : null;
      let half = [free.width / 2 / ppu(r), free.height / 2 / ppu(r)];
      // where the camera looks for the node where it is now (a running layout moves it)
      let target = () => {
        let q = layout.getNodePosition(node.id);
        let [x, y] = bounds ? insideEdges([q.x, q.y || 0], bounds, half) : [q.x, q.y || 0];
        let z = q.z || 0;
        return [x + m[0] * dx - m[4] * dy, y + m[1] * dx - m[5] * dy, z + m[2] * dx - m[6] * dy];
      };
      setFollowing(false);
      stopCamera();
      tracking = null;
      if (gliding) cancelAnimationFrame(gliding);
      // The way there (flight.js): straight to a node that is near, and out, across and in to one
      // that is screens away. What shows is measured across the shorter side of the free area
      let shows = Math.min(free.width, free.height) / ppu(1);
      let way = () => {
        let to = target();
        let apart = Math.hypot(to[0] - from.center[0], to[1] - from.center[1], to[2] - from.center[2]);
        return {to, flight: createFlight(apart, shows * from.r, shows * r)};
      };
      // A way that is longer than a step takes longer, up to FAR times
      let stretch = Math.min(FAR, Math.max(1, way().flight.length / STEP));
      let far = (stretch - 1) / (FAR - 1);
      let start = performance.now();
      let time = reduced && reduced.matches ? 0 : duration * stretch;
      let placed = false;
      let step = () => {
        gliding = 0;
        // The camera is not where the last frame left it: the user's hand has it, and the glide
        // is over
        if (placed && moved()) {
          tracking = null;
          return;
        }
        let t = time > 0 ? Math.min(1, (performance.now() - start) / time) : 1;
        let {to, flight} = way();
        let at = flight.at(t < 1 ? pace(t, far) : 1);
        place(from.center.map((v, i) => v + (to[i] - v) * at.share), at.width / shows);
        mine = cameraState();
        placed = true;
        if (t < 1) gliding = requestAnimationFrame(step);
        else tracking = target;
      };
      step();
      return true;
    }

    // How far along its way a glide is at the share `t` of its time. A short one starts at once
    // and settles, as a thing that was pushed; the longer it is (`far`, 0 to 1), the more it
    // also starts gently, so that what it leaves is seen leaving.
    function pace(t, far) {
      let pushed = 1 - Math.pow(1 - t, 3);
      let gentle = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
      return pushed + (gentle - pushed) * far;
    }

    function setFollowing(on) {
      if (on === following) return;
      following = on;
      if (!on) mine = null;
      listeners.forEach(fn => fn(following));
    }

    function controls() {
      return ctx.view.getCamera && ctx.view.getCamera();
    }

    function cameraState() {
      let view = ctx.scene.getDrawContext().view;
      return Array.from(view.position).concat(Array.from(view.center));
    }

    function moved() {
      let now = cameraState();
      let tolerance = 1e-6 * Math.max(1, Math.abs(distance()));
      for (let i = 0; i < now.length; ++i) {
        if (Math.abs(now[i] - mine[i]) > tolerance) return true;
      }
      return false;
    }

    // The camera's distance to the point it looks at
    function distance() {
      let view = ctx.scene.getDrawContext().view;
      let p = view.position, c = view.center;
      return Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]);
    }

    // The camera's angles: theta from straight above, phi around the vertical axis
    function angles() {
      let view = ctx.scene.getDrawContext().view;
      let p = view.position, c = view.center;
      let x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2];
      let r = Math.hypot(x, y, z) || 1;
      return {theta: Math.acos(Math.max(-1, Math.min(1, z / r))), phi: Math.atan2(y, x)};
    }

    // Turns the camera to these angles (when the scene allows rotation)
    function turn(cam, theta, phi) {
      if (!cam.allowRotation || !cam.rotateByAngle) return false;
      let now = angles();
      cam.rotateByAngle(phi - now.phi, theta - now.theta);
      cam.redraw();
      return true;
    }

    // Puts the camera `r` away from `center`, at the angles it has now
    function place(center, r) {
      let cam = controls();
      let view = ctx.scene.getDrawContext().view;
      let now = distance();
      view.center[0] = center[0];
      view.center[1] = center[1];
      view.center[2] = center[2];
      if (now > 0 && Math.abs(r / now - 1) > 1e-9) cam.zoomCenterByScaleFactor(1 - r / now, 0, 0);
      cam.redraw();
    }

    function fitNow(instant) {
      let cam = controls();
      let layout = ctx.layout;
      if (!cam || !layout) return;
      let bounds = drawnBounds(layout);
      if (!bounds) return;
      let rect = canvas.getBoundingClientRect();
      let area = ctx.visibleArea && ctx.visibleArea(asked);
      asked = false;
      let open = area && area.largestRect();
      // Nothing, or only a sliver, of the canvas shows (Settings and a soft keyboard cover it):
      // keep the camera until there is room again
      if (area && area.anyHidden && (!open || open.height < settings.minRoom || open.width < settings.minRoom)) return;
      let free = open || {x: 0, y: 0, width: rect.width, height: rect.height};
      usedFree = free;
      let labels = !!(ctx.view.getModule && ctx.view.getModule('labels'));
      // (names in boxes need none: the frame has room for the boxes themselves)
      let room = labels && settings.labelRoom && !hasBoxes() ? settings.labelRoom : {x: 0, y: 0};
      // Room around the drawing, and beside it for labels, shrinks with a small screen
      let pad = Math.min(settings.padding, Math.max(8, 0.04 * Math.min(free.width, free.height)));
      let padX = Math.min(pad + Math.min(room.x, 0.08 * free.width), free.width / 4);
      let padY = Math.min(pad + room.y, free.height / 4);
      let target = {
        x: free.x + padX, y: free.y + padY,
        width: Math.max(1, free.width - 2 * padX), height: Math.max(1, free.height - 2 * padY)
      };
      let view = ctx.scene.getDrawContext().view;
      let from = {center: Array.from(view.center), r: distance()};
      let fov = ctx.scene.getDrawContext().fov;
      // pixels per layout unit at the plane through the centre, facing the camera
      let ppu = r => (rect.height / 2) / (r * Math.tan(fov / 2));
      let minR = (rect.height / 2) / (settings.maxScale * Math.tan(fov / 2));
      let least = typeof settings.leastScale === 'function' ? settings.leastScale() : settings.leastScale;
      let maxR = least > 0 ? Math.max(minR, (rect.height / 2) / (least * Math.tan(fov / 2))) : Infinity;

      let center = [(bounds.minX + bounds.maxX) / 2, (bounds.minY + bounds.maxY) / 2, (bounds.minZ + bounds.maxZ) / 2];
      let r = Math.min(Math.max(from.r, minR), maxR);
      place(center, r);
      // The box's corners on the screen decide the distance and where the camera looks. With a
      // camera from straight above this is exact at once; leaning, it converges in a few rounds.
      for (let round = 0; round < 6; ++round) {
        let screen = projectBox(bounds);
        if (!screen) {
          r *= 2;
          place(center, r);
          continue;
        }
        let f = Math.max(screen.width / target.width, screen.height / target.height, 1e-3);
        let newR = Math.min(Math.max(r * f, minR), maxR);
        let k = ppu(r), kNew = ppu(newR);
        let canvasX = rect.width / 2, canvasY = rect.height / 2;
        let dx = (screen.x + screen.width / 2 - canvasX) / k - (target.x + target.width / 2 - canvasX) / kNew;
        let dy = (screen.y + screen.height / 2 - canvasY) / k - (target.y + target.height / 2 - canvasY) / kNew;
        // the camera's right and up, in the scene
        let m = view.cameraWorld;
        center = [
          center[0] + m[0] * dx - m[4] * dy,
          center[1] + m[1] * dx - m[5] * dy,
          center[2] + m[2] * dx - m[6] * dy
        ];
        let done = Math.abs(newR / r - 1) < 2e-3 && Math.abs(dx * kNew) < 0.5 && Math.abs(dy * kNew) < 0.5;
        r = newR;
        place(center, r);
        if (done) break;
      }
      if (least > 0 && r >= maxR * (1 - 1e-9)) center = towardFocus(center, r, bounds, target, ppu, view);
      easing = false;
      if (!instant && r < from.r * 0.995 && !(reduced && reduced.matches)) {
        // moving in: ease. Moving out happens at once, so the drawing is never cut off
        let a = settings.ease;
        r = from.r * Math.pow(r / from.r, a);
        center = center.map((value, i) => from.center[i] + (value - from.center[i]) * a);
        place(center, r);
        easing = true;
      }
      mine = cameraState();
      // the frame being drawn used the camera from before: draw once more
      ctx.animate();
    }

    // A drawing larger than the frame shows its focus, as near the middle of the frame as its
    // edges allow. The camera looks straight down without a roll (boxes keep it level); else the
    // middle stays
    function towardFocus(center, r, bounds, target, ppu, view) {
      let focus = typeof settings.focus === 'function' ? settings.focus() : settings.focus;
      if (focus === null || focus === undefined) return center;
      let m = view.cameraWorld;
      if (!straightOn(m)) return center;
      let point = Array.isArray(focus) ? focus : null;
      if (!point) {
        let at = ctx.layout.getNodePosition && ctx.graph.getNode(focus) ? ctx.layout.getNodePosition(focus) : null;
        if (!at) return center;
        point = [at.x, at.y];
      }
      let k = ppu(r);
      let to = insideEdges(point, bounds, [target.width / 2 / k, target.height / 2 / k]);
      let framed = center.slice();
      // (the frame showed the box's middle)
      for (let axis = 0; axis < 2; ++axis) framed[axis] += to[axis] - (axis ? bounds.minY + bounds.maxY : bounds.minX + bounds.maxX) / 2;
      place(framed, r);
      return framed;
    }

    // The box of what is drawn: the nodes' middles, and as far as boxes reach past them
    function drawnBounds(layout) {
      let bounds = layoutBounds(layout, settings.bulk, settings.bulkSlack);
      if (bounds && hasBoxes()) {
        let reach = ctx.view.nodeExtent();
        bounds.minX -= reach.x;
        bounds.maxX += reach.x;
        bounds.minY -= reach.y;
        bounds.maxY += reach.y;
      }
      return bounds;
    }

    // The screen box (CSS pixels) of what is drawn: in 2D the layout's box; in 3D the nodes
    // themselves (a sample of them, inside the box), since a round drawing doesn't fill the
    // corners of its box. Null when a point is behind the camera.
    function projectBox(b) {
      if (b.D > 2) return projectNodes(b);
      let corners = b.corners || (b.corners = screenAlignedCorners(b));
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (let i = 0; i < corners.length; i += 2) {
        let p = ctx.toScreen(corners[i], corners[i + 1], 0);
        if (!p) return null;
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
      return {x: minX, y: minY, width: Math.max(maxX - minX, 1e-3), height: Math.max(maxY - minY, 1e-3)};
    }

    // 2D: the corners of the nodes' box along the screen's axes (the view may be turned), so a
    // turned drawing doesn't get the room of its box's corners. The camera turns only in
    // orient(), never inside a fit, so the axes stay put while the fit converges.
    function screenAlignedCorners(b) {
      let m = ctx.scene.getDrawContext().view.cameraWorld;
      let rx = m[0], ry = m[1], ux = m[4], uy = m[5];
      let lr = Math.hypot(rx, ry) || 1, lu = Math.hypot(ux, uy) || 1;
      rx /= lr; ry /= lr; ux /= lu; uy /= lu;
      if (Math.abs(rx - 1) < 1e-9 && Math.abs(uy - 1) < 1e-9) {
        return [b.minX, b.minY, b.maxX, b.minY, b.minX, b.maxY, b.maxX, b.maxY];
      }
      let {pos, D, n} = ctx.layout.simulator.store;
      let r0 = Infinity, r1 = -Infinity, u0 = Infinity, u1 = -Infinity;
      for (let i = 0; i < n; ++i) {
        let x = pos[i * D], y = pos[i * D + 1];
        if (!(x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY)) continue;
        let r = x * rx + y * ry, u = x * ux + y * uy;
        if (r < r0) r0 = r;
        if (r > r1) r1 = r;
        if (u < u0) u0 = u;
        if (u > u1) u1 = u;
      }
      if (!(r0 <= r1)) return [b.minX, b.minY, b.maxX, b.minY, b.minX, b.maxY, b.maxX, b.maxY];
      let corner = (r, u) => [r * rx + u * ux, r * ry + u * uy];
      return [].concat(corner(r0, u0), corner(r1, u0), corner(r0, u1), corner(r1, u1));
    }

    function projectNodes(b) {
      let store = ctx.layout.simulator.store;
      let {pos, D, n} = store;
      let stride = Math.max(1, Math.floor(n / 3000));
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (let i = 0; i < n; i += stride) {
        let x = pos[i * D], y = pos[i * D + 1], z = pos[i * D + 2];
        if (!(x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY && z >= b.minZ && z <= b.maxZ)) continue;
        let p = ctx.toScreen(x, y, z);
        if (!p) return null;
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
      if (!(minX <= maxX)) return null;
      return {x: minX, y: minY, width: Math.max(maxX - minX, 1e-3), height: Math.max(maxY - minY, 1e-3)};
    }
  }
};

/**
 * The box to frame: of every node, or, when that is much larger (`slack` times on an axis than
 * the box that leaves out `bulk` of the nodes at each end), of the bulk. First three axes.
 */
// The camera (its world matrix) looks straight down the z axis, without a roll
function straightOn(m) {
  return Math.abs(m[1]) <= 1e-6 && Math.abs(m[4]) <= 1e-6 && Math.abs(m[8]) <= 1e-6 && Math.abs(m[9]) <= 1e-6;
}

// Where a frame (half its sides `half`) that shows `point` looks so that it shows as much of the
// box `bounds` as it can: along an axis on which the box is longer than the frame, the point
// moved as little as keeps the frame inside the box; along one on which it fits, its middle
function insideEdges(point, bounds, half) {
  let low = [bounds.minX, bounds.minY], high = [bounds.maxX, bounds.maxY];
  return [0, 1].map(axis => high[axis] - low[axis] <= 2 * half[axis] ? (low[axis] + high[axis]) / 2 :
    Math.min(Math.max(point[axis], low[axis] + half[axis]), high[axis] - half[axis]));
}

export function layoutBounds(layout, bulk = 0, slack = Infinity) {
  let store = layout && layout.simulator && layout.simulator.store;
  if (!store || !store.pos || !store.n) return null;
  let {pos, D, n} = store;
  let dims = Math.min(D, 3);
  let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < n; ++i) {
    for (let d = 0; d < dims; ++d) {
      let v = pos[i * D + d];
      if (!Number.isFinite(v)) continue;
      if (v < min[d]) min[d] = v;
      if (v > max[d]) max[d] = v;
    }
  }
  if (!(min[0] <= max[0])) return null;
  for (let d = dims; d < 3; ++d) min[d] = max[d] = 0;
  if (bulk > 0 && n >= 50) {
    let trimmed = false;
    let lo = min.slice(), hi = max.slice();
    for (let d = 0; d < dims; ++d) {
      let q = quantiles(pos, D, n, d, min[d], max[d], bulk);
      if (max[d] - min[d] > slack * (q[1] - q[0])) {
        lo[d] = q[0];
        hi[d] = q[1];
        trimmed = true;
      }
    }
    if (trimmed) {
      // a little room past the bulk, so its own edge isn't cut
      for (let d = 0; d < dims; ++d) {
        let extra = (hi[d] - lo[d]) * 0.04;
        min[d] = Math.max(min[d], lo[d] - extra);
        max[d] = Math.min(max[d], hi[d] + extra);
      }
    }
  }
  return {minX: min[0], maxX: max[0], minY: min[1], maxY: max[1], minZ: min[2], maxZ: max[2], D};
}

// The `share` and 1 - `share` quantiles of axis `d`, from a histogram (O(n), no sort)
function quantiles(pos, D, n, d, lo, hi, share) {
  const BINS = 4096;
  if (!(hi > lo)) return [lo, hi];
  let counts = new Uint32Array(BINS);
  let scale = (BINS - 1) / (hi - lo);
  let total = 0;
  for (let i = 0; i < n; ++i) {
    let v = pos[i * D + d];
    if (!Number.isFinite(v)) continue;
    counts[Math.floor((v - lo) * scale)] += 1;
    total += 1;
  }
  let cut = Math.floor(total * share);
  let a = 0, b = BINS - 1;
  for (let seen = 0; a < BINS - 1; ++a) {
    seen += counts[a];
    if (seen > cut) break;
  }
  for (let seen = 0; b > 0; --b) {
    seen += counts[b];
    if (seen > cut) break;
  }
  return [lo + a / scale, lo + (b + 1) / scale];
}

// The main axis of a 2D layout: its centre, unit direction, and extent(angle on the screen) giving
// the width of the drawing along a screen direction once the axis points at angle 0. Null when
// the drawing is round.
function principalAxis(store) {
  let {pos, D, n} = store;
  let mx = 0, my = 0, count = 0;
  for (let i = 0; i < n; ++i) {
    let x = pos[i * D], y = pos[i * D + 1];
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    mx += x; my += y; count += 1;
  }
  if (count < 3) return null;
  mx /= count; my /= count;
  let xx = 0, yy = 0, xy = 0;
  for (let i = 0; i < n; ++i) {
    let x = pos[i * D] - mx, y = pos[i * D + 1] - my;
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    xx += x * x; yy += y * y; xy += x * y;
  }
  let angle = 0.5 * Math.atan2(2 * xy, xx - yy);
  let ux = Math.cos(angle), uy = Math.sin(angle);
  // extents along the axis (a) and across it (b), from the 1st to the 99th percentile
  let along = [], across = [];
  let stride = Math.max(1, Math.floor(n / 5000));
  for (let i = 0; i < n; i += stride) {
    let x = pos[i * D] - mx, y = pos[i * D + 1] - my;
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    along.push(x * ux + y * uy);
    across.push(-x * uy + y * ux);
  }
  let spread = values => {
    values.sort((p, q) => p - q);
    let k = Math.floor(values.length * 0.01);
    return Math.max(1e-6, values[values.length - 1 - k] - values[k]);
  };
  let a = spread(along), b = spread(across);
  return {
    cx: mx, cy: my, ux, uy,
    // the drawing's width along a screen direction at `angle` from where the axis points
    extent: theta => Math.abs(a * Math.cos(theta)) + Math.abs(b * Math.sin(theta))
  };
}
