# Quality bar (one place for every gate)

Sources: `research/awwwards-judging-and-strategy.md` [AW], `research/community-voices.md` [CV], `research/ui-components.md` [UI]. `templates/audit.mjs` checks the measurable ones (`audit-checks.md`).

## AI-tells (3 or more blocks delivery) [CV a]
1 purple/indigo/blue gradients, gradient on everything; 2 icon-topped 3-card feature grid, "how it works 1-2-3"; 3 Inter/default sans only; 4 rounded cards, pills and badges on everything; 5 Tailwind/shadcn default tokens; 6 centred hero with eyebrow badge above h1; 7 glass, glow, coloured shadows; 8 everything fades or rises on scroll; 9 buzzword copy, fake reviews, no real screenshots; 10 stat banner, numbered steps, coloured left border, emoji nav, all-caps label on every section, serif-italic accent word.
The tell is not any single trait: it is defaults with no brief behind them. A written brief (Phase 0) is the first fix.

## Handcrafted tells (what to build instead) [CV b]
A visible one-sentence idea; typography as the main voice (2 families, strong size contrast, hand-set tracking, 45-75ch); spacing from a scale and generous; real assets (client media, screenshots, own illustration or shader); copy written for this brand; consistency (one radius, one shadow, one easing, one image treatment); restraint in motion (3-5 moments); hover that answers the cursor.

## Strategy and narrative gates [AW]
Audience brief written before research; one measurable action, CTA at least 3 times; the three showpiece tests answered; concept in one sentence that passes the rival-swap test; a spine object in at least 3 scenes; arc with opening/tension/proof/action each with a headline; proof is real and user-supplied; at least one line only this brand could say; motion dial set with a reason; first-screen test passes in 3 s.

## Usability and performance gates [CV c, AW 10-18]
Native scroll untouched (no scroll-jacking, no replaced cursor, swipe-back and Cmd+F work); reduced motion shows a designed final state; **no loader unless the concept needs one** (content first; a loader delays the thing the visitor came for), and then it never fakes a wait, ends on real readiness, caps at 1.2 s and has Skip; every gate or sound screen has Skip, sound off by default; consent UI never covers more than the bottom strip of the first view; first load under 1.5 MB (report MB; justify over 10), no asset over 1 MB, 0-3 third-party domains, at most one live WebGL canvas with DPR cap 1.5 and off-screen pause; animate transform/opacity only, no filter/blend on scrolling layers; contrast 4.5:1 body in every theme; CTA visible without scrolling at 390px; 390px is a designed layout; a 4x CPU run holds near 60 fps; Lenis only with a teardown row.

## UI component gates (Mode U) [UI 1-30]
Every interactive element has rest, hover (inside `@media (hover:hover)`), `:focus-visible`, active, disabled (+ loading/error/selected); never `outline:none` without a replacement of at least 3:1; control heights from 24/28/32/36/40/48, hit area at least 24px (44 on coarse pointers); radii from 4/6/8/12/16/9999; spacing from the 4px scale; text 4.5:1 and field borders 3:1 computed, not eyeballed; labels visible, placeholder never the label; explicit transition properties (never `all`), 100-200ms hover, at most 300ms for any UI motion, popovers scale from .95 at the trigger origin; APG keyboard maps (tabs, menu, dialog focus trap and return, combobox, tooltip never focusable, toast never steals focus); native elements first; tables with real `<table>`, `aria-sort`, right-aligned tabular numbers; empty/error/loading states designed; light and dark both contrast-checked; every demo shows all states side by side.

## Self-rating
Use `site-rating-rubric.md` with the Awwwards weights (Design 40, Usability 30, Creativity 20, Content 10). Report the lowest sub-score first and fix it first. Always state what was not verified: real GPU timing, Safari/Firefox, touch devices, sound, slow network.
