// Nodes as boxes with their names in them. The view draws discs; an idea may give a node a
// width and a height instead (prototypes/sizes does), and this module of the view draws those
// on a canvas of its own over the view's canvas, at the size the layout knows.
//
//   let boxes = view.use(drawBoxes, {canvas});
//   boxes.show({sizeOf: node => [width, height], colorOf: node => 0xRRGGBBAA});
//   boxes.show(null); // discs again
//
// A box of the layout has its sides along the layout's axes, and a name is read level. So while
// boxes show, the layout's x axis stays level on the screen: a turn that the view made (the fit
// module turns a settled 2D drawing to the long side of the screen) is undone, and the camera
// doesn't turn again. Boxes are for layouts in 2D.
//
// It is a demo of the layout, not a renderer: hover and selection don't mark a box, and every
// name is drawn on every frame, which is fine for a few thousand nodes.

// A box is this many times as high as its letters, and has this much of a letter's height as
// room at each end
const LINE = 1.6;
const PAD = 0.6;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
// Letters smaller than this many pixels are not drawn: the box alone shows then
const LEAST_LETTERS = 5;

/** The name a node shows: its label, its name, or its id (as the view's labels do) */
export function nameOf(node) {
  let data = node.data;
  if (data && typeof data.label === 'string' && data.label) return data.label;
  if (data && typeof data.name === 'string' && data.name) return data.name;
  return String(node.id);
}

let ruler = null;

/** [width, height] of a box around `text` with letters `letters` high, in the letters' units */
export function boxAround(text, letters) {
  if (!ruler) ruler = document.createElement('canvas').getContext('2d');
  // Measured at a size near the one names are read at: a system font sets small letters wider
  ruler.font = '16px ' + FONT;
  let width = ruler.measureText(text).width / 16;
  return [(width + 2 * PAD) * letters, LINE * letters];
}

export default {
  name: 'boxes',
  attach(ctx, options = {}) {
    let host = options.canvas;
    let overlay = document.createElement('canvas');
    // Pointers go through to the view's canvas
    overlay.style.cssText = 'position: fixed; pointer-events: none; display: none;';
    host.insertAdjacentElement('afterend', overlay);
    let pen = overlay.getContext('2d');
    // [{node, width, height, text, fill, ink}], or null while nodes are discs
    let items = null;
    let visible = [];
    // Whether the camera could turn before the boxes showed
    let couldTurn;

    ctx.onFrame(draw);

    return {
      show(boxes) {
        items = boxes ? collect(boxes) : null;
        overlay.style.display = items ? 'block' : 'none';
        keepLevel(!!items);
        ctx.view.invalidate();
      },
      dispose() {
        items = null;
        overlay.remove();
      }
    };

    function keepLevel(on) {
      let camera = ctx.view.getCamera && ctx.view.getCamera();
      if (!camera) return;
      if (!on) {
        if (couldTurn !== undefined) camera.allowRotation = couldTurn;
        couldTurn = undefined;
        return;
      }
      if (couldTurn === undefined) couldTurn = camera.allowRotation;
      let angle = angleOfX();
      if (Math.abs(angle) > 0.002) {
        // Which way the camera's angle turns the screen is measured, as the fit module does
        camera.allowRotation = true;
        camera.rotateByAngle(0.01, 0);
        camera.redraw();
        let shift = turn(angleOfX() - angle);
        camera.rotateByAngle(-0.01, 0);
        if (shift) camera.rotateByAngle(-angle * 0.01 / shift, 0);
        camera.redraw();
        // The drawing has another shape on the screen now
        let fit = ctx.get && ctx.get('fit');
        if (fit && fit.following()) fit.fit();
      }
      camera.allowRotation = false;
    }

    // The angle of the layout's x axis on the screen: 0 when it is level
    function angleOfX() {
      let from = ctx.toScreen(0, 0, 0), to = ctx.toScreen(1, 0, 0);
      return from && to ? Math.atan2(to.y - from.y, to.x - from.x) : 0;
    }

    function turn(angle) {
      while (angle > Math.PI) angle -= 2 * Math.PI;
      while (angle < -Math.PI) angle += 2 * Math.PI;
      return angle;
    }

    function collect({sizeOf, colorOf}) {
      let found = [];
      ctx.graph.forEachNode(node => {
        let size = sizeOf(node);
        if (!Array.isArray(size)) return;
        let color = colorOf(node) >>> 0;
        let r = color >>> 24, g = (color >>> 16) & 255, b = (color >>> 8) & 255;
        found.push({
          node,
          width: size[0],
          height: size[1],
          text: nameOf(node),
          fill: `rgb(${r}, ${g}, ${b})`,
          // Dark letters on a light box, light letters on a dark one
          ink: 0.299 * r + 0.587 * g + 0.114 * b > 140 ? '#0e1624' : '#ffffff'
        });
      });
      return found;
    }

    function draw() {
      if (!items) return;
      let layout = ctx.view.getLayout();
      let rect = host.getBoundingClientRect();
      let ratio = window.devicePixelRatio || 1;
      let width = Math.round(rect.width * ratio), height = Math.round(rect.height * ratio);
      if (overlay.width !== width || overlay.height !== height) {
        overlay.width = width;
        overlay.height = height;
      }
      overlay.style.left = rect.left + 'px';
      overlay.style.top = rect.top + 'px';
      overlay.style.width = rect.width + 'px';
      overlay.style.height = rect.height + 'px';
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.clearRect(0, 0, rect.width, rect.height);

      visible.length = 0;
      for (let i = 0; i < items.length; ++i) {
        let item = items[i];
        if (!layout.getBody(item.node.id)) continue;
        let pos = layout.getNodePosition(item.node.id);
        let at = ctx.toScreen(pos.x, pos.y || 0, 0);
        if (!at) continue;
        let w = item.width * at.scale, h = item.height * at.scale;
        if (at.x + w / 2 < 0 || at.x - w / 2 > rect.width || at.y + h / 2 < 0 || at.y - h / 2 > rect.height) continue;
        visible.push({item, x: at.x, y: at.y, w, h});
      }

      pen.textAlign = 'center';
      pen.textBaseline = 'middle';
      pen.lineWidth = 1;
      // The canvas shows between two boxes that touch or overlap
      pen.strokeStyle = options.background || '#0e1624';
      for (let i = 0; i < visible.length; ++i) {
        let box = visible[i];
        let left = box.x - box.w / 2, top = box.y - box.h / 2;
        pen.fillStyle = box.item.fill;
        pen.beginPath();
        pen.roundRect(left, top, box.w, box.h, Math.min(box.h / 4, 6));
        pen.fill();
        pen.stroke();
        let letters = box.h / LINE;
        if (letters < LEAST_LETTERS) continue;
        pen.font = letters + 'px ' + FONT;
        pen.fillStyle = box.item.ink;
        pen.fillText(box.item.text, box.x, box.y + letters * 0.04);
      }
    }
  }
};
