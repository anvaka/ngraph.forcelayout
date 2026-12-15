// Writes the dependency tree of an installed npm package as NetworkX JSON (node_link_data):
//   node lab/tools/snapshot-npm.mjs <package> [out.json]      (from demo/)
// It reads the package.json files under demo/node_modules, as npm installed them, and resolves
// each dependency the way node does (the package's own node_modules, then each folder above).
// A node is a package version: name, version, license, description, and size, the bytes of its
// files on disk without its node_modules. A link goes from a package to one it depends on, with
// the range it asks for. Development dependencies are not installed with a package, so they are
// not in the tree.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const demo = path.resolve(here, '../..');
const name = process.argv[2];
if (!name) {
  console.error('usage: node lab/tools/snapshot-npm.mjs <package> [out.json]');
  process.exit(2);
}
const out = path.resolve(process.argv[3] || path.join(here, '../data', name.replace(/^@/, '').replace(/\//g, '-') + '-dependencies.json'));

function find(dependency, from) {
  for (let dir = from; dir.startsWith(demo); dir = path.dirname(dir)) {
    const file = path.join(dir, 'node_modules', dependency, 'package.json');
    if (fs.existsSync(file)) return file;
    if (dir === demo) break;
  }
  return null;
}

function sizeOf(dir) {
  let bytes = 0;
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) bytes += sizeOf(full);
    else if (entry.isFile()) bytes += fs.statSync(full).size;
  }
  return bytes;
}

const nodes = new Map();
const links = [];
const idOf = new Map();
function visit(file) {
  if (idOf.has(file)) return idOf.get(file);
  const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
  const id = `${pkg.name}@${pkg.version}`;
  idOf.set(file, id);
  if (!nodes.has(id)) {
    const license = typeof pkg.license === 'string' ? pkg.license : pkg.license ? pkg.license.type : Array.isArray(pkg.licenses) ? pkg.licenses.map(l => l.type).join(' OR ') : undefined;
    nodes.set(id, {id, name: pkg.name, version: pkg.version, license, description: pkg.description, size: sizeOf(path.dirname(file))});
  }
  for (const [kind, field] of [[undefined, 'dependencies'], ['optional', 'optionalDependencies'], ['peer', 'peerDependencies']]) {
    for (const [dependency, range] of Object.entries(pkg[field] || {})) {
      if (kind && pkg.dependencies && pkg.dependencies[dependency]) continue;
      const found = find(dependency, path.dirname(file));
      if (!found) continue;
      const to = visit(found);
      if (links.some(link => link.source === id && link.target === to)) continue;
      links.push(kind ? {source: id, target: to, range, kind} : {source: id, target: to, range});
    }
  }
  return id;
}

const start = find(name, demo);
if (!start) {
  console.error(`${name} is not installed in demo/node_modules`);
  process.exit(1);
}
const root = visit(start);
const graph = {
  directed: true,
  multigraph: false,
  graph: {
    name: `${root} and what it depends on`,
    source: 'The package.json files of the packages npm installed for this demo (demo/package-lock.json)',
    made: `node lab/tools/snapshot-npm.mjs ${name}`,
    date: new Date().toLocaleDateString('sv')
  },
  nodes: [...nodes.values()],
  links
};
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, JSON.stringify(graph, null, 1) + '\n');
console.log(`${out}: ${graph.nodes.length} packages, ${links.length} links`);
