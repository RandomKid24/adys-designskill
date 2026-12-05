---
name: adys-design-skill
description: Ady's Design Skill. Invoke when the user says "use adys design skill" or asks to design and build an award-level page (landing page, intro, splash, campaign microsite, portfolio, editorial, redirect page) OR to design and build UI components and application UI (buttons, forms, tables, dialogs, dashboards, design systems) for ANY brand. Use when someone asks for a "best", "sexy", "modern", "awwwards-style", "animated", "handcrafted", "premium" or "not AI-looking" page or UI, or says a design looks generic, templated or AI-made. It is a gated process: it first works out who the site is for and why (strategy brief), researches and RATES real reference sites with Awwwards weights, tears real components apart (DOM, CSS, recorded motion), reads the brand, proposes concepts to choose from, gets the storyboard approved, then builds with a motion layer (Lenis, GSAP, WebGL shaders) or a UI kit, and verifies with an automatic audit and frame sequences before claiming anything works.
---

# Ady's Design Skill: award-level pages and UI (any brand)

Inspiration comes from Awwwards and best-in-class products. Identity comes from the client. Copy the **craft** (one idea, a narrative, choreography, restraint, measured detail), never the look. The output is a self-contained page or component set that could only belong to this brand and that a stranger can use in 3 seconds.

Evidence behind the rules: `references/research/` (judging and strategy, community voices from Reddit/HN/blogs, UI components with measurements). Rules cite them as `[AW n]` (awwwards-judging-and-strategy.md rule n), `[CV n]` (community-voices.md), `[UI n]` (ui-components.md). Quality gates in one place: `references/quality-bar.md`.

## How this skill behaves (non-negotiable)
1. **Gated, in order.** Phases 0 → 7 (including 1b). Each ends with a **Gate**: say what you did, show evidence, **wait for the user's confirmation** before the next phase. Nothing is built before Gates 0-4.
2. **Visible checklist** of all phases (task tool if available), updated as gates pass.
3. **Think first, then ask.** Work out what the user is probably making and for whom, then ask only what you cannot know. Never ask what you can find out (brand tokens, how a site is built). Never assume what only the user knows (goal, audience, taste, facts).
4. **Ask with real choices:** AskUserQuestion, 2-4 options, recommendation first, at most 4 questions per batch.
5. **Research is the job.** Open and scroll real sites. Never claim research you did not do; rate only what you looked at; say what you could not verify.
6. **The brand's rules beat this skill and your taste.**
7. **Do the work yourself, in order.** Handing the build to a sub-agent with a short brief produced clean, dead pages that skipped the gates. Sub-agents are fine for parallel research or isolated files, never as a substitute for Phases 0-6.
8. **Nothing is "done" until `templates/audit.mjs` passes and the frames have been read** (Phase 6).

## Phase 0: Strategy (WHO it is for and WHY) before any design
A beautiful site that serves the wrong person fails. First think, then fill the **STRATEGY BRIEF** (`references/strategy-brief.md`) with the user, using the questions below. Pick the mode here.
1. **Mode.** **P** page (landing, campaign, intro/splash, portfolio, editorial, hand-off) or **U** UI components / application UI (design system, dashboard, forms). A project can have both: do P first, then U.
2. **Showpiece or not?** Three tests `[AW 3]`: the product cannot be photographed, the argument has to be felt, or the site itself proves the claim. If none passes, the right answer is a fast, quiet page (motion dial 1-2) and you say so.
3. **Audience.** Top 1-2 segments. For each: how they arrive (search, ad, QR, link), device and network, minutes of attention, intent, emotional state (rushed, sceptical, curious, anxious). `[AW 1]`
4. **Why now and the ONE action.** The business moment (launch, rebrand, hiring, funding) and one measurable action (sign up, quote, reserve, demo). A secondary audience (press, jurors) only if the page is also a portfolio piece. `[AW 2]`
5. **Distinct story.** What is true only of this brand, the belief it fights (the tension), one real proof that exists (events, numbers, people). Never invent proof. `[AW 7]`
6. **Site type expectations** `[CV d]`: portfolio shows work first; SaaS shows product and price above the fold; e-commerce stays familiar and fast; campaign may choreograph but must be skippable and light; editorial favours reading; app UI "the design has to disappear".
7. **Mode U only: product style.** Who uses it, how long per session, on what device, how regulated or playful the brand is. This picks the `ui-styles.css` preset (precision, editorial, soft, brutal, dense, civic) and the density.
7b. **Motion dial 1-5** with a reason tied to audience and device. A retail bank on a mid-range phone is 1-2; a snack brand for bored thumbs is 4; a studio showpiece is 5.
8. **Budgets and constraints:** weight, device floor (a mid-range phone, 4x CPU throttle), languages, accessibility, motion rules in a design system, facts that must or must not appear, banned looks, assets (logo, photography, copy). A constraint can be the concept (Why Zero was built for cheap Android phones).
Restate the brief in one short paragraph with the **one-sentence goal**.
**Gate 0:** the user confirms the strategy brief.

