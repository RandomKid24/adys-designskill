---
name: adys-design-skill
description: Ady's Design Skill. Invoke when the user says "use adys design skill" or asks to design and build an award-level animated page (intro, splash, landing, campaign microsite, redirect page) for ANY brand, inspired by Awwwards winners but unmistakably the client's own. Use when someone asks for a "best", "sexy", "modern", "awwwards-style", "animated", "parallax" or "not AI-looking" page, an intro that hands off to another site, or says a design looks generic or AI-made. Works as an interactive, gated process: it first asks what the user is really making, researches and RATES real reference sites, reads the brand's real tokens, proposes concepts for the user to choose, gets the storyboard approved, then builds from a configurable starter and verifies with frozen scenes and paused mid-motion frames.
---

# Ady's Design Skill: award-level brand pages (any brand)

Inspiration comes from Awwwards. Identity comes from the client. Copy the **craft** of winners (one idea, choreography, scale contrast, restraint), never their look. The output is a self-contained `index.html` that could only belong to this brand.

## How this skill behaves (non-negotiable)
1. **Gated, in order.** Work through Phases 0 → 7 (including 1b). Each phase ends with a **Gate**: say what you did, show the evidence, and **wait for the user's confirmation before starting the next phase.** Do not build before Gates 0-4 are passed. Do not "get ahead" while waiting.
2. **Start with a visible checklist** of all phases (use the task/todo tool if available) and update it as gates pass.
3. **Think first, then ask.** Work out what the user is probably trying to make, then ask about what you cannot know. Never ask what you can find out yourself (brand tokens, how a site is built). Never assume what only the user knows (goal, audience, taste, facts).
4. **Ask with real choices.** Use the question tool (AskUserQuestion) with 2-4 options per question, your recommendation first, at most 4 questions per batch.
5. **Research is the job, not a formality.** Minimums are in Phase 1. If unsure, look at more sites and compare. Do not stop at the first good-looking one.
6. **Be honest.** Rate only what you actually looked at. Say what you did not do or could not verify.
7. **The brand's rules beat this skill and your taste.**

## Phase 0: Understand what they are making (ASK)
First think: what is this person really building, for whom, and what should a visitor do? Then ask. Pick the relevant questions from this bank (batches of up to 4):
- **Job**: intro/splash that hands off, landing page, campaign microsite, launch page, portfolio, other? If it hands off, to which URL?
- **Audience and action**: who sees it, and what is the one thing they should do or understand?
- **Brand source**: a URL, a design doc, or nothing yet (then ask for name, what they do, colours/fonts, mood).
- **Taste**: calm editorial, bold/loud, technical, playful, luxurious? Any sites they love or hate (links)?
- **Constraints**: motion rules in a design system, accessibility, languages, devices, duration, facts that must or must not appear, banned looks.
- **Assets**: logo, photography, copy already written?
Restate the brief back in one short paragraph.
**Gate 0:** the user confirms the brief (or corrects it).

## Phase 1: Research and RATE real sites
Search snippets are not research. Open and scroll real sites.
- **Minimums:** at least **6** candidate sites from at least **3 sources**: (a) Awwwards (`https://www.awwwards.com/websites/sites_of_the_day/`, monthly/yearly lists, filtered to a relevant category), (b) sites the user named, (c) competitors or peers in the user's industry. On an Awwwards detail page the live link is the external "Visit" anchor.
- **Look properly:** use any browser tool (terminal browser `terminal-browser action -- eval/screenshot`, Claude in Chrome, Playwright). Per site: hero, at least 3 later scroll positions (or time steps for no-scroll sites), a narrow-width view, and a build probe (smooth scroll, canvases, sticky blocks, easings; one-liner in `references/awwwards-patterns.md`). Read the screenshots.
- **Rate each site** with `references/site-rating-rubric.md` (8 criteria, /40) plus **relevance to this brief** and **confidence**. Add one "Borrow" principle and one "Avoid".
- **When unsure or when sites disagree, open more** (up to 10-12) and compare. Say which ones changed your mind.
- **Present the table** to the user, recommend the best **2-3 references** with a one-line reason each (not just the highest total: relevance matters), and say what craft principle you will take from each.
- **Study these, per site, and write them down:** (1) **assets**: what imagery/video/illustration carries the page and how it is framed; (2) **parallax and scroll**: smooth scroll, pinned scenes, frames moving at different speeds (`references/awwwards-patterns.md` has the probe); (3) **micro-interactions**: buttons, nav, cursor, hover, chips; (4) **colour placement**: base, accent, how surfaces change; (5) **type**: pairing and scale.
- **Never claim research you did not do.** If a build starts without these steps, stop, do them, then continue.
**Gate 1:** the user picks the references (or says go with yours).

