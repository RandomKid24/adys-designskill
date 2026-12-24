# Audit checks: the automatic quality gate (`templates/audit.mjs`)

A page may not be called done until `audit.mjs` returns no FAIL. The script turns the research rules into measurements. It never guesses: anything it cannot measure says `n/a` with the reason.

```
PW_BASE=/path/with/node_modules/ node templates/audit.mjs <url|file> [--out dir] [--type page|app|campaign|editorial] [--w 1440] [--fast]
```
- A local file is served from a throwaway http server rooted at the repo root (gzip for text, like a real host), so transfer sizes and network throttling are real. `--fast` skips the separate throttled load.
- Output: console report plus `<out>/report.json` (per check: `status` pass / warn / fail / error / n/a, `hard`, `summary`, `evidence`). Exit code 2 on FAIL.
- Runs: desktop 1440x900 (load, perf, scroll with the real wheel, keyboard), a second desktop context with `prefers-reduced-motion: reduce`, mobile 390x844 at DPR 2 with touch, and optionally slow-4G (1.6 Mbps, 150 ms RTT, 4x CPU). Typical time 30 s per page (`--fast`), 45 s with the throttled run.
- **Verdict**: FAIL if any hard check fails or 3+ AI-tells hit; INCOMPLETE if a hard check crashed (`error`); WARN if only warnings; PASS otherwise. A non-hard check can never fail, only warn.
- Source citations: **CV** = `research/community-voices.md` (CV-a n = AI-tell rank n in section (a); CV-r n = "Rules for the skill" n; CV-c = budgets in section (c)); **UI** = `research/ui-components.md` section 5 rule n; **MR** = `motion-recipes.md`.

Hard checks are marked **H**. Everything else is a warning at worst.

## 1. AI-tells (3+ hit blocks delivery; check `ai-tells-total` is hard)
| id | what it looks for | source | hit when | false-positive risk |
|---|---|---|---|---|
| src-purple | indigo/violet colours in CSS and style attributes, gradients containing them, Tailwind `indigo/violet/purple-NNN` classes | CV-a 1, CV-r 3 | a purple gradient, or 2+ colours in the "AI indigo" zone (hue 236-295, saturation >= .5, lightness .4-.78), or a Tailwind purple class | A brand that really is violet. Dark, desaturated plums are outside the zone on purpose. |
| src-glass | `backdrop-filter` declared | CV-a 7, CV-r 4 | any use | A tiny blurred nav bar counts. It still is the tell. |
| src-glow | `box-shadow`, `text-shadow`, `drop-shadow` with blur >= 20px and a saturated colour (S >= .45, alpha >= .15) | CV-a 7, CV-r 4 | any | `var(--x)` colours are not resolved, so a glow behind a variable is missed (false negative). |
| src-tailwind | Tailwind CDN plus default palette classes, `indigo-` anywhere, 6+ `rounded-lg/xl/2xl` | CV-a 5, CV-r 2 | any of those | Hand-written classes that happen to share names. |
| src-leftborder | coloured `border-left` of 3px or more, at least twice | CV-a 10, CV-r 4 | 2+ | A single decorative rule is ignored. |
| tell-fonts | most-used font family (by characters) is exactly Inter, or only system fonts are used | CV-a 3, CV-r 7 | either | Inter Tight and other relatives are not flagged. A product that licenses Inter on purpose still hits. |
| tell-copy | `delightful`, `seamless(ly)`, `unlock`, `supercharge`, `revolutionize` in visible text | CV-a 9, CV-r 10 | any | "Unlock" meaning a door lock. |
| tell-emoji | emoji used as icons (heading, button, link or list item starts with one) or 4+ emoji | CV-a 10, CV-r 4 | 2+ icons or 4+ total | Emoji in genuine user content. |
| tell-eyebrow | a short label right before the h1 (previous sibling, up to 3 ancestor levels) that is pill/badge-shaped, class-named eyebrow/badge/pill/chip/kicker/overline/tag, or small tracked uppercase | CV-a 6, CV-r 4 | any signal | Strongest false-positive risk: a plain mono kicker above the h1 is a real design device. It is reported with its signals so you can justify keeping it; it counts as one tell. |
| tell-3cards | 3 to 12 visible siblings of the same tag and classes, same width within 12%, each with a small icon/svg/img before a heading and a paragraph | CV-a 2, CV-r 5 | 3+ matching siblings | A legitimate comparison grid with icons. Needs icon, heading and text to match, so plain 3-column text is not flagged. |
| tell-centred-hero | h1 is `text-align:center` AND an eyebrow was found | CV-a 6 | both | none beyond the eyebrow check |
| ai-tells-total **H** | counts the hits above (11 tells) | CV-r 23 | FAIL at 3+, WARN at 1-2 | inherits all of the above |

