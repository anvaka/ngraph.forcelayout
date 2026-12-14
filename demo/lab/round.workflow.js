// A round of the marks lab, for Claude Code's Workflow tool (see README.md). Arguments:
//   lib: the absolute path of this repository
//   round: the round's number; the developers' notes go to rounds/<round>/reports
//   env: what to put before `node` in a command, e.g. 'PUPPETEER_CORE=/path/to/puppeteer-core.js'
//   designs (optional): [{id, title, domain}] of designs in designs/ to rebuild again
//   count: how many new designs a designer makes, unlike the given ones (12 without designs, else 0)
//   developers: how many developers share the designs (3)
//   previous (optional): the number of the round before, whose findings the critic checks again
export const meta = {
  name: 'marks-style-trial',
  description: 'Designer invents node and link styles blind to the library; API agents rebuild them with the marks API; a critic reviews the code and the API',
  phases: [
    { title: 'Design', detail: 'a designer makes new node and link styles as SVG mockups and specs, with no knowledge of the library' },
    { title: 'Translate', detail: 'developers rebuild the styles with the marks API, rendering to check' },
    { title: 'Critique', detail: 'one critic reviews every look, checks claims, ranks API gaps' },
  ],
}

const LIB = args.lib
const RUN = LIB + '/demo/lab'
const LOOKS = RUN + '/looks'
const TOOLS = RUN + '/tools'
const REPORTS = RUN + '/rounds/' + args.round + '/reports'
const NODE = (args.env ? args.env + ' ' : '') + 'node'
const given = (args.designs || []).map(d => ({...d, svg: `${RUN}/designs/${d.id}.svg`, png: `${RUN}/designs/${d.id}.png`, spec: `${RUN}/designs/${d.id}.json`, summary: ''}))
const COUNT = args.count === undefined ? (given.length ? 0 : 12) : args.count
const DEVELOPERS = args.developers || 3

const GEN_SCHEMA = {
  type: 'object',
  properties: {
    designs: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'kebab-case, unique' },
          title: { type: 'string' },
          domain: { type: 'string' },
          svg: { type: 'string', description: 'absolute path' },
          png: { type: 'string', description: 'absolute path' },
          spec: { type: 'string', description: 'absolute path of the JSON spec' },
          summary: { type: 'string' },
        },
        required: ['id', 'title', 'domain', 'svg', 'png', 'spec', 'summary'],
      },
    },
  },
  required: ['designs'],
}

const TRANSLATE_SCHEMA = {
  type: 'object',
  properties: {
    results: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          look_file: { type: 'string' },
          render_png: { type: 'string' },
          fidelity: { type: 'string', enum: ['faithful', 'close', 'partial', 'not possible'] },
          lines_of_code: { type: 'integer', description: 'lines of the look function and its helpers, not the sample data' },
          renders: { type: 'integer', description: 'how many times you rendered this look' },
          render_log: { type: 'array', items: { type: 'string' }, description: 'one line per render: what was wrong before it and what you changed' },
          missing: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                feature: { type: 'string' },
                why: { type: 'string', description: 'what in the API stops it' },
                workaround: { type: 'string', description: 'what you did instead, or none' },
                suggested_api: { type: 'string' },
              },
              required: ['feature', 'why', 'workaround', 'suggested_api'],
            },
          },
          friction: { type: 'array', items: { type: 'string' }, description: 'things that worked but were hard, surprising or slow to find out' },
          library_bugs: { type: 'array', items: { type: 'string' }, description: 'behaviour that looks wrong, with how to reproduce' },
          notes: { type: 'string' },
        },
        required: ['id', 'look_file', 'render_png', 'fidelity', 'lines_of_code', 'renders', 'render_log', 'missing', 'friction', 'library_bugs', 'notes'],
      },
    },
  },
  required: ['results'],
}

