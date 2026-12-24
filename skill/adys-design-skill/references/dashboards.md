# Dashboards and data screens (Mode U): rules so the page informs and never misleads
Read when the project has charts, KPIs, tables of numbers or reports. The audit (`--type app`) checks the machine-checkable part (`dash-*` ids in `audit-checks.md`); the rest is yours.

## 1. Start from the decision, not the layout
- One dashboard answers one question for one person ("is the month on track?", "what broke overnight?"). Write the question and the viewer in the brief. Every tile must change a decision; remove tiles that only fill space.
- Hierarchy: the one number that answers the question (largest), its comparison, then the cause (breakdown), then the detail (table). Reading order = importance.
- Cite shipped products for structure (`ui-sources.md`). Concept shots decide colour mood only.

## 2. Data is real, or it says it is not
- Never invent numbers that look real. Mock data is generated from a **seeded** generator, is realistic in shape (weekly cycles, skew, outliers, a gap), and the page says **Sample data** where it shows. A mocked figure presented as real misleads. The audit warns (`dash-sample-label`) until the page says it; `--live-data` declares real data.
- Show freshness: "Updated 09:00" or "as of". Old numbers without a timestamp are false by omission (`dash-freshness`).
- Test with ugly data before calling it done: a 60-character name, zero rows, one row, 10,000 rows, a negative value, a null, a huge number (1.2B), a currency, a long date range, a timezone change.

## 3. Numbers
- Tabular figures on every number column and KPI (`font-variant-numeric: tabular-nums`) and right-aligned columns of numbers (`dash-tabular-nums`).
- Units and currency always visible; thousands separators and decimals fixed per column; abbreviate (1.2k, 3.4M) only with the full value on hover/focus and in the table.
- A change (+12%) always names its comparison and period: "+12% vs last week" (`dash-delta-baseline`). Show the sign and the colour AND an arrow or word (colour is never the only channel). Do not paint every decrease red: cost going down is good.
- Rates need their denominator ("3.2% of 41,200 sessions").

## 4. Charts that do not lie
- Bars start at zero. A line chart may crop the axis but then says so and keeps the baseline visible.
- One y-axis per chart; no dual axes (they invent correlation). No 3D, no area charts stacking more than 4 series, no pie/donut beyond 5 slices (use a sorted bar).
- Time axes are even and continuous; gaps stay gaps (do not interpolate across missing days). Mark partial periods ("today, in progress").
- Every chart has: a title that states the finding or the measure, axis labels with units, a legend only if more than one series, direct labels on the last point, and a text alternative: a table behind a toggle or an accessible name with the summary (`dash-chart-names`, `dash-chart-labels`).
- Sparklines carry a scale (min/max or the current value) or they decorate. Smooth the curve only when the data is continuous. A trend line through uneven data is one smooth fit, never a zigzag.
- Colour: categorical colours that differ in lightness as well as hue, and never the only channel (direct labels, markers or patterns too). `templates/palette.mjs` checks contrast pairs only, not colour-blind safety: say so, and check a CVD simulation by eye. One accent for the thing that matters, grey for context. 3:1 minimum for marks, AA for text.

## 5. States (the screens a concept shot never shows)
Design and build each, then screenshot each: loading (skeleton at the real layout, not a spinner), empty (says why and what to do), partial/stale, error (what failed, retry), no permission, filtered-to-zero. A dashboard with only the happy state is a poster.

## 6. Controls and navigation
- Filters show their current state as text ("Last 30 days, all regions"), reset in one click, and persist in the URL. Date ranges state timezone and whether the end day is included.
- Tables: sticky header, sortable columns announce state, row hover is a hint not the only affordance, keyboard reachable, density switch (compact/comfortable) when rows are the work.
- Responsive means a different layout (KPIs stack, tables become cards or scroll with a pinned first column), not a shrunk desktop. Test at 390 px and 1440 px.
- Motion: none that decorates (`type-app-motion`). Allowed: value changes easing in 200 ms, skeleton shimmer, a chart drawing once on first load.

## 7. Before you say "done" for a dashboard
Source log pasted (kinds and blocked sources named) · `audit.mjs --type app` with the `dash-*` ids read · every state screenshotted · ugly-data test run · sample-data label present or `--live-data` justified · 390 px frame read · list of what you could not verify (real data volume, real timezone, real permissions).
