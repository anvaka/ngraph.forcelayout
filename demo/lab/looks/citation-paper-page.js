// Citation map: a page with a folded corner, sized by citations and shaded by year, the count in
// it (or over it when it is small), a saved ribbon, a seed frame, and the author, year, title,
// venue and a sparkline of citations per year under it
import {shape, text, picture, around, stack, pin, group} from 'ngraph.forcelayout.view';

// ---- sample data (the design's spec) ---------------------------------------------------------
export const nodes = [
  {id: 'bahdanau2014', data: {first_author: 'Bahdanau', year: 2014, title: 'Neural Machine Translation by Jointly Learning to Align and Translate', venue: 'ICLR', preprint: false, citations: 31750, citations_per_year: [50, 400, 1200, 2300, 3400, 4000, 4100, 3800, 3300, 2900, 2600, 2300, 1400], seed: false, saved: true}},
  {id: 'vaswani2017', data: {first_author: 'Vaswani', year: 2017, title: 'Attention Is All You Need', venue: 'NeurIPS', preprint: false, citations: 171930, citations_per_year: [30, 1500, 4800, 9600, 15000, 22000, 32000, 38000, 34000, 15000], seed: true, saved: true}},
  {id: 'devlin2019', data: {first_author: 'Devlin', year: 2019, title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', venue: 'NAACL', preprint: false, citations: 128200, citations_per_year: [200, 6000, 13000, 18000, 22000, 24000, 21000, 16000, 8000], seed: false, saved: false}},
  {id: 'kaplan2020', data: {first_author: 'Kaplan', year: 2020, title: 'Scaling Laws for Neural Language Models', venue: 'arXiv', preprint: true, citations: 5900, citations_per_year: [200, 400, 700, 1200, 1400, 1300, 700], seed: false, saved: false}}
];
export const links = [['vaswani2017', 'bahdanau2014'], ['devlin2019', 'vaswani2017'], ['kaplan2020', 'vaswani2017']];

// ---- the look -------------------------------------------------------------------------------
const K = 0.15;                       // scene units per pixel of the mockup
const px = value => value * K;
const SANS = 'system-ui, sans-serif';
const SERIF = 'serif';
const BACKGROUND = '#ffffff';
const YEARS = [[2014, '#c7d9f2'], [2016, '#9dbce8'], [2017, '#5f8fd3'], [2018, '#5383cb'], [2019, '#4676c0'], [2020, '#3a68b0'], [2022, '#2a5297'], [2024, '#1d3d75']];
const yearColor = year => YEARS.filter(([from]) => from <= year).pop()?.[1] || YEARS[0][1];
// Details (title, venue, sparkline) go when a mockup pixel is less than this many CSS pixels
const DETAIL = 0.55;

const abbreviate = n => (n < 1000 ? String(n) : n < 100000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : `${Math.round(n / 1000)}k`);

function wrap(words, width, most) {
  let lines = [];
  for (let word of words.split(' ')) {
    let last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= width) lines[lines.length - 1] = last + ' ' + word;
    else lines.push(word);
  }
  if (lines.length > most) lines = lines.slice(0, most - 1).concat(lines[most - 1] + '…');
  return lines;
}

const spaced = (string, options, spacing) => stack('right', Array.from(string).map(c => text(c, options)), {gap: spacing, align: 'baseline'});

// The folded corner, `c` on a side, as a picture: a triangle of the background's color hides the
// page's corner (no shape has a cut corner), and the flap is drawn over it
function fold(c, color, preprint) {
  let e = c + 0.5, f = (v) => v.toFixed(2);
  let mask = `<path d="M-0.4,0 H${f(e)} V${f(e + 0.4)} Z" fill="${BACKGROUND}"/>`;
  let flap = preprint
    ? `<path d="M0,0.5 L${f(c)},${f(e)}" stroke="${color}" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M0,0.5 V${f(e)} H${f(c)}" fill="none" stroke="${color}" stroke-width="1.2"/>`
    : `<path d="M0,0.5 V${f(e)} H${f(c)} Z" fill="#ffffff" fill-opacity="0.55" stroke="#1e3a6e" stroke-opacity="0.45" stroke-linejoin="round"/>`;
  // (1px more on the left and at the bottom, where the flap's legs are stroked)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 0 ${f(e + 1)} ${f(e + 1)}">${mask}${flap}</svg>`;
}

// The saved ribbon, `long` from its top to its points, with a V notch
const ribbon = long => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 -0.5 8 ${(long + 1).toFixed(2)}"><path d="M0,0 H7 V${long.toFixed(2)} L3.5,${(long - 3).toFixed(2)} L0,${long.toFixed(2)} Z" fill="#10b981" stroke="#ffffff" stroke-linejoin="round"/></svg>`;

export function look(node) {
  let d = node.data;
  let w = Math.min(72, Math.max(20, 16 + 0.12 * Math.sqrt(d.citations)));
  let h = 1.3 * w;
  let c = 0.24 * w;
  let color = yearColor(d.year);
  let dark = d.year >= 2017;

  let page = d.preprint
    ? shape('rect', {size: [px(w + 1.5), px(h + 1.5)], color: '#ffffff', stroke: {width: px(1.5), color, dash: [px(3), px(2)]}})
    : shape('rect', {size: [px(w + 1), px(h + 1)], color, stroke: {width: px(1), color: '#1e3a6e73'}});
  let outline = page;
  if (d.seed) {
    outline = shape('box', {size: [px(w + 12.5), px(h + 12.5)], corner: px(5.25), color: 0, stroke: {width: px(2.5), color: '#e8590c'}});
    pin(outline, page, 'center');
    let tab = around(shape('box', {size: [px(34), px(14)], corner: px(2), color: '#e8590c'}),
      spaced('SEED', {size: px(8.5), weight: 700, font: SANS, color: '#ffffff'}, px(0.8)));
    pin(tab, outline, 'top', {gap: -px(1.25)});
  }
  // The port: clear, 3px outside the outline, so that links stop short of it
  let port = shape('rect', {size: outline.size.map(side => side + px(6)), color: 0});
  pin(page, port, 'center');

  pin(picture(fold(c, color, d.preprint), {size: px(c + 1.5)}), page, 'inside-top-right');
  if (w >= 40) {
    pin(text(abbreviate(d.citations), {size: px(0.25 * w), weight: 700, font: SANS, color: dark ? '#ffffff' : '#1f2937'}), page, 'center');
    let rule = dark ? '#ffffff73' : '#1e3a6e73';
    pin(shape('pill', {size: [px(0.6 * w), px(1.5)], color: rule}), page, [0.2 + 0.3, 0.2], {anchor: 'center'});
    pin(shape('pill', {size: [px(0.42 * w), px(1.5)], color: rule}), page, [0.2 + 0.21, 0.12], {anchor: 'center'});
  } else {
    pin(text(abbreviate(d.citations), {size: px(10), weight: 700, font: SANS, color: '#4b5563'}), page, 'top', {anchor: 'baseline', gap: px(5)});
  }
  if (d.saved) {
    let long = Math.max(10, 0.2 * h) + 1.5;
    pin(picture(ribbon(long), {size: [px(8), px(long + 1)]}), page, 'inside-top-left', {offset: [px(Math.max(4, 0.14 * w) - 0.5), px(2)]});
  }

  let byline = stack('right', [
    text(`${d.first_author} et al.`, {size: px(12.5), weight: 700, font: SANS, color: '#111827'}),
    text(` ${d.year}`, {size: px(12.5), weight: 400, font: SANS, color: '#6b7280'})
  ], {align: 'baseline'});
  pin(byline, outline, 'bottom', {anchor: 'baseline', gap: px(d.seed ? 13.75 : 15)});

  let titles = wrap(d.title, 30, 2).map(line => text(line, {size: px(11.5), weight: 'italic 400', font: SERIF, color: '#374151', minPixels: 11.5 * DETAIL}));
  pin(stack('down', titles, {gap: px(14 - 1.2 * 11.5)}), byline, 'baseline', {offset: [0, -px(14)]});

  let chip = around(
    shape('box', d.preprint
      ? {corner: px(3), color: '#ffffff', stroke: {width: px(1), color: '#94a3b8', dash: [px(2.5), px(1.5)]}, minPixels: 30 * DETAIL}
      : {corner: px(3), color: '#eef2f7', minPixels: 30 * DETAIL}),
    text(d.venue, {size: px(9.5), weight: 700, font: SANS, color: '#475569', minPixels: 9.5 * DETAIL}),
    [px(5), px(1.3)]);
  let most = Math.max(...d.citations_per_year);
  let bars = d.citations_per_year.map((n, i, all) => {
    let tall = Math.max(1, 12 * n / most);
    return shape('rect', {size: [px(3), px(tall)], color: i === all.length - 1 ? '#cbd5e1' : '#94a3b8', minPixels: Math.max(3, tall) * DETAIL});
  });
  let spark = stack('right', bars, {gap: px(1), align: 'end'});
  pin(spark, chip, 'right', {axis: 'x', gap: px(6)});
  pin(spark, chip, 'inside-bottom', {axis: 'y', offset: [0, px(1)]});
  pin(group(chip, spark), titles[titles.length - 1], 'baseline', {anchor: 'top', offset: [0, -px(6)]});
  return port;
}

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkColor: 0xa3acb9ff,
  springLength: 22,
  margin: 3,
  view: {linkWidth: 1.3, linkArrowSize: 8}
};