const CRITIQUE_SCHEMA = {
  type: 'object',
  properties: {
    per_look: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          fidelity_verdict: { type: 'string', enum: ['faithful', 'close', 'partial', 'not possible'] },
          claims_checked: { type: 'string', description: 'which of the developer\'s "missing" claims you tested, and whether they hold' },
          correctness_issues: { type: 'array', items: { type: 'string' } },
          ease_of_use: { type: 'integer', minimum: 1, maximum: 5, description: '5 = obvious from the docs, 1 = fought the API' },
          reusability: { type: 'string' },
          comments: { type: 'string' },
        },
        required: ['id', 'fidelity_verdict', 'claims_checked', 'correctness_issues', 'ease_of_use', 'reusability', 'comments'],
      },
    },
    library_findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          kind: { type: 'string', enum: ['bug', 'confusing', 'missing-feature', 'docs', 'error-message', 'performance'] },
          title: { type: 'string' },
          evidence: { type: 'string' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          proposal: { type: 'string' },
        },
        required: ['kind', 'title', 'evidence', 'severity', 'proposal'],
      },
    },
    api_gaps_ranked: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gap: { type: 'string' },
          looks_affected: { type: 'array', items: { type: 'string' } },
          general_mechanism: { type: 'string', description: 'one simple mechanism that solves the class of problems, not a feature for one look' },
          effort: { type: 'string', enum: ['small', 'medium', 'large'] },
        },
        required: ['gap', 'looks_affected', 'general_mechanism', 'effort'],
      },
    },
    previous_findings: {
      type: 'array',
      description: 'only when the prompt names a previous round: each of its bugs and gaps, and how it stands now',
      items: {
        type: 'object',
        properties: {
          finding: { type: 'string' },
          status: { type: 'string', enum: ['fixed', 'partly fixed', 'not fixed', 'made worse'] },
          evidence: { type: 'string' },
        },
        required: ['finding', 'status', 'evidence'],
      },
    },
    overall: { type: 'string' },
  },
  required: ['per_look', 'library_findings', 'api_gaps_ranked', 'overall'],
}

phase('Design')
const avoid = given.length ? `\n\nThese styles exist already (in the same folder: do not open them); make ones that differ from them in domain and in look: ${given.map(d => d.title).join('; ')}.` : ''
const generated = !COUNT ? {designs: []} : await agent(`You are a visual designer who specialises in network and graph visualisation. Design ${COUNT} distinct styles for how the nodes and links of a graph look: a node's outline, texts, pictures, badges and other decorations, and how its links run, end and what they carry.

You are designing freely, as for a product or a paper. Do not look at any code in any repository on this machine, and do not try to find out what drawing library will be used: the point is designs that are made without knowing its limits.

Variety matters more than polish. Spread the ${COUNT} across domains and ambitions, for example (pick your own mix, and go beyond these): knowledge graphs, org charts and people, UML or database schemas, network and infrastructure monitoring, social networks, mind maps, flowcharts and processes, Bayesian or causal networks, software dependency graphs, transit maps, CRM or sales pipelines, biology pathways, citation graphs, games or quests. Range from minimal (a dot with a label) to rich (a card with a header bar, several lines, an avatar, status, counts). Include things that real tools show: status rings or arcs, progress, several badges, tags or chips, a header in another colour, dividers, two-column rows, ports where links attach on a side, labels beside the node or above it, outlined versus filled outlines, emphasis on some nodes, multi-line text, numbers inside shapes, and so on. Each design must be readable when the node is about 60 to 200 pixels across.

Give links as much thought as nodes, as real tools do: labels, numbers or signs on them, markers at their ends (cardinality marks, open or filled heads, a dot), widths or dashes that mean something, links both ways between two nodes, curved or bent links, and links that attach to one row, side or port of a node.

For each design write three files into ${RUN}/designs/:
1. <id>.svg: a self-contained SVG mockup (no external fonts or images; system-ui, serif or monospace font families only; pictograms drawn as paths) showing a small excerpt of a graph: 2 to 5 nodes in this style with the links between them, so it is clear where links attach (to the outline, to a side port...), how they run, and what is on them. Use realistic example data, not lorem ipsum. Give the SVG a width and height and a background rect (light or dark, your choice per design).
2. <id>.json: a spec for a developer: {id, title, domain, background, nodes: [{id, data: {...}}] (the example data shown, with every field the node style needs), links: [[from, to, {...}]] (with every field the link style needs), elements: [{name, shows (which data field or constant), where (relative to the node and to other elements), size (relative or absolute, in px at the mockup's scale), style (colors as #rrggbb, fonts, weights, strokes)}], link_elements (the same for links: their line, ends and what is on them), links_attach (where and how links meet the node), notes (anything else: what varies between nodes and links, what emphasis means)}.
3. <id>.png: render the SVG with: ${NODE} ${TOOLS}/svg2png.mjs ${RUN}/designs/<id>.svg ${RUN}/designs/<id>.png
Look at each PNG (read it) and fix the SVG if it does not look the way you meant.${avoid}

Return the list of the ${COUNT} designs.`, { label: 'designer', phase: 'Design', schema: GEN_SCHEMA })

