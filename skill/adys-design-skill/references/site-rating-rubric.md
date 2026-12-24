# Site rating rubric

Use this in Phase 1 to rate every reference site. Rate only what you actually opened and looked at. Never rate a site you only read about.

## Criteria (score each 1-5)
| # | Criterion | 1 = poor | 3 = fine | 5 = exemplary | Evidence needed |
|---|---|---|---|---|---|
| 1 | **Concept**: one clear idea or hero object | scattered effects | a recognisable idea | one idea runs through everything | hero + 3 later frames |
| 2 | **Typography**: scale contrast, craft, hierarchy | default stack, flat sizes | tidy, readable | huge/tiny contrast, characterful, perfectly set | zoom on headings |
| 3 | **Motion craft**: easing, choreography, no pop-in | linear, everything pops | smooth but generic | weighted eases, staggered, purposeful | frame sequence or probe of eases |
| 4 | **Visual language**: do small details speak one language? | stock components | consistent buttons/labels | every detail (chips, rules, cursor, corners) from one world | nav, buttons, footers, labels |
| 5 | **Colour and brand coherence** | clashing or generic | on-brand | a distinctive, controlled palette that changes meaning between moments | palette across frames |
| 6 | **Usability and accessibility**: contrast, clarity, mobile, reduced motion | hard to read or navigate | usable | effortless, clear next action, AA contrast | body text, CTA, mobile frame |
| 7 | **Robustness and performance**: loads, fallbacks, weight | breaks or stalls | fine | fast, resilient, degrades gracefully | load time, page height, canvas count |
| 8 | **Originality**: not a template, not the "AI look" | looks like a template | some own choices | could only be this brand | compare against other candidates |

Total out of 40. Then add:
- **Relevance to this brief**: High / Medium / Low (industry, tone, page job). A 33 with High relevance beats a 36 with Low.
- **Confidence**: High (hero + 3 scroll frames + build probe, ideally watched or seeked) / Medium (hero + 1-2 frames) / Low (hero only).
- **Borrow** (one craft principle) and **Avoid** (one thing not to copy).

## Awwwards-weighted score (use for your own page and for new references)
The /40 total treats all criteria equally; Awwwards does not (`research/awwwards-judging-and-strategy.md`: Design 40, Usability 30, Creativity 20, Content 10). Add a 9th criterion, **Content and strategy fit** (1-5: specific copy, real proof, a clear single action for the audience it serves), then compute:
- Design = mean of criteria 2, 4, 5, times 2 (out of 10)
- Usability = mean of criteria 6, 7, times 2
- Creativity = mean of criteria 1, 3, 8, times 2
- Content = criterion 9 times 2
- **Weighted = 0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content** (out of 10)
Observed Sites of the Day score 7.2-7.9, and usability was the lowest sub-score on all 7 checked. Score usability with the same rigour as creativity, report the lowest sub-score first and fix it first. Also record the **AI-tell count** against the list in `quality-bar.md` (3 or more blocks delivery).

## Table to show the user
| Site | Why in the list | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | /40 | Relevance | Confidence | Borrow | Avoid |

## Rules
- Minimum 6 rated sites from at least 3 sources (Awwwards daily/monthly picks filtered to a relevant category, sites the user likes, same-industry competitors).
- If two sites disagree or you are unsure, open more (up to 10-12) and compare side by side. Say which ones changed your mind.
- Pick the best 2-3 as references, not the highest total blindly. Explain the pick in one line each.
- Rate your own finished page with the same rubric (Phase 6) and compare it with the references.