## Phase 1: Research and RATE real sites
Snippets are not research. Open and scroll real sites.
- **Minimums:** at least **6** candidates from at least **3 sources**: (a) Awwwards (`https://www.awwwards.com/websites/sites_of_the_day/`, monthly lists, relevant category; the live link is the external "Visit" anchor), (b) sites the user named, (c) competitors/peers in the user's industry. Mode U: best-in-class product UIs (Linear, Vercel, Stripe, Raycast, Resend, shadcn, Radix, GOV.UK, Primer).
- **Look properly:** headless Chrome via playwright-core, or the terminal browser or Claude in Chrome. Per site: hero, at least 3 later scroll positions, a 390px view, a build probe (`references/awwwards-patterns.md`). Read the screenshots.
- **Rate each** with `references/site-rating-rubric.md` (the 8 criteria /40, mapped to Awwwards weights Design 40 / Usability 30 / Creativity 20 / Content 10; usability is the criterion winners lose most, so score it honestly) plus **relevance to this brief** and **confidence**. One "Borrow" and one "Avoid" per site. Note its AI-tells (list in `references/quality-bar.md`).
- **When sites disagree, open more** (up to 10-12). Say which changed your mind.
- **Present the table**, recommend the best **2-3 references** with a reason each (relevance, not only the total), and the craft principle taken from each.
- **Write down per site:** assets, parallax/scroll, micro-interactions, colour placement, type, loader/transition, and its **narrative arc** (what happens in what order).
**Gate 1:** the user picks the references (or says go with yours).

## Phase 1b: Component teardown (how each part is built AND how it moves)
Do not write a component from memory or from how it looks.
1. **List the components** the build needs (nav, primary button, chip, card, hero type reveal, scroll scene, image frame, loader, footer, form control, table, dialog...) from the 2-3 chosen references.
2. **Run `templates/teardown.js`** on each (`window.__sel='<selector>'`, paste in eval/DevTools): DOM skeleton, computed look, every rule incl. `:hover`, `::before`, media queries, `@keyframes`, running animations.
3. **Record motion with `templates/probe-motion.mjs`** (`--mode load|scroll`): delay, duration, stagger between siblings, best-fit ease, scroll speed ratio (1 = moves with the page). JS-driven motion (GSAP/Framer/Lenis) is invisible to CSS reading. If the probe returns nothing, say so and measure from frames; never claim an unrun number.
4. **Check what the script cannot see:** real hover (screenshot before/after), `document.getAnimations()`, scroll-ratio comparison.
5. **Mode U measurements:** heights, padding, radius, type, colours, border/shadow, transition timing for rest/hover/focus/press/open/close, at least 12 components on 4 sites (method and numbers in `references/research/ui-components.md`).
6. **Write a teardown row per component:** component, source, structure, key values, states, motion (property/duration/easing/stagger), JS/scroll behaviour, how you will build it, framework hints (`framer-`, `data-v-`, `w-`).
7. **Rule for Phase 5:** only components with a teardown row may be built.
**Gate 1b:** show the teardown table with evidence.

## Phase 2: Read the brand (evidence, not guesses)
Priority: a design-system doc the user gave, then the live site.
- Tokens: `getComputedStyle` of `body`, `h1`, the primary button. Note radius, flat vs gradient, accents, alignment, motion rules.
- Logo: header `<img>/<svg>`, hotlink the brand's own URL, recolour via CSS on dark surfaces.
- Facts: only from the brief/doc. Never invent clients, numbers, reviews or claims. List the exact facts the page may state.
- If the brief and the brand disagree, ask.
**Gate 2:** token table, brand rules, facts list confirmed.

