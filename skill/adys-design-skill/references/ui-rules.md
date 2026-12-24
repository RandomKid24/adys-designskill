# UI rules: the universal rule book (every project type)
Read in Phase 4 (storyboard) and Phase 5 (build); walk it in Phase 6. `[auto: id]` = `audit.mjs` checks it. `[manual]` = you check it by looking, with a screenshot or a measured value. Rules that apply only to some types say so.
Sources: WCAG 2.2 AA, WAI-ARIA Authoring Practices (APG), Nielsen's 10 heuristics, Laws of UX, Vercel Web Interface Guidelines (fetched and read Dec 2026), GOV.UK Design System, Baymard form and checkout research, Apple HIG, Material 3, Refactoring UI. Numbers marked (WIG) come from the file I read; the rest are standard values I know, so confirm a number against its source before you quote it to a client.

## 1. Know the task (Nielsen: match the real world, recognition over recall)
1. One primary task per screen, named in a sentence. The first screen says what this is and what to do next within 3 s `[manual: first-screen test]`.
2. Structure comes from the task, not from a template. A KPI-card row, a sidebar, cards in a grid and kanban lanes are tools, not defaults; use one only when the task needs it. Group by alignment, rules, type and space; frame a region only when it is a separate object `[manual]`.
3. Use the user's words and the real objects (orders, patients, policies), never internal names. Labels say what happens: verb + object ("Save policy"), never "Submit" or "Click here" `[auto: ux-vague-labels]`.
4. Show the state of the system always: where am I (title, active nav, breadcrumb), what is loading, what was saved, how fresh is the data `[manual]`. `<title>` names the current page `[auto: ux-title]`.
5. No dead ends: every empty, error and success screen offers the next step. Destructive actions are confirmed or undoable (undo beats a confirm dialog) `[manual]`.
6. Consistency: the same thing looks and behaves the same everywhere (one button style per role, one date format, one place for the primary action) `[manual]`.

## 2. Interaction (APG, WCAG 2.1.x, 2.4.x, 2.5.x)
1. Everything works by keyboard in a sensible order; widgets follow the APG key map; one tab stop per composite `[auto: a11y-focus]`.
2. Focus is visible (>= 3:1), never removed without a replacement, and never hidden under a sticky header or banner (WCAG 2.4.11) `[auto: a11y-focus, ux-focus-obscured]`.
3. Native elements first: `button`, `a`, `select`, `dialog`, `details`, `input`. Navigation is an `<a href>` (Cmd/middle-click works); an action is a `<button>`. No clickable `div` `[auto: ux-fake-controls, ux-dead-links]`.
4. Targets: >= 24 px (WCAG 2.5.8), >= 44 px on touch; enlarge the hit area, not the icon `[auto: a11y-targets]`. If it looks clickable it is clickable (WIG).
5. Drag, swipe and pinch always have a click or keyboard alternative (WCAG 2.5.7) `[manual]`.
6. Do not disable zoom (`user-scalable=no`, `maximum-scale<2`) `[auto: ux-viewport-zoom]`. Text must reflow at 320 px wide without sideways scrolling `[auto: ux-reflow-320]`.
7. Filters, tabs, pagination, sort and open panels live in the URL; Back restores scroll and state (WIG) `[manual]`.
8. Modals: `role=dialog`, labelled, trap focus, Esc closes, focus returns; `overscroll-behavior: contain` `[auto: app-aria]`.
9. Hover is never the only way to find a control (row actions visible on touch and keyboard); hover styles live in `@media (hover:hover)` `[auto: src-hover]`.

## 3. Forms (GOV.UK, Baymard, WCAG 3.3.x)
1. A visible label for every field, linked with `for`/`id`. A placeholder is an example, never the label `[auto: app-labels]`. Required and optional are marked in words, not colour only.
2. Right `type`, `inputmode` and `autocomplete` (email, tel, name, one-time-code...) so the right keyboard, autofill and password managers work `[auto: ux-field-attrs]`. Never block paste `[auto: ux-paste-block]`.
3. Mobile fields are 16 px or larger or iOS zooms the page on focus; the fix is the font size, never disabling zoom `[auto: ux-input-zoom]`.
4. Ask for the least: remove every field you can; do not ask twice for what you already know (WCAG 3.3.7); no cognitive tests to log in (3.3.8).
5. Validate after the user leaves the field or submits, never while they type their first characters. Errors are inline next to the field, say what is wrong and how to fix it, keep what the user typed, and on submit focus moves to the first error; an error summary links to each field `[auto: app-aria]`.
6. The submit button stays enabled until the request starts, then shows progress and keeps its label; double submits are blocked (WIG).
7. Warn before leaving a form with unsaved changes; save drafts in long forms `[manual]`.
8. Group related fields; one column unless two fields are one thing (city and postcode); the order matches how people think `[manual]`.
9. Disabled controls explain why. Prefer an enabled button plus a clear message `[manual]`.