## Phase 1b: Component teardown (how each part is built and how it works)
Looking at a screenshot is not enough. For every component you plan to use, open the live reference site and take it apart. **Do not write a component from memory or from how it looks.**
1. **List the components** the page will need (examples: nav, primary button, chip/tag, card, hero type reveal, cursor effect, scroll section, image frame, loader, footer, cookie banner). Use the components of the 2-3 references you chose at Gate 1.
2. **Run `templates/teardown.js` on each one.** Set `window.__sel='<css selector>'`, paste the script (terminal browser `eval`, Chrome `javascript_tool` or DevTools). It returns the DOM skeleton, the computed look, every CSS rule that targets the element (including `:hover`, `::before`, `::after` and media queries), the `@keyframes` it uses and its running animations.
3. **Check behaviour the script cannot see:** do a real hover (`terminal-browser action -- hover "<selector>"`, or Chrome `computer` hover) and screenshot before and after; seek animations (`document.getAnimations()`); for scroll behaviour compare an element's movement with the scroll distance (a different ratio means parallax). If the style is applied by JS (Framer, GSAP), note the final computed values and the timing you observe.
4. **Write a teardown row per component:** component, source site, structure (DOM layers), key CSS values (size, colour, radius, padding, type), states (hover, press, focus), motion (property, duration, easing), JS or scroll behaviour, and **how you will build it**. Note the framework (class names such as `framer-`, `data-v-`, `w-` show Framer, Vue/Nuxt, Webflow) because it explains where the behaviour lives.
5. **Rule for Phase 5:** only components with a teardown row may be built. A component with no row is guesswork: tear it down first.
**Gate 1b:** show the teardown table (with the evidence: values and before/after hover shots) and wait for the user's confirmation.

## Phase 2: Read the brand (evidence, not guesses)
Priority: a design-system doc the user gave, then the live site.
- Tokens: `getComputedStyle` of `body` (background, colour, font), `h1` (size/weight/tracking), the primary button (colour, radius). Note corner radius, flat vs gradient, one accent vs many, alignment, motion rules.
- Logo: find the header `<img>`/`<svg>` and hotlink the brand's own URL. Recolour via CSS for dark surfaces.
- Facts: only from the brief/doc. Never invent clients, numbers, reviews or claims. List the exact facts the page may state.
- If the brief and the brand disagree, ask.
**Gate 2:** show a token table, the brand rules, and the facts list; the user confirms.

## Phase 3: Concept and visual language (PROPOSE OPTIONS)
**Concept** = one object that transforms, built from the brand's own shapes. Derive it from the brand's before/after, its name, or its core verb. Choose a transformation: scattered → ordered, noise → signal, many → one, rough → refined, tangled → straight, raw → finished. (Method examples, not templates: a logistics brand's tangled routes pulling into one line; a pharma brand's scattered molecules snapping into a lattice; a legal brand's loose pages stacking into one signed document; a bakery's flour dust forming a loaf outline.)
**Visual language** = how every small thing looks (labels, chips, axis marks, corner marks, buttons, cursor, counters), all from the brand's world. This, not effects, is what makes winners feel expensive.
Banned AI tells: particle networks on black, gradient orbs with glow, glassmorphism, neon, centred gradient-text headline, "Welcome to the future", emoji, three identical feature cards, stock 3D blobs.
**Propose 2-3 concepts.** For each: the idea in one sentence, what transforms, the visual-language details, which reference it borrows craft from, and the main risk. Recommend one. Ask the user to choose.
**Gate 3:** the user picks a concept (or merges two).

## Phase 4: Storyboard (APPROVE BEFORE BUILDING)
Write the timeline: each moment has time range, what the object does, how type enters/leaves, surface colour. Include the exact copy (headline, lines, button), redirect behaviour (if any), reduced-motion behaviour and the narrow-screen layout. Keep it to about three moments.
**Gate 4:** the user approves the storyboard and copy. Nothing is built until now.

