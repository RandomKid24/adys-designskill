# Mode R: redirect / hand-off intro (one page that leads to another URL)
Short, branded, never in the way. The destination is the real site; this page earns a few seconds, nothing more.

## Rules
- **Time**: auto-redirect at ~8-10 s total (story beat 5-7 s + countdown 2-3 s). Audit fails above ~12 s. A visible countdown that pauses on hover/focus/touch and when the tab is hidden.
- **Always-available exits**: visible `Skip` (real `<a href=dest>`, works without JS), `Esc`, and `Stay here` (cancels the timer). Reduced motion: final frame at once, redirect after ~1-2 s.
- **No-JS**: `<noscript><meta http-equiv="refresh" content="1;url=DEST"></noscript>` plus a plain anchor.
- **`location.replace(DEST)`**, never `href=`/`assign` (back button must not bounce).
- **Say where you are going**: the destination host is visible text ("Taking you to beforth.in in 3s"). No fake progress bar.
- **One screen, no scroll**, 390 px designed, Enter/Skip above the fold, headline first.
- **Facts only from the real brand**; copy states what the company does in one line.
- **Budget**: < 600 KB, one canvas at most (or SVG/CSS), no `will-change` left on, canvas DPR capped at 1.5-2.

## Build route
1. Strategy brief (`strategy-brief.md`) + references from the client's OWN industry, teardown of 2-3 components (labels, nodes, buttons).
2. Concept = one transformation told in 3 beats (mess → order → hand-off). Dial 3.
3. Start from `examples/beforth.html`: a canvas spring engine (seeded PRNG, cubic-bezier tweens, curved flight, `settle(n)` for frozen scenes) with scenes `#s=1|2|3`, six labelled columns, trend line, end marker that opens the colour wipe, then `location.replace`. Swap: brand tokens in `:root`, the artefact drawings in `art()`, labels/copy, `DEST`, timings (`go(2)@…`, `go(3)@…`, `startCount@…`). Keep the hash freeze, Esc, Skip, Stay, noscript, `aria-hidden` on decorative captions.
4. Verify (never trust one look):
   - `node templates/capture.mjs <file> /abs/out --timeline 500,2600,5000,7500,9800` → frames over time; external hand-off is blocked so the page stays.
   - `node templates/audit.mjs <file> --type redirect` → checks `redirect-auto|noscript|replace|destination-cue|skip|esc|reduced|mobile` and blocks the real navigation (it audits YOUR page, not the destination). `redirect-auto`, `-noscript`, `-skip` are hard.
   - Frozen scenes `file.html#s=1|2|3` at 1440 and 390; read every shot.
5. Not provable headless: real-GPU smoothness, Safari/Firefox, phones. Say so (see `performance.md`).
