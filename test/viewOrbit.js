var test = require('tap').test;

// The view's camera (modules/view/orbit.js) on a scene that only keeps what the camera gives it
var orbit = import('../modules/view/orbit.js');

var FOV = Math.PI / 4, WIDTH = 800, HEIGHT = 600;

// A scene as far as the camera needs one: an 800 x 600 canvas at the top left of the page, the
// camera 100 above the origin looking down. `frames` run by hand, at the time `clock.time`.
function fakeScene(options, pixelRatio) {
  var ratio = pixelRatio || 1;
  var view = {
    position: [0, 0, 100], center: [0, 0, 0], orientation: [0, 0, 0, 1], updates: 0,
    update: function () { view.updates += 1; }
  };
  var drawContext = {
    view: view, fov: FOV, width: WIDTH * ratio, height: HEIGHT * ratio, pixelRatio: ratio,
    canvas: {getBoundingClientRect: function () { return {left: 0, top: 0, width: WIDTH, height: HEIGHT}; }}
  };
  var scene = {
    events: 0, draws: 0, queue: [], time: 0,
    getDrawContext: function () { return drawContext; },
    getOptions: function () { return options || {}; },
    fire: function () { scene.events += 1; },
    getRoot: function () { return {scheduleMVPUpdate: function () {}}; },
    renderFrame: function () { scene.draws += 1; }
  };
  scene.env = {
    now: function () { return scene.time; },
    requestAnimationFrame: function (fn) { scene.queue.push(fn); return scene.queue.length; },
    cancelAnimationFrame: function (handle) { scene.queue[handle - 1] = null; }
  };
  // Runs the frames asked for, `ms` later; returns how many ran
  scene.frame = function (ms) {
    scene.time += ms;
    var due = scene.queue;
    scene.queue = [];
    var ran = 0;
    due.forEach(function (fn) {
      if (fn) { fn(); ran += 1; }
    });
    return ran;
  };
  return scene;
}

// Where a point of the scene shows on the canvas, in pixels, for the camera the scene has now
function project(m, scene, point) {
  var view = scene.getDrawContext().view, q = view.orientation, p = view.position;
  var right = m.rotate(q, [1, 0, 0]), up = m.rotate(q, [0, 1, 0]), back = m.rotate(q, [0, 0, 1]);
  var v = [point[0] - p[0], point[1] - p[1], point[2] - p[2]];
  var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  var depth = -dot(v, back), scale = HEIGHT / 2 / Math.tan(FOV / 2) / depth;
  return {x: WIDTH / 2 + dot(v, right) * scale, y: HEIGHT / 2 - dot(v, up) * scale, depth: depth};
}

function near(t, found, wanted, message, within) {
  t.ok(Math.abs(found - wanted) < (within || 1e-6), message + ' (' + found + ' for ' + wanted + ')');
}

test('the camera starts where the scene\'s camera is', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    near(t, camera.getDistance(), 100, 'as far from what it looks at');
    t.same(camera.getOrientation(), [0, 0, 0, 1], 'turned the same way');
    camera.redraw();
    var view = scene.getDrawContext().view;
    t.same(Array.from(view.position), [0, 0, 100], 'a redraw leaves it there');
    t.ok(view.updates === 1 && scene.events === 1 && scene.draws === 1, 'and updates the view, tells the scene and draws');
    var middle = project(m, scene, [0, 0, 0]);
    near(t, middle.x, 400, 'the pivot shows in the middle of the canvas');
    near(t, middle.y, 300, 'up and down too');
    var corner = project(m, scene, [10, 10, 0]);
    t.ok(corner.x > 400 && corner.y < 300, 'x runs to the right and y up');

    // w-gl places the camera over a box and tells the controller
    view.position[0] = 30; view.position[1] = -20; view.position[2] = 250;
    camera.turn(0.4, 0.2, 0.1);
    camera.setViewBox();
    t.same(Array.from(view.center), [30, -20, 0], 'setViewBox looks at the plane under the camera');
    near(t, camera.getDistance(), 250, 'from where the camera is');
    t.same(camera.getOrientation(), [0, 0, 0, 1], 'straight down');
    t.end();
  });
});