## 4. States and content resilience (WIG, Nielsen: error prevention, help users recover)
1. Design every state: loading (skeleton at the real geometry, after a short delay), empty (why, and the one action), error (what failed, retry), partial, no permission, no results, offline `[manual: screenshot each]`.
2. Break it with real content: a 60-character name, a long unbroken string, 0, 1 and 10,000 rows, a missing value, RTL/long German words. Text truncates or wraps on purpose (`min-width:0` on flex children, `line-clamp`, `overflow-wrap`) `[manual]`.
3. Images reserve their space (width and height or `aspect-ratio`); below-the-fold images are lazy; above-the-fold hero is preloaded `[auto: ux-images, perf-cls]`.
4. Locale-aware dates, numbers and currency (`Intl`); a number column uses tabular figures `[auto: dash-tabular-nums]`. Use the `…` character, non-breaking spaces in `10 MB` and `⌘ K` `[auto: ux-ellipsis]`.
5. Idle motion and video: autoplay is muted; motion that runs more than 5 s has a pause control (WCAG 2.2.2) `[auto: ux-video, motion-idle]`.

## 5. Layout and responsive
1. Mobile first: design 390 px first, then widen. Test 320, 390, 768, 1024, 1440 and one wide (1920+); sideways scroll is a bug `[auto: layout-overflow-390, ux-reflow-320]`.
2. Spacing from one scale (4 px base); radii from a short scale; nested radius = parent radius minus padding; alignment to a grid, optical correction of +/-1 px where the eye disagrees `[auto: app-spacing, app-radii]`.
3. Proximity does the grouping: space inside a group is smaller than space between groups, by at least 1.5x (Gestalt) `[manual]`.
4. Respect safe areas (`env(safe-area-inset-*)`) for fixed bars on phones; `scroll-margin-top` under sticky headers so anchors do not land hidden (WIG) `[manual]`.
5. Reading width 45-75 characters for running text; line-height 1.4-1.6 for body `[auto: type-measure]`.
6. Headings are a real outline (one h1, no skipped levels), landmarks exist, a skip link exists `[auto: a11y-h1, ux-heading-order, a11y-landmarks, a11y-skip]`. `<html lang>` is set `[auto: ux-lang]`.

## 6. Type and colour (WCAG 1.4.x, APCA as a second opinion)
1. Contrast measured, not eyeballed: text 4.5:1, large text and meaningful icons 3:1, field borders 3:1, focus ring 3:1 `[auto: a11y-contrast, app-field-contrast]`. Raise contrast on hover and focus, never lower it.
2. Colour never carries meaning alone (status, charts, errors): add an icon, text or pattern `[manual]`.
3. Two type families at most; a clear scale with real size contrast; body >= 16 px on mobile `[auto: type-fonts, type-body-390]`. Balanced headings (`text-wrap: balance`), no widows.
4. A palette from roles, tinted neutrals, one accent budget (`references/colour-type.md`). Dark theme is designed, not inverted; declare `color-scheme` `[auto: ux-color-scheme]`.
5. Charts and data: `references/dashboards.md`.

## 7. Motion (WIG, Material motion, WCAG 2.3.x)
1. Motion explains cause and effect (where something came from, what changed). 100-200 ms for hover and press, <= 300 ms for UI, ease-out in, ease-in-out for moves `[auto: src-transitions]`.
2. Animate `transform` and `opacity` only; never `transition: all`; never layout properties `[auto: src-transitions, motion-runtime-props]`.
3. `prefers-reduced-motion` gives a calm variant, not a blank page `[auto: motion-reduced]`. Animations are interruptible.
4. Origin is physical: popovers scale from their trigger, never from 0.
5. No flashing more than 3 times a second (WCAG 2.3.1) `[manual]`.

## 8. Writing (Nielsen: speak the user's language; GOV.UK content design)
1. Plain words, active voice, short sentences. Say the thing; cut praise. No buzzwords (seamless, supercharge, unlock, elevate, game-changing) `[auto: tell-copy]`.
2. Errors are calm, specific and tell the fix: "Enter an email like name@company.com", not "Invalid input" or "Oops!".
3. Buttons: verb + object. Links: say where they go. Never "Click here" `[auto: ux-vague-labels]`.
4. Sentence case for UI text; one voice across the product; no emoji as decoration, no exclamation marks in errors `[manual]`.
5. Invent nothing: no fake testimonials, numbers, logos or users. Placeholder data says it is placeholder `[auto: dash-sample-label]`.

## 9. Platform
1. Web: semantic HTML first, ARIA only to fill gaps; first ARIA rule is do not use ARIA when a native element exists.
2. iOS/Android web: 44 px targets, 16 px fields, bottom-reachable primary actions, no hover-only UI, `touch-action: manipulation`, safe areas, no pull-to-refresh fights.
3. Performance is UX: LCP under 2.5 s on throttled mobile, CLS under 0.1, one live canvas, virtualise lists over 50 rows, mutations feel under 500 ms (optimistic UI with rollback) `[auto: perf-lcp, perf-cls, perf-webgl]`.

## 10. The finish pass (the part that makes it look handcrafted)
Squint test (hierarchy survives blur) · pixel-check alignment at 200% zoom · every state screenshotted · keyboard-only run of the main task · screen-reader names read once · long-content test · 390 px and 1440 px frames read one by one · copy read aloud · one thing removed that did not earn its place.
