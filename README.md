# Ady's Design Skill

A skill for AI coding agents that builds **award-level animated brand pages** (intros, splash pages, landing pages, hand-off pages) for any brand. It is inspired by Awwwards winners but built from the client's own colours, type and story, so the result does not look AI-made.

It is **gated and interactive**. It asks what you are making, researches and rates real reference sites, proposes concepts, gets a storyboard approved, then builds and verifies. It never skips ahead.

## The showcase site

Open [`index.html`](index.html) in a browser. It is one site that contains all the demos as **live, embedded previews**, built with the skill's own kit.

- **Hero:** giant masked type, a floating blurred pill nav, a copy-to-clipboard install command, and three live demo windows fanning up from the bottom edge that follow the pointer and tilt.
- **Process:** the eight phases as a ruled list where the phase nearest the middle of the screen lights up and a big number rolls to match it.
- **Demos:** a pinned horizontal run. Each panel holds one demo as a live frame, and the whole section changes colour per demo. Click a frame to open the full demo.
- **Ratings:** the studied sites as bars that draw and count up, with their confidence levels.
- **Install:** the command, the supported agents and how to call the skill.

| Demo run | Ratings | Install |
|---|---|---|
| ![](docs/site-demo-ledger.png) | ![](docs/site-ratings.png) | ![](docs/site-install.png) |

Not verified: real-time motion and touch devices. The desktop layout was checked at 1440 px only in a scaled frame, where the embedded demos did not finish loading (they do load when the page is opened directly). Hosting is not set up; the page runs from a file or any static host.

## Install

```bash
npx github:RandomKid24/adys-designskill
```

This copies the skill into every agent it finds on your machine:

| Agent | Folder |
|---|---|
| Claude Code | `~/.claude/skills/adys-design-skill` |
| Codex CLI | `~/.codex/skills/adys-design-skill` |
| Gemini CLI | `~/.gemini/skills/adys-design-skill` |
| GitHub Copilot | `~/.copilot/skills/adys-design-skill` |
| Cursor | `~/.cursor/skills/adys-design-skill` |
| OpenCode | `~/.config/opencode/skills/adys-design-skill` |
| Shared agents | `~/.agents/skills/adys-design-skill` |

Options:

```bash
npx github:RandomKid24/adys-designskill list              # show which agents were found
npx github:RandomKid24/adys-designskill --all             # install for every agent, found or not
npx github:RandomKid24/adys-designskill --agent claude    # one agent only
npx github:RandomKid24/adys-designskill --project         # into ./ for this project only
npx github:RandomKid24/adys-designskill uninstall
```

Needs Node 16+. It is not on the npm registry yet, so use the `github:` form above. Agents that do not read these skill folders (or read a different folder) are not covered; copy `skill/adys-design-skill` by hand.

## Use it

Restart your agent, then say:

> **use adys design skill to create** an intro page for my bakery that redirects to mysite.com

Other ways to say it: "use adys design skill for my landing page", "make this site Awwwards-style with adys design skill".

## What it does

| Phase | What happens | Gate |
|---|---|---|
| 0 Understand | Works out what you are making, asks with real choices, repeats the brief back | you confirm the brief |
| 1 Research and rate | Opens at least 6 real sites from 3+ sources, rates each out of 40 ([rubric](skill/adys-design-skill/references/site-rating-rubric.md)) with relevance and confidence, recommends 2-3 references | you pick references |
| 1b Component teardown | For every component you plan to use, runs [`templates/teardown.js`](skill/adys-design-skill/templates/teardown.js) on the live reference (DOM layers, CSS incl. hover rules, keyframes, timings), checks real hover states, and writes a teardown row. Only torn-down components may be built | you confirm the teardown table |
| 2 Read the brand | Colours, type, logo and allowed facts from your design doc or live site | you confirm tokens and facts |
| 3 Concept | 2-3 concepts and a visual language, built from your brand's own story | you choose one |
| 4 Storyboard | Timeline and exact copy | you approve before any code |
| 5 Build | One `index.html` from [`templates/starter.html`](skill/adys-design-skill/templates/starter.html) | built, not yet claimed working |
| 6 Verify | Frozen scenes, paused mid-motion frames, desktop check, then the page is rated against the references | you see the rating and the gaps |
| 7 Deliver | Show it, take feedback, route it back to the right phase | |

## Samples

Three **different designs**, each with its own concept, type and scroll behaviour. All are fictional demo brands, built with the micro-interaction kit (`templates/kit.css` and `kit.js`: grain, split pill buttons, image parallax frames, card tilt, magnetic buttons, spec chips, cursor label). Open any file in a browser.

| Design | World and what it shows | Preview |
|---|---|---|
| [Meridian Atlas](samples/meridian-atlas.html) | Maps. Contour lines draw themselves, a live-coordinates cursor, drawn atlas plates with parallax and tilt, a pinned scroll where a route plots itself with a km counter. Serif + mono, paper and vermilion. | ![](docs/meridian-hero.png) ![](docs/meridian-plates.png) |
| [Ledger & Co](samples/ledger-and-co.html) | Bookkeeping. Ruled lines draw across, figures count up, a balance that sums its rows, a double underline, an illustrated ledger with a stamp, spec chips. Editorial serif, green and brass. | ![](docs/ledger-book.png) |
| [Pip & Pepper](samples/pip-and-pepper.html) | Snack packaging. Cursor-following stickers, a pinned horizontal run where the whole page changes colour per flavour, drawn snack bags that tilt. Heavy grotesk, loud colour blocks. | ![](docs/pip-hero.png) ![](docs/pip-flavour.png) |

Two more are plain recolours of the starter and show how little a config change needs: [Tallow & Rye](samples/tallow-and-rye.html) and [Northline Freight](samples/northline-freight.html). The [BeForth](samples/beforth.html) page is a real worked example with a custom concept.

### What these were checked against

The kit parts were torn down from real components: Delta Cafés' split button (layers, timings, arrow swap, hit area), Casa Momo's chip (7% tint, 64px radius) and its per-letter roll text. See [teardown findings](skill/adys-design-skill/references/awwwards-patterns.md). The parallax, tilt, magnetic and cursor-label parts are still built from observation, not teardown.


The kit and the second round of samples follow what was observed on three Awwwards winners (Casa Momo, Delta Cafés, Kiss Branding): how they use assets, parallax, micro-interactions and colour. Screenshots are in [`docs/research`](docs/research) and the notes and ratings are in [`references/`](skill/adys-design-skill/references). Confidence is medium for Casa Momo and Delta and low for Kiss Branding (its first screen was blank when captured).

Not verified: real-time motion (parallax, tilt, magnetic buttons and the cursor label were built and the layouts checked in stills, but not watched live), desktop width, touch devices. The samples use drawn SVG illustration, not photography, which the research shows is a real gap for photographic brands.

## Use the starter without an agent

Copy `skill/adys-design-skill/templates/starter.html`, edit the colour tokens in `:root` and the `CONFIG` block (name, logo, copy, headline, button, optional redirect), open it. `redirect.url: null` means no redirect.

## Repo layout

```
bin/cli.js                         the npx installer
skill/adys-design-skill/SKILL.md   the gated process
  references/                      rating rubric, measured Awwwards patterns
  templates/starter.html           configurable starter
  templates/kit.css, kit.js        micro-interaction kit
  examples/beforth.html            worked example
samples/                           five demo pages + the BeForth example
docs/research/                     screenshots from the Awwwards study
```

## Licence

MIT
