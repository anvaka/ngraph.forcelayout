// Critic's probe for round 2. It draws the developer's crm-deal-card look wrapped in a reusable
// underlay (a selection halo made AFTER the look, put under the port by around()), and records
// answers to the developers' claims in window.labStatus.probe (render.mjs prints it).
import {shape, text, picture, around, stack, pin, group, nodeMarks, nameBox} from 'ngraph.forcelayout.view';
import * as crm from './crm-deal-card.js';
import * as dep from './dep-package.js';
import * as org from './org-person-card.js';
import * as bio from './bio-pathway-sbgn.js';
import * as mind from './mindmap-underline.js';

const probe = {};
const tryIt = (name, fn) => {
  try { probe[name] = fn(); } catch (error) { probe[name] = 'ERROR: ' + error.message; }
};

// A reusable underlay: any look, with a halo under its port. Made after the look, but around()
// puts the shape it sizes under what it holds, so the halo is drawn under the port
const withHalo = (look, pad, color) => node => {
  let port = look(node);
  if (node.data.selected || node.data.halo) around(shape('box', {color, corner: 1.4}), port, pad);
  return port;
};

// 1. Can a text be measured before it is made? nameBox with no pad and a 1.2 line
tryIt('nameBoxVsText', () => {
  let out = [];
  nodeMarks(() => {
    let port = shape('box', {size: 1});
    for (let [value, size, font, weight] of [['Rahul Mehta', 1.4, undefined, 600], ['$126,500', 2, 'system-ui, sans-serif', 800], ['timestamptz', 1.1, 'ui-monospace, Menlo, monospace', 400]]) {
      let mark = text(value, {size, font, weight});
      pin(mark, port);
      out.push({value, text: mark.size.map(v => +v.toFixed(4)), nameBox: nameBox(value, size, {font, weight, pad: 0, line: 1.2}).map(v => +v.toFixed(4))});
    }
    return port;
  }).of({id: 'n', data: {}});
  return out;
});

// 2. Text widths: a canvas at 14 px against 48 px scaled down, and part by part (no kerning)
tryIt('textWidths', () => {
  let ctx = document.createElement('canvas').getContext('2d');
  let font = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  return ['Rahul Mehta', 'Chief Executive Officer', 'AVATAR Toyota'].map(value => {
    ctx.font = `600 14px ${font}`;
    let at14 = ctx.measureText(value).width;
    ctx.font = `600 48px ${font}`;
    let at48 = ctx.measureText(value).width * 14 / 48;
    let parts = Array.from(value).reduce((sum, c) => sum + ctx.measureText(c).width, 0) * 14 / 48;
    return {value, at14: +at14.toFixed(1), at48scaled: +at48.toFixed(1), partsAt48scaled: +parts.toFixed(1), shortBy: +(1 - parts / at14).toFixed(3)};
  });
});

// 3. The underlay: where is the halo in the draw order?
tryIt('haloOrder', () => {
  let laid = nodeMarks(withHalo(crm.look, 0.8, '#4c9aff66')).of({id: 'x', data: {...crm.nodes[0].data, selected: true}});
  return {under: laid.under, firstMarks: laid.marks.slice(0, 5).map(m => m.name + ' ' + m.width.toFixed(1) + 'x' + m.height.toFixed(1))};
});
// ...on a look whose port is placed by a relation (the mindmap's underline)
tryIt('haloOnMindmap', () => nodeMarks(withHalo(mind.look, 0.5, '#ff000055')).of({id: 'm', data: {...mind.nodes[1].data, halo: true}}).under);

// 4. Data the developers' looks meet in the wild
tryIt('crmUnknownStage', () => nodeMarks(crm.look).of({id: 'a', data: {...crm.nodes[1].data, stage: 'Discovery'}}).marks.length);
tryIt('crmClosedLost', () => nodeMarks(crm.look).of({id: 'b', data: {...crm.nodes[1].data, stage: 'Closed lost', daysInStage: null, closedOn: 'Apr 2'}})
  .marks.filter(m => m.type === 'text').map(m => m.string).filter(s => /null|undefined|NaN/.test(s)));
