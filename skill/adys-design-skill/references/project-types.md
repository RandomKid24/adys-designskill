# What is being made? (Phase 0, step 0)
Run first: `node templates/detect.mjs <project dir> --ask "<the user's request, in their words>"`. It prints a ranked guess with evidence, the stack, UI parts already in the code and brand sources found. It never decides alone: say the plan back in ONE line ("This is an admin tool for HR, restyle of existing screens, 3 forms and a table; I will use U-edit, audit --type app") and let the user correct it. Ask only what the code and the request cannot tell you.

A project can be several types (a marketing site plus a logged-in app). Split it: each part gets its own row below.

| Type | Mode | `audit --type` | UI parts to build or check | Look for (shipped sources) | Main risk and its rule |
|---|---|---|---|---|---|
| Landing / campaign | P | page or campaign | hero, sections, one CTA, footer, motion layer | industry peers, named sites | style over message: one action above the fold |
| Portfolio | P | page | work grid, case page, contact | peers in the same craft | work hidden behind effects: show work first |
| SaaS marketing | P | page | hero with product, proof, pricing, FAQ | direct competitors | no product shown: put the real UI in view |
| E-commerce | P + U | page + app | product card, filters, cart, checkout form | category leaders | breaking familiar flows: stay conventional and fast |
| Editorial / docs / blog | P | editorial | reading column, nav, search, code blocks | quality docs and magazines | long text: measure, size, contrast |
| Dashboard / analytics | U | app | KPI, chart, table, filters, date range, states | live demos with real data | misleading numbers: `references/dashboards.md` |
| Admin / CRUD / ERP / internal tool | U | app | table, form, dialog, filters, bulk actions, rich fields, permissions | the tool's category leaders | density and speed for daily users; every field labelled, every state designed |
| Forms / flows (signup, onboarding, wizard) | U | app | field, validation, progress, error, success | best-in-class flows (Page Flows) | friction: fewest fields, errors beside the field |
| Design system / component library | U | app | all kit components with every state | Primer, Radix, Polaris | one look for all parts: pick a style preset, prove with the lab |
| Mobile app UI | U | app at 390 px | tab bar, list, sheet, form, touch targets 44 px | top apps in the category | desktop thinking: check thumb reach and 390 px first |
| Redirect / hand-off intro | R | redirect | one scene, Skip, Esc, noscript | the destination brand | trap page: auto-redirect, skippable |
| Restyle existing UI | U-edit | app (or page) | only the parts that exist (`ui-edit.md` inventory) | the product's own screens | inventing a new product: keep structure, change the look |

## Which UI parts? Decide from the product, not from the kit
1. List the screens or sections the user named or the code has (detect.mjs `uiPartsAlreadyInCode`, `screensOrRoutes`).
2. For each screen write the parts it needs and the states (empty, loading, error, long text, many rows). Build **only the parts the screens use**; the kit has 24 parts, most projects need 6-10.
3. A part the user's screen needs that the kit lacks (a calendar, a map, a rich-text field): build it to the same tokens and states, with a teardown row from a shipped product first (Phase 1b). Never skip it, never fake it with a textarea.
4. One style preset for the whole product (`ui-styles.css`), chosen from who uses it and how long per session.

## Say it back (end of step 0)
One line: type, mode, new or restyle, parts, audit type. Wait for a yes or a correction, then Phase 0 proper (`phases/discover.md`).