## Concept-shot rubric (Dribbble, Behance, Pinterest: pictures, not products)
Open the shot page, not the thumbnail. Score 1-5, and never add the result to the 8-criterion totals above: concept shots are a separate list.
| # | Criterion | 1 | 5 |
|---|---|---|---|
| a | **Visual craft** (type, spacing, colour, hierarchy inside the UI) | decoration around a tiny crop | the UI itself is exact and legible at 100% |
| b | **Realism of content** | lorem, round numbers, one name | believable data with long names, odd values, units, dates |
| c | **States shown** | one happy state | empty, loading, error, selected, hover, dense |
| d | **Real-data stress** (mentally run: 60-char name, 0 rows, 10,000 rows, negative, null) | breaks at the first | still reads |
| e | **Accessibility** (contrast measured by eye on the image, text size, colour-only meaning) | low contrast, tiny type, colour only | AA, text 14px+ at 100%, redundant cues |
| f | **Context** (mockup frame, painted backdrop, 3D scene: how much of the image is the UI) | under 30% UI | the UI is the picture |
Use: a (and the palette/type it shows) can inform direction. b-f decide whether it is allowed to inform anything else: under 3 on b+c+d means "direction only, nothing structural". Record the shot URL and author; do not reuse the image.

## Provisional ratings of sites already studied (Dec 2026)
These come from real viewing in the terminal browser, but depth varies, so treat them as starting points, not facts. Re-rate for your own brief.

| Site | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | /40 | Confidence | Borrow | Avoid |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Huxley Saga | 5 | 5 | 4 | 5 | 4 | 3 | 3 | 5 | 34 | High on structure (probe + 8 scroll frames); motion not watched live | One consistent HUD language; pinned hero with content scrolling over it; heavy quint eases | Long uppercase mono paragraphs in low-contrast grey |
| Polpharma Biologics | 4 | 5 | 4 | 4 | 5 | 4 | 4 | 4 | 34 | Medium (hero + 1 scrolled frame) | Editorial serif at scale; one huge shape; background colour change between moments | Nothing major seen |
| Cyera AI Guardian | 5 | 3 | 4 | 5 | 5 | 4 | 3 | 4 | 33 | Medium-low (hero in 3 states) | One character-object that changes; chunky CTA; whole illustrated world | Centred sans headline is plain |
| Santal | 4 | 4 | 4 | 4 | 3 | 3 | 3 | 4 | 29 | Low (2 frames, probe: smooth scroll, 4 canvases, 19 sticky blocks) | Texture-led restraint; many pinned blocks | Grey on grey reduces contrast |
| Bulletproof | 3 | 4 | 3 | 4 | 3 | 3 | 4 | 3 | 27 | Low (2 frames, cookie banner covered the view) | Knockout letters over imagery; tactile pill nav | Default consent banner breaks the design |
| Casa Momo (boutique apartments, Graz) | 4 | 5 | 4 | 4 | 5 | 4 | 4 | 4 | 34 | Medium (hero + 3 scroll frames, probe) | Real photography as the hero; oversized serif wordmark split to opposite corners that shrinks to a fixed logo; spec chips (icon + value); image frames that move at ~.82 of scroll speed; near-black olive + cream palette | Heavy page (28 images, a video); the glass "Menu" pill is low contrast over bright photos |
| Delta Cafés (coffee, Portugal) | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 30 | Medium (hero hidden by the cookie wall; 3 scroll frames, probe) | Archive photos as scattered polaroid cards on a curved orbit; split pill button (label + round arrow tile); dark brown to cream section change; line illustrations of beans and cups; grain on the cream | Default cookie dialog covers the first screen; the fixed red logo collides with body text |
| Kiss Branding (agency, UK) | 4 | 4 | 4 | 3 | 4 | 2 | 2 | 4 | 27 | Low (hero was blank white at 7 s; later frames show a blurred full-screen video behind big condensed type; page is scroll-jacked so height is one screen) | Word-by-word type reveal over a full-bleed gradient video | Blank first screen; unclear if it loads on slow connections |
| Auge Experience | - | - | - | - | - | - | - | - | not rated | Probed only (a single canvas, no scroll); I never viewed its frames | - | - |

Lesson from the last row: a probe is not a viewing. If you did not look at it, do not score it.
