// Renders a look of the marks lab: node render.mjs <look> [--node <id>] [--width 900] [--height 640] [--out file.png]
// Writes a PNG (default: demo/lab/renders/<look>.png) and prints what the page reports: an error,
// or the overlaps and every node's laid out marks (x, y from the port's middle, y up, scene
// units). Needs the demo's dev server on LAB_PORT (5199): cd demo && npx vite --port 5199
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { launch } from './browser.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const look = args[0];
if (!look) { console.error('usage: node render.mjs <look> [--node <id>] [--width 900] [--height 640] [--out file.png]'); process.exit(2); }
const option = (name, fallback) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : fallback; };
const width = Number(option('width', 900)), height = Number(option('height', 640));
const out = path.resolve(option('out', path.join(here, '..', 'renders', look + '.png')));
const node = option('node', '');
const port = process.env.LAB_PORT || 5199;
mkdirSync(path.dirname(out), { recursive: true });

const browser = await launch(['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=metal']);
try {
  const page = await browser.newPage();
  const problems = [];
  page.on('pageerror', e => problems.push('page error: ' + String(e).slice(0, 400)));
  // (a resource that fails is reported with its URL below)
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !m.text().startsWith('Failed to load resource')) problems.push(m.type() + ': ' + m.text().slice(0, 400)); });
  page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) problems.push(r.status() + ' ' + r.url()); });
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  // (bare: without the bar the page shows people)
  const url = `http://127.0.0.1:${port}/lab/index.html?bare&look=${encodeURIComponent(look)}` + (node ? `&node=${encodeURIComponent(node)}` : '');
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.waitForFunction(() => window.labStatus && window.labStatus.state !== 'loading', { timeout: 60000, polling: 200 });
  const status = await page.evaluate(() => window.labStatus);
  await page.screenshot({ path: out });
  console.log(JSON.stringify({ png: out, ...status, problems }, null, 1));
} finally {
  await browser.close();
}
