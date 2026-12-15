// Writes the graph of this repository's own source files as DOT, the way madge and
// dependency-cruiser draw a code base: a node per file the library ships (index.js, lib/ and
// modules/, without tests), a link from a file to each file it imports or requires.
//   node lab/tools/snapshot-imports.mjs [out.dot]      (from demo/)
// A node has its folder, its lines and its bytes. Imports of packages (w-gl, ngraph.graph) are
// left out: the graph is of this code.
import fs from 'node:fs';
import path from 'node:path';
import {execSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const out = path.resolve(process.argv[2] || path.join(here, '../data/forcelayout-imports.dot'));

const listed = execSync("git ls-files 'index.js' 'lib/*.js' 'modules/**/*.js'", {cwd: root}).toString().split('\n').filter(Boolean);
const files = listed.filter(file => !/(^|\/)test\/|\.test\./.test(file));
const known = new Set(files);
const commit = execSync('git rev-parse --short HEAD', {cwd: root}).toString().trim();

const quote = text => '"' + String(text).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
const lines = [`digraph ${quote('ngraph.forcelayout at ' + commit)} {`];
const links = [];
for (const file of files) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const folder = path.dirname(file);
  lines.push(`  ${quote(file)} [label=${quote(path.basename(file))}, folder=${quote(folder)}, lines=${text.split('\n').length}, bytes=${Buffer.byteLength(text)}];`);
  const targets = new Set();
  for (const match of text.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\brequire\s*\(\s*)(['"])(\.{1,2}\/[^'"]+)\1/g)) {
    let target = path.normalize(path.join(folder, match[2]));
    if (!known.has(target) && known.has(target + '.js')) target += '.js';
    if (!known.has(target) && known.has(path.join(target, 'index.js'))) target = path.join(target, 'index.js');
    if (known.has(target) && target !== file) targets.add(target);
  }
  for (const target of targets) links.push(`  ${quote(file)} -> ${quote(target)};`);
}
lines.push(...links, '}', '');
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, `// The source files of ngraph.forcelayout (${commit}) and the files each imports.\n// Made by node lab/tools/snapshot-imports.mjs on ${new Date().toLocaleDateString('sv')}.\n` + lines.join('\n'));
console.log(`${out}: ${files.length} files, ${links.length} imports`);
