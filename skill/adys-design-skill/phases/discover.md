# Phases 0, 1, 1b: strategy, research, teardown
Part of Ady's Design Skill. Read when you reach Phase 0-1b. Router and rules: `../SKILL.md`.

## Phase 0: Strategy (WHO it is for and WHY) before any design
**Step 0, detect what is being made:** run `templates/detect.mjs` and read `references/project-types.md`; say type, mode, new-or-restyle, UI parts and audit type back in one line and get a yes. Then continue.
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

**Autopilot.** If the user says "do what you think best", "you decide" or gives full freedom: keep every phase (research, teardown, concept, storyboard, build, verify), answer the gate questions yourself, and write each decision and its reason into `docs/briefs/<project>.md`. Freedom removes the waiting, never the evidence.

## Phase 1: Research and RATE real sites
Snippets are not research. Open and scroll real sites.
- **Minimums:** at least **6** candidates from at least **3 sources**: (a) Awwwards (`https://www.awwwards.com/websites/sites_of_the_day/`, monthly lists, relevant category; the live link is the external "Visit" anchor), (b) sites the user named, (c) competitors/peers in the user's industry. Mode U: best-in-class product UIs for the domain (for example Linear, Stripe, GOV.UK, Primer; for data screens live demos with real data). **Dribbble, Behance, Mobbin, Refero and similar are optional in any mode, with the rules in `references/ui-sources.md`:** each source has a kind (shipped / gallery / concept) and concept shots never outnumber shipped products or decide usability.
- **Industry rule:** at least 4 of the 6 candidates must come from the client's OWN industry or audience (what their customers already use and trust); at most 2 may be design-craft showpieces (Awwwards winners, studios). Showpieces teach craft, peers teach what the audience expects.
- **Source log (mandatory in EVERY mode and project type; picks per type in `references/ui-sources.md`):** run `PW_BASE=<dir>/ node templates/refs.mjs <abs outDir> --url <product> ... --dribbble "<query>" --n 6`. It opens every source, records verified / login-wall / blocked / http-error, saves frames and writes `source-log.md`. Paste that table at the research gate. A blocked or login-walled source is **UNRATEABLE**; a source missing from the log was not checked, so never write "checked Dribbble" without a verified row.
- **Concept shots:** rate with the concept-shot rubric in `references/site-rating-rubric.md`, label them "concept: direction only" and take only colour, type or illustration mood from them. Data screens: also read `references/dashboards.md`.
- **Mark confidence:** write `verified` (opened and scrolled it yourself) or `not verified` next to every Awwwards score you quote; a site that blocks automated browsers is **unrateable**, say so instead of rating it from snippets.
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
