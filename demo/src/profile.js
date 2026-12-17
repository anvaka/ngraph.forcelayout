// Where a page's time goes, on a device we can not attach a profiler to: open a demo page with
// ?profile and, once it draws and has been still for a second, it shows a report to copy. The
// report times every WebGL call (shaders compile and programs link in some of them, and a
// driver may wait for that in the first draw that uses a program), each animation frame's
// callbacks, the long tasks, the gaps between frames, errors, and the steps a page marks. Load it
// before anything makes a WebGL context, and only with ?profile, so other visitors do not
// download it (schema/main.js does so). Without ?profile it does nothing.
//
//   const {profile} = await import('../profile.js');
//   profile.mark('layout');   // a step of the page, as it ends
//   profile.done();           // the page has drawn what it opens with: report once it is still

const on = typeof location !== 'undefined' && new URLSearchParams(location.search).has('profile');
const QUIET = 1000;          // report after this long with no frame slower than SLOW
const SLOW = 100;            // a gap between frames this long is one to list (ms)
const LONGEST = 120000;      // report after this long whatever happens
const LISTED = 12;           // how many of the slowest calls, tasks and frames to list

export const profile = on ? createProfile() : {mark() {}, done() {}};

function createProfile() {
  const now = () => performance.now();
  const marks = [];
  const calls = new Map();       // name: {count, total, most}
  const slowCalls = [];          // [at, name, ms, about]
  const longTasks = [];          // [at, ms]
  const gaps = [];               // [at, ms]: frames that came late
  const callbacks = [];          // [at, ms]: animation frame callbacks that took long
  const sources = new WeakMap(); // shader: its source's length
  const programs = new WeakMap();// program: its shaders' lengths
  const distinct = new Set();
  let shaderChars = 0, shaders = 0;
  let gpu = null;
  let doneAt = -1, lastFrame = -1, quietSince = -1, reported = false;
  let canvas = null;
  const errors = [];            // [at, message, where]: a page that throws may never be done
  const after = [];             // the first frames after the page is done: when the drawing shows

  if (typeof PerformanceObserver !== 'undefined') {
    try {
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) longTasks.push([entry.startTime, entry.duration]);
      }).observe({type: 'longtask', buffered: true});
    } catch (e) { /* (no long tasks in this browser) */ }
  }

  const failed = (message, stack) => {
    const where = String(stack || '').split('\n').map(line => line.trim()).filter(line => /:\d+:\d+/.test(line)).slice(0, 2).join(' < ');
    errors.push([now(), String(message), where]);
  };
  window.addEventListener('error', event => failed(event.message, event.error && event.error.stack));
  window.addEventListener('unhandledrejection', event => {
    const reason = event.reason;
    failed(reason && reason.message ? reason.message : reason, reason && reason.stack);
  });

  // Every call of a WebGL context, and of the extension that draws instances, timed
  const record = (name, ms, about) => {
    let c = calls.get(name);
    if (!c) calls.set(name, c = {count: 0, total: 0, most: 0});
    c.count += 1; c.total += ms; c.most = Math.max(c.most, ms);
    if (ms > 20) slowCalls.push([now() - ms, name, ms, about || '']);
  };
  const timeAll = (target, prefix, abouts = {}) => {
    for (const name of Object.getOwnPropertyNames(target)) {
      const d = Object.getOwnPropertyDescriptor(target, name);
      if (!d || typeof d.value !== 'function' || name === 'constructor') continue;
      const f = d.value, about = abouts[name];
      target[name] = function (...args) {
        const t0 = now();
        const result = f.apply(this, args);
        record(prefix + name, now() - t0, about ? about(args, result) : '');
        return result;
      };
    }
  };
  const abouts = {
    shaderSource([shader, source]) {
      sources.set(shader, source.length);
      shaders += 1; shaderChars += source.length; distinct.add(source);
      return source.length + ' chars';
    },
    compileShader: ([shader]) => (sources.get(shader) || 0) + ' chars',
    getShaderParameter: ([shader]) => (sources.get(shader) || 0) + ' chars',
    attachShader([program, shader]) {
      programs.set(program, (programs.get(program) || []).concat(sources.get(shader) || 0));
      return '';
    },
    linkProgram: ([program]) => (programs.get(program) || []).join('+') + ' chars',
    getProgramParameter: ([program]) => (programs.get(program) || []).join('+') + ' chars',
    getExtension([name], extension) {
      if (extension && name === 'ANGLE_instanced_arrays' && !extension.__timed) {
        timeAll(Object.getPrototypeOf(extension), 'ext.');
        Object.getPrototypeOf(extension).__timed = true;
      }
      return '';
    }
  };
  for (const C of [globalThis.WebGLRenderingContext, globalThis.WebGL2RenderingContext]) {
    if (C) timeAll(C.prototype, '', abouts);
  }
  // The device's GPU, from the first context made
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    const t0 = now();
    const gl = getContext.call(this, type, options);
    record('getContext ' + type, now() - t0);
    if (gl && !gpu && /webgl/.test(type)) {
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      gpu = {
        type,
        renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
        vendor: info ? gl.getParameter(info.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR),
        parallel: !!gl.getExtension('KHR_parallel_shader_compile')
      };
    }
    // (the last canvas a context was made for: a page may make one first only to test for WebGL)
    if (gl && /webgl/.test(type)) canvas = this;
    return gl;
  };
  // Each animation frame's callbacks, and the frames themselves
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = callback => raf(time => {
    const t0 = now();
    callback(time);
    const ms = now() - t0;
    if (ms > 50) callbacks.push([t0, ms]);
  });
  const watch = () => {
    const t = now();
    if (lastFrame >= 0 && t - lastFrame > SLOW) { gaps.push([lastFrame, t - lastFrame]); quietSince = t; }
    if (doneAt >= 0 && after.length < 4) after.push(t);
    lastFrame = t;
    if (doneAt >= 0 && quietSince < doneAt) quietSince = Math.max(doneAt, quietSince);
    const erred = errors.length && t - errors[errors.length - 1][0] > QUIET;
    if (!reported && ((doneAt >= 0 && t - quietSince > QUIET) || erred || t > LONGEST)) { report(); return; }
    raf(watch);
  };
  raf(watch);

  function report() {
    reported = true;
    marks.push(['reported', now()]);
    const ms = v => Math.round(v);
    const lines = [];
    const nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    lines.push('profile ' + location.pathname + location.search);
    lines.push(navigator.userAgent);
    lines.push(`screen ${screen.width}×${screen.height} @${devicePixelRatio}, window ${innerWidth}×${innerHeight}`);
    if (gpu) lines.push(`gpu ${gpu.vendor} / ${gpu.renderer}; ${gpu.type}; canvas ${canvas.width}×${canvas.height}; parallel compile ${gpu.parallel ? 'yes' : 'no'}`);
    if (nav) lines.push(`page: response ${ms(nav.responseEnd)} ms, DOM ready ${ms(nav.domContentLoadedEventEnd)}, load ${ms(nav.loadEventEnd)}`);
    lines.push('marks: ' + marks.map(([name, at]) => `${name} ${ms(at)}`).join(', '));
    lines.push(`errors ${errors.length}` + errors.map(([at, message, where]) => `\n  error ${ms(at)}: ${message} (${where})`).join(''));
    lines.push('first frames after done: ' + (after.length ? after.map(ms).join(', ') : '-'));
    const top = list => list.slice().sort((a, b) => b[1] - a[1]).slice(0, LISTED);
    const total = list => ms(list.reduce((s, [, d]) => s + d, 0));
    lines.push(`long tasks ${longTasks.length}, ${total(longTasks)} ms: ` + top(longTasks).map(([at, d]) => `${ms(d)}@${ms(at)}`).join(' '));
    lines.push(`late frames ${gaps.length}, ${total(gaps)} ms: ` + top(gaps).map(([at, d]) => `${ms(d)}@${ms(at)}`).join(' '));
    lines.push(`slow frame callbacks ${callbacks.length}, ${total(callbacks)} ms: ` + top(callbacks).map(([at, d]) => `${ms(d)}@${ms(at)}`).join(' '));
    lines.push(`shaders ${shaders} (${distinct.size} distinct), ${shaderChars} chars`);
    lines.push('gl by time (count, total, most):');
    for (const [name, c] of [...calls].sort((a, b) => b[1].total - a[1].total).slice(0, LISTED)) {
      if (c.total >= 1) lines.push(`  ${name} ${c.count}, ${ms(c.total)}, ${ms(c.most)}`);
    }
    lines.push('gl calls over 20 ms (at, ms):');
    for (const [at, name, d, about] of slowCalls.slice().sort((a, b) => b[2] - a[2]).slice(0, 2 * LISTED)) {
      lines.push(`  ${ms(at)} ${name} ${ms(d)} ${about}`);
    }
    show(lines.join('\n'));
  }

  function show(text) {
    const panel = document.createElement('div');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Profile');
    panel.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:1000;background:#fff;border:1px solid #1f2328;border-radius:6px;padding:8px;font:12px/1.35 system-ui,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.2)';
    const area = document.createElement('textarea');
    area.readOnly = true;
    area.value = text;
    area.style.cssText = 'width:100%;box-sizing:border-box;height:40vh;font:11px/1.3 ui-monospace,Menlo,monospace;white-space:pre;';
    const copy = document.createElement('button');
    copy.textContent = 'Copy the profile';
    const close = document.createElement('button');
    close.textContent = 'Close';
    for (const b of [copy, close]) b.style.cssText = 'margin:6px 6px 0 0;padding:8px 12px;font:inherit;';
    copy.onclick = () => {
      const copied = () => { copy.textContent = 'Copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(copied, select);
      else select();
      function select() { area.focus(); area.select(); if (document.execCommand('copy')) copied(); }
    };
    close.onclick = () => panel.remove();
    panel.append(area, copy, close);
    document.body.append(panel);
    window.profileReport = text;
  }

  return {
    mark(name) { marks.push([name, now()]); },
    done() { if (doneAt < 0) { doneAt = now(); marks.push(['done', doneAt]); } }
  };
}