Not implemented (cannot be measured honestly): stat banner, numbered 1-2-3 steps, serif-italic accent word, all-caps label on every section, "dark mode with grey body text" (the contrast check covers the last one), invented testimonials.

## 2. Accessibility
| id | check | source | threshold | false-positive risk |
|---|---|---|---|---|
| a11y-h1 **H** | exactly one `h1` (or `role=heading aria-level=1`) | CV-r 11 area, WCAG | 1 | A page that legitimately has two h1 in different landmarks. |
| a11y-img-alt **H** | every `img` has an `alt` attribute (empty = decorative, allowed); `svg[role=img]` has a name | CV-r 11 | 0 missing | CSS background images and canvas are not checkable. |
| a11y-landmarks | `main` and `nav` exist; reports header/footer/lang/title | UI 15 area | warn if missing | A one-screen splash needs no nav. |
| a11y-names **H** | every visible interactive element has an accessible name (aria-label, aria-labelledby, label, value, text, img alt, svg title, title). Placeholder does not count | UI 22 area, CV-c | 0 unnamed | Custom widgets named by CSS `content` are missed. |
| a11y-skip | skip link exists and is the first Tab stop | CV-c ("keyboard path") | warn | Pages without repeated navigation. |
| a11y-focus **H** | Tab through up to 60 stops. For each: indicator exists (outline, box-shadow ring, or a style change versus blurred state), and where measurable the ring colour has >= 3:1 against the resolved background | UI 1, UI 2; recipe in ui-components section 3 | FAIL on any stop with no indicator, or ring < 3:1 | `outline:auto` (UA default ring) counts as present and is not measured. Rings that are `currentColor` on a light-on-dark button over a light page are caught correctly (this is the usual real failure). Ring contrast is re-checked against everything painted below the element when the first estimate is under 3:1. Transitions are disabled during the pass. |
| a11y-contrast **H** | every visible text element: colour (with opacity chain) vs background resolved up the ancestor chain; 4.5:1, or 3:1 for large (>= 24px, or >= 18.66px bold) | UI 7, CV-c, CV-r 18 | FAIL if more than 5% of measured elements fail or any is below 3:1; WARN for isolated near-misses, or if most text could not be measured | Text over images, gradients, video, svg shapes, `mix-blend-mode`, fixed/sticky layers is reported `unresolved` and never guessed. Suspicious results are re-judged against the actual paint stack at the element. Backgrounds painted by pseudo-elements are not seen by the chain walk. A single decorative 12px label under 3:1 still fails: that is the rule. |
| a11y-targets | links/buttons/inputs: smaller than 24px (AA) and 44px (mobile, comfortable) | UI 4, UI common line | FAIL at 3+ under 24px, WARN for 1-2 or any under 44 on mobile | Inline links in sentences are exempt; the WCAG spacing exception is not modelled. |

