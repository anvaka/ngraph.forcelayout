# Marks lab

The lab tests the view's marks API (`modules/view/marks/`) on node styles that were designed
without knowing it. `lab/index.html` lists the designs of the latest round with their mockups,
and `?look=<name>` draws one live, with a bar that shows its mockup and the critic's verdict
(`?bare&look=<name>` leaves the bar out). The demo's build includes it, so a pull request's
preview shows the lab too.

## What is here

- `index.html` and `main.js` draw one look module from `looks/` on its few nodes.
- `looks/` holds the look modules of the latest round. Each exports `nodes`, `links` (with
  their data), `look(node)` and, if needed, `linkLook(link)` and `options`. The contract is at the top of `main.js`, and
  `looks/example.js` is the smallest example. Files named `*--critic.js` are a critic's attempts
  at the same design.
- `designs/` holds the designs: an SVG mockup and a JSON spec with sample data for each.
- `tools/render.mjs <look>` screenshots a look and prints its laid-out marks or its error.
  `tools/svg2png.mjs` draws a design's PNG.
- `rounds/<n>/` records each round: what was tried, the results, the bugs and the gaps, and the
  looks of the rounds before the latest. [Round 1](rounds/1/README.md) is the first;
  [round 2](rounds/2/README.md) reran its designs after the fixes and added four;
  [round 3](rounds/3/README.md) reran all sixteen after strokes, sweeps, layers and baselines,
  and added four more; [round 4](rounds/4/README.md) reran all twenty after the work on links,
  and added four designs made with links in mind.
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
`PUPPETEER_CORE=...`), `designs` (the ones to rebuild again, if any), `count` (how many new
designs to make), `developers` (how many share the work) and `previous` (the round whose findings
the critic checks again). Before a round, move the looks of the last one to its folder under
`rounds/`. Write the round's findings to `rounds/<n>/README.md`.
