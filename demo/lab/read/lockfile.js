// npm's package-lock.json (version 2 or 3, written by npm 7 and later) as the graph of packages
// that a project installs: a node per package version (name@version), a link from a package to
// each package it depends on, with the range it asks for. The project's development
// dependencies are left out, as they are when someone installs the project.
//
// The lock lists packages by where they are installed (node_modules/a/node_modules/b). A package
// finds a dependency the way node does: in its own node_modules, then in each folder above it.

export function readLockfile(lock) {
  const packages = lock.packages;
  if (!packages || typeof packages !== 'object') {
    throw new Error(`package-lock.json version ${lock.lockfileVersion} (npm 6) does not say what the project itself depends on. npm 7 and later write version 2 or 3: run npm install with a newer npm`);
  }
  const root = packages[''] || {};
  const nodes = new Map();
  const links = [];
  const linked = new Set();
  const idOf = new Map();

  const nameAt = path => (path === '' ? root.name || 'project' : path.slice(path.lastIndexOf('node_modules/') + 13));
  // A workspace's package is a link to its folder
  const entryAt = path => {
    let entry = packages[path];
    if (entry && entry.link && packages[entry.resolved]) return {entry: packages[entry.resolved], path: entry.resolved};
    return entry ? {entry, path} : null;
  };
  const visit = (path, entry) => {
    if (idOf.has(path)) return idOf.get(path);
    const name = entry.name || nameAt(path);
    const id = entry.version ? `${name}@${entry.version}` : name;
    idOf.set(path, id);
    if (!nodes.has(id)) {
      const data = {name};
      if (entry.version) data.version = entry.version;
      if (entry.license) data.license = typeof entry.license === 'string' ? entry.license : entry.license.type;
      if (entry.optional) data.optional = true;
      nodes.set(id, {id, data});
    }
    const wants = [['dependencies', null], ['optionalDependencies', 'optional'], ['peerDependencies', 'peer']];
    for (const [field, kind] of wants) {
      for (const [dependency, range] of Object.entries(entry[field] || {})) {
        const found = resolve(packages, path, dependency);
        // (an optional or a peer dependency may not be installed)
        if (!found) continue;
        const target = entryAt(found);
        const to = visit(target.path, target.entry);
        const key = id + '\n' + to;
        if (linked.has(key) || to === id) continue;
        linked.add(key);
        const data = {range};
        if (kind) data.kind = kind;
        links.push({from: id, to, data});
      }
    }
    return id;
  };
  visit('', root);
  return {nodes: [...nodes.values()], links, directed: true, title: root.name, format: `package-lock.json (lockfile version ${lock.lockfileVersion})`};
}

function resolve(packages, from, name) {
  let base = from;
  for (;;) {
    const candidate = (base ? base + '/' : '') + 'node_modules/' + name;
    if (packages[candidate]) return candidate;
    if (!base) return null;
    const i = base.lastIndexOf('node_modules/');
    base = i <= 0 ? '' : base.slice(0, i - 1);
  }
}