## 3. Layout and type
| id | check | source | threshold | false-positive risk |
|---|---|---|---|---|
| layout-overflow-390 **H** | `scrollWidth` vs 390 | CV-r 19 | FAIL if wider; WARN if `overflow-x:hidden` hides elements poking out | Marquees clipped on purpose show as the masked WARN. |
| type-fonts | real font families in use (first family per text node, 1%+ of characters, system stack excluded) | CV-r 7, CV-c | <= 2 | A small mono label counts as a family. |
| perf-fonts | font file requests | CV-c | <= 4 | Variable fonts count as one file. |
| type-measure | median characters per line and body size over paragraphs of 120+ chars (display-size text over 28px skipped) | CV-r 7 | 45-75 ch, 16-20 px (WARN outside; editorial FAILs at over 85 ch, under 30 ch, or under 15px) | Estimated as length / (rendered lines - 0.5). Sidebars and captions pull the median. |
| type-body-390 | same, at 390px | CV-r 7 | body >= 16px | same |

## 4. Performance (all warn except transfer)
| id | check | source | threshold |
|---|---|---|---|
| perf-transfer **H** | CDP encoded bytes after load and the loader settle (CDN libraries and fonts count; text is gzipped) | CV-c, CV-r 16 | < 1.5 MB pass, 1.5-2.5 warn, > 2.5 FAIL |
| perf-largest | largest single asset | CV-c | > 1 MB warn |
| perf-thirdparty | distinct non-first-party hosts | CV-c, CV-r 16 | > 3 warn |
| perf-lcp | LCP, unthrottled | CV-c | > 2.5 s warn |
| perf-lcp-throttled | separate run: 150 ms RTT, 1.6 Mbps, 4x CPU. Skipped with `--fast` | CV-c | > 2.5 s warn |
| perf-cls | CLS at load plus during a real-wheel scroll of the whole page | (Core Web Vitals) | > 0.1 warn |
| perf-longtasks | long tasks (> 50 ms) and frame p95 during the scripted scroll | CV-c, H4 | > 15 tasks or worst > 400 ms warn |
| perf-webgl | WebGL contexts created; max visible at once during scroll | CV-c, CV-r 16 | > 1 warn |
| perf-dpr | canvas backing size / CSS size at DPR 2 | CV-c | > 1.5x warn |

Risks: headless Chrome here uses **software GL**, so on any page with WebGL, LCP, long tasks and frame times are pessimistic, and the CPU throttle exaggerates them further. The report marks such pages `glHeavy` and prints both runs; judge shader cost on a real GPU. `perf-cls` scroll-phase shifts are usually a pinned or fixed layer (ScrollTrigger pin) switching position, which Chrome counts because wheel input is not "recent input"; the evidence lists the shifting node. Iframes (the showcase page embeds demos) are counted in transfer but their DOM is not audited: audit each embedded page on its own. "Visible at once" is a proxy for "active"; off-screen pause logic cannot be seen from outside.