test('a pan moves what is at the pivot\'s depth exactly as far as the hand', function (t) {
  return orbit.then(function (m) {
    [1, 3].forEach(function (ratio) {
      var scene = fakeScene(null, ratio);
      var camera = m.createOrbit(scene, scene.env);
      camera.turn(0.5, -0.8, 0.3);
      camera.redraw();
      var before = project(m, scene, [0, 0, 0]);
      camera.panByAbsoluteOffset(40, -25);
      camera.redraw();
      var after = project(m, scene, [0, 0, 0]);
      near(t, after.x - before.x, 40, 'to the right, on a screen with ' + ratio + ' device pixels a pixel');
      near(t, after.y - before.y, -25, 'and up');
      near(t, after.depth, before.depth, 'and no nearer');
    });
    t.end();
  });
});

test('a turn is about the screen\'s axes, through the pivot', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    // a point between the camera and the pivot, and one behind the pivot
    var front = [0, 0, 20], behind = [0, 0, -20];
    camera.turn(0, -0.2, 0);
    camera.redraw();
    var pivot = project(m, scene, [0, 0, 0]);
    near(t, pivot.x, 400, 'the pivot stays in the middle');
    near(t, pivot.y, 300, 'up and down too');
    near(t, pivot.depth, 100, 'and as far away');
    t.ok(project(m, scene, front).x > 401, 'a turn for a hand that goes right carries what is in front to the right');
    t.ok(project(m, scene, behind).x < 399, 'and what is behind the pivot to the left');
    near(t, project(m, scene, front).y, 300, 'not up or down');

    camera.turn(-0.2, 0, 0);
    camera.redraw();
    t.ok(project(m, scene, front).y > 301, 'a turn for a hand that goes down carries what is in front down');

    // From any side: the same turn carries what is in front the same way
    var turned = fakeScene();
    camera = m.createOrbit(turned, turned.env);
    camera.turn(2.2, 0.9, -1.3);
    camera.redraw();
    var view = turned.getDrawContext().view;
    var back = m.rotate(view.orientation, [0, 0, 1]);
    var ahead = [back[0] * 20, back[1] * 20, back[2] * 20];
    near(t, project(m, turned, ahead).x, 400, 'a point straight ahead of the pivot');
    camera.turn(0, -0.2, 0);
    camera.redraw();
    t.ok(project(m, turned, ahead).x > 401, 'goes right for a hand that goes right, however the camera was turned');
    near(t, Math.hypot.apply(null, camera.getOrientation()), 1, 'the orientation stays a unit quaternion');
    t.end();
  });
});

test('a twist rolls the picture about the point between the fingers', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.turn(0.3, 0.4, 0);
    camera.redraw();
    // the point of the pivot's plane under (520, 210), and one 100 pixels to its right
    var view = scene.getDrawContext().view;
    var right = m.rotate(view.orientation, [1, 0, 0]), up = m.rotate(view.orientation, [0, 1, 0]);
    var k = 2 * 100 * Math.tan(FOV / 2) / HEIGHT;
    var at = function (x, y) {
      return [0, 1, 2].map(function (i) { return view.center[i] + ((x - 400) * right[i] - (y - 300) * up[i]) * k; });
    };
    var held = at(520, 210), other = at(620, 210);
    near(t, project(m, scene, held).x, 520, 'the point under the fingers');
    camera.rollAt(520, 210, Math.PI / 2);
    camera.redraw();
    near(t, project(m, scene, held).x, 520, 'stays under them');
    near(t, project(m, scene, held).y, 210, 'up and down too');
    var moved = project(m, scene, other);
    near(t, moved.x, 520, 'a point to its right goes a quarter clockwise: under it');
    near(t, moved.y, 310, '100 pixels down');
    t.end();
  });
});

