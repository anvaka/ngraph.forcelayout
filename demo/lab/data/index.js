// The graphs of the lab: real data, each in a file of a common format, with where it comes from.
// A graph is drawn by the look named here unless the visitor picks another that fits it.
//   id: the file's name without its extension (data/<id>.<format>)
//   look: the look it opens with (looks/<look>.js)
//   source, licence: where the data comes from and what it may be used for
//   made: how the file was made, to make it again
//   yours: what a visitor gives to see their own graph drawn the same way
export const DATASETS = [
  {
    id: 'eslint-dependencies',
    file: 'eslint-dependencies.json',
    title: 'What installing eslint installs',
    about: 'eslint 10.13.0 and the 76 packages npm installs with it: each package\'s version, licence and size on disk, and a link to every package it depends on.',
    look: 'package',
    source: 'The package.json files that npm installed for this demo (demo/package-lock.json), 14 December 2026',
    licence: 'Facts about published packages; each package has its own licence, shown on its card',
    made: 'node lab/tools/snapshot-npm.mjs eslint',
    yours: 'Open your project\'s package-lock.json to see what it installs.'
  },
  {
    id: 'forcelayout-imports',
    file: 'forcelayout-imports.dot',
    title: 'The files of this library and what they import',
    about: 'The 112 source files of ngraph.forcelayout (without tests), grouped by folder, with their lines and bytes, and the 245 imports between them, as madge and dependency-cruiser draw a code base.',
    look: 'card',
    flow: 'down',
    source: 'This repository at commit f9e2b26, 14 December 2026',
    licence: 'MIT, as the library',
    made: 'node lab/tools/snapshot-imports.mjs',
    yours: 'madge --dot, dependency-cruiser --output-type dot, terraform graph, bazel query --output graph and pprof -dot write DOT files like this one.'
  },
  {
    id: 'les-miserables',
    file: 'les-miserables.json',
    title: 'Who meets whom in Les Misérables',
    about: 'The 77 characters of Victor Hugo\'s novel, linked when they appear in the same chapter, in the groups that d3\'s copy of the data gives them. The classic graph of network science and of d3\'s examples.',
    look: 'card',
    source: 'D. E. Knuth, The Stanford GraphBase (1993), as d3\'s examples and the miserables package give it',
    licence: 'The miserables package (MIT); the data is Knuth\'s',
    made: 'The miserables package\'s data.js, written as JSON',
    yours: 'Gephi, NetworkX (node_link_data), igraph, graphology and Cytoscape export graphs this lab reads.'
  }
];
