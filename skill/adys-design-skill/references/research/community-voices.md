# Community voices: what real people say (Reddit, HN, blogs), Dec 2026

Method note. reddit.com, old.reddit.com and `.json` all blocked headless Chrome (login wall, captcha, 403); WebFetch refuses reddit.com. Five Reddit threads were read through the third-party archive api.pullpush.io (post plus top comments) until it rate-limited and said it does not serve agents; I stopped there. Reddit URLs below are therefore thread ids, not pages I opened on reddit.com. HN via hn.algolia.com (open). Counts are my tally over ~31 sources (small sample).

## Sources actually read
| # | URL | Community | What it said | Signal |
|---|---|---|---|---|
| R1 | reddit.com/comments/1uyuc47 | r/webdev, 2026-07, 40 pts/48 c | "same ai generated rounded corners and weak gradients"; reviewers skip AI portfolios, "can't determine your skillset" | med |
| R2 | reddit.com/comments/1p1jrbw | r/Frontend, 2025-11, 62/40 | Vibecoded sites "same shit over and over with different colors and gradients"; top reply (56) "I'd rather have boring websites... parallax gone"; 48: "content rich but information poor", fake-looking reviews; "every container having some move-in" is parallax in spirit | high |
| R3 | reddit.com/comments/1lw9ier | r/webdesign, 2025-07 | Inter default "feel cheap"; fix: tracking -2%. Replies: sounds like an ad | low |
| R4 | reddit.com/comments/1tab7tz | r/webdesign, 2026-05, 96/41 | Tells: "same gradients, same cards, same title + 3 cards, Inter, glow". Workflow: research, brand, written spec before building. Replies: "the workflow professional designers have used for decades" | high |
| R5 | reddit.com/comments/1uhuovu | r/webdesign, 2026-06, 18/51 | Tells: eyebrows, lozenges, beige+purple, outlines on everything, hero + 3-step module, overly friendly copy, scrolling banners. "Not AI" = a real brief behind it. "Typography is 50%" | high |
| H1 | news.ycombinator.com/item?id=45622944 | HN, 207/117 | vibe-coded.lol parody. "pills and tags and highlights and icons" | med |
| H2 | .../item?id=47864393 | HN, 333/235 | Scored 1,590 Show HN pages for slop patterns (see B1). "grid of rounded rects"; "colored left borders" tell | high |
| H3 | .../item?id=49901973 | HN, 138/77 | Railcode: commenters say glass panels still read as AI; "a human designed it in an iterative process. LLMs just wrote the code" | med |
| H4 | .../item?id=33622411 | HN, Lenis, 22/50 | "maddeningly janky" iPhone 11; fans spin on ThinkPad; "breaks two finger swipe back on Mac" | high (perf) |
| H5 | .../item?id=23079289 | HN, Stripe site, 434/159 | Split: "too many unnecessary animations... decorative" vs "marketing sites should be flashy... app pages barely customized" | med |
| H6 | .../item?id=43785464 | HN, animated UI lib | "Web would be a better place without UI animations"; "site is very heavy" GPU 70% | med |
| H7 | .../item?id=41436338 | HN, Repaint WebGL builder | WebGL-drawn sites "could not be indexed"; budget "only 8.33ms" at 120Hz | med |
| H8 | .../item?id=14941789 | HN, scroll-jacking | "mentally agitating when it doesn't do what I expect... distracts viewers" | low |
| H9 | .../item?id=47426932 | HN, Death to Scroll Fade, 412 | "death to the parallax scroll"; motion-sickness report; counter: "no bad animations, only bad designs" | high |
| H10 | .../item?id=44221430 | HN, "Web designs getting too complicated" | "Awwwards is an art gallery of ... normally impractical designs"; avg page 2.5MB | med |
| H11 | HN comments 50391995, 50200164, 50276883, 50557870 | HN 2026 | "vibe-coded landing pages take away the trust"; shader effects "more flashy" scrolljacking; reduced-motion is respected by good sites | med |
| B1 | adriankrebs.ch/blog/design-slop/ | blog | 1,590 Show HNs: 22% 4+ patterns, 32% 2-3, 46% 0-1 | high |
| B2 | dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p | dev.to | `indigo-500` from Tailwind UI defaults, feedback loop; fix: hex palette, named font, described layout | med |
| B3 | mindstudio.ai/blog/avoid-vibecoded-landing-pages | blog | Tells: gradient/blob + centered CTA, icon-bold-sentence grid; fix: "actual customer language", "real product screenshots", compare 4 directions | med |
| B4 | dev.to/ujja/is-creativity-dying-in-the-age-of-ai-generated-websites-5bmi (+comments) | dev.to | "AI as a creative partner... as a mentor feels risky"; sketch by hand first; "consistency becomes a form of usability" | low |
| B5 | dev.to/xandertaylor/what-makes-a-website-feel-expensive-20n2 | dev.to | room to breathe, type system, "overdone animations feel cheap", consistency | med |
| B6 | community.shopify.com/t/what-makes-a-store-instantly-look-premium-to-you/653400 | Shopify forum, 8 replies | premium = spacing, typography, restraint, fast load; cheap = pop-ups, banners, inconsistent fonts, poor photos | med |
| B7 | trentwalton.com/2013/10/23/scroll-hijacking/ | blog | felt "like a broken trackpad"; "maybe it doesn't belong in a web browser" | med |
| B8 | radar.zurb.com/article/your-award-winning-site-might-be-locking-people-out | blog | Polo Factory 9.20 animation vs 6.00 accessibility; WebAIM 95.9% homepages fail | med |
| B9 | greenspector.com/en/resources/blog/analysis_sites_nominated_mobile_excellence_awwwards/ | blog | Awwwards mobile nominee: 200+ requests/50 domains, 12MB on scroll, ~40 a11y errors; others never finish loading | high (data) |
| B10 | gsap.com/community/forums/topic/45355-... | GSAP forum | iPhone jank; staff: animate transforms, avoid filters/blend modes, careful with `loading="lazy"`, "data-lag is expensive", "no silver bullet" | high |
| B11 | github.com/darkroomengineering/lenis/discussions/431 | GitHub | mobile 60fps to 40 while scrolling; `syncTouch:true` fixed it but lost smoothness | med |
| B12 | vanschneider.com/junior-designers-vs-senior-designers | blog | seniors "write their own copy", explore many drafts, see work through states/edge cases | med |
| B13 | contra.com/community/kI1WdJde-why-award-winning-websites-fail-in-real-world | blog | heavy pages leave ordinary users "pitch-black"; builder's goal vs business goal | low |
| B14 | kota.co.uk/blog/aesthetic-vs-function-do-beautiful-websites-convert | agency blog | relays Portent: under 1s converts 2.5x better than 5s; Google: 1s to 3s = +32% bounce. Marketing, never isolates beauty | low |
| B15 | svilenkovic.com/3d/lenis-vs-locomotive-scroll | blog | Lenis ~8KB, integrates with ScrollTrigger; Locomotive "now in slower development" | low |