test('a turn can be about any point that shows, which then stays where it shows', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.turn(0.4, -0.3, 0.2);
    camera.redraw();
    var view = scene.getDrawContext().view;
    var right = m.rotate(view.orientation, [1, 0, 0]), up = m.rotate(view.orientation, [0, 1, 0]);
    var k = 2 * 100 * Math.tan(FOV / 2) / HEIGHT;
    // the point of the pivot's plane under (560, 380)
    var held = [0, 1, 2].map(function (i) { return view.center[i] + (160 * right[i] - 80 * up[i]) * k; });
    var back = m.rotate(view.orientation, [0, 0, 1]);
    var front = held.map(function (v, i) { return v + 20 * back[i]; });
    camera.turnAbout(560, 380);
    camera.turn(-0.5, -0.7, 0);
    camera.redraw();
    near(t, project(m, scene, held).x, 560, 'the point the camera turns about stays under (560, 380)');
    near(t, project(m, scene, held).y, 380, 'up and down too');
    near(t, project(m, scene, held).depth, 100, 'and as far away');
    t.ok(project(m, scene, front).x > 561 && project(m, scene, front).y > 381, 'what is in front of it goes the way the hand goes');
    near(t, camera.getDistance(), 100, 'the pivot stays as far from the camera');
    t.ok(Math.abs(project(m, scene, [0, 0, 0]).x - 400) > 1, 'and goes round the point with it');

    camera.turnAbout();
    var pivot = Array.from(view.center);
    camera.turn(0.3, 0.3, 0);
    camera.redraw();
    near(t, view.center[0], pivot[0], 'without a point the camera turns about its pivot again');
    t.end();
  });
});

test('what a gesture is about: the depth of the nodes near a point, and the middle of those that show', function (t) {
  return Promise.all([import('../modules/view/math.js'), import('../modules/view/pick.js')]).then(function (mods) {
    // A camera 100 above the origin that looks down, on an 800 x 600 canvas
    var projection = new Float64Array(16), view = new Float64Array(16), model = new Float64Array(16);
    projection[0] = 600 / 800; projection[5] = 1; projection[10] = -1; projection[11] = -1; projection[14] = -0.02;
    view[0] = view[5] = view[10] = view[15] = 1;
    view[14] = -100;
    model[0] = model[5] = model[10] = model[15] = 1;
    var projector = mods[0].createProjector().set(projection, view, model, 800, 600);
    var state = function (pos, D) { return {pos: new Float64Array(pos), D: D, count: pos.length / D, projector: projector}; };
    var pick = mods[1];

    // In the middle, to the right and nearer, to the left and farther, off the canvas, behind the camera
    var deep = state([0, 0, 0, 30, 0, 20, -30, 0, -40, 1000, 0, 0, 0, 0, 200], 3);
    near(t, pick.depthNear(deep, 400, 300, 150), 100, 'the middle one of the depths of the nodes near the point');
    near(t, pick.depthNear(deep, 520, 300, 20), 80, 'only the nodes within the radius count');
    near(t, pick.depthNear(deep, 100, 100, 10), 100, 'with none near: all that show on the canvas');
    var middle = pick.shownMiddle(deep);
    near(t, middle.x, 400, 'the middle of the nodes that show: across');
    near(t, middle.y, 300, 'down');
    near(t, middle.depth, 100, 'and into the depth');

    var away = state([1000, 0, 0, 0, 0, 200], 3);
    t.equal(pick.depthNear(away, 400, 300, 150), null, 'no node shows: no depth');
    t.equal(pick.shownMiddle(away), null, 'and no middle');

    var flatOnes = state([0, 0, 30, 10, 60, 20], 2);
    near(t, pick.depthNear(flatOnes, 400, 300, 50), 100, 'a flat drawing is as deep as its plane');
    near(t, pick.shownMiddle(flatOnes).x, 490, 'its middle is the middle node');
    near(t, pick.shownMiddle(flatOnes).y, 270);
    t.end();
  });
});

