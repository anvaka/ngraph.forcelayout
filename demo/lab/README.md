# Graph lab

The lab draws real graphs, read from files in the formats that tools already write, with looks
that are bound to the fields of the data. Nothing in it is drawn by hand: a look says which fields
it reads, the lab finds them in the file, and the same look draws any other file with those
fields. A visitor can open their own file (or drop it on the page) and see it drawn the same way;
it is read in the browser and not sent anywhere. The demo's build includes the lab, so a pull
request's preview shows it too.

`lab/index.html` lists the graphs. `?data=<id>` draws one, `&look=<name>` with another look that
fits it, `&flow=down` (or `right`, `up`, `left`, `none`) with its links pointing one way,
`&node=<id>` opens on a node, and `&bare` leaves the bar out. A tap on a node shows everything its
file says about it. The bar's "Look and data" panel picks the look, the way links point and the
attribute each field takes, and says where the data comes from.

## What is here

- `read/` reads graph files into one model (`{nodes, links, directed, attributes, ...}`): CSV and
  TSV (Gephi's tables of nodes and links), JSON (NetworkX's node_link_data, d3's, graphology's,
  Cytoscape.js's, ngraph's, and npm's package-lock.json), GraphML (with yEd's labels and places),
  GEXF (with Gephi's colors, sizes and places) and DOT. `node --test lab/read/read.test.mjs` (from
  `demo/`) tests them.
- `fields.js` matches the fields a look reads to the attributes a file has: by name, by the other
  names the look gives, or as the visitor picks.
- `looks/` holds the looks. `card.js` draws any graph: the name, a dot in the color of its group,
  and up to three more values. `package.js` draws npm packages: name and version, licence, size,
  and how many packages use each. The contract is at the top of `main.js`.
- `data/` holds the graphs, each with its source, licence and the command that made it
  (`data/index.js`):
  - `eslint-dependencies.json`: the packages npm installs with eslint, read from their
    package.json files (`tools/snapshot-npm.mjs eslint`);
  - `forcelayout-imports.dot`: this library's source files and their imports
    (`tools/snapshot-imports.mjs`);
  - `les-miserables.json`: Knuth's co-appearance network, from the miserables package.
- `tools/render.mjs <data id>` (or `--file <path>`) screenshots a graph and prints what the page
  reports. `tools/svg2png.mjs` draws a design's PNG.

The layout's spacing comes from the size of the cards' text (`mostTextSize()`), not from the
look. After the layout settles, `sizes.turn()` stands a drawing up in the screen's shape (unless
its links point one way) and `sizes.pack()` brings the parts that no link joins together. A drawing
too large to read whole opens on its focus: the node that reaches the most others along its links
(the package a tree grows from), or in an undirected graph the node with the most links.

## How the lab began

Rounds 1 to 5 (`rounds/`) tested the marks API on designs that a designer drew without knowing
it, on invented data: `designs/` holds the mockups and their specs, and each round's folder its
findings and its looks (round 5's are in `rounds/5/looks/`). `round.workflow.js` ran a round with
Claude Code's Workflow tool. The looks of those rounds read their own sample nodes, so they don't
run in this lab: check out commit f9e2b26 to see them live. Their findings stay, and a look for
real data can start from one of them.

## Running it

The tools need puppeteer-core and Chrome, which the repository does not install. Set
`PUPPETEER_CORE` to the package or its entry file, and set `CHROME` if Chrome is not in its macOS
place. Then run:

```sh
cd demo && npx vite --port 5199 --strictPort &
node lab/tools/render.mjs eslint-dependencies          # writes lab/renders/eslint-dependencies.png
node lab/tools/render.mjs --file my-graph.graphml --bar --width 390 --height 792
```