Not readable: ~12 more Reddit threads (rate-limited), dbushell.com and a11y-collective (403), railcode.dev and creativebloq (stubs). Nothing read on Spline, Rive, OGL, Theatre.js, or cookie/preloader complaints beyond one-line HN comments.

## (a) AI-tells, ranked by how many sources name them
| Rank | Tell (sources) | Fix |
|---|---|---|
| 1 | Purple/indigo/blue gradients, gradient on everything (R1,R2,R4,R5,B1,B2,B3) | One brand-derived palette from hex; flat fills; at most one gradient with a job |
| 2 | Icon-topped 3-card feature grid, hero + "how it works 1-2-3" (R4,R5,B1,B2,B3,H1) | Vary structure per section (list, table, big quote, annotated screenshot, timeline); un-box value props (R5) |
| 3 | Inter/default sans, one safe font (R3,R4,B1,B2,B3,H11) | Chosen pairing, display face with character, set tracking/leading by hand |
| 4 | Rounded cards/pills/badges on everything (R1,R2,R5,H1,H2) | Pick one radius logic (incl. 0); card only when grouping or dragging (R5) |
| 5 | Tailwind/shadcn defaults (R2,R5,B1,B2) | Replace tokens (color, radius, shadow) before first screenshot |
| 6 | Centered hero + eyebrow badge above H1 + centered CTA (B1,B3,R5,H1) | Asymmetric hero, real object/photo/screenshot, no badge |
| 7 | Glass, glow, coloured shadows (B1,B4,H3,R4) | Delete; use hard shadow, border, or tonal surface |
| 8 | Everything fades/rises on scroll (R2,R5,H9) | Animate 3-5 moments, not every block |
| 9 | Over-friendly buzzword copy, fake reviews, no real screenshots (R2,R5,B3) | Write copy from real customer language; real product, real people |
| 10 | Stat banner, numbered steps, coloured left border, emoji nav, all-caps labels, serif-italic accent word, dark mode with grey body text (B1; some R5, H2) | Ban list in the skill |

