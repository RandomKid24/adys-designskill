# Phases 6, 7: verify, deliver, anti-patterns
Part of Ady's Design Skill. Read when you reach Phase 6-7. Router and rules: `../SKILL.md`.

## Phase 6: Verify and self-rate (never claim it works unseen)
1. **Audit gate:** `PW_BASE=<dir with playwright-core>/ node templates/audit.mjs <page> --type page|app|campaign|editorial` (`references/audit-checks.md`). Hard fails block delivery; 3 or more AI-tell hits block delivery. Fix the page, never the check.
2. **Frame sequences:** `node templates/capture.mjs <page> <absolute outDir>` (intro/redirect pages: add `--timeline 500,2600,5000,7500`; the hand-off is blocked so the page stays): load frames, idle check (identical frames = dead hero), real-wheel scroll frames, console errors, WebGL status, overflow. Read every frame. Also 390x844 and reduced motion.
3. **Throttle:** the audit's throttled run and a 4x CPU test; if fps drops, cut effects, never content `[AW 15]`.
4. **First-screen test:** can a stranger say what the brand does and the action in 3 s at 390px and 1440px?
5. **Frozen scenes and mid-motion** (state-machine pages): `#s=1|2|3`, `?v=<n>` to bust tab reuse, `window.__go`, seek `document.getAnimations()` to chosen times.
6. **Self-rate** with `references/site-rating-rubric.md`; `node templates/rate.mjs <audit report.json> --scores "visual=4,…"` applies the Awwwards weights and caps scores the audit contradicts; list the lowest score and fix it first; compare against the chosen references.
7. **Performance claims:** see `../references/performance.md` (what headless can and cannot prove).
8. **Safety:** back up before bulk edits, check brace balance, screenshot immediately.
**Rules coverage:** walk `references/ui-rules.md` section by section. For each section write pass / fail / not applicable / not checked. Every `[manual]` rule you did not look at is "not checked", never "pass". The audit's `ux-*` ids cover only the `[auto]` rules.
**Honesty check before Gate 6:** (a) every research claim matches the source log (verified rows only; blocked sources named); (b) sample or mocked data is labelled on the page, or `--live-data` is justified; (c) dashboards: every state screenshotted and the ugly-data test run (`references/dashboards.md` section 7).
**Gate 6:** present audit verdict, the self-rating with weights, the evidence, and plainly **what you could NOT verify** (real GPU timing, Safari/Firefox, touch, sound, slow network).

## Phase 7: Deliver and iterate
Show the page. Ask specific questions (headline, timing, colour, anything off). Route feedback to the right phase (strategy → 0, copy → 4, concept → 3, craft → 5). Offer to turn the finished page into a Mode U component set or the reverse.

## Anti-patterns learned the hard way
- Skipping a gate, or building before the storyboard is approved.
- Designing before knowing who it is for, and what one thing they should do.
- Handing the build to a sub-agent with a short brief: clean, dead, static pages.
- Reporting "done" after skimming snippets; rating a site you only probed.
- A generic dark theme with glow because it "looks premium".
- A hero that is static after its intro; sections that are text on flat colour.
- Effects without a concept: three unrelated effects, no spine.
- A loader on every page "because Awwwards sites have one". Awwwards loaders are tied to heavy assets and a concept; yours was a fake counter delaying the content. Default is none.
- Loader or sound gate with no skip; consent banner covering the first view.
- Lag: a full-resolution shader running every frame, several live canvases, or scroll-linked work on layout properties. Test with real frame timing, not only screenshots.
- Ghost scenes (`visibility` for inactive scenes), a timer left running after "Stay", slicing CSS between anchors without checking order, a trend line through uneven bars (use one smooth curve), testing with a hash-only URL change (add `?v=`).
- Shipping the example's concept to a different brand.
- Generic cursor effects (bubble, tilt, magnet, follower).