## Phase 5: Build (from the starter)
Copy `templates/starter.html`; edit the brand tokens in `:root` and the `CONFIG` block; replace the example concept (artifacts, grid pattern, word swap) with the chosen one. One `index.html`, no framework or build step unless a library buys something CSS cannot (a scrubbable master timeline for a long scroll story, real WebGL). `examples/beforth.html` shows how far to take the craft; never ship its concept for another brand.
Kit (every part was torn down from a real site, listed in the CSS comments; extend it only the same way): `templates/kit.css` + `templates/kit.js` add grain, split pill buttons (`.pill`), parallax frames (`.pf > [data-par]`), card tilt (`data-tilt`), magnetic buttons (`data-mag`), spec chips (`.chip`) and a cursor label (`.curl`, `data-cur`). Use the ones the chosen references justify, not all of them.
**Assets:** ask the user for real photos/video in Phase 0. A page without imagery must carry the brand with drawn SVG illustration, never an empty gradient.
Craft rules:
- **State machine**: one `data-s="1|2|3"` on `<body>`; all motion is CSS transitions keyed off it. JS sets state, positions things, runs the clock.
- **Type**: masked rise (`overflow:hidden` wrapper, child `translateY(135%)`→0, stagger via `--i`; 135% not 100% or slivers show). Brand font at its heaviest weight, tight tracking, huge-vs-tiny scale contrast.
- **Draw, don't pop**: line shapes draw (`pathLength=1`, `stroke-dashoffset` 1→0, staggered); fills fade in after outlines start.
- **Curved flight**: X on an outer wrapper, Y on an inner wrapper with different eases so objects swoop.
- **Eases**: entrances `cubic-bezier(.23,1,.32,1)`, big moves `cubic-bezier(.86,0,.07,1)`.
- **Parallax**: smoothed pointer vars `--mx/--my` (lerp ~.06) × per-item depth `--d` on an inner wrapper; idle bob via the individual `translate` property.
- **Surface change** between moments (dark → light) marks a new chapter.
- **Pop-in audit**: nothing may appear, vanish or change without a transition. APPEAR (stagger chrome in), DISAPPEAR (details fade, never swap `background-image`), CHANGE (masked text swap, animated width), INTERACT (fade hidden-on-click controls, dim instead of swapping text). Place hidden elements at their FINAL spot first or they fly in from (0,0).
- **Redirect (only if asked)** is a courtesy: countdown starts after the final message settles, ~8 s, visible bar and "in Ns" label; **pauses** on hover/focus/touch and when the tab is hidden; "Stay" cancels; ends with a wipe in the brand colour and shape, then `location.replace`. `redirect.url:null` removes it.
- **Reduced motion**: transitions ~0, jump to the final state. **Accessibility**: skip link, one `<main>`, one real `<h1>` (decorative hero word `aria-hidden`), visible focus, AA contrast (light accent on dark). **Responsive**: compute layout in JS (`place()` on resize).
- **Copy length**: headline lines of about 14 characters or less, 2-3 lines max; the narrow layout reserves limited height and a long headline overlaps the object (found by testing at ~440px). Hero word: keep it to 9 letters or fewer; the starter shrinks it with `--n`.
- Seeded PRNG for any "mess"; measure swapped words with a hidden clone after `document.fonts.ready`.
**Gate 5:** tell the user it is built and ready for verification (do not claim it works yet).

## Phase 6: Verify and self-rate (never claim it works unseen)
Redirecting pages are hard to screenshot (tool latency exceeds the timer), so:
1. **Frozen scenes**: support `#s=1|2|3` (sets that state, stops the clock, no redirect). Open `file:///…/index.html?v=<n>#s=<k>` (change `?v=` every time; tabs are reused and a hash-only change does not reload), wait ~6 s, screenshot, read. Check overlaps, ghost text (use `visibility:hidden`), contrast, logo, placement.
2. **Mid-motion frames**: expose `window.__go=go`. `eval "window.__go(2);document.getAnimations().forEach(a=>{a.pause();a.currentTime=800});1"`, screenshot, re-seek to 1500, 2400, screenshot. For load-time animation, pause right after load and seek. End state: `getAnimations().forEach(a=>{try{a.finish()}catch(e){}})`.
3. **Desktop width**: panes are often narrow and cannot be resized; build a harness with three 1440×900 iframes (`transform:scale(.215)`) pointing at `#s=1|2|3`.
4. **Safety**: back up before bulk CSS edits, assert slice boundaries, check brace balance, screenshot immediately.
5. **Self-rate** the page with `references/site-rating-rubric.md` and compare against the chosen references. Fix the lowest-scoring criteria, re-verify, and only then deliver.
**Gate 6:** present the self-rating, the evidence, and plainly what you could NOT verify.

## Phase 7: Deliver and iterate
Show the page. Ask specific questions (headline, timing, colour, anything that feels off). Route feedback back to the right phase (copy → 4, concept → 3, craft → 5) instead of patching blindly.

## Anti-patterns learned the hard way
- Skipping a gate, or building before the storyboard is approved.
- Reporting "done" after skimming search snippets; rating a site you only probed. Open it and look.
- Stopping at the first good-looking reference when sites disagree.
- A generic dark theme with glow because it "looks premium". Read the brand first.
- Ghost scenes: a more specific selector beat `.fade{opacity:0}`. Hide inactive scenes with `visibility`.
- A timer that kept running after "Stay". Stop the frame loop when stopped.
- Slicing CSS between two `index()` anchors without checking order deleted the stylesheet; a rule trapped inside `@media` only worked on phones.
- A trend line through uneven bars zigzags; use one smooth curve.
- Testing with a hash-only URL change gives a stale page. Add `?v=`.
- Shipping the example's concept to a different brand.