Counter-voice: R5 "I wouldn't worry about details like rounded corners or purple gradients"; the tell is that they are defaults with no brief behind them.

## (b) Handcrafted tells, with implementation
1. **A visible brief**: one idea the layout serves (R5, R4, H3). Write it in one line before building.
2. **Typography as the main voice** (R5 "50%", B5, B6): 2 families max, strong size contrast, hand-set tracking (R3 -2% on Inter-like faces), measure 45-75ch.
3. **Spacing from a scale, generous** (B5, B6, B12-adjacent): 8-pt scale, section padding clamp(80px, 12vw, 200px); group by proximity not borders.
4. **Real assets**: customer photography, product screenshots, own illustration (B3, B6). No stock 3D blobs.
5. **Copy written by someone** (B12 "write their own copy", B3): specific nouns, no "delightful".
6. **Consistency**: one radius, one shadow, one easing, same image treatment (B5, B6).
7. **Restraint in motion** (B5, H9 counter): few, purposeful, eased; hover states that answer the cursor.
8. **Iterative evidence** (H3, R4, B12): several directions compared; throwaway colour/type picker tools (H3).

## (c) Usability and performance guardrails
People demand: native scroll untouched (B7, H4, H8, H9), swipe-back and Cmd+F working (H4), reduced-motion honoured (H9, H11), fast first load (B6, B9), no pop-up pile (B6), clear nav and CTA (R2: "just give me products and pricing"), accessibility signed off with animation (B8, B9).

Budgets (sourced where marked, else proposed):
- Initial transfer under 1.5MB; no page over 2.5MB (HTTP Archive avg, H10); hero video under 1MB (B9 example) with poster; fonts max 2 families, 4 files (B9 sites had 15-20 font requests).
- Third-party domains: 0-3 (B9: 15-57 domains on weak sites).
- Animate `transform`/`opacity` only; no CSS filters/blend modes on scrolling content (B10); one WebGL canvas, DPR capped 1.5, pause when off-screen (H6, H7).
- Smooth scroll: Lenis only (native scroll preserved, B15), never ScrollSmoother plus Lenis; disable or `syncTouch` care on touch (B10, B11); test on a real mid-range phone.
- Loader: skippable, under 1.5s, none for repeat visit (proposed; no source gave a number).
- Reduced motion: replace, don't just freeze; show a note for animated art (H11).
- Contrast 4.5:1 body, even in dark themes (B1 names barely-passing dark body text); keyboard path through nav and CTA; CTA visible above the fold on 390px.
- LCP under 2.5s on throttled 4G (proposed; B14 relays <1s pays, unverified).

## (d) Expectations by site type
- **Portfolio**: shows own work big, fast, personal voice; hiring reviewers skip AI-looking ones (R1). Motion welcome, work first.
- **SaaS landing**: real product screenshot, price, specifics (R2: 48 pts "products and pricing straight up"); "boring wins" for B2B (R2).
- **E-commerce**: familiar patterns, photography quality, speed, few pop-ups (B6, R2 "stores identical, a feature").
- **Campaign/microsite**: the one place full choreography is accepted (R2 "awwwards... not great for product focused"); still skippable and light (B9).
- **Editorial**: readability beats effect; H9's author was nauseated; reader-mode wish (H9, H10).
- **App UI**: "design has to disappear" (R2); consistency is usability (B4); H5: marketing flashy, app plain.

