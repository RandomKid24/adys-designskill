# Mode U-edit: change one, several or all UI components of an EXISTING product

Use when the user says "restyle this button / the inputs / the table / all our cards / make our UI look better" on code that already exists. Do not rebuild from the kit. Do not touch what was not asked.

## 0. Scope (one question at most)
Classify before anything else, then say it back in one line:
- **ONE** component (a button): edit it where it is defined; then check every place it is used.
- **FEW** (buttons + inputs + selects): treat as a family; they must share height, radius, border, focus ring.
- **SYSTEM** (the whole UI): tokens first, components second, pages last.
Ask only if the scope or a visual taste choice is truly open (AskUserQuestion, 2-4 options, preset names from `templates/ui-styles.css`). If the user said "do what you think best", pick, log the decision in `docs/briefs/<name>.md`, and continue.

## 1. Detect the stack (do not impose a new one)
`templates/ui-inspect.mjs` prints it (`stack:` line: tailwind, react, next, vue, plain). Also read `package.json`, `tailwind.config.*`, `components/ui/*`, `theme.*`, `globals.css`, `:root{--…}`.
| Found | Edit here | Never |
|---|---|---|
| Tailwind | theme tokens in `tailwind.config`/`@theme`, then the component's class strings (one shared `cva`/variant map) | scatter one-off `px-[13px]` values |
| shadcn / Radix / headless | the component file in `components/ui/` + CSS variables in `globals.css` | fork the primitive's behaviour or ARIA |
| MUI / Chakra / Mantine | the theme object (`createTheme`, `extendTheme`) component overrides | `!important` on library classes |
| CSS modules / plain CSS | the custom properties, then the rule | duplicate rules per page |
| No system at all | add ONE token block (`:root{--…}`), then use it | install the full kit unless asked |
Only add `ui-kit.css/js` when the project has no components worth keeping AND the user wants new ones.

## 2. Inventory (evidence before edits)
```
PW_BASE=<dir with node_modules>/ node templates/ui-inspect.mjs <url|file> --out /abs/dir --name before --states [--scope ".selector"]
```
Gives per component: computed look, size, element screenshot, hover/focus deltas, token candidates (colours, radii, font sizes, heights), `:root` variables, a11y name flags. Read it. Write down the **variants that should be one** (e.g. buttons at 36, 38 and 40px; five radii; three greys that are the same grey).
Logged-in app? Pass `--cookie "name=value"`, or point the script at a route that works without auth, or screenshot the states by hand. Say which.

## 3. Decide the target (tokens, not per-element tweaks)
Write the token set the family will use: control heights (e.g. 32/36/40), radius, border colour, focus ring (2px, 3:1 against both surfaces), text sizes, spacing step, one accent. Pick the preset from the brief (`precision, editorial, soft, brutal, dense, civic` in `ui-styles.css`) and the measurements in `references/research/ui-components.md` (sizes, states, behaviours of real products). A change must be traceable to a rule, not a feeling.

## 4. Edit in this order
1. Tokens / theme (one place).
2. The component definition(s).
3. Call sites that override styles (delete the overrides that fight the token; keep the ones that are intentional).
4. Pages last, only if layout truly depends on the old size.
Every control needs the full **state matrix**: default, hover (`@media(hover:hover)`), focus-visible, active, disabled, loading, error, selected/expanded where relevant. Missing states are the commonest defect.
Behaviour is part of the component: keyboard (Tab, Enter/Space, Esc, arrows in menus/tabs), `aria-*` kept or improved, 24px minimum target (44px on touch), no layout shift on hover or loading.
Small, reviewable diffs. Do not reformat files you did not need to change.

## 5. Prove it
```
node templates/ui-inspect.mjs <same target> --out /abs/dir --name after --states [--scope …]
node templates/ui-diff.mjs /abs/dir/before.json /abs/dir/after.json --allow "button,input"
node templates/audit.mjs <target> --type app --fast
```
- `ui-diff` shows each changed look; **COLLATERAL** = something outside the requested kinds changed (fix or justify); a11y regressions fail the run.
- Show before/after element screenshots for each edited component, in each state you changed.
- The audit must stay at 0 hard fails (`app-labels`, `app-aria`, `a11y-focus`, `a11y-contrast`).
- Dark mode, long text, empty/error/loading data, 390px: look at them for each component you touched.

## 6. Report
One table: component | before (size/radius/colour) | after | states verified | evidence file. Then what you did not verify (live data, auth-only screens, other browsers).

## Component notes (what usually decides quality)
- **Button**: one height scale, label 14-15px/500-600, radius shared with inputs, hover 100-150 ms colour/shadow only (no scale), pressed state, focus ring offset 2px, loading keeps width.
- **Input/Select**: same height as buttons; label above (not placeholder-only); visible border 3:1 against surface; error = border + icon + text, not colour alone; helper text 12-13px.
- **Table**: numbers right-aligned in tabular figures, sticky header, row hover, 40-48px rows (32 dense), zebra optional, never truncate without a title/tooltip.
- **Tabs/Menu/Dialog/Toast**: follow WAI-ARIA patterns; focus trap + restore in dialogs; Esc closes; toasts do not steal focus and stay >= 5 s.
- **Card/Panel**: one elevation language (border OR shadow, not both); no card-in-card; content decides height.
- **Empty/loading/error** states are components too: write them.

## Pitfalls found by running this workflow
- `height` on inputs with `box-sizing:content-box` renders taller than the token (36 became 38): always set `box-sizing:border-box` on controls; the inventory's control-heights line catches it.
- Making controls consistent merges looks, so `ui-diff` may list one element as MISSING (its look now equals another and was deduped). Read it as "merged", not "lost".
- Taller buttons grow their containers; `ui-diff` reports those cards as COLLATERAL. Check the layout, then accept or adjust.
- Style edits do not fix structure. Missing `<h1>`, placeholder-only fields and unnamed buttons stay as audit fails until the markup changes; list them for the user and ask before changing markup.
- Tested on a small legacy admin fixture (5 control heights, 6 radii, no hover/focus): after the token edit the heights went 5 → 1, hover/focus ring/contrast/field-border checks passed. Not yet run on a real production app or a framework build.
