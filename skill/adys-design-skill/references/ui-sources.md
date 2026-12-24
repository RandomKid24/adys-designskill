# Reference sources: where to look, how to open them, what each one can prove
Used in Phase 1 for EVERY project type (page, UI, dashboard, shop, docs, editorial, mobile web, redirect). The source log is always required. Tool: `templates/refs.mjs` writes the **source log**. Access results below were tested on 24 Dec 2026 with headless Chrome; re-test, sites change.

## The rule that stops the skill misleading you
A reference answers only the questions its kind can answer.

| Kind | Examples | Can prove | Cannot prove |
|---|---|---|---|
| **shipped** | a live product or its public demo: Linear, Stripe Dashboard docs, Vercel, Plausible live demo, Grafana play, PostHog, Metabase, GOV.UK, Primer, shadcn/Radix docs, a competitor's app | density, IA, real states (empty, loading, error), real data shapes, chart choices that survive real numbers, keyboard, performance | taste outside that product's brand |
| **gallery** | Mobbin, Refero, Page Flows, Component Gallery, Design Systems Surf, Awwwards, Godly | which shipped product to open next; flows; component variety | anything until you open the real product behind the screenshot |
| **concept** | **Dribbble, Behance**, Pinterest, Savee, Muzli | visual direction: palette moods, type pairing, illustration style, card/graph styling ideas | usability, density, IA, flows, chart honesty, accessibility, load, real data, anything a user does |

Why concept shots mislead (seen on a Dribbble "dashboard" search, Dec 2026): most thumbnails are mockups inside device frames, painted or photographic backdrops, 3D scenes, tiny UI crops, perfect round numbers, one happy state, no long names, no empty tables, no error, no 10,000 rows. They are ranked by looks and likes, not by use. A dashboard copied from a concept shot looks right in a screenshot and fails with real data.

**Mix rule (all types):** at least 4 verified shipped products or sites from the client's own industry or audience; concept shots never outnumber them; every decision about structure, density, IA, states, content, forms or flows cites a shipped teardown row. Concept shots may set colour mood, type mood and illustration style, and must be labelled "concept: direction only" wherever you cite them.

## Where to look by project type (shipped sources come from the client's own field)
| Project | Shipped (open these) | Gallery (find more) |
|---|---|---|
| Landing / campaign / portfolio | the client's industry peers, sites the user named | Awwwards, Godly, Land-book, Lapa |
| SaaS / product site | direct competitors, Linear, Stripe, Vercel | Mobbin, Refero, SaaSFrame |
| E-commerce | the category's leading shops (familiar flows win) | Mobbin, Page Flows (checkout flows) |
| Dashboard / admin / data | live demos with real data: Plausible, Grafana play, PostHog, Metabase | Mobbin, Refero, Component Gallery |
| App UI / forms / design system | Primer, Radix, shadcn, GOV.UK, Polaris, Carbon | Component Gallery, Design Systems Surf |
| Mobile app | the top apps in the store category | Mobbin, Page Flows |
| Docs / editorial / reading | Stripe docs, MDN, a quality magazine in the same field | Siteinspire, Httpster |
| Government / regulated | GOV.UK, USWDS, the regulator's own sites | Design Systems Surf |
Always add the client's own current site or product when it exists. Dribbble and Behance (concept) are optional extras for mood, in any type.

## How to open each source (tested 24 Dec 2026, headless Chrome, no login)
| Source | Result | How |
|---|---|---|
| Dribbble | opens (HTTP 202 is normal; login nag and promo banner only) | `refs.mjs --dribbble "dashboard" --n 6`; or `https://dribbble.com/search/<query>` and `/tags/<tag>`, then open each `/shots/<id>` page. Sort is Popular by default: also look at Recent and use Timeframe. Open the shot page, never judge from the thumbnail |
| Behance | **refused** (`ERR_HTTP_RESPONSE_CODE_FAILURE`) | use a real browser session (Claude in Chrome / terminal browser) or mark UNRATEABLE |
| Mobbin | home opens, deeper pages need an account | what is visible behind the login nag counts, nothing else; note the wall |
| Refero, Page Flows, Component Gallery, Design Systems Surf, Savee, Godly (redirects to recent.design) | open | galleries: follow through to the real product |
| Land-book, Lapa Ninja | **Cloudflare wall** | UNRATEABLE headless; open by hand or skip |
| Awwwards | opens | winners are craft showpieces: relevant to marketing pages, weak for dashboards |
| Plausible live demo (`plausible.io/plausible.io`), Grafana play (`play.grafana.org`) | open | real analytics and observability dashboards with real data |

A page that returns a bot wall, a 4xx, or only a login modal is **UNRATEABLE**: write that in the log. Never rate from search snippets, thumbnails or memory. Never write "checked Dribbble/Behance" unless the source log has a verified row.

## Procedure
1. List the questions the design must answer (density? chart type? empty states? mobile table?). Each question names the kind of source that can answer it.
2. Run `PW_BASE=<dir with node_modules>/ node templates/refs.mjs <abs outDir> --url <shipped product> ... --dribbble "<query>" --n 6`. Read every frame it saved.
3. Rate shipped and gallery pages with `site-rating-rubric.md`; rate concept shots only with its **concept-shot rubric** (visual score, realism score, and the "real data" stress test).
4. Paste `source-log.md` into the research gate and the brief. Say which sources were blocked.
5. Dribbble and Behance work belongs to its authors: use it for ideas, never trace, embed or reuse the images, credit when you quote. Build your own.