test('rotateByAngle turns as map controls do', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    // Map controls start at phi = -90 degrees: 0.5 more, and 0.6 away from straight above
    camera.rotateByAngle(0.5, 0.6);
    camera.redraw();
    var p = scene.getDrawContext().view.position, phi = -Math.PI / 2 + 0.5;
    near(t, p[0], 100 * Math.sin(0.6) * Math.cos(phi), 'x of the camera on its sphere');
    near(t, p[1], 100 * Math.sin(0.6) * Math.sin(phi), 'y');
    near(t, p[2], 100 * Math.cos(0.6), 'z');
    near(t, m.rotate(camera.getOrientation(), [1, 0, 0])[2], 0, 'the camera stays level: it does not roll');
    camera.rotateByAngle(-0.5, -0.6);
    camera.redraw();
    near(t, p[0], 0, 'and back');
    near(t, p[2], 100, 'straight above');

    // From straight above a turn spins the picture about its middle, clockwise
    camera.rotateByAngle(Math.PI / 2, 0);
    camera.redraw();
    var east = project(m, scene, [10, 0, 0]);
    near(t, east.x, 400, 'the point to the right of the middle');
    t.ok(east.y > 301, 'is under it after a quarter turn');
    t.end();
  });
});

test('a zoom keeps the point under the pointer where it is', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.turn(0.2, 0.5, 0.1);
    camera.redraw();
    var view = scene.getDrawContext().view;
    var right = m.rotate(view.orientation, [1, 0, 0]), up = m.rotate(view.orientation, [0, 1, 0]);
    var k = 2 * 100 * Math.tan(FOV / 2) / HEIGHT;
    var under = [0, 1, 2].map(function (i) { return (150 * right[i] + 100 * up[i]) * k; });
    near(t, project(m, scene, under).x, 550, 'a point of the pivot\'s plane under (550, 200)');
    camera.zoomToClientCoordinates(550, 200, 0.5);
    near(t, camera.getDistance(), 50, 'the camera is half as far');
    near(t, project(m, scene, under).x, 550, 'and the point is still under the pointer');
    near(t, project(m, scene, under).y, 200, 'up and down too');
    camera.zoomToClientCoordinates(550, 200, -1);
    near(t, camera.getDistance(), 100, 'zooming out by -1 doubles the distance');
    near(t, project(m, scene, under).y, 200, 'about the same point');

    camera.zoomCenterByScaleFactor(0.2, 0, 0);
    near(t, camera.getDistance(), 80, 'zoomCenterByScaleFactor moves along the line of sight');
    t.end();
  });
});

test('an eased zoom gets there in steps, also while the view moves', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.zoomToClientCoordinates(400, 300, 0.5, true);
    near(t, camera.getDistance(), 100, 'not at once');
    scene.frame(0);
    scene.frame(100);
    t.ok(camera.getDistance() < 100 && camera.getDistance() > 50, 'on its way after 100 ms (' + camera.getDistance() + ')');
    camera.panByAbsoluteOffset(30, 0);
    scene.frame(200);
    scene.frame(200);
    near(t, camera.getDistance(), 50, 'there after 400 ms');
    t.equal(scene.frame(16), 0, 'and it asks for no more frames');
    near(t, project(m, scene, [0, 0, 0]).x, 400 + 30 * 100 / camera.getDistance() * (project(m, scene, [0, 0, 0]).x - 400) / (project(m, scene, [0, 0, 0]).x - 400), 'the pan made on the way is kept', 60);
    t.ok(project(m, scene, [0, 0, 0]).x > 400, 'the pivot went with the pan');
    camera.dispose();
    t.end();
  });
});

test('eased zooms add up', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.zoomToClientCoordinates(400, 300, 0.5, true);
    scene.frame(0);
    scene.frame(100);
    var onTheWay = camera.getDistance();
    t.ok(onTheWay < 100 && onTheWay > 50, 'the first is on its way (' + onTheWay + ')');
    camera.zoomToClientCoordinates(400, 300, 0.5, true);
    scene.frame(0);
    scene.frame(200);
    scene.frame(200);
    near(t, camera.getDistance(), 25, 'two steps that began 100 ms apart get as far as two steps');
    t.equal(scene.frame(16), 0, 'and it asks for no more frames');

    camera.zoomToClientCoordinates(400, 300, 0.5, true);
    scene.frame(0);
    scene.frame(100);
    camera.zoomToClientCoordinates(400, 300, -1, true);
    scene.frame(0);
    scene.frame(200);
    scene.frame(200);
    near(t, camera.getDistance(), 25, 'a step in and a step out end where they began');

    camera.zoomToClientCoordinates(400, 300, 0.5, true);
    scene.frame(0);
    scene.frame(400);
    near(t, camera.getDistance(), 12.5, 'a zoom that has ended leaves nothing to the next');
    camera.zoomToClientCoordinates(400, 300, 0.5, true);
    scene.frame(0);
    scene.frame(400);
    near(t, camera.getDistance(), 6.25);
    camera.dispose();
    t.end();
  });
});

