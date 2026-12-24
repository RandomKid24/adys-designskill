# Phase 5: build
Part of Ady's Design Skill. Read when you reach Phase 5. Router and rules: `../SKILL.md`.

**Which route:** new page or intro → Mode P below. New UI components / app UI → Mode U below. Editing existing UI components (one, several, all) → `../references/ui-edit.md` (do not rebuild from the kit). Redirect/hand-off intro → `../references/redirect.md`. Inside React/Next/Vue → `../references/react-next.md`.

## Phase 5: Build
Read `references/ui-rules.md` first (every project type). Its `[auto]` rules are what the audit will check; its `[manual]` rules are yours. Build the states, the keyboard path and the long-content cases as you go, not at the end.
Do it yourself, in order. Copy `templates/starter.html`; edit tokens and `CONFIG`; replace the example concept with the chosen one. `examples/beforth.html` shows craft depth; never ship its concept for another brand.

**Mode P (pages).** One `index.html`, no build step. Load order: `templates/kit.css` (pill, roll text, chip, parallax, grain), `templates/motion.css`, GSAP + ScrollTrigger + Lenis from the pinned CDN, `templates/motion.js`, `templates/shaders.js` (`references/motion-recipes.md`; `examples/motion-lab.html` runs every recipe). Everything degrades: no GSAP or reduced motion shows the final state. Every section has its own motion beat; text on a flat colour alone is unfinished. Real assets: ask for photography/video in Phase 0; without imagery carry the brand with drawn SVG or a shader, never an empty gradient.

**Mode U (components and app UI).** Use `templates/ui-kit.css` + `ui-kit.js` (tokens + all components, light and dark, APG keyboard behaviour; `examples/ui-lab.html` shows every state) plus `templates/ui-styles.css`. **Choose the style preset from the strategy brief, never default to the same look:** `precision` (neutral SaaS), `editorial` (serif, sharp, ink buttons), `soft` (consumer, big touch targets, rounded), `brutal` (2px ink borders, hard offset shadows), `dense` (ops/data tables), `civic` (large type, thick borders, strong focus). Set `<html data-style="...">` together with `data-theme`. A preset changes palette, radii, density, type, borders, depth and motion timing; fine-tune with the six brand variables. If none fits the brand, build a seventh preset the same way (tokens only) and verify it in `examples/ui-lab.html` (`?style=<name>`), whose contrast table must show 0 failing pairs in light and dark. Never ship the default look by habit: say in the brief why this product needs this style. Native elements first (`button`, `select`, `dialog`, `details`, `input`). Every interactive element has rest, hover (inside `@media (hover:hover)`), `:focus-visible`, active, disabled (+ loading/error/selected where relevant). Rules in `references/research/ui-components.md` section 5 are checked by the audit.

**Craft rules (both modes):**
- **State machine/scenes:** one state attribute on `<body>` or ScrollTrigger scenes; motion is CSS transitions or GSAP timelines keyed off it.
- **Type:** masked rise (`data-split`), brand font at its heaviest useful weight, set tracking and leading per size, huge-vs-tiny contrast, body 16-20px, 45-75ch, max 2 families, none default Inter/system `[CV 7]`.
- **Spacing from a declared scale**, generous section padding (at least `clamp(80px,12vw,200px)`); group by proximity; cards only for grouping or dragging; one radius logic (0 allowed), one shadow rule, one easing family `[CV 8,9]`.
- **Draw, don't pop:** line shapes draw (`pathLength=1`, dashoffset 1→0); fills follow outlines. **Curved flight:** X on an outer wrapper, Y on an inner with different eases.
- **Eases:** entrances `cubic-bezier(.23,1,.32,1)` / `expo.out`; big moves `cubic-bezier(.86,0,.07,1)`. Hover 100-200ms, nothing in UI over 300ms, exits faster than entrances.
- **Reveal motion on at most 5 moments per page**, hover feedback on every clickable `[CV 12]`.
- **Pop-in audit:** nothing appears, vanishes or changes without a transition; hidden elements start at their final position.
- **Redirect (only if asked):** courtesy: countdown after the final message settles, ~8 s, visible bar, pauses on hover/focus/touch/hidden tab, "Stay" cancels, wipe in brand colour, `location.replace`.
- **Reduced motion:** a designed static alternative, not a frozen page. **Accessibility:** skip link, one `<main>`, one real `<h1>`, visible focus, AA contrast computed not eyeballed, `alt` on images, plain-word nav. **Responsive:** 390px is its own layout; mobile may simplify effects, never content.
- **Performance budgets:** first load under 1.5 MB (report measured MB; justify over 10 MB), no asset over 1 MB, 0-3 third-party domains, at most one live WebGL canvas with DPR cap 1.5, off-screen pause, a 40 fps cap and the adaptive render scale that `Motion.shader` provides (never bypass it; for heavy fbm shaders start at `scale:.6`), animate `transform`/`opacity` only, no CSS filter/blend on scrolling layers, native scroll preserved (Lenis only with a teardown row), no scroll-jacking, no replaced cursor `[CV c, AW 18]`.
- **Copy length:** headline lines about 14 characters or less, 2-3 lines; hero word 9 letters or fewer.
- Seeded PRNG for any "mess"; measure swapped words with a hidden clone after `document.fonts.ready`.
**Gate 5:** say it is built and ready for verification (do not claim it works).
