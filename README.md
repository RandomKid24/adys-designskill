# Ady's Design Skill

A skill for AI coding agents that builds **award-level animated brand pages** (intros, splash pages, landing pages, hand-off pages) for any brand. It is inspired by Awwwards winners but built from the client's own colours, type and story, so the result does not look AI-made.

It is **gated and interactive**. It first works out **who the site is for and why** (a written strategy brief), then researches and rates real reference sites, tears their components apart, proposes concepts, gets a storyboard approved, builds, and **audits** the result in a real browser. It never skips ahead.

It works for **any project type**: pages (landing, campaign, portfolio, editorial, shop), and UI (dashboards, admin tools, forms, design systems, mobile web, restyles of existing screens), with six genuinely different UI styles instead of one look for everything. Its first step is to work out **what is being made** and say the plan back before designing.

What is in it:

- **Strategy first.** Audience, arrival context, device floor, the one action, a one-sentence concept that passes a rival-swap test, a motion dial 1 to 5 tied to the audience. Backed by research notes from Awwwards judging, Reddit/HN community threads and UI component measurements ([`references/research`](skill/adys-design-skill/references/research)).
- **No loader by default.** A loader only delays the content. The skill treats one as opt-in, capped at 1.2 s with Skip and Esc, never a fake counter.
- **Motion layer** (Lenis, GSAP, ScrollTrigger, WebGL shaders) with an adaptive render scale and a 40 fps cap so a weak GPU backs off instead of stuttering.
- **UI kit** with 24 components and six style presets (`precision`, `editorial`, `soft`, `brutal`, `dense`, `civic`), each checked for contrast in light and dark.
- **`references/ui-rules.md`**: one rule book for every project type (task and structure, interaction, forms, states, layout, type and colour, motion, writing, platform), drawn from WCAG 2.2, ARIA Authoring Practices, Nielsen, GOV.UK, Baymard and the Vercel web interface guidelines. Each rule is tagged `auto` (audit check id) or `manual`.
- **`detect.mjs`**: first step. Reads the request and the project folder, guesses what is being made (landing, shop, dashboard, admin tool, form flow, design system, mobile UI, restyle...), lists the UI parts already in the code, and the skill says the plan back before designing. Table: [project-types.md](skill/adys-design-skill/references/project-types.md).
- **`refs.mjs`**: opens reference sites and inspiration galleries (Dribbble, Behance, Mobbin, Refero, live product demos) and writes a source log: verified, login-wall or blocked per source, with concept shots kept apart from shipped products. Research claims must match it.
- **`audit.mjs`**: opens the page in Chrome and measures it (AI-tell detection, contrast, focus rings, performance, motion liveness, reduced motion, 390 px, plus 16 universal UX checks and dashboard checks). Hard failures block delivery.

## The showcase site

Open [`index.html`](index.html). It is a short page built with the skill's own process ([brief](docs/briefs/showcase.md)): research on seven developer-tool sites, a teardown, one concept. The concept is the proof: a generic AI landing page is audited in front of you with the **real check ids** from `audit.mjs`, blocked, then rebuilt until the audit passes.

- **Hero (pinned, scroll-scrubbed):** a deliberately generic page gets 11 numbered red marks and a live audit log with the real check ids, a BLOCKED stamp, then wipes into a designed version with PASS. The page goes dark while the audit runs. Before/After buttons and reduced motion show the end state.
- **Eight gates as a pinned horizontal track:** each panel is the real artefact that gate produced for this very page (brief, 7 rated sites, teardown values, tokens, concept, storyboard, build facts, audit result).
- **Four demos** with their audit numbers, and a **before/after slider** of a real UI edit with the real `ui-inspect` / `ui-diff` output (control heights 5 to 1).
- **Install:** the command with a copy button.
- No animation library, no shader, no demo kit reuse: native scroll, one HTML file. Little prose: the proof is the interaction.

| Hero | The audit | Edit mode |
|---|---|---|
| ![](docs/site-hero.png) | ![](docs/site-audit.png) | ![](docs/site-edit.png) |

Audit: WARN, 0 hard fails, 0/11 AI-tells (the generic specimen is an image, [`docs/specimen-generic.html`](docs/specimen-generic.html) is its source). Not verified: a real GPU, Safari, a phone. Hosting is not set up; the page runs from a file or any static host.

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

From a checkout: `node bin/cli.js install`. The installer writes a `VERSION` file into the installed skill so you can tell a stale copy from the current one (`cat ~/.claude/skills/adys-design-skill/VERSION`).

Needs Node 16+. It is not on the npm registry yet, so use the `github:` form above. Agents that do not read these skill folders (or read a different folder) are not covered; copy `skill/adys-design-skill` by hand.

## Use it

Restart your agent, then say:

> **use adys design skill to create** an intro page for my bakery that redirects to mysite.com