test('the camera stays between the nearest and the farthest it may go', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene({minZoom: 40, maxZoom: 300});
    var camera = m.createOrbit(scene, scene.env);
    camera.zoomToClientCoordinates(400, 300, 0.9);
    near(t, camera.getDistance(), 40, 'no nearer than minZoom');
    camera.zoomToClientCoordinates(400, 300, -20);
    near(t, camera.getDistance(), 300, 'no farther than maxZoom');
    t.equal(m.createOrbit(fakeScene({allowRotation: false}), scene.env).allowRotation, false, 'the scene says whether it may turn');
    t.equal(m.createOrbit(fakeScene({allowRotation: false}), scene.env).allowPinchRotation, false, 'a twist follows that');
    t.equal(camera.allowRotation, true, 'it may, unless told');
    t.end();
  });
});

// A camera that keeps a drawing in reach: `drawing` is what the view would tell it
function limited(m, scene, drawing) {
  var env = {limits: function () { return drawing; }};
  Object.keys(scene.env).forEach(function (key) { env[key] = scene.env[key]; });
  return m.createOrbit(scene, env);
}

// Pixels a unit of the scene takes `r` away
function pixelsPerUnit(r) {
  return HEIGHT / 2 / Math.tan(FOV / 2) / r;
}

test('the camera keeps the drawing in reach', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var drawing = {box: [-10, -10, 0, 10, 10, 0], smallest: 1, free: {x: 0, y: 0, width: WIDTH, height: HEIGHT}};
    var camera = limited(m, scene, drawing);
    camera.redraw();

    camera.panByAbsoluteOffset(5000, 0);
    camera.redraw();
    near(t, project(m, scene, [0, 0, 0]).x, WIDTH, 'a pan stops with the middle of the drawing at the edge of the canvas');
    camera.panByAbsoluteOffset(0, -5000);
    camera.redraw();
    near(t, project(m, scene, [0, 0, 0]).y, 0, 'up too');
    camera.panByAbsoluteOffset(-100, 100);
    camera.redraw();
    var middle = project(m, scene, [0, 0, 0]);
    near(t, middle.x, WIDTH - 100, 'a pan back goes all the way');
    near(t, middle.y, 100, 'both ways');

    camera.zoomToClientCoordinates(400, 300, -1);
    near(t, camera.getDistance(), 100, 'a drawing at a quarter of the size that fills the canvas gets no smaller');
    camera.zoomToClientCoordinates(400, 300, 0.9);
    near(t, camera.getDistance(), 10, 'it gets larger');
    camera.panByAbsoluteOffset(5000, 0);
    camera.redraw();
    near(t, project(m, scene, [-10, 0, 0]).x, WIDTH / 2, 'a drawing larger than the canvas pans until its far edge is in the middle');
    camera.zoomToClientCoordinates(400, 300, -100);
    near(t, 20 * pixelsPerUnit(camera.getDistance()), HEIGHT / 2, 'and shrinks to half the size at which it fills the canvas');
    camera.zoomToClientCoordinates(400, 300, 0.999999);
    near(t, pixelsPerUnit(camera.getDistance()), WIDTH, 'it grows until the smallest node is as large as the canvas');
    t.end();
  });
});

