# Marks lab

The lab tests the view's marks API (`modules/view/marks/`) on node styles that were designed
without knowing it. It is not part of the demo's build: the dev server serves it at
`/lab/index.html?look=<name>`.

## What is here

- `index.html` and `main.js` draw one look module from `looks/` on its few nodes.
- `looks/` holds the look modules. Each exports `nodes`, `links`, `look(node)` and, if needed,
  `options`. The contract is at the top of `main.js`, and `looks/example.js` is the smallest
  example. Files named `*--critic.js` are a critic's attempts at the same design.
- `designs/` holds the designs: an SVG mockup and a JSON spec with sample data for each.
- `tools/render.mjs <look>` screenshots a look and prints its laid-out marks or its error.
  `tools/svg2png.mjs` draws a design's PNG.
- `rounds/<n>/` records each round: what was tried, the results, the bugs and the gaps.
  [Round 1](rounds/1/README.md) is the first.
- `round.workflow.js` runs a round with Claude Code's Workflow tool.

## Running it

The tools need puppeteer-core and Chrome, which the repository does not install. Set
`PUPPETEER_CORE` to the package or its entry file, and set `CHROME` if Chrome is not in its macOS
place. Then run:

```sh
cd demo && npx vite --port 5199 --strictPort &
node lab/tools/render.mjs example            # writes lab/renders/example.png
for f in lab/designs/*.svg; do node lab/tools/svg2png.mjs "$f" "${f%.svg}.png"; done
```

A round runs three kinds of agent:

1. A designer makes node styles without seeing the code.
2. Developers rebuild them with the API.
3. A critic checks the results and ranks the gaps.

Give the workflow `lib` (this repository's absolute path), `round`, `env` (for example
`PUPPETEER_CORE=...`), and either `designs` (the ones to rebuild again) or nothing (for new ones).
Write the round's findings to `rounds/<n>/README.md`.