Other ways to say it: "use adys design skill for my landing page", "make this site Awwwards-style with adys design skill".

## Modes (v2.4)

| You say | Mode | What happens |
|---|---|---|
| "create a landing page / campaign / portfolio" | **P** | the gated phases below, motion layer, audit |
| "an intro that redirects to my site" | **R** | Mode P with the [redirect rules](skill/adys-design-skill/references/redirect.md), the canvas engine in `examples/beforth.html`, and `audit.mjs --type redirect` |
| "build UI components / a dashboard / a design system" | **U** | UI kit with six style presets; dashboards also follow [`dashboards.md`](skill/adys-design-skill/references/dashboards.md) (no fake numbers, honest charts, every state) |
| not sure what it is, or several types in one project | any | `detect.mjs` and [`project-types.md`](skill/adys-design-skill/references/project-types.md) pick the mode, UI parts, audit type and sources |
| "restyle our buttons / forms / all components" (existing code) | **U-edit** | [`ui-edit.md`](skill/adys-design-skill/references/ui-edit.md): inventory with `ui-inspect.mjs`, tokens first, components, full state matrix, `ui-diff.mjs` before/after with collateral-change check, audit |
| site is React / Next.js | any | [`react-next.md`](skill/adys-design-skill/references/react-next.md): server vs client components, effect cleanup, `next/font`, `useRedirectIntro` hook |

`SKILL.md` is a 5 KB router; the phase files in `phases/` and the references are read only when needed, so a run loads a fraction of the skill instead of all of it.

## What it does

| Phase | What happens | Gate |
|---|---|---|
| 0 Strategy | First `detect.mjs` works out what is being made and the plan is said back. Then: who it is for and why: audience, arrival context, device, the one action, mode (page or UI), motion dial, UI style preset, budgets. Writes the [strategy brief](skill/adys-design-skill/references/strategy-brief.md) and a one-sentence goal | you confirm the brief |
| 1 Research and rate | Opens at least 6 real sites from 3+ sources (and, for any type, writes a [source log](skill/adys-design-skill/references/ui-sources.md) with `refs.mjs`: verified, login-wall or blocked, shipped vs concept; Dribbble and Behance are mood only), rates each out of 40 ([rubric](skill/adys-design-skill/references/site-rating-rubric.md)) with relevance and confidence, recommends 2-3 references | you pick references |
| 1b Component teardown | For every component you plan to use, runs [`templates/teardown.js`](skill/adys-design-skill/templates/teardown.js) on the live reference (DOM layers, CSS incl. hover rules, keyframes, timings), checks real hover states, and writes a teardown row. Only torn-down components may be built | you confirm the teardown table |
| 2 Read the brand | Colours, type, logo and allowed facts from your design doc or live site | you confirm tokens and facts |
| 3 Concept | 2-3 concepts and a visual language, built from your brand's own story | you choose one |
| 4 Storyboard | Timeline and exact copy | you approve before any code |
| 5 Build | One `index.html` from [`templates/starter.html`](skill/adys-design-skill/templates/starter.html) | built, not yet claimed working |
| 6 Verify | [`audit.mjs`](skill/adys-design-skill/templates/audit.mjs) first (a hard failure or 3+ AI-tells blocks delivery), then frame sequences with [`capture.mjs`](skill/adys-design-skill/templates/capture.mjs) (load, idle, real wheel scroll), 390 px and reduced motion, then the page is rated against the references | you see the audit, the rating and what could not be verified |
| 7 Deliver | Show it, take feedback, route it back to the right phase | |

## Samples

Three **different designs**, each built with the motion layer (Lenis, GSAP/ScrollTrigger, WebGL) and its own signature background, with the real components it borrows cited in code comments as `TEARDOWN` notes. Open them from a local server or the repo checkout: they load the shared `skill/adys-design-skill/templates/motion.js` by relative path, each with its own concept, type and scroll behaviour. All are fictional demo brands, built with the micro-interaction kit (`templates/kit.css` and `kit.js`: grain, split pill buttons, per-letter roll text, image parallax frames, spec chips). Open any file in a browser.

| Design | World and what it shows | Preview |
|---|---|---|
| [Meridian Atlas](samples/meridian-atlas.html) | Expedition maps. One fixed WebGL terrain sheet behind the whole page (paper, night, sea, vermilion) whose height field also computes every elevation, grade and profile on the page, mask-revealed plates, a pinned horizontal field book and a pinned route scene where the path draws itself with a live odometer and elevation profile. | ![](docs/meridian-hero.png) ![](docs/meridian-plates.png) ![](docs/meridian-route.png) |
| [Ledger & Co](samples/ledger-and-co.html) | Bookkeeping. A fixed WebGL guilloche engraving that breathes and settles into ruled ledger paper, a pinned entries scene whose total is the live sum of its rows, a mask-revealed drawn ledger with an ink-spread stamp, a green close with an inking seal. | ![](docs/ledger-hero.png) ![](docs/ledger-book.png) |
| [Pip & Pepper](samples/pip-and-pepper.html) | Snack packaging. A WebGL halftone press field behind a bag that assembles itself, a velocity ticker, and a pinned scrubbed flavour run where panels travel, the bag flips and the page changes colour per flavour. | ![](docs/pip-hero.png) ![](docs/pip-flavour.png) |

