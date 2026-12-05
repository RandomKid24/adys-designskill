# Awwwards judging and strategy (research, Dec 2026)

## (a) Sources actually read
- awwwards.com/about-evaluation: weights 40/30/20/10; 18+ jurors, 3 outliers dropped; 5-day vote; HM at 6.5; SOTD can close early with a high jury score plus 10 PRO votes; Developer Award for SOTDs scoring above 7.
- awwwards.com/developer-award: purpose only (quality code, accessibility, mobile, legacy browsers). The guideline .doc was NOT READ. Sub-criteria names (semantics/SEO, animations, accessibility, WPO, responsive, markup/meta) come from a search snippet only.
- Awwwards site pages for Oryzo, Why Zero, GQ x AP, MindMarket, Indigo, Floema, Longbow: real SOTD sub-scores.
- awwwards.com/gq-audemars-piguet-the-extraordinary-lab.html: Immersive Garden's own case study.
- thefwa.com/about: FWA rule (80% yes, 10+ judgements, 21 days).
- blog.lusion.co Oryzo BTS part 1: Lusion's concept write-up (parts 2-7 NOT READ).
- bunqlabs.com/insights (three-tests, Zero Codrops summary, WebGL on cheap phones, awards): agency self-reports, so claims are unverified.
- hontran.dev (two posts, a juror's view) and utsubo.com guide: secondary, opinion. Their "mid-to-high 8s" SOTD claim is contradicted by the scores above.
- news.ycombinator.com mirror hn.svelte.dev/item/44221430: critique of Awwwards sites.
- github.com/coroboros/research Awwwards 2026 catalogue: labels and tags only (it says it did not drive the sites).
- mux.com Active Theory case: a 2020-21 vendor piece, low value.
- NOT READ: CSS Design Awards criteria (pages return empty or 404; the 40/30/30 and 8.0 figures are unverified), Codrops articles (HTTP 403, I did not work around it), locomotive.ca guide, Awwwards jury page (404), Samuha (live site is "under maintenance").

## (b) Criteria and weights
Design 40, Usability 30, Creativity 20, Content 10. I checked the arithmetic on all 7 SOTD pages: the weighted sub-scores reproduce the headline score (Oryzo 7.86).
Observed on those 7 (SOTD 2025-26): totals 7.21-7.86. **Usability is the lowest sub-score on all 7** (6.98-7.51). Creativity is the highest on 6 of 7. FWA is a different game: an anonymous-affiliation jury, 80% yes (thefwa.com/about). CSSDA: UI, UX, Innovation (weights unverified).

## (c) Eight sites opened (scrolled in headless Chrome, desktop plus 390px)
| Site | Audience and goal | The ONE idea | Arc | Signature / loader | Type, colour | Weakness seen |
|---|---|---|---|---|---|---|
| Oryzo AI (Lusion) SOTD 13 Apr 26, 7.86 | Brands and devs who might hire Lusion | Sell a coaster that does not exist as a premium AI product | Cork hero, "Isn't just a coaster", "Powered by AI*" + six-finger hand, confession ("we caught your attention with a non-existent product") | Scroll-scrubbed 3D coaster; loader draws a bezier "O" | 2 colours (#100904, #FF8539), Halyard Display | 22 MB, 56,000px page, 6 canvases |
| Why Zero (bunq labs) SOTD 7 Sep 26, 7.73 | Indian job-seekers, cheap Androids; goal: beta sign-up | Visitor draws a zero on ice to start | Ice, six stages, five gates, city; "Join Beta" bar always visible | Ice is the loader, no progress bar (agency claim) | Google Sans Flex + PP Supply Mono, green-cyan | Locked until gesture; my headless run stalled at a hold gate. 6.4 MB measured |
| GQ x AP Lab (Immersive Garden) SOTD 26 Mar 26, 7.74 | Watch-literate GQ readers | A podcast conversation as one continuous timeline | Click to enable sound, J Balvin and Cam Wolf talk, RD#5 watch, chapters I DNA / II Design / III Innovation | Thin progress line between logos; hotspots; sound drives navigation | Light grotesk caps + Garamond, near-black | 48.8 MB; sound gate needs a click; usability 7.24 |
| MindMarket SOTD 29 Dec 25, 7.85 | Marketers buying multi-country research; goal: "Get a quote" | Hand-drawn people, "no stock, no AI" | "Real human insights", "No more chaos", "One brief. One team.", "Speak their language.", "Ready when you are!" | Rive path-scroll crowd; short "Loading" | #8ED462 + #F5E211, Inter | Small body copy in white cards |
| Indigo Laboratory SOTD 18 Jun 26, 7.33 | Jewellery buyers | Jewellery that is heard: five tales, five sounds | Cut-letter loader, "Enter the experience" / "continue without sound", 5 tales, Request info | Huge black cut-out wordmarks | Hanken Grotesk, IBM Plex Mono, custom display | Cookie notice covers a third of every first view; usability 6.98, the lowest of all |
| Floema SOTD 13 May 26, 7.65 | Specifiers of street furniture; goal: catalogue | Floating products become real installations ("Made to Last") | Cutouts, numbered scenes 01-04, catalogue pill | Scroll scenes over full-bleed photos | Cream, photography | Cookiebot dialog blocks the entire first screen; 19 MB |
| Longbow SOTD 12 Jul 26, 7.21 | EV sports-car buyers; goal: Reserve | "At the speed of lightness" | Hero cars on blueprint grid, model cards with Reserve, huge cropped type, philosophy | Giant condensed type crops on scroll | EB Garamond + Geist Mono, grey and black | 74 MB (staging URL); usability 7.05 |
| Tesels (award NOT verified) | Brand e-commerce teams; goal: demo | The hero is a live configurator (a 234 KB model, per bunq) | Light hero, dark bento, orange CTA "Ready to see it on your product range?" | Exploded watch view | Stack Sans, Geist Mono | None serious; 2.4 MB |

## (d) What separates winners (each tied to evidence)
1. **Concept is one sentence that makes the art direction inevitable.** Lusion: "If we can sell this, we can help you sell anything." (blog.lusion.co). Tran: "One sentence that makes the art direction inevitable" (hontran.dev, SOTD post).
2. **Medium follows strategy.** bunq's three tests: the product cannot be photographed, the argument has to be felt, or the site proves the claim. Otherwise "a fast conventional website is the better choice."
3. **A constraint becomes the concept.** Zero's audience owns cheap phones, so a four-year-old Android was the benchmark from week one.
4. **Restraint beats spectacle.** Lusion: "we had to dial all of that down" for Oryzo; "The coaster had to stay at the centre of everything." Tran names random effects as the commonest cause of an average score.
5. **A spine carries every scene.** One object (Samuha's platter, Zero's zero, Oryzo's coaster). Lusion: "visual consistency matters a lot more than individual flashy moments."
6. **Usability is where winners bleed** (section b). Every high-weight sub-score gap I saw was usability.
7. **Voice is specific.** "We said high five. It heard six."; MindMarket's five short headlines. Content scored 7.2-8.0.
8. **The loader belongs to the concept** (ice, bezier O, cut letters, thin line). Tran: "a six-second progress bar is a usability penalty wearing a costume."
9. **Sound and gates always have an exit.** GQ "Skip intro"; Indigo "continue without sound". Gates and consent walls hide the work from a juror (Indigo, Floema).
10. **Real-device budgets.** GQ targeted 60 fps on iPhone 11/12. Heavy winners (48-74 MB) show weight is survivable but not free.
11. **Critics' list:** scroll-jacking, replaced cursors, "Flashiness is way more important than performance there" (an HN commenter). Tran: cursor blobs and default Lenis are discounted.

## (e) Strategy framework (run before any design; answer in writing)
1. **Showpiece or not?** Apply the three tests. If none passes, build a fast, quiet page.
2. **Audience.** Top 1-2 segments. For each: arrival context (search, ad, QR, link from X), device and network, minutes of attention, intent, emotional state on arrival (rushed, sceptical, curious).
3. **Why now and the one action.** The business moment (launch, rebrand, hiring, funding) and ONE measurable action (sign-up, quote, reserve, demo). Name a secondary audience (press, jurors) only if the page is also a portfolio piece.
4. **Distinct story.** What is true only of this brand, what belief it fights (the tension), and one piece of proof that already exists (real events, real numbers, real people).
5. **Concept.** "[Brand truth], shown as [one object/action], so the visitor feels [x] and does [action]." Test: swap in a rival's name; if it still works, reject it.
6. **Arc.** Opening (hook in 3 s, one gesture) / tension (the problem made felt) / proof (the real evidence) / action (one CTA, repeated). Write headlines for each beat before motion.
7. **Content hierarchy.** One claim, three proofs, one CTA. Real copy, real assets; draw them if none exist.
8. **Motion dial 1-5.** Raise it with audience patience and the brand's creativity promise; cap it by device floor and stakes.
9. **Budgets.** Weight, device floor, reduced-motion and skip paths, consent placement.

| Brand | Audience state | Dial | Concept sketch |
|---|---|---|---|
| Retail bank | Anxious, 2 minutes, mid-range phone | 1-2 | One number that stays calm: a balance line that steadies as you scroll; one CTA; no gate |
| Snack brand | Bored, social-referred, thumb | 4 | The product as a character in a short comic path (MindMarket-style); sound off; play before purchase |
| Studio | Peers and buyers, patient | 5 | A joke that proves skill (Oryzo): a studio's own object, built beyond need |

**Failure examples:** (1) a bank given a WebGL intro and a 40 MB hero: the audience is anxious and on a phone, usability collapses. (2) A snack page with three unrelated effects and no spine: "effects without a concept." (3) A cookie wall plus a click-to-enter gate over a jewellery brand: the work is hidden (Indigo, Floema).

## (f) Rules for the skill (checkable gates)
1. A written audience brief exists before research: segments, context, device, state.
2. One measurable action is named; the CTA appears at least 3 times.
3. The three tests are answered; a "no" means a quiet page.
4. Concept is one sentence and passes the rival-swap test.
5. A spine object appears in at least 3 scenes.
6. The arc has opening, tension, proof, action, each with a written headline.
7. Proof uses real facts the user supplied; no invented stats or quotes.
8. Copy is written before motion and has at least one line only this brand could say.
9. The motion dial is set (1-5) with a reason tied to the audience.
10. Loader is under 3 s, tied to the concept, with no bare progress bar.
11. Every gate or sound screen has Skip / "continue without sound".
12. Sound is off by default, with a visible mute.
13. Consent UI never covers more than the bottom strip of the first view (screenshot at 1440 and 390).
14. Weight: report transferred MB; flag above 10 MB and justify it.
15. A 4x CPU-throttled run holds near 60 fps; otherwise cut effects, never copy.
16. `prefers-reduced-motion` shows the final state; keyboard reaches the CTA with a visible focus.
17. Mobile (390px) is a designed layout, not a shrink; check the first screen.
18. No scroll-jacking, no replaced cursor, no default Lenis feel without a teardown row.
19. First-screen test: a stranger can say what the brand does and the action in 3 s.
20. Self-rate usability with the same rigor as creativity; list the lowest score and fix it first.
21. Report what was not verified (sound, touch, slow network).