test('a zoom at the limit keeps the point under the pointer', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = limited(m, scene, {box: [-1000, -1000, 0, 1000, 1000, 0], smallest: 1, free: {x: 0, y: 0, width: WIDTH, height: HEIGHT}});
    camera.redraw();
    var before = project(m, scene, [20, 0, 0]);
    camera.zoomToClientCoordinates(before.x, before.y, 0.999999);
    var after = project(m, scene, [20, 0, 0]);
    near(t, pixelsPerUnit(camera.getDistance()), WIDTH, 'the zoom stops at the limit');
    near(t, after.x, before.x, 'and what was under the pointer is still there', 1e-6);
    near(t, after.y, before.y, 'up and down too', 1e-6);
    t.end();
  });
});

test('an eased zoom stops at the limit, and the next one goes all the way', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = limited(m, scene, {box: [-1000, -1000, 0, 1000, 1000, 0], smallest: 1, free: {x: 0, y: 0, width: WIDTH, height: HEIGHT}});
    camera.redraw();
    var closest = pixelsPerUnit(1) / WIDTH;
    camera.zoomToClientCoordinates(400, 300, 0.99, true);
    camera.zoomToClientCoordinates(400, 300, 0.99, true);
    for (var i = 0; i < 40 && scene.frame(16); ++i);
    near(t, camera.getDistance(), closest, 'two quick steps stop at the closest the camera goes', 1e-9);
    camera.zoomToClientCoordinates(400, 300, -1, true);
    for (i = 0; i < 40 && scene.frame(16); ++i);
    near(t, camera.getDistance(), 2 * closest, 'a step out after them is a whole step', 1e-9);
    t.end();
  });
});

test('a camera out of reach stays where it is until it comes back', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var drawing = {box: [-10, -10, 0, 10, 10, 0], smallest: 1, free: {x: 0, y: 0, width: WIDTH, height: HEIGHT}};
    var camera = limited(m, scene, drawing);
    var view = scene.getDrawContext().view;
    camera.redraw();
    // The layout moves the drawing far to the right
    drawing.box = [990, -10, 0, 1010, 10, 0];
    camera.redraw();
    near(t, view.center[0], 0, 'the camera isn\'t pulled after it');
    camera.panByAbsoluteOffset(100, 0);
    camera.redraw();
    near(t, view.center[0], 0, 'a pan away from it does nothing');
    camera.panByAbsoluteOffset(-100, 0);
    camera.redraw();
    near(t, view.center[0], 100 / pixelsPerUnit(100), 'a pan toward it goes');
    camera.zoomToClientCoordinates(400, 300, 0.5);
    near(t, camera.getDistance(), 50, 'and so does a zoom in');

    var free = limited(m, fakeScene(), null);
    free.redraw();
    free.panByAbsoluteOffset(5000, 0);
    free.redraw();
    free.zoomToClientCoordinates(400, 300, -9);
    near(t, free.getDistance(), 1000, 'without a drawing to keep, the camera goes anywhere');
    t.end();
  });
});

test('the pivot moves along the line of sight and the picture stays', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.turn(0.7, -0.4, 0.2);
    camera.redraw();
    var view = scene.getDrawContext().view;
    var position = Array.from(view.position), orientation = camera.getOrientation();
    var some = project(m, scene, [12, -7, 30]);
    camera.setPivotDistance(60);
    camera.redraw();
    near(t, camera.getDistance(), 60, 'the pivot is 60 from the camera');
    position.forEach(function (value, i) { near(t, view.position[i], value, 'the camera stays where it is'); });
    t.same(camera.getOrientation(), orientation, 'turned as it was');
    near(t, project(m, scene, [12, -7, 30]).x, some.x, 'so every point shows where it did');
    near(t, project(m, scene, Array.from(view.center)).depth, 60, 'and the pivot is on the line of sight');
    camera.setPivotDistance(-5);
    camera.setPivotDistance(NaN);
    near(t, camera.getDistance(), 60, 'a distance that is none is left alone');

    // Where the camera sees the plane z = 0
    var plane = camera.sightToPlane();
    camera.setPivotDistance(plane);
    near(t, view.center[2], 0, 'sightToPlane is how far the plane z = 0 is along the line of sight');
    var high = fakeScene();
    high.getDrawContext().view.center[2] = 500;
    high.getDrawContext().view.position[2] = 600;
    var level = m.createOrbit(high, scene.env);
    near(t, level.sightToPlane(), 600, 'from 600 above it, the plane is 600 away');
    level.rotateByAngle(0, Math.PI / 2);
    t.equal(level.sightToPlane(), null, 'a camera that looks along the plane sees no point of it');
    level.rotateByAngle(0, Math.PI / 2);
    t.equal(level.sightToPlane(), null, 'nor one that looks away from it');
    t.end();
  });
});