tryIt('depCriticalBadge', () => {
  let laid = nodeMarks(dep.look).of({id: 'c', data: {...dep.nodes[2].data, vulns: {count: 12, severity: 'critical'}}});
  let pill = laid.marks.filter(m => m.type === 'shape' && m.kind === 'pill').pop();
  let words = laid.marks.find(m => m.type === 'text' && /critical/.test(m.string));
  let shield = laid.marks.filter(m => m.type === 'picture').pop();
  return {pillWidth: +pill.width.toFixed(2), labelLeft: +(shield.x - shield.width / 2).toFixed(2), labelRight: +(words.x + words.width / 2).toFixed(2), pillLeft: +(pill.x - pill.width / 2).toFixed(2), pillRight: +(pill.x + pill.width / 2).toFixed(2)};
});
tryIt('orgLongTitle', () => {
  let laid = nodeMarks(org.look).of({id: 'd', data: {...org.nodes[1].data, title: 'Senior Vice President, Global Platform Engineering'}});
  let title = laid.marks.find(m => m.type === 'text' && /Senior/.test(m.string));
  return {cardRight: +(laid.port.size[0] / 2).toFixed(2), titleRight: +(title.x + title.width / 2).toFixed(2)};
});
tryIt('bioTwoVariablesOnTop', () => {
  let laid = nodeMarks(bio.look).of({id: 'e', data: {class: 'macromolecule', label: 'EGFR', unitsOfInformation: ['mt:prot'], stateVariables: [{variable: 'Y1068', value: 'P', side: 'top'}, {variable: 'Y1173', value: 'P', side: 'top'}]}});
  return laid.marks.filter(m => m.type === 'text' && /@/.test(m.string)).map(m => `${m.string} at ${m.x.toFixed(2)},${m.y.toFixed(2)}`);
});

// 5. Round 1's bug: a mark pinned to a group of the port
tryIt('pinToGroup', () => nodeMarks(() => {
  let port = shape('disc', {size: 2});
  pin(shape('disc', {size: 0.5, color: '#f00'}), group(port), 'top-left');
  return port;
}).of({id: 'g', data: {}}).marks.length);

// 6. The errors a developer meets
const mistake = (name, look) => tryIt('error: ' + name, () => { nodeMarks(look).of({id: 'z', data: {}}); return 'no error'; });
mistake('placed twice', () => { let p = shape('disc', {size: 1}); let t = text('a'); pin(t, p, 'top'); pin(t, p, 'bottom'); return p; });
mistake('made, not tied', () => { let p = shape('disc', {size: 1}); text('lost'); return p; });
mistake('shape nothing sizes', () => { let p = shape('disc', {size: 1}); pin(shape('box'), p); return p; });
mistake('around a picture', () => { let p = shape('disc', {size: 1}); around(picture('<svg/>'), text('a')); return p; });
mistake('stack align baseline', () => { let p = shape('disc', {size: 1}); stack('right', [text('a'), text('b')], {align: 'baseline'}); return p; });
mistake('pin anchor baseline', () => { let p = shape('disc', {size: 1}); pin(text('a'), p, 'top', {anchor: 'baseline'}); return p; });
mistake('circle', () => { let p = shape('disc', {size: 1}); let a = text('a'), b = text('b'); pin(a, b, 'right', {axis: 'x'}); pin(b, a, 'left', {axis: 'x'}); pin(a, p, 'top', {axis: 'y'}); pin(b, p, 'bottom', {axis: 'y'}); return p; });
mistake('stroke option', () => shape('disc', {size: 1, stroke: '#000'}));
mistake('port is a text', () => text('a'));
let shared = null;
tryIt('error: mark shared by two nodes', () => {
  let marks = nodeMarks(node => { let p = shape('disc', {size: 1}); if (!shared) shared = text('shared'); pin(shared, p, 'top'); return p; });
  marks.of({id: 'one', data: {}});
  marks.of({id: 'two', data: {}});
  return 'no error';
});

if (typeof window !== 'undefined' && window.labStatus) window.labStatus.probe = probe;

export const nodes = crm.nodes.map((node, i) => (i === 1 ? {...node, data: {...node.data, selected: true}} : node));
export const links = crm.links;
export const look = withHalo(crm.look, 0.8, '#4c9aff66');
export const options = crm.options;