## Phase 3: Concept and visual language (PROPOSE OPTIONS)
**Concept = one sentence** `[AW 4]`: "[Brand truth], shown as [one object or action], so the visitor feels [x] and does [action]." **Rival-swap test:** put a competitor's name in; if it still works, reject it. Derive it from the strategy brief, the brand's before/after, its name or its core verb; choose a transformation (scattered → ordered, noise → signal, many → one, rough → refined).
- **Spine:** one object that appears in at least 3 scenes `[AW 5]`; visual consistency beats individual flashy moments.
- **Signature object (Mode P):** one living hero object from the brand's world that keeps moving when idle (shader terrain, engraving that breathes, halftone field, drawn machine). A static hero is a defect.
- **Arc** `[AW 6]`: opening (hook in 3 s, one gesture) / tension (the problem made felt) / proof (real evidence) / action (one CTA, repeated). Write the headline for each beat now.
- **Visual language:** how every small thing looks (labels, chips, axis marks, corners, buttons, counters), all from the brand's world.
- **Propose at least 3 directions** and say why the recommended one wins `[CV 22]`: idea in one sentence, what transforms, visual-language details, signature object, reference it borrows craft from, motion dial, main risk. The user chooses.
- **Banned (AI tells, ranked by how many sources name them, `[CV a]`):** purple/indigo gradients; icon-topped 3-card feature grids; default Inter/one safe sans; rounded cards and pills on everything; Tailwind/shadcn default tokens; centred hero with eyebrow badge; glass, glow, coloured shadows; everything fading in on scroll; buzzword copy and fake reviews; stat banners, numbered 1-2-3 steps, coloured left borders, emoji, serif-italic accent word. Also particle networks on black, gradient orbs, "Welcome to the future", stock 3D blobs, cursor bubbles/tilt/magnets/followers (unless a teardown row proves the behaviour).
**Gate 3:** the user picks a direction (or merges two).

## Phase 4: Storyboard (APPROVE BEFORE BUILDING)
Write: the arc with each beat's headline, the exact **copy** (written before motion, at least one line only this brand could say, real proof only), then per section the **motion beat** (enter, idle, scroll-linked, exit) and surface colour. Include: the CTA appears at least 3 times; **no loader by default** (content first); add one only if the concept needs a reveal, never to mask slow loading, never a fake counter, cap 1.2 s, Skip + Esc `[AW 10,11]`; sound off by default with a visible mute; consent UI limited to the bottom strip of the first view; redirect behaviour if any; reduced-motion version; the **390px layout designed**, not shrunk; the motion dial and weight budget. Mode U: the component list with every state to be shown.
**Gate 4:** the user approves storyboard and copy. Nothing is built until now.

## Phase 5: Build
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

## Phase 6: Verify and self-rate (never claim it works unseen)
1. **Audit gate:** `PW_BASE=<dir with playwright-core>/ node templates/audit.mjs <page> --type page|app|campaign|editorial` (`references/audit-checks.md`). Hard fails block delivery; 3 or more AI-tell hits block delivery. Fix the page, never the check.
2. **Frame sequences:** `node templates/capture.mjs <page> <outDir>`: load frames, idle check (identical frames = dead hero), real-wheel scroll frames, console errors, WebGL status, overflow. Read every frame. Also 390x844 and reduced motion.
3. **Throttle:** the audit's throttled run and a 4x CPU test; if fps drops, cut effects, never content `[AW 15]`.
4. **First-screen test:** can a stranger say what the brand does and the action in 3 s at 390px and 1440px?
5. **Frozen scenes and mid-motion** (state-machine pages): `#s=1|2|3`, `?v=<n>` to bust tab reuse, `window.__go`, seek `document.getAnimations()` to chosen times.
6. **Self-rate** with `references/site-rating-rubric.md` using Awwwards weights; list the lowest score and fix it first; compare against the chosen references.
7. **Safety:** back up before bulk edits, check brace balance, screenshot immediately.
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

## Files
`references/`: `strategy-brief.md`, `quality-bar.md`, `site-rating-rubric.md`, `awwwards-patterns.md`, `motion-recipes.md`, `audit-checks.md`, `research/*` (evidence). `templates/`: `starter.html`, `kit.css/js`, `motion.css/js`, `shaders.js`, `ui-kit.css/js`, `ui-styles.css`, `teardown.js`, `probe-motion.mjs`, `capture.mjs`, `audit.mjs`. `examples/`: `beforth.html`, `motion-lab.html`, `ui-lab.html`.
