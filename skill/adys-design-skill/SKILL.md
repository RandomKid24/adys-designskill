---
name: adys-design-skill
description: Ady's Design Skill. Use when the user says "use adys design skill", or asks to design/build an award-level page (landing, intro, splash, redirect/hand-off, campaign, portfolio, editorial), to design UI components or app UI (buttons, forms, tables, dialogs, dashboards, design systems), or to EDIT/restyle existing UI components (one, several or all) in an existing codebase (React, Next.js, Tailwind, plain HTML). Also when a design looks generic, templated or AI-made. Gated process: strategy brief, rated research, component teardown, brand tokens, concept, approved storyboard, build (motion layer or UI kit), automatic audit and frame capture before anything is called done.
metadata:
  version: 2.1.0
---

# Ady's Design Skill v2.1: award-level pages and UI (any brand)
Copy the **craft** of winners (one idea, narrative, choreography, restraint, measured detail), never the look. Identity comes from the client. Output must be unmistakably this brand and usable by a stranger in 3 seconds.

**Token-lean by design:** this file is only the router. Read the one file for the phase or mode you are in, not all of them.

## Rules (non-negotiable)
1. **Gated.** Phases 0 → 7 in order, each ends with a Gate: show evidence, wait for the user. Nothing is built before Gate 4. Keep a visible checklist.
2. **Think first, ask second.** Never ask what you can find out (brand tokens, stack). Never assume what only the user knows (goal, audience, taste, facts). Questions via AskUserQuestion: 2-4 options, recommendation first, max 4 per batch.
3. **Evidence over claims.** Open real sites, rate only what you saw, never claim a number or a state you did not measure, say what you could not verify.
4. **Brand rules beat this skill and your taste.** Facts only from the user or the brand's own site.
5. **Do the work yourself, in order.** Sub-agents may research or build isolated files, never replace Phases 0-6 (they produced clean, dead pages).
6. **Free hand ("do what you think best") = autopilot:** keep all phases and evidence, decide yourself, log decisions in `docs/briefs/<project>.md` (see `phases/discover.md`).
7. **Done = `templates/audit.mjs` passes and the frames were read.**
8. **No loader by default.** Opt-in only if the concept needs it (cap 1.2 s, Skip + Esc).
9. **Performance is a feature:** one live canvas, DPR cap, no permanent `will-change`, test on throttled CPU (`references/performance.md`).

## Route by what the user wants
| User wants | Mode | Read |
|---|---|---|
| New page: landing, campaign, portfolio, editorial | **P** | `phases/discover.md` → `design.md` → `build.md` → `verify.md` |
| Intro / splash that hands off to another URL | **R** (a Mode P page) | above + `references/redirect.md`, `examples/beforth.html` |
| New UI components / app UI / design system | **U** | phases as P, build with `templates/ui-kit.*` + `ui-styles.css` (six presets) |
| **Change existing UI: one component, several, or all** | **U-edit** | `references/ui-edit.md` (inventory → tokens → components → states → diff → audit). Skip research phases unless the user wants a new direction |
| Site is React / Next / Vue / Tailwind | any | `references/react-next.md` (port, never bolt on) |
| "Rate this site" / reference research | — | `references/site-rating-rubric.md`, `phases/discover.md` |
| Choosing colours or fonts, "better colours", looks flat | any | `references/colour-type.md` + `templates/palette.mjs` |
| Lag / performance report | — | `references/performance.md` |

## Phases (open the file when you reach it)
| # | Phase | Gate | File |
|---|---|---|---|
| 0 | Strategy brief: who, why, one action, mode, motion dial, budgets (`references/strategy-brief.md`) | brief confirmed | `phases/discover.md` |
| 1 | Research + RATE ≥6 real sites (≥4 from the client's industry) | references picked | discover |
| 1b | Component teardown (`teardown.js` by selector or `__text`, `probe-motion.mjs`) | teardown table | discover |
| 2 | Read the brand: tokens, logo, allowed facts | tokens + facts | `phases/design.md` |
| 3 | Concept one-sentence + rival-swap, ≥3 directions | direction picked | design |
| 4 | Storyboard + copy | approved | design |
| 5 | Build (P / U / R) | "ready to verify" | `phases/build.md` |
| 6 | Verify: audit, capture, rate, honest gaps | verdict + evidence | `phases/verify.md` |
| 7 | Deliver, iterate, route feedback to the right phase | — | verify |

## Evidence and quality gates
`references/quality-bar.md` (gates, AI-tells), `references/audit-checks.md` (every check), `references/research/` (`[AW n]` judging, `[CV n]` community voices, `[UI n]` component measurements).

## Files
- `phases/` discover, design, build, verify
- `references/` strategy-brief, quality-bar, site-rating-rubric, awwwards-patterns, motion-recipes, audit-checks, ui-edit, redirect, react-next, performance, colour-type, research/
- `templates/` starter.html · kit.css/js · motion.css/js · shaders.js · ui-kit.css/js · ui-styles.css · useRedirectIntro.js · teardown.js · probe-motion.mjs · capture.mjs · audit.mjs · rate.mjs · ui-inspect.mjs · ui-diff.mjs
- `examples/` beforth.html (redirect engine), motion-lab.html, ui-lab.html
- Tools run with `PW_BASE=<dir with node_modules/playwright-core>/ node templates/<tool>.mjs …`