## (e) Tools (reported)
- **Lenis**: light (~8KB), native scroll, sticky/anchors work (B15, search summary), pairs with ScrollTrigger. Cons: mobile fps loss, iOS jank (B11, B10), HN users hate any smoothing (H4).
- **GSAP + ScrollTrigger**: standard; staff warn about filters, lazy images, `data-lag` (B10).
- **Locomotive**: older, slower development (B15). **ScrollSmoother**: paid; do not mix with Lenis (search summary only, not opened).
- **WebGL/Three/shaders**: wow cost: SEO invisibility (H7), GPU load (H6), "expensive shader effects" worries (H11). Keep to hero, static fallback.
- **Spline, Rive, OGL, Theatre.js**: no community evidence gathered. Do not cite.

## (f) Disagreements
1. **Boring vs delight**: R2 top (56) and H5 favour plain; the OP and awards fans want craft. Resolve by site type.
2. **AI use**: R5 top reply says don't use AI to learn; R4, H3 say the process matters, not the tool.
3. **Rounded corners**: R1 tell vs R5 "not a tell by itself".
4. **Animation**: H9 "death to all scroll animations" vs "no bad animations, only bad designs".
5. **Awwwards**: H10 "art gallery, impractical" vs R5 "go to Awwwards, copy what you like".
6. **Smooth scroll**: devs call Lenis accessible (B15) vs users say janky (H4).

## Rules for the skill (checkable)
1. Write a one-sentence brief and a one-sentence "idea of the page" before any CSS; show it at the gate.
2. No default Tailwind/shadcn tokens: no `indigo-*`, no `rounded-lg` everywhere, no stock shadow. Grep for them.
3. Palette is 1 ground, 1 ink, 1 accent from brand hex; no purple-blue gradient; at most one gradient, justified in the storyboard.
4. Banned list: glassmorphism, coloured glow/shadow, eyebrow badge above H1, emoji icons, coloured left-border cards, stat banner, 1-2-3 steps, serif-italic accent word, all-caps label on every section.
5. No section may repeat another's layout; no icon+bold+sentence 3-grid.
6. Hero must contain one real object (photo, screenshot, illustration, or 3D) and an asymmetric or non-centred composition.
7. Fonts: max 2 families, neither default Inter/system; letter-spacing and line-height set per size; body 16-20px, 45-75ch.
8. Spacing from a declared scale; section padding at least clamp(80px,12vw,200px); no card boxes unless grouping/dragging.
9. One radius value (0 allowed), one shadow rule, one easing curve across the page.
10. Copy: no "delightful/seamless/unlock"; specific nouns; written by hand, not placeholder; flag any invented testimonial or stat.
11. Real assets only (client media or self-made); no stock 3D blobs; every image has alt text.
12. Reveal motion on at most 5 moments per page; hover feedback on every clickable.
13. Native scroll preserved; Lenis only if justified; swipe-back, Cmd+F, anchors and keyboard scrolling tested.
14. `prefers-reduced-motion` gives a designed static alternative; test with the setting on.
15. Animate transform/opacity only; no filter/blend on scrolling layers; `will-change` limited to active elements.
16. Performance: first load under 1.5MB, no asset over 1MB, 0-3 third-party domains, max one canvas with DPR cap and off-screen pause; report measured numbers.
17. Loader/intro: skippable at once, under 1.5s, never on return visits; cookie UI styled to the system and dismissible by keyboard.
18. Contrast 4.5:1 body in every theme; CTA visible without scrolling at 390px; nav labelled in plain words.
19. Test at 390px, throttled; mobile may simplify effects, not content. Finish focus, 404, empty and error states.
21. Type-of-site check: SaaS shows product and price above the fold; portfolio shows work first; editorial prioritises reading; microsite may choreograph.
22. Compare at least 3 visual directions before building (B3, B12) and record why one won.
23. Final self-audit counts AI-tells against the section (a) list; any 3+ hits blocks delivery.