## 5. Motion
| id | check | source | threshold | false-positive risk |
|---|---|---|---|---|
| src-hover | `:hover` rules outside `@media (hover:hover)` | UI 3, UI common | warn | Rules inside nested CSS or injected by JS are not parsed. |
| src-transitions | `transition: all`; transitions of width/height/top/left/margin/padding | UI 10, CV-r 15 | warn | Same-origin CSS only. |
| src-keyframes | `@keyframes` that animate layout properties; paint-only ones are listed as info; GSAP `.to/.from/.fromTo` calls with top/left/width/height | MR, CV-c, CV-r 15 | warn | Accordion `height` is legitimate. Only same-origin JS is searched. |
| motion-runtime-props | computed `transition-property: all` on elements over 10% of the viewport; `filter`, `mix-blend-mode`, `backdrop-filter` on non-fixed content | UI 10, CV-c (B10), CV-r 15 | warn | Fixed layers are excluded. |
| motion-reduced **H** | emulated `prefers-reduced-motion`: every `[data-split]`, `[data-in]`, `[data-mask]` (plus `[data-reveal]`, `.reveal`) visible; no text hidden in the viewport; split characters not left offset; CSS/WAAPI animation count drops; idle frames still; source contains handling | UI 14, CV-r 14 | FAIL on any hidden tagged element or hidden in-viewport text; WARN for the others | GSAP tweens are not in `document.getAnimations()`, so the drop is only seen for CSS/WAAPI. Hidden-content checks are the reliable part. |
| motion-loader | a fixed/absolute, near-full-viewport layer with z-index >= 10 or a loader-like name, polled for 8 s: how long visible, is there a skip/enter control | CV-r 17, CV-c | WARN if over 1.5 s without a skip control, or still there at 8 s | Heuristic detection. Software GL stretches durations. Campaign pages may exceed 1.5 s only if skippable. |
| motion-idle | two screenshots 700 ms apart with no input | CV-r 12 (hover/life) | WARN if identical on page/campaign types | A restrained, deliberately still hero. Not required for app/editorial. |
| motion-scroll **H** | three real wheel events of 300 px: ratio of distance moved to 900, settles, `wheel` `preventDefault` count, `overflow:hidden` on html/body while the page is tall, `scroll-snap-type: mandatory` | CV-r 13, CV-c (B7, H4, H8) | FAIL if ratio < 0.5 or > 1.6, keeps drifting, scroll locked, or mandatory snap; WARN if ratio outside 0.9-1.15 or wheel `preventDefault` used | Lenis calls `preventDefault` by design: that alone is a WARN, not a FAIL. A scroll lock still held 3 s after load fails even if it is a long intro. |
| motion-scrub | sampled during the scripted scroll: elements shifting against the page (parallax/pin), values changing continuously (scrub), one-shot reveals, and the number of sections with reveals | CV-a 8, CV-r 12 | WARN if a page/campaign has no scroll-linked motion at all, or reveals in more than 5 sections | Motion driven only by a canvas uniform is invisible here. Section count is a proxy for the "5 moments" rule. |

## 6. Type expectations (`--type`)
| id | applies to | check | source | verdict |
|---|---|---|---|---|
| type-page-cta **H** | page (warn for campaign; n/a for app, editorial) | a button-styled CTA fully visible, uncovered, opacity >= .5, above the fold at 390 | CV-r 18, 21 | FAIL for `page` only if no styled CTA is above the fold AND no plain link or button is visible either; WARN otherwise |
| type-app-motion **H** | app | no decorative motion: reveal-tagged elements, WebGL contexts, infinite CSS animations (spinners, skeletons excluded) | CV-d App UI, H5 | FAIL on reveal-tagged or WebGL; WARN on infinite animations |
| type-measure | editorial | measure and body size, see section 3 | CV-r 7 | hard thresholds only in editorial |
| motion-loader | campaign | full choreography allowed if skippable | CV-d Campaign | see motion-loader |

## 7. App / UI mode (`--type app`)
Only states present in the DOM at load are visible. Open dialogs and trigger errors by hand to test them.

| id | check | source | verdict |
|---|---|---|---|
| app-heights | control heights in {24, 28, 32, 36, 40, 48} (textareas excluded) | UI 4 | warn |
| app-radii | radii in {0, 4, 6, 8, 12, 16, pill/circle}; reports the off-scale values | UI 5, CV-r 9 | warn |
| app-spacing | padding and gap values that are multiples of 4 | UI 6 | warn above 15% off-scale. Fluid `clamp()` and `rem` values inflate this. |
| app-field-contrast | field border or fill >= 3:1 against its parent background | UI 8 | warn |
| app-labels **H** | every field has a visible label | UI 9 | FAIL if placeholder-only or unlabelled; WARN if only `aria-label` |
| app-aria **H** | `aria-invalid` fields have a resolvable `aria-describedby`; error-classed fields carry `aria-invalid`; dialogs have `role`, `aria-modal`, a name; tooltips are not focusable | UI 15, 17, 22 | FAIL on any violation; n/a if none of these are in the DOM at load |