const fresh = (generated && generated.designs) || []
if (COUNT && !fresh.length) log('the designer returned no designs')
const designs = given.concat(fresh)
log(`${designs.length} designs (${fresh.length} new): ${designs.map(d => d.id).join(', ')}`)
if (!designs.length) return { error: 'no designs' }

// The developers share the designs, mixed by order (old and new ones alike)
const groups = Array.from({length: DEVELOPERS}, (_, g) => designs.filter((_, i) => i % DEVELOPERS === g)).filter(g => g.length)

const translatePrompt = group => `You are a developer who has to draw graphs in given styles with a drawing library you have not used before: the view of ngraph.forcelayout and its "marks" API (a prototype). Your job is to rebuild each of these designs, nodes and links alike, as faithfully as the API allows, and to report honestly what it could not do.

Designs to rebuild (each has a mockup image, its SVG and a JSON spec with sample data; if the image is missing, draw it first with: ${NODE} ${TOOLS}/svg2png.mjs <svg> <png>):
${group.map(d => `- ${d.id}: ${d.title} (${d.domain}). Image ${d.png}, SVG ${d.svg}, spec ${d.spec}`).join('\n')}

Learn the API from:
- ${LIB}/modules/view/README.md, the section "### marks" with "#### Where links end" and "#### Marks on links"; "## Links" with "### Arrows" and "### Curves"; and "## Shapes", "## Boxes", "## Light and dark", "### icons" for what a picture source can be. The view's options are listed under "## Usage".
- ${LIB}/modules/view/marks/compose.js (the marks and relations; the source is the truth) and ${LIB}/modules/view/links.js (how links are styled).
- ${LIB}/demo/src/marks/looks.js (five example looks).
You may read any other library source to understand behaviour. Do not read ${RUN}/rounds/ or look files other than example.js and your own: other attempts at these designs would spoil the measure of how easy the API is.

How to build and check a look:
- Write one module per design: ${LOOKS}/<design id>.js. The contract is in ${LIB}/demo/lab/main.js, and ${LOOKS}/example.js is a working example. It exports nodes ([{id, data}], use the spec's sample data), links ([[from, to, data]], with the data their style needs), look(node) (makes the node's marks and returns its port), linkLook(link) if links carry marks (as linkMarks() takes it), and options ({theme: 'dark' or 'light', background: '#rrggbb', nodeColor (for ports without a color of their own), linkColor, linkArrow, springLength, margin, view (more options of createView: linkWidth, linkDash, linkArrowSize, linkGap, linkEnd, linkPath and the rest), marks (options of markNodes)}). Import the API from 'ngraph.forcelayout.view'.
- Render it with: ${NODE} ${TOOLS}/render.mjs <design id>   (optionally --node <id> to zoom to one node, --width/--height). It writes ${RUN}/renders/<design id>.png and prints the page's status: an error with its message, or the overlaps and every node's laid-out marks (positions from the port's middle, y up, in scene units). A dev server on port 5199 serves the page; it is already running.
- Look at the PNG next to the design's PNG (read both), and iterate. Stop at about 6 renders per design: the number of renders you needed is part of what is measured, so do not polish forever.

Rules:
- Only write ${LOOKS}/<design id>.js files and notes in ${REPORTS}/<design id>.md. Do not change any library, demo or harness file; if the API cannot do something, that is the finding.
- A picture may be any picture source the docs allow, including an SVG string or a canvas draw function, for genuinely pictorial content (icons, avatars, a small chart). If you draw text, outlines or the node's layout inside a picture to get around the marks API, say so in "missing" with workaround set to that: it counts as a gap in the API, not as a solution.
- Colours, fonts, sizes and proportions matter. Links count as much as nodes: where they end, how they run, their width, dashes and heads, and what is on them.
- Scene units are arbitrary: choose a scale so a node is about 10 to 30 units across.
- Count honestly: lines_of_code is the look function and helpers only.

In ${REPORTS}/<design id>.md write a short account: what you built, what differs from the design and why, what was hard. Then return the structured results for all your designs.`

