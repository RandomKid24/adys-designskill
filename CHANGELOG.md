# Changelog

## 2.2.1 (2026-12-05)
Performance and showcase cleanup (see Performance below), on top of 2.2.0.

## 2.2.0 (2026-12-05)
### Added
- **Colour and type craft** (`references/colour-type.md`): roles not swatches, tinted neutrals, accent budget, surface rhythm; variable fonts with width/optical axes, display-vs-text contrast, scale, measure, banned single-voice fonts.
- `templates/palette.mjs`: builds a palette from one hue in OKLCH (paper, paper-2, line, ink, mute, accent, dark chapter, dark accent) and checks every text pair against WCAG.
- Router row and Phase 2 step point to both; Gate 2 shows the token table and the type pair.
### Performance
- `motion.js` shader: pixel budget (never shades more than ~1.1M pixels, `pixels` option), canvas box cached with ResizeObserver (no layout read per frame), idle frames capped at 30 fps after 1.5 s without scroll.
- Ledger & Co: removed three permanent `will-change` layers.
### Changed
- Showcase: UI-preset screenshots removed from the poster strip.
- Showcase page rebuilt on that system: warm paper, rust accent, cool dark chapters, Archivo at 68% width for poster headlines, Geist Mono captions. Audit: 0 hard fails, 0/11 tells.

## 2.1.0 (2026-12-05)
### Added
- **Mode U-edit**: workflow for changing one, several or all components of an existing product (`references/ui-edit.md`) with `templates/ui-inspect.mjs` (component inventory, token candidates, hover/focus deltas, element screenshots, stack detection) and `templates/ui-diff.mjs` (before/after diff, flags collateral changes and a11y regressions).
- **Mode R**: redirect/hand-off intros (`references/redirect.md`); `audit.mjs --type redirect` checks auto-redirect time, no-JS refresh, `location.replace`, destination cue, Skip, Esc, reduced-motion redirect and the 390 px layout. The audit now blocks the real hand-off so it audits your page, not the destination.
- `examples/beforth.html` replaced by the canvas spring-engine redirect intro (frozen scenes `#s=1|2|3`).
- React / Next.js guidance (`references/react-next.md`) and `templates/useRedirectIntro.js` (tested with jsdom + react-dom: StrictMode double mount, cleanup, Esc, Stay, SSR; not tested in a live Next build).
- `audit.mjs` check `perf-layers` (permanent `will-change` elements, canvas count).
- `capture.mjs --timeline <ms,...>` for intros; output folder is always resolved to an absolute path.
- `teardown.js` finds components by visible text (`window.__text`).
- `templates/rate.mjs`: weighted Awwwards-style self-rating capped by audit results.
- `references/performance.md`; Phase 1 industry rule (≥4 of 6 references from the client's own industry), `verified/not verified` confidence marks, autopilot rule for "do what you think best".
- Installer writes a `VERSION` file and prints the installed version.
### Fixed after release testing
- `useRedirectIntro`: inline `navigate` option restarted the countdown on every re-render (found in a real Chrome run; the jsdom test missed it).
- `references/ui-edit.md`: pitfalls from a before/after run on a legacy admin fixture (control heights 5 → 1).
### Showcase site (index.html), rebuilt
- Rebuilt with the skill's own process (brief in `docs/briefs/showcase.md`, 7 dev-tool references rated, teardown from live sites). One concept: a generic AI page is audited with real check ids, blocked, rebuilt, passed. No reuse of the demos' look, no animation library. About 600 words visible. Audit WARN, 0 hard fails, 0/11 tells.
- Older showcase notes: - Version 2.1.0, new Modes section (P, R, U, U-edit, React) with a measured before/after, updated install tree, readable small text, 44 px touch targets on phones (25 → 7 under 44 px), nav link added.
### Demos (re-audited one by one with the new checks)
- Meridian Atlas: phone corner nav no longer collides with map callouts (paper chips), 44 px touch targets; Ledger & Co: 44 px footer links on phones; Pip & Pepper: clean. All three: 0 hard fails, 0 AI-tells. Remaining warnings are known (Lenis wheel handling, fixed-layer contrast unresolvable, Ledger has 4 small canvases).
### Changed
- **Token-lean skill**: `SKILL.md` cut from 20 KB to ~5 KB as a router; phase detail moved to `phases/{discover,design,build,verify}.md`, read on demand.
- `package.json` version 2.1.0.
### Known gaps
- Not verified on a real GPU, Safari, Firefox or a phone. Contrast cannot be resolved over fixed layers on top of scrolling content (reported as unresolved).

## 2.0.0 (2026-12-05)
Strategy phase and brief, UI kit with six style presets, audit gate (`audit.mjs`), no default loader, adaptive shader quality, rebuilt demos (Meridian Atlas, Ledger & Co, Pip & Pepper), showcase site.

## 1.0.0
Gated design skill, npx installer, samples, component teardown phase and kit.