### Universal UX checks (`ux-*`, every type; rule text in `ui-rules.md`)
| id | check | verdict |
|---|---|---|
| ux-lang **H** | `<html lang>` set (WCAG 3.1.1) | FAIL |
| ux-viewport-zoom **H** | viewport meta exists and does not block zoom (`user-scalable=no`, `maximum-scale<2`) | FAIL if blocked, warn if missing |
| ux-title | `<title>` non-empty and not a default (Document, Vite App...) | warn |
| ux-heading-order | no skipped heading levels | warn |
| ux-fake-controls | no clickable-looking `div`/`span` without role or tabindex (aria-hidden specimens skipped) | warn |
| ux-dead-links | no `<a>` without href, with `#` or `javascript:` | warn |
| ux-vague-labels | no "click here / read more / submit / ok" links or buttons | warn |
| ux-field-attrs | email/phone/url/password fields use the right `type`; personal-data fields have `autocomplete` | warn |
| ux-paste-block | paste not blocked | warn |
| ux-ellipsis | `…` not `...` in labels and placeholders | warn |
| ux-images | images reserve space (width/height/aspect-ratio); far-below-fold images lazy | warn |
| ux-video | autoplay video muted and pausable | warn |
| ux-color-scheme | a dark theme declares `color-scheme` | warn |
| ux-focus-obscured | Tab through 30 stops: focus never under a fixed/sticky layer (WCAG 2.4.11) | warn |
| ux-input-zoom | at 390 px touch, fields are >= 16 px (iOS zoom) | warn |
| ux-reflow-320 | no sideways scroll at 320 px (WCAG 1.4.10) | warn |
These are heuristics from DOM and source. A pass is not proof; the manual rules in `ui-rules.md` still apply.

### Data-display checks (any type except redirect; `n/a` when there are no charts or numbers; sample-label and freshness only in `--type app`)
| id | check | verdict |
|---|---|---|
| dash-chart-names | every chart (svg or canvas >= 120x48 with 4+ shapes) has an accessible name (`role=img` + label, `<title>`, figcaption) or a table equivalent | warn |
| dash-chart-labels | svg charts have >= 2 text labels or a legend/axis element | warn |
| dash-tabular-nums | >= 70% of numeric values use `tabular-nums` or a mono face (needs >= 6 values) | warn |
| dash-delta-baseline | every +/- delta (+12%, ▲ 3.4%) sits in a box that names its comparison (vs, last week, since, target...) | warn |
| dash-sample-label | charts or KPIs are present and the page says sample/demo/mock. Real data: pass `--live-data` | warn |
| dash-freshness | a freshness cue (updated, as of, synced) is visible | warn |
Heuristics, not proof: a warning is a prompt to look, a pass is not a guarantee. Axis zero baselines, dual axes, interpolation over gaps and states (empty, error) are manual: `references/dashboards.md`.

## Redirect checks (`--type redirect`) and layers (all types)
The audit routes any main-frame navigation to another origin to an abort, so the page stays and the hand-off is recorded.
| id | check | verdict |
|---|---|---|
| redirect-auto **H** | an automatic redirect happens; WARN above 12.5 s | FAIL if none within 15 s |
| redirect-noscript **H** | `<noscript><meta http-equiv=refresh>` (or head refresh) exists | FAIL if missing |
| redirect-skip **H** | a visible Skip/Go-now link or button triggers the hand-off | FAIL if not |
| redirect-esc | Esc triggers the hand-off | warn |
| redirect-replace | `location.replace` used, not `href`/`assign` | FAIL on assign (shown as warn unless hard) |
| redirect-destination-cue | destination host appears in visible text | warn |
| redirect-reduced | `prefers-reduced-motion` redirects within ~2 s | FAIL if never, warn if slow |
| redirect-mobile | 390 px: no overflow, Skip/Enter above the fold | warn |
| perf-layers | elements with `will-change` (> 40) and canvas count (> 3) | warn |

## Reading a report
1. Fix every FAIL first (hard checks), then the AI-tell total, then warnings that are cheap.
2. A warning you keep needs a one-line reason in the storyboard (for example "kicker above the h1 is the page's voice").
3. `n/a` and `unresolved` are not passes. Check those by eye: text over imagery, GL frame cost, open dialogs, error states.
4. Re-run after every fix. The gate is the last step before the page is called done.