phase('Translate')
const translated = await parallel(groups.map((group, g) => () =>
  agent(translatePrompt(group), { label: `developer ${g + 1}: ${group.map(d => d.id).join(', ')}`, phase: 'Translate', schema: TRANSLATE_SCHEMA })))
const results = translated.filter(Boolean).flatMap(r => r.results)
log(`${results.length} of ${designs.length} designs translated`)
const done = new Set(results.map(r => r.id))
const skipped = designs.filter(d => !done.has(d.id)).map(d => d.id)
if (skipped.length) log(`not translated: ${skipped.join(', ')}`)

phase('Critique')
const PREVIOUS = args.previous ? `

This is not the first round. Read ${RUN}/rounds/${args.previous}/README.md: the bugs and gaps found then, and what was to be fixed. ${given.length ? `These designs were rebuilt then too: ${given.map(d => d.id).join(', ')}; their numbers then are in that README (do not read the old looks: compare by the numbers and by what the new looks could do). ` : ''}For each bug and each gap listed there, say in previous_findings whether this round shows it fixed, partly fixed, not fixed, or made worse, with evidence from this round's looks or a test of your own.` : ''
const critique = await agent(`You are reviewing how well a new drawing API serves developers. ${designs.length} designs of nodes and links were made by a designer who did not know the API. Developers then rebuilt them with the view of ngraph.forcelayout and its "marks" API (a prototype) and reported what they could not do. Your review decides what the API's next design round must fix, so be specific and skeptical.

Material:
- The API: ${LIB}/modules/view/README.md (sections "### marks", "## Links", "### Arrows", "### Curves"), ${LIB}/modules/view/marks/compose.js, ${LIB}/modules/view/modules/marks.js, ${LIB}/modules/view/links.js, examples in ${LIB}/demo/src/marks/looks.js.
- For each design: the mockup ${RUN}/designs/<id>.png with its spec <id>.json; the developer's look ${LOOKS}/<id>.js; its render ${RUN}/renders/<id>.png; the developer's notes ${REPORTS}/<id>.md.
- The developers' structured reports:
${JSON.stringify(results, null, 1)}

Review each look for:
1. Fidelity: compare the render with the mockup yourself (read both images), nodes and links alike: where links end, how they run, their style, and what is on them. Is the developer's fidelity claim right?
2. Claims: test the "missing" claims that matter. When a developer says something is not possible, check whether the API could in fact do it; a feature that exists but was not found is a documentation or discoverability finding, not a missing feature. To test, you may write ${LOOKS}/<id>--critic.js (same contract) and render it with: ${NODE} ${TOOLS}/render.mjs <id>--critic. Do not change any other file.
3. Correctness: bugs in the look code (marks shared between nodes, data that would break it: long names, missing fields, zero counts; wrong sizes; links attaching in the wrong place).
4. Ease of use from an agent's point of view: how much code, how many renders, how obvious the docs made it, how helpful the error messages were.
5. Reusability: could parts be written once and used across looks (the way withBadge in looks.js wraps any look)? Did the API make that natural?

Then, across all looks: library bugs and confusing behaviour (with evidence), and the API gaps ranked by how many designs they block and how much. For each gap propose ONE simple, general mechanism that solves the whole class of problems; avoid features made for a single design. Say which gaps should stay out of scope for a graph library.${PREVIOUS}`, { label: 'critic', phase: 'Critique', schema: CRITIQUE_SCHEMA })

return { designs, results, skipped, critique }