test('the orientation can be kept and given back', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.rotateByAngle(0.4, 0);
    var flat = camera.getOrientation();
    camera.turn(0.9, 1.4, -0.6);
    camera.setOrientation(flat);
    camera.redraw();
    var p = scene.getDrawContext().view.position;
    near(t, p[0], 0, 'straight above again');
    near(t, p[2], 100, 'at its distance');
    flat.forEach(function (value, i) { near(t, camera.getOrientation()[i], value, 'turned as it was kept'); });
    t.end();
  });
});

test('a pan glides on after a fling and fades', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.panAnimation.start();
    // 10 pixels every 16 ms: 0.625 pixels a ms
    for (var i = 0; i < 12; i++) {
      camera.panByAbsoluteOffset(10, 0);
      camera.redraw();
      scene.frame(16);
    }
    var released = project(m, scene, [0, 0, 0]).x;
    near(t, released, 520, 'the hand carried the view 120 pixels');
    camera.panAnimation.stop();
    var frames = 0;
    while (scene.frame(16) && frames < 2000) frames += 1;
    var glided = project(m, scene, [0, 0, 0]).x - released;
    // the speed at the release, 0.6 of it, fading by e every 342 ms
    t.ok(glided > 0.9 * 0.625 * 0.6 * 342 && glided < 1.05 * 0.625 * 0.6 * 342, 'it glides about 128 pixels on (' + glided + ')');
    t.ok(frames > 30 && frames < 400, 'and comes to rest (' + frames + ' frames)');

    // A hand that stopped before it let go leaves the view where it is
    camera.panAnimation.start();
    for (var j = 0; j < 6; j++) {
      camera.panByAbsoluteOffset(10, 0);
      scene.frame(16);
    }
    for (var k = 0; k < 12; k++) scene.frame(16);
    camera.panAnimation.stop();
    t.equal(scene.frame(16), 0, 'no glide after a rest');

    // cancel() ends a glide
    camera.panAnimation.start();
    for (var n = 0; n < 6; n++) {
      camera.panByAbsoluteOffset(10, 0);
      scene.frame(16);
    }
    camera.panAnimation.stop();
    t.equal(scene.frame(16), 1, 'gliding');
    camera.panAnimation.cancel();
    t.equal(scene.frame(16), 0, 'until it is cancelled');
    t.end();
  });
});

test('a turn glides on too', function (t) {
  return orbit.then(function (m) {
    var scene = fakeScene();
    var camera = m.createOrbit(scene, scene.env);
    camera.rotateAnimation.start();
    for (var i = 0; i < 12; i++) {
      camera.turn(0, -0.02, 0);
      camera.redraw();
      scene.frame(16);
    }
    var before = project(m, scene, [0, 0, 20]).x;
    camera.rotateAnimation.stop();
    var frames = 0;
    while (scene.frame(16) && frames < 2000) frames += 1;
    t.ok(project(m, scene, [0, 0, 20]).x > before + 1, 'the view turns on the way it went');
    t.ok(frames > 10, 'for a while');
    near(t, project(m, scene, [0, 0, 0]).x, 400, 'about the pivot');

    // A slow turn does not glide
    camera.rotateAnimation.start();
    for (var j = 0; j < 12; j++) {
      camera.turn(0, -0.005, 0);
      scene.frame(16);
    }
    camera.rotateAnimation.stop();
    t.equal(scene.frame(16), 0, 'a slow turn stops with the hand');
    camera.dispose();
    t.end();
  });
});