The [BeForth](samples/beforth.html) page is a real worked example: a redirect intro for beforth.in (paper, chats and sheets turn into six labelled modules, then a wipe hands off). Audit `--type redirect`: 0 hard fails, 0 AI-tells. Not verified: Safari, Firefox, a real GPU, a phone.

### What these were checked against

The kit parts were torn down from real components: Delta Cafés' split button (layers, timings, arrow swap, hit area), Casa Momo's chip (7% tint, 64px radius) and its per-letter roll text. See [teardown findings](skill/adys-design-skill/references/awwwards-patterns.md). Card tilt, magnetic buttons and the cursor bubble were removed from the kit: they were built from observation, not teardown, and behaved badly (the bubble froze over iframes).


The kit and the second round of samples follow what was observed on three Awwwards winners (Casa Momo, Delta Cafés, Kiss Branding): how they use assets, parallax, micro-interactions and colour. Screenshots are in [`docs/research`](docs/research) and the notes and ratings are in [`references/`](skill/adys-design-skill/references). Confidence is medium for Casa Momo and Delta and low for Kiss Branding (its first screen was blank when captured).

Not verified: real-time motion on a real GPU, Safari and Firefox, touch devices. The audit table on the showcase lists what was measured. The samples use drawn SVG illustration, not photography, which the research shows is a real gap for photographic brands.

## Use the starter without an agent

Copy `skill/adys-design-skill/templates/starter.html`, edit the colour tokens in `:root` and the `CONFIG` block (name, logo, copy, headline, button, optional redirect), open it. `redirect.url: null` means no redirect.

## Repo layout

```
bin/cli.js                         the npx installer
skill/adys-design-skill/SKILL.md   the gated process
  references/                      strategy brief, quality bar, rating rubric, motion recipes, audit checks, measured patterns
  references/research/             Awwwards judging, community voices, UI component measurements
  templates/starter.html           configurable starter
  templates/kit.css, kit.js        micro-interaction kit (pill, roll text, chip, parallax)
  templates/motion.css, motion.js  Lenis + GSAP/ScrollTrigger recipes (split text, mask reveals, pinned scenes, marquee, opt-in loader)
  templates/shaders.js             WebGL backgrounds (contour, guilloche, halftone)
  templates/probe-motion.mjs       records how a reference site's element really moves
  templates/detect.mjs             first step: guess what is being made from the request and the folder
  templates/refs.mjs               source log: opens refs and galleries, records verified / blocked / login-wall, kind (shipped, gallery, concept)
  templates/capture.mjs            frame-sequence verification (load, idle, wheel scroll, or --timeline ms list for intros; add ?fixed to freeze shader quality)
  templates/audit.mjs              automatic audit gate (hard checks, AI-tells, performance, accessibility, motion, 16 universal ux-* checks, dashboard checks)
  phases/                          discover, design, build, verify (read on demand)
  references/ui-edit.md            edit existing UI components workflow
  references/ui-rules.md           universal rule book, each rule tagged auto or manual
  references/project-types.md      what is being made: type to mode, parts, audit type, sources, risks
  references/ui-sources.md         where to look per project type and what each source can prove
  references/dashboards.md         data screens: real vs sample data, number format, honest charts, states
  references/redirect.md           redirect-intro rules and build route
  references/react-next.md         React / Next.js / Vue port rules
  references/performance.md        what headless can and cannot prove
  templates/ui-inspect.mjs         inventory and screenshot existing components, with hover/focus deltas
  templates/ui-diff.mjs            before/after component diff, flags collateral changes
  templates/rate.mjs               weighted self-rating capped by audit results
  templates/useRedirectIntro.js    React hook for the redirect clock
  templates/ui-kit.css, ui-kit.js  24 components, light and dark, keyboard behaviour
  templates/ui-styles.css          six UI style presets (load after ui-kit.css; do not combine ui-kit.css with kit.css, both define .chip)
  examples/motion-lab.html         every motion recipe running
  examples/ui-lab.html             every UI component and state, with a style and theme switcher and a live contrast table
  examples/beforth.html            worked example
samples/                           three demo pages + the BeForth example
docs/briefs/                       the strategy briefs the demos were built from
docs/research/                     screenshots from the Awwwards study
```

## Licence

MIT
