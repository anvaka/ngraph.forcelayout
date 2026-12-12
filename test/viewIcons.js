var test = require('tap').test;

// The icons of modules/view: the parts that run without WebGL or a page
var layout = import('../modules/view/icons/layout.js');

function near(t, actual, expected, message) {
  t.ok(Math.abs(actual - expected) < 1e-6, (message || '') + ' (' + actual + ' for ' + expected + ')');
}

test('icons: a source is the markup of an SVG, a URL, or something to draw', function (t) {
  return layout.then(function (m) {
    t.equal(m.sourceKind('<svg viewBox="0 0 24 24"></svg>'), 'svg');
    t.equal(m.sourceKind('  \n<?xml version="1.0"?><svg></svg>'), 'svg', 'markup may start with space or a prolog');
    t.equal(m.sourceKind('icons/heart.svg'), 'url');
    t.equal(m.sourceKind('data:image/png;base64,AAAA'), 'url', 'a data: URL is a URL');
    t.equal(m.sourceKind({width: 10, height: 10}), 'image', 'an image, a canvas or a bitmap');
    t.equal(m.sourceKind(function () {}), 'draw', 'a function that draws with a canvas context');
    t.equal(m.sourceKind(''), null);
    t.equal(m.sourceKind('   '), null);
    t.equal(m.sourceKind(null), null);
    t.equal(m.sourceKind(undefined), null);
    t.equal(m.sourceKind(7), null);
    t.end();
  });
});

test('icons: an SVG gets what a browser needs to draw it as an image', function (t) {
  return layout.then(function (m) {
    var bare = m.sizedSvg('<svg viewBox="0 0 24 12"><path d="M0 0h24"/></svg>');
    t.ok(/<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="24" height="12" viewBox/.test(bare), 'the namespace, and a width and a height from the viewBox: ' + bare);
    t.ok(/<path d="M0 0h24"\/><\/svg>$/.test(bare), 'the rest is as it was');

    var whole = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"></svg>';
    t.equal(m.sizedSvg(whole), whole, 'an SVG that has them is not touched');

    var comma = m.sizedSvg('<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox=\'0,0,30,40\'/>');
    t.ok(/width="30" height="40"/.test(comma), 'a viewBox with commas and single quotes');
    t.ok(/^<\?xml version="1.0"\?>\n<svg width/.test(comma), 'what is before the root stays before it');

    var none = m.sizedSvg('<svg xmlns="http://www.w3.org/2000/svg"><circle r="5"/></svg>');
    t.ok(/width="100" height="100"/.test(none), 'without a viewBox: 100 by 100');

    var half = m.sizedSvg('<svg xmlns="http://www.w3.org/2000/svg" width="10" viewBox="0 0 20 40"/>');
    t.ok(/height="40"/.test(half) && half.match(/width=/g).length === 1, 'only what is missing is added');

    var stroke = m.sizedSvg('<svg xmlns="http://www.w3.org/2000/svg" stroke-width="2" viewBox="0 0 8 8"/>');
    t.ok(/ width="8" height="8"/.test(stroke), 'stroke-width is not a width');

    t.equal(m.sizedSvg('not an svg'), 'not an svg');
    t.end();
  });
});

test('icons: the atlas gives every icon a cell, smaller cells when there are many', function (t) {
  return layout.then(function (m) {
    t.same(m.planAtlas(13, 64, 2048), {cell: 64, columns: 4, rows: 4, width: 256, height: 256, capacity: 16});
    t.same(m.planAtlas(1, 64, 2048), {cell: 64, columns: 1, rows: 1, width: 64, height: 64, capacity: 1});
    t.same(m.planAtlas(0, 64, 2048), {cell: 64, columns: 1, rows: 1, width: 64, height: 64, capacity: 1}, 'no icon yet: room for one');
    t.same(m.planAtlas(5, 64, 2048), {cell: 64, columns: 4, rows: 2, width: 256, height: 128, capacity: 8}, 'no more rows than needed');
    t.equal(m.planAtlas(13, 100, 2048).cell, 128, 'a cell is a power of two');
    t.equal(m.planAtlas(64, 256, 2048).cell, 256, '64 icons fit at 256 texels');
    t.equal(m.planAtlas(65, 256, 2048).cell, 128, 'one more: half the cell');
    t.equal(m.planAtlas(1000, 256, 2048).cell, 64);
    var many = m.planAtlas(16000, 256, 2048);
    t.equal(many.cell, 16);
    t.ok(many.capacity >= 16000 && many.width <= 2048 && many.height <= 2048, 'all in one texture');
    var tooMany = m.planAtlas(100000, 64, 2048);
    t.equal(tooMany.cell, m.SMALLEST, 'cells get no smaller than the smallest');
    t.equal(tooMany.capacity, 128 * 128, 'the icons past the last cell have none');
    t.equal(m.planAtlas(4, 1024, 512).cell, 256, 'a small texture: 4 icons at 256 each');
    t.equal(m.planAtlas(1, 1024, 512).cell, 512, 'a cell is no larger than the texture');
    t.equal(m.planAtlas(3, 4, 2048).cell, m.SMALLEST);
    t.end();
  });
});

