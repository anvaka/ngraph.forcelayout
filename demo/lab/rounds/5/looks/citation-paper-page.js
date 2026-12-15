// Citation map: a page with a folded corner, sized by citations and shaded by year, the count in
// it (or above it when it does not fit), an author-year byline, the title, the venue and a
// sparkline of citations per year under it. Seed papers get an orange frame with a tab.
import {shape, text, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'bahdanau2014', data: {first_author: 'Bahdanau', year: 2014, title: 'Neural Machine Translation by Jointly Learning to Align and Translate', venue: 'ICLR', preprint: false, citations: 31750, citations_per_year: [50, 400, 1200, 2300, 3400, 4000, 4100, 3800, 3300, 2900, 2600, 2300, 1400], seed: false, saved: true}},
  {id: 'vaswani2017', data: {first_author: 'Vaswani', year: 2017, title: 'Attention Is All You Need', venue: 'NeurIPS', preprint: false, citations: 171930, citations_per_year: [30, 1500, 4800, 9600, 15000, 22000, 32000, 38000, 34000, 15000], seed: true, saved: true}},
  {id: 'devlin2019', data: {first_author: 'Devlin', year: 2019, title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', venue: 'NAACL', preprint: false, citations: 128200, citations_per_year: [200, 6000, 13000, 18000, 22000, 24000, 21000, 16000, 8000], seed: false, saved: false}},
  {id: 'kaplan2020', data: {first_author: 'Kaplan', year: 2020, title: 'Scaling Laws for Neural Language Models', venue: 'arXiv', preprint: true, citations: 5900, citations_per_year: [200, 400, 700, 1200, 1400, 1300, 700], seed: false, saved: false}}
];
// From the citing paper to the cited one
export const links = [['vaswani2017', 'bahdanau2014'], ['devlin2019', 'vaswani2017'], ['kaplan2020', 'vaswani2017']];

// The mockup's pixels, 4 to a scene unit
const S = 4;
const u = v => v / S;
const SANS = 'system-ui, sans-serif';
const EDGE = '#1e3a6e73';
const YEARS = [[2024, '#1d3d75'], [2022, '#2a5297'], [2020, '#3a68b0'], [2019, '#4676c0'], [2018, '#5383cb'], [2017, '#5f8fd3'], [2016, '#9dbce8'], [0, '#c7d9f2']];
const yearColor = year => YEARS.find(([from]) => year >= from)[1];

// 172k, 128k, 31.8k, 5.9k
function short(n) {
  if (n >= 100000) return Math.round(n / 1000) + 'k';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(n);
}

// At most two lines of about 30 letters, the second cut with an ellipsis
function wrap(title, width = 30) {
  let lines = [''];
  let words = title.split(' ');
  for (let i = 0; i < words.length; ++i) {
    let line = lines[lines.length - 1];
    let next = line ? line + ' ' + words[i] : words[i];
    if (next.length <= width || !line) { lines[lines.length - 1] = next; continue; }
    if (lines.length === 2) { lines[1] = line + '…'; return lines; }
    lines.push(words[i]);
  }
  return lines;
}

export function look(node) {
  let d = node.data;
  let wide = Math.min(72, Math.max(20, 16 + 0.12 * Math.sqrt(d.citations)));
  let w = u(wide), h = 1.3 * w, f = 0.24 * w;
  let tone = yearColor(d.year);
  let fill = d.preprint ? '#ffffff' : tone;
  let dark = !d.preprint && d.year >= 2017;

  // Links end at the paper: its page (or the seed's frame), the count over a small page and the
  // caption under it are its ends, so a link stops at the one it meets first and never runs
  // under the paper's own words
  let page = shape('rect', {size: [w, h], color: fill, name: 'page', end: d.seed ? undefined : 'paper',
    stroke: d.preprint ? {width: u(1.5), color: tone, dash: [u(3), u(2)]} : {width: u(1), color: EDGE}});
  // The cut corner: the page's top right corner in the background's color, its legs a little
  // outside the page so that no smoothed edge of the page's stroke shows past it
  let e = u(1);
  pin(shape('diamond', {size: 2 * (f + 2 * e), color: '#ffffff', sweep: [180, 270], name: 'cut'}), page, [1, 1], {offset: [e, e]});
  // The fold: a right triangle whose right angle points into the page; its stroke runs along the cut
  let fold = shape('diamond', {size: 2 * f, sweep: [0, 90], name: 'fold',
    color: d.preprint ? 0 : '#ffffff8c',
    stroke: d.preprint ? {width: u(1.5), color: tone, dash: [u(3), u(2)]} : {width: u(1), color: EDGE}});
  pin(fold, page, [1, 1], {offset: [-f, -f]});
  let leg = d.preprint ? {width: u(1.2), color: tone} : {width: u(1), color: EDGE};
  pin(shape('rect', {size: [leg.width, f], color: leg.color, name: 'fold leg'}), page, [1, 1], {anchor: [0.5, 1], offset: [-f, 0]});
  pin(shape('rect', {size: [f, leg.width], color: leg.color, name: 'fold foot'}), page, [1, 1], {anchor: [1, 0.5], offset: [0, -f]});

  if (wide >= 40) {
    let size = u(0.25 * wide);
    pin(text(short(d.citations), {size, weight: 700, font: SANS, color: dark ? '#ffffff' : '#1f2937'}), page, 'center', {anchor: 'baseline', offset: [0, -0.35 * size]});
    let ink = dark ? '#ffffff73' : EDGE;
    pin(shape('pill', {size: [0.6 * w, u(1.5)], color: ink, name: 'line 1'}), page, [0.2, 0.2], {anchor: [0, 0.5]});
    pin(shape('pill', {size: [0.42 * w, u(1.5)], color: ink, name: 'line 2'}), page, [0.2, 0.12], {anchor: [0, 0.5]});
  } else {
    let count = text(short(d.citations), {size: u(10), weight: 700, font: SANS, color: '#4b5563'});
    pin(count, page, [0.5, 1], {anchor: 'baseline', offset: [0, u(5)]});
    pin(shape('rect', {color: 0, end: 'paper', name: 'count end', size: count.size}), count, 'center');
  }

  if (d.saved) {
    let long = Math.max(10, 0.2 * 1.3 * wide);
    let ribbon = shape('rect', {size: [u(8), u(long + 1)], color: '#10b981', stroke: {width: u(1), color: '#ffffff'}, name: 'ribbon'});
    pin(ribbon, page, [0, 1], {anchor: [0, 1], offset: [u(Math.max(4, 0.14 * wide) - 0.5), u(2)]});
    pin(shape('triangle', {size: [u(6), u(3)], color: fill, name: 'notch'}), ribbon, 'inside-bottom');
  }

  let outer = page;
  if (d.seed) {
    outer = around(shape('box', {corner: u(5.25), color: 0, stroke: {width: u(2.5), color: '#e8590c'}, name: 'seed frame', end: 'paper'}), page, u(6.25));
    let tab = around(shape('box', {size: [u(34), u(14)], corner: u(2), color: '#e8590c', name: 'seed tab'}),
      text('Seed', {size: u(8.5), weight: 700, font: SANS, color: '#ffffff'}));
    pin(tab, outer, 'top', {gap: -u(1.25)});
  }

  // The caption: the byline, the title in one or two lines and the venue with the sparkline,
  // as one block under the page (its lines 14 px from baseline to baseline, as the mockup's)
  let byline = stack('right', [
    text(d.first_author + ' et al.', {size: u(12.5), weight: 700, font: SANS, color: '#111827'}),
    text(' ' + d.year, {size: u(12.5), weight: 400, font: SANS, color: '#6b7280'})
  ], {align: 'baseline'});
  let lines = wrap(d.title).map(line => text(line, {size: u(11.5), font: 'serif', weight: 'italic 400', color: '#374151'}));
  let chip = around(shape('box', {size: [0, u(14)], corner: u(3), name: 'venue',
    color: d.preprint ? '#ffffff' : '#eef2f7',
    stroke: d.preprint ? {width: u(1), color: '#94a3b8', dash: [u(2.5), u(1.5)]} : undefined}),
  text(d.venue, {size: u(9.5), weight: 700, font: SANS, color: '#475569'}), [u(5), 0]);
  let most = Math.max(...d.citations_per_year);
  let bars = d.citations_per_year.map((n, i, all) => shape('rect', {
    size: [u(3), u(Math.max(1, 12 * n / most))], name: 'bar ' + i,
    color: i === all.length - 1 ? '#cbd5e1' : '#94a3b8'
  }));
  let venue = stack('right', [chip, stack('right', bars, {gap: u(1), align: 'end'})], {gap: u(6), align: 'end'});
  let words = stack('down', [byline, ...lines], {gap: u(14) - 1.2 * u(11.5)});
  let caption = around(shape('rect', {color: 0, end: 'paper', name: 'caption'}), stack('down', [words, venue], {gap: u(3)}), 0);
  pin(caption, outer, 'bottom', {gap: u(3)});

  return outer;
}

// A filled head in its own color, its tip where the line stops, the links' gap short of the
// cited paper
const GAP = u(3);
export function linkLook() {
  let head = shape('diamond', {size: [u(16), u(6.4)], sweep: [0, 180], color: '#8792a2', name: 'head'});
  return {mark: head, at: 1, offset: [-GAP, 0], clear: true, turn: true};
}

export const options = {
  // A paper cites older ones: newer papers to the right
  flow: 'left',
  theme: 'light',
  background: '#ffffff',
  linkColor: 0xa3acb9ff,
  linkArrow: 'none',
  springLength: 30,
  margin: 3,
  view: {linkWidth: {scene: u(1.3)}, linkGap: {scene: GAP}, linkEnd: () => 'paper'}
};
