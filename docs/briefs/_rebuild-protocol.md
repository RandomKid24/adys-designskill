# Rebuild protocol (applies to every demo agent)

You are rebuilding one demo page using Ady's Design Skill, v2 (strategy phase, motion layer, audit gate).
Repo: /Users/ady/Documents/adys-designskill. Scratch dir for screenshots/reports: /private/tmp/claude-501/s/313135080536/scratchpad/<your-demo-name>/ (make your own subdir; never touch others').

## Read first, in full
1. skill/adys-design-skill/SKILL.md (gates, banned AI-tells, anti-patterns, files index)
2. references/quality-bar.md, strategy-brief.md, motion-recipes.md, audit-checks.md, awwwards-patterns.md
3. references/research/*.md (rules cited as [AW n], [CV n], [UI n])
4. Your strategy brief docs/briefs/<demo>.md — it is already approved. Do not re-litigate it; execute it. You may sharpen copy.
5. Your current file samples/<demo>.html (round-2 version). Keep what works (concept, palette, spine, good scenes); rebuild what fails.
6. templates/motion.js + motion.css + shaders.js (load by relative path ../skill/adys-design-skill/templates/...). Optionally ui-kit.* for form/UI parts, mind the `.chip` class clash with kit.css.

## Rules
- DO NOT edit anything under skill/adys-design-skill/ (shared). If the motion layer has a bug or lacks a feature, work around it in the demo and list it in your report under "Skill gaps".
- Edit only samples/<demo>.html and docs/<demo>-*.png (screenshots) for your demo. Do not touch README.md, index.html, other demos.
- Follow Phases 1-6 in your head and keep PROCESS NOTES + TEARDOWN comments at the top of the file (what reference sites you studied and which real component each section was torn down from; be honest, cite only what you actually know or what is in references/research/).
- Every section handcrafted: real spacing system, type scale, specific copy only this brand could say, drawn assets (SVG / shader), no stock, no emoji, no invented stats presented as real (demo values must be tagged as fictional).
- Banned: cursor followers/blobs, tilt, magnet buttons, glow, glass, purple gradients, 3 identical icon cards, eyebrow-pill above centered h1.
- Known audit failures to FIX in every demo: loader must be <=1.5s (Pip 1.2s) with a visible Skip control and keyboard escape, and never block reading; at most ONE live WebGL canvas running at a time (pause/destroy off-screen ones; one shared canvas morphing between scenes is fine); DPR cap 1.5; every `:hover` rule wrapped in `@media (hover:hover)`; no load CLS above 0.1 (reserve space, font-display swap with size-adjusted fallbacks or preloaded fonts); focus rings with >=3:1 contrast on EVERY background colour panel (use per-panel --ring colour); small text >=4.5:1; transferred weight <3 MB incl. CDN; reduced-motion shows final state; 390px is a designed layout (check first screen: the CTA is visible); no horizontal scroll.
- Motion: dial from your brief. The page must feel like an Awwwards-calibre build: choreographed load, hero object that moves while idle, scrubbed pinned scene, line/mask reveals, one signature interaction that is native to the concept, scroll-speed-correct (Lenis smooth wheel only; touch is native).

## Verification (required, do it yourself, loop until it holds)
- `node skill/adys-design-skill/templates/audit.mjs samples/<demo>.html --out <scratch>/audit` (see audit-checks.md for flags; `--fast` while iterating, a full run at the end). Target: NO hard FAIL, <3 AI-tells (ideally 0; if the eyebrow check false-positives, restructure rather than argue). Quote the final verdict and every remaining WARN with your reason.
- `node skill/adys-design-skill/templates/capture.mjs` for load frames, idle check, wheel scroll at desktop, 390px, and reduced motion. LOOK at the frames (Read the PNGs) — frames at load t=0.2/0.6/1.2/2.5s, mid-scroll of each pinned scene, 390px first screen, reduced-motion final. Fix what you see: overlaps, clipped text, empty areas, jank.
- `probe-motion.mjs` on at least the hero reveal and one scrubbed scene (ease curve not linear, no frame >50ms stalls in software GL is expected — note caveats).
- Regenerate docs/<demo>-*.png screenshots that README references (see file names currently in docs/: keep same names and roughly same viewport 1440x900 unless told otherwise); wait for loader to finish before shooting.
- Console must be free of errors (CDN loaded or failed gracefully). Test with CDN blocked: page must still be readable (content visible, no stuck loader).

## Report (final message, concise, under 400 words)
Verdict lines from audit (desktop/mobile/reduced), numbers (transfer MB, CLS, LCP, long tasks), what you changed vs round 2, remaining WARNs and why, what you could NOT verify (real GPU, real phone, sound, slow network), skill gaps found. No marketing language.