test('icons: cells grow as icons show larger on the screen', function (t) {
  return layout.then(function (m) {
    t.equal(m.cellFor(0, 1, 64, 256), 64, 'at least the least');
    t.equal(m.cellFor(40, 1, 64, 256), 64);
    t.equal(m.cellFor(80, 1, 64, 256), 64, 'an icon may be a quarter larger than its image');
    t.equal(m.cellFor(81, 1, 64, 256), 128);
    t.equal(m.cellFor(40, 3, 64, 256), 128, 'counted in the pixels of the device');
    t.equal(m.cellFor(5000, 2, 64, 256), 256, 'at most the most');
    t.equal(m.cellFor(5000, 2, 64, 32), 64, 'a most below the least is the least');
    t.equal(m.powerOfTwo(1), 1);
    t.equal(m.powerOfTwo(65), 128);
    t.end();
  });
});

test('icons: an icon keeps its proportions in its cell, with a margin around it', function (t) {
  return layout.then(function (m) {
    var plan = m.planAtlas(13, 64, 2048);
    var first = m.cellOf(plan, 0, 1);
    t.same([first.cellX, first.cellY, first.left, first.top, first.width, first.height], [0, 0, 1, 1, 62, 62], 'a square icon fills its cell but for the margin');
    t.same(first.uv, [0, 0, 0.25, 0.25], 'its quad takes the margin with it');
    near(t, first.grow[0], 64 / 62, 'and is that much larger than the icon');

    var sixth = m.cellOf(plan, 5, 1);
    t.same([sixth.cellX, sixth.cellY], [64, 64], 'cells go in rows');

    var wide = m.cellOf(plan, 2, 2);
    t.same([wide.left, wide.top, wide.width, wide.height], [1, 16, 62, 31], 'a wide icon is in the middle of its cell');
    near(t, wide.uv[1], (16 - 1) / 256, 'its quad is as flat');
    near(t, wide.uv[3], (16 + 31 + 1) / 256);
    near(t, wide.grow[1], 33 / 31);

    var tall = m.cellOf(plan, 0, 0.5);
    t.same([tall.left, tall.top, tall.width, tall.height], [16, 1, 31, 62]);
    t.same(m.cellOf(plan, 0, 0).width, 62, 'an icon that has no proportions yet is square');
    t.same(m.cellOf(plan, 0, NaN).height, 62);
    t.equal(m.cellOf(plan, 0, 1000).height, 1, 'however wide, an icon is a texel high');
    t.end();
  });
});

test('icons: an icon takes the room its node\'s outline leaves', function (t) {
  return Promise.all([layout, import('../modules/view/shapes.js')]).then(function (mods) {
    var m = mods[0], KINDS = mods[1].KINDS;
    var disc = m.placeIcon(KINDS.disc, 10, 0, 1, 1);
    near(t, disc.width, Math.SQRT1_2, 'the square in a disc');
    near(t, disc.height, Math.SQRT1_2);
    near(t, disc.lift, 0);
    near(t, m.placeIcon(KINDS.disc, 10, 0, 1, 0.5).width, 0.5 * Math.SQRT1_2, 'times the size asked for');

    var wide = m.placeIcon(KINDS.disc, 10, 0, 2, 1);
    near(t, wide.width, Math.SQRT1_2, 'a wide icon is as wide as the room');
    near(t, wide.height, Math.SQRT1_2 / 2, 'and half as high');
    var tall = m.placeIcon(KINDS.disc, 10, 0, 0.5, 1);
    near(t, tall.height, Math.SQRT1_2);
    near(t, tall.width, Math.SQRT1_2 / 2);

    var rect = m.placeIcon(KINDS.rect, 30, 10, 1, 1);
    near(t, rect.height, 1, 'in a box: as high as the box');
    near(t, rect.width, 1 / 3, 'and as wide as it is high');

    var pill = m.iconRoom(KINDS.pill, 30, 10);
    near(t, pill.height, 10 * Math.SQRT1_2, 'a pill is a disc at each end');
    near(t, pill.width, 30 - 10 * (1 - Math.SQRT1_2));

    var triangle = m.placeIcon(KINDS.triangle, 10, 10, 1, 1);
    near(t, triangle.width, 0.5);
    near(t, triangle.lift, -0.25, 'in a triangle the room is on its base');
    near(t, m.placeIcon(KINDS.diamond, 10, 20, 1, 1).width, 0.5, 'the middle of a diamond');
    near(t, m.placeIcon(KINDS.diamond, 10, 20, 1, 1).height, 0.25);
    t.ok(m.placeIcon(KINDS.box, 10, 10, 1, 1).width < 1, 'a box keeps its round corners free');
    t.ok(m.placeIcon(KINDS.hexagon, 10, 10, 1, 1).width <= 0.7);
    near(t, m.placeIcon(KINDS.ellipse, 20, 10, 1, 1).height, Math.SQRT1_2);

    t.equal(m.placeIcon(KINDS.disc, 0, 0, 1, 1), null, 'a node that is not drawn has no icon');
    t.equal(m.placeIcon(KINDS.disc, 10, 0, 1, 0), null, 'nor has an icon of no size');
    near(t, m.placeIcon(KINDS.disc, 10, 0, 0, 1).width, Math.SQRT1_2, 'an icon without proportions is square');
    t.end();
  });
});
