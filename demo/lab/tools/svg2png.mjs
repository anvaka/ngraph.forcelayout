// Draws an SVG file as a PNG at twice its size: node svg2png.mjs in.svg out.png
// (The designs keep only their SVG; draw their PNGs with this before a round.)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { launch } from './browser.mjs';

const [input, output] = process.argv.slice(2);
if (!input || !output) { console.error('usage: node svg2png.mjs in.svg out.png'); process.exit(2); }
const markup = readFileSync(input, 'utf8');
const browser = await launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1200, deviceScaleFactor: 2 });
  await page.setContent(`<!DOCTYPE html><html><body style="margin:0;background:transparent">${markup}</body></html>`);
  const svg = await page.$('svg');
  if (!svg) throw new Error('No <svg> in ' + input);
  await svg.screenshot({ path: path.resolve(output) });
  const box = await svg.boundingBox();
  console.log(`wrote ${path.resolve(output)} (${Math.round(box.width)} x ${Math.round(box.height)} CSS px)`);
} finally {
  await browser.close();
}
