# UI components research (2026-12-05)

Raw numbers: `ui-measurements.json` (same folder). Method: headless Chrome via playwright-core, `getComputedStyle`; hover = mouse move, press = mouse down, focus = Shift keypress then `.focus()` (so `:focus-visible` fires). "Ring" = box-shadow ring. **UNMEASURED** = not done; **DERIVED** = my synthesis, not a source claim.

## 1. Sources read
- APG patterns, all fetched: dialog-modal, tabs, combobox, menu-button, menubar (menu keys), tooltip, slider, accordion, switch, alert, radio, table, grid, listbox, button, checkbox, disclosure. https://www.w3.org/WAI/ARIA/apg/patterns/<name>/
- WCAG 2.2 Understanding: Target Size (Minimum) 2.5.8; Focus Appearance 2.4.13 (labelled Level AAA).
- Radix Primitives: tooltip, dialog docs. shadcn/ui source (apps/v4 new-york-v4): button, input, switch, dialog.
- Vercel Geist: /geist/button, /geist/colors. Radix Colors "understanding the scale".
- Apple HIG Buttons, Motion (rendered via browser). Material 3: easing-and-duration tokens, state layers, structure/target sizes.
- GOV.UK: error-message, text-input, button. Linear blog: "how we redesigned the linear ui", "behind the latest design refresh". Stripe "accessible color systems". Refactoring UI colour preview. Emil Kowalski "7 practical animation tips". Baymard "custom dropdowns cause issues".
- Not obtainable: Reddit/HN threads, "Designing Fluid Interfaces", Notion/Arc/Figma, GOV.UK typography page (404).

## 2. Measured components (light unless noted; full data in JSON)
| # | Site / selector | Component | Size, pad, radius, type | Colours | Motion / focus |
|---|---|---|---|---|---|
| 1 | ui.shadcn.com `[data-slot=button]` | Button (outline) | h32, px10, r10, 14/500 | #fff, border #e5e5e5; hover #f5f5f5. Dark: rgba(255,255,255,.04), border .15, hover .07 | `all .15s cubic-bezier(.4,0,.2,1)`; focus: border #a1a1a1 + 3px ring @50% |
| 2 | same `[data-slot=input]` | Input | h32, px10 py4, r10, 14/400 | transparent, border #e5e5e5; dark fill white@4% | color/bg/border .15s; same 3px ring |
| 3 | same `switch` / thumb | Switch | 32x18.4, thumb 16 | off #e5e5e5, on #171717 | thumb `transform .15s` |
| 4 | same `tabs-trigger` | Tab in pill list | list h32 pad3 r10; trigger h25 px6 r8 14/500 | inactive text black@60% -> black on hover | .15s |
| 5 | same `badge`, `card` | Badge / Card | badge h20 px8 12/500 pill; card r14, py16, title 16/500, desc 14 #737373 | card border via ring | none |
| 6 | same `select-trigger`, `slider`, `table` | Select / slider / table | select h32; slider track h4, thumb 12; th h40 px8, td pad8, row hover muted@50% | | .15s |
| 7 | shadcn `dropdown-menu-content`, `command` | Menu / palette | menu r10 pad4, item h32 r6 px8 14px; command r14, item h32, group heading h28 12px | | |
| 8 | shadcn `dialog-content` | Modal | w384 r14 pad16, ring `0 0 0 1px` black@10%; overlay black@10% + `blur(4px)` | | enter anim 0.1s |
| 9 | shadcn `tooltip-content` | Tooltip | h28 r8 px12 py6 12px, black bg white text | | enter 0.15s |
| 10 | shadcn `popover-content`/`select-content` | Popover | r10, ring + `0 4px 6px -1px` + `0 2px 4px -2px` (all black@10%) | | enter 0.1s; accordion 0.2s ease-out |
| 11 | vercel.com/geist/button `button[type=submit]` | Button sm/md/lg | h32 px6 r6 14/500; h36 px10 r6; h40 px14 r8 16/500; Geist Sans | light #171717 hover #383838; dark #ededed hover #ccc | `all .15s cubic-bezier(.4,0,.2,1)`; focus ring `0 0 0 2px bg, 0 0 0 4px #52a8ff` (dark; light blue value truncated, UNVERIFIED) |
| 12 | vercel.com/geist/input wrapper | Input | h32/36/40, r6/6/8, 14/14/16px; border is a box-shadow ring | rest ring ~black@21% (computed ~1.7:1 on white), focus 1px@34% + outer 4px halo | `box-shadow .15s` |
| 13 | geist badge, tabs | Badge / tab | badge h24 px12 pill 12/500, blue #0062d1 white text; tab h50 (py14) 14px | tab light #4d4d4d -> #171717; dark #a1a1a1 -> #ededed | focus ring 2px gap + 4px blue |
| 14 | geist Meta+K | Command palette | 640x489 r12, item h36 r6 px8 14px | item hover black@5% / white@6% | `cmdkScaleIn .3s cubic-bezier(.175,.885,.32,1.1)` (overshoot); shadow = ring@8% + 1px/1px@2% + `0 8px 16px -4px`@4% + `0 24px 32px -8px`@6% |
| 15 | linear.app `[class*=TZTsQG_anchor]` | Top-nav link | h32 px12 pill 13/400 Inter Variable | #8a8f98 -> #f7f8f8, bg white@8% | `color,background .1s cubic-bezier(.25,.46,.45,.94)`; focus outline 1px #5e69d1 offset 2px |
| 16 | linear.app hero app-mock `button[class*=Mmx1Wq_navItem]` | Sidebar item | h28 px7 r8 13/510 | #d0d6e0, hover bg white@2%, focus white@4% | transition `0s` (instant); icon buttons 28x28 #62666d; workspace switch h28 r8 `.16s` |
| 17 | stripe.com `.navigation-item__contact-sales` | Button 40 | h40 px20 r4 14/400 sohne-var | #533afd, white text, hover #4032c8 | `.24s cubic-bezier(.45,.05,.55,.95)`; focus outline 3px rgba(84,82,251,.75) offset 1px |
| 18 | stripe.com `a.hds-button--primary` | Hero button 48 | h48 px24 16px r4 | same | `.3s cubic-bezier(.25,1,.5,1)` |
| 19 | resend.com `a[class*=rounded-2xl]` | Button (dark) | h40 px16 r16 14/600; hero h48 px20 16/600; chip h32 r8 | ghost text #a1a4a5 -> #f0f0f0; filled hover white@90% + black text | `.2s cubic-bezier(.4,0,.2,1)`; chip focus ring 2px rgba(214,235,253,.19) |
| 20 | raycast.com `[class*=_button]`, nav link | Button / link | button h36 px12 r8 14/500 ls .2px; nav h41 r6 | #e6e6e6 on #2f3031 (inset highlight shadows), hover #fff; nav #9c9c9d -> #fff | `.2s ease`/`ease-in-out`; focus `outline auto` #99c8ff |
| 21 | github.com/login `.js-sign-in-button`, `#login_field` | Primer button/input | h40 px16 r6 14/500; input 16px px12 r6 | #1f883d white text (4.52:1), border black@15%, hover #1c8139 | **`.08s cubic-bezier(.33,1,.68,1)`**; focus outline 2px #0969da offset -2px + inset 3px white |
| 22 | radix-ui.com/themes `.rt-Button` | Radix solid/soft | solid h32 px12 r4 14/500; soft h24 12px r3; ghost h28 | #3e63dd white text, hover #3358d4 | focus outline 2px #8da4ef offset 2px. Switch/Checkbox/Tabs rows UNRELIABLE (matched wrappers) |

Documented (read, not measured): Radix tooltip `delayDuration` 700, `skipDelayDuration` 300; Radix dialog Esc returns focus to trigger. shadcn source: dialog `duration-200`, zoom-95 + fade, overlay `bg-black/50`; button `h-9` default, `h-8` sm, `h-6` xs; input `focus-visible:ring-[3px] ring-ring/50`, `aria-invalid:border-destructive`; switch `h-[1.15rem] w-8`. Geist: "Use the `loading` prop rather than a separate spinner, so the button stays focusable"; disable "only when the action is impossible right now" and pair with a tooltip.

Findings from the numbers:
- Control heights cluster at 24 / 28 / 32 / 36 / 40 / 48. App UI default is 32 (shadcn, Geist sm, Radix, Linear 28-32); marketing CTA is 40-48.
- Radii: 4-6 (Stripe, Radix, Primer, Geist), 8-10 (shadcn, Linear), 12-14 floating surfaces; Resend 16 and Linear nav pill are deliberate outliers.
- Hover transitions are 80-240ms, ease-out family; Linear sidebar items use 0s (instant for high-frequency lists). Stripe keeps a different easing per size.
- Borders are mostly semi-transparent black/white or ring box-shadows; floating surfaces get ring + 2 soft shadows.
- shadcn light input border #e5e5e5 is 1.26:1 on white; Geist rest ring ~1.7:1. Neither meets the 3:1 non-text guideline (WCAG 1.4.11, from memory, not fetched). The skill must not copy this blindly.

## 3. Tokens (DERIVED from the above)
- **Spacing (4px base):** 2, 4, 6, 8, 12, 16, 20, 24, 32, 48. Control padding-x = 8 (sm) / 12 (md) / 16 (lg); gap icon-label 6-8.
- **Control height:** xs 24, sm 28, md 32 (app default), lg 40, xl 48 (marketing). Pointer targets must be >= 24x24 CSS px (WCAG 2.5.8); touch >= 44 (HIG "at least 44x44 pt") or 48 (M3, 8dp spacing). Extend hit area with pseudo-element, not visual size.
- **Type (UI):** 12/16 caption+badge, 13/20 dense, 14/20 control+body (500 for buttons), 16/24 input on touch (avoids iOS zoom, not verified here), 20/28, 24/32 titles; display uses tracking -0.02em+. Weights 400/500/600 only.
- **Radius:** 4 (inline: badge, checkbox), 6 (sm controls, menu items), 8 (controls), 12 (cards, popovers), 16 (dialogs), 9999 (pill, switch, avatar). Inner radius = outer - padding.
- **Elevation:** rest surfaces = 1px ring (`0 0 0 1px rgb(0 0 0/.08)`, white@12% dark), no shadow. Popover = ring + `0 4px 6px -1px /.1` + `0 2px 4px -2px /.1`. Dialog/palette = ring + `0 8px 16px -4px /.04` + `0 24px 32px -8px /.06` (Geist). Dark mode: lighter surface per elevation (Linear: "Surfaces are defined by elevation"), not bigger shadows.
- **Colour roles (light / dark), contrast computed WCAG:**
  - bg `#fff` / `#0a0a0a`; surface `#fafafa` / `#171717`; text `#171717` 17.9 / `#ededed` 16.9
  - secondary `#525252` 7.8 / `#a1a1a1` 7.7; muted `#737373` 4.7 (4.54 on #fafafa) / `#8a8a8a` 5.7
  - control border `#8a8a8a` 3.45 (or `#737373` 4.7) / `#6b6b6b` 3.7; decorative divider `#e5e5e5` / `#2e2e2e` (1.3 / 1.5, decoration only)
  - accent `#2f4fdd` 6.4 w/ white / `#7b8cff` 6.6 w/ `#0a0a0a`; focus `#005fcc` 6.0 / `#52a8ff` 7.9
  - danger `#c4251b` 5.8 / `#ff6b61` 7.1; success `#1a7f37` 5.1 / `#3fb950` 7.8
  - Placeholder `#a3a3a3` is 2.5:1 on white: fails. Use #737373. Linear's icon grey `#62666d` is 3.45 on #08090a (OK for icons, not text).
  - Geist model to copy: 10 steps, 100-300 component bg (rest/hover/active), 400-600 borders, 700-800 solid, 900 secondary text, 1000 text. Radix: 12 steps, 11 = Lc 60 text, 12 = Lc 90 text on step 2. Stripe: "Any two colors at least five steps apart are sufficient for small text".
- **Focus ring recipe:** `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }` or Geist two-layer `0 0 0 2px bg, 0 0 0 4px focus` (works on any background). Ring >= 3:1 against both the control and page bg. shadcn variant: 3px ring at 50% alpha + border change. Never `outline: none` without replacement. WCAG 2.4.13 (AAA) asks for >= 2px thick perimeter and 3:1 change.
- **State layers (M3):** hover +8%, focus +10%, press +10%, drag +16%, disabled 38% (read). Measured equivalents: Linear white@2-8%, shadcn dark white@7%, Resend 90% fill flip.
- **Motion tokens:** instant 0ms (sidebar rows, lists used constantly); hover/colour 100-150ms ease-out `cubic-bezier(.25,.46,.45,.94)` or `(.4,0,.2,1)`; press 80-100ms `scale(.97)` (Emil Kowalski); tooltip/popover enter 100-150ms from scale .95, transform-origin at trigger; dialog 100-200ms fade + zoom .95 (shadcn); accordion 200ms ease-out; command palette 200-300ms; M3: short1-4 = 50/100/150/200, medium 250-400, standard `cubic-bezier(.2,0,0,1)`, emphasized-decelerate `(.05,.7,.1,1)`, emphasized-accelerate `(.3,0,.8,.15)`. UI animation stays "under 300ms"; skip animation for actions repeated "tens, maybe even hundreds of times a day". Exit faster than enter (~70%). Honour `prefers-reduced-motion` (HIG: "Make motion optional").

## 4. Component spec sheet (24)
Keyboard/ARIA lines are from the APG pages read; sizes and timings not tagged to a source are DERIVED from section 2-3.
Common to all: states rest / hover / focus-visible / active / disabled (+ loading, error, selected where listed). Hover only under `@media (hover:hover)`. Disabled = `aria-disabled` + 38-50% opacity, no pointer events, and a reason (tooltip). Hit area >= 24px (44 on touch).

1. **Button.** Anatomy: [icon] label [kbd]. 28/32/40; px 12/16, r 8. Variants: primary (solid, 1 per view), secondary (ring), ghost, destructive. Hover: bg step or +8% layer; active `scale(.97)` + darker; loading: spinner replaces icon, width locked, stays focusable (Geist), `aria-busy`. Keys: Enter/Space, `role=button` only on non-native. Copy: verb + object ("Deploy project"), no "Click here". Detail: inset 1px top highlight on solid (Raycast), width never jumps on loading.
2. **Icon button.** 28-32 visual, 44 hit area; `aria-label` names action+target (Geist: not the icon); tooltip with shortcut.
3. **Text input.** h32/40, label above (GOV.UK: "label should be visible", no colon), hint one short sentence, no placeholder-as-label. Rest border 3:1; hover border darken; focus ring + border; error: red border + message below with hidden "Error:" prefix, `aria-invalid`, `aria-describedby` hint+error; keep user's value. `inputmode`, `autocomplete`, `spellcheck=false` for emails/ids; avoid `type=number`.
4. **Textarea.** As input; min 3 rows, vertical resize only, char counter at 80% limit (live region polite).
5. **Select / listbox.** Prefer native `<select>` (Baymard: 31% of custom dropdowns "have significant usability issues"; no type-ahead, clipping). Custom only for rich options. Keys: Down/Up, Home/End, type-ahead, Enter, Esc; selection follows focus is optional and risky (APG). Menu flips to fit viewport; selected item has check.
6. **Combobox.** `role=combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant` (focus stays in input), `aria-autocomplete`. Keys: Down opens/moves, Esc closes (then clears), Enter accepts, Alt+Down opens. Empty result row: "No results for 'x'" + action. Debounce 150ms; highlight matched chars.
7. **Checkbox.** 16px, r4, 40px label row hit. `aria-checked=mixed` for partial. Space toggles. Check draws with 120ms stroke; unchecked border 3:1.
8. **Radio group.** `radiogroup`/`radio`; Tab enters on checked item, arrows move+check (wrap), Space checks. Roving tabindex. Prefer segmented control for 2-4 short options.
9. **Switch.** `role=switch` `aria-checked`, Space (Enter optional). Label must not change with state. Use only for instant effect; otherwise checkbox. Thumb `transform .15s`; track colour shift; on-state not colour-only (add icon/text label).
10. **Slider.** `role=slider`, `aria-valuenow/min/max/valuetext`; arrows +-1 step, PgUp/PgDn larger, Home/End. Thumb 16 visual / 44 hit; track 4; value label on drag; focus ring on thumb; thumb scales 1.1 on active.
11. **Tabs.** `tablist/tab/tabpanel`, `aria-selected`, `aria-controls`; Tab enters active tab, Left/Right (Up/Down vertical) move with wrap, Home/End; automatic activation only if no latency. Indicator slides 200ms ease (shared element); inactive text 60% -> 100% hover. Panel `tabindex=0` if no focusable content.
12. **Menu button / dropdown menu.** Button `aria-haspopup=menu`, `aria-expanded`; Enter/Space/Down opens at first item, Up at last; in menu: arrows, Home/End, type-ahead, Esc closes and returns focus, Right/Left for submenus. Items h28-32 r6 px8, separators non-focusable, shortcuts right-aligned muted. Open 100-150ms scale .96 from trigger origin; no exit delay.
13. **Dialog (modal).** `role=dialog` `aria-modal` `aria-labelledby` (title); trap focus; Esc closes; return focus to trigger; initial focus on least destructive action for irreversible steps. r12-16, pad 16-24, overlay black 10-50%; enter 100-200ms fade+zoom .95; scroll lock; mobile = bottom sheet. Copy: title states the action, buttons repeat verb ("Delete project", "Keep").
14. **Popover.** Non-modal dialog if it has focusable content; Esc closes; flip/shift; arrow optional; origin-aware scale.
15. **Tooltip.** `role=tooltip`, `aria-describedby`, never focusable, Esc dismisses; hover delay ~700 then 0 for neighbours within 300ms (Radix defaults); opens on keyboard focus without delay. 12px, h28, r8; text-only, <= 1 line; never holds essential info or links.
16. **Toast.** Region `role=status` (polite) / `alert` for errors; must not take focus; pause on hover/focus; 4-6s plus action ("Undo"); stack max 3; swipe dismiss; APG warns auto-disappearing alerts can fail WCAG time-limit criteria, so persistent errors and an accessible history. Enter 200ms slide+fade, exit 150ms.
17. **Table / data grid.** Semantic `<table>` with `scope`, `aria-sort` on sorted header; use `grid` only when cells are interactive (arrows, Home/End, Ctrl+Home/End, Enter/F2 edit). Row h32-40, header 12-13px 500 muted, numbers right-aligned tabular-nums, hover row bg muted@50%, sticky header with ring, selected row tint + checkbox. Empty/loading/error rows inline.
18. **Card.** r12, ring not shadow, pad 16-24, title 16/500, desc 14 muted. Clickable card = one link covering via ::after, hover lifts border not size. No card-in-card.
19. **Nav bar / sidebar.** `<nav aria-label>`, current item `aria-current=page`. Sidebar 240 wide, items h28 r8 13px, group labels 12px muted, active = bg step (not colour only), hover instant (Linear 0s). Collapsed rail shows tooltips. Linear: "Structure should be felt not seen".
20. **Command palette.** `role=dialog` containing combobox + listbox; Cmd/Ctrl+K, Esc, arrows, Enter; 640 wide r12, input 16px, items h36 r6, group headings 12px; recent first; shows shortcut hints; enter `.2-.3s` (Geist overshoot curve, subtle).
21. **Accordion / disclosure.** Button inside heading, `aria-expanded`, `aria-controls`; Enter/Space; chevron rotates 90-180 over 200ms; height animates 200ms ease-out; panels `region` only if <= ~6.
22. **Badge / chip.** 20-24h, pill or r6, 12/500; tinted bg + step-11 text (Stripe: shift bg and text up one level); status = dot + text, never colour alone. Removable chip: 24px close target, Backspace/Delete removes, announces.
23. **Avatar + skeleton.** Avatar 24/32/40 circle, initials fallback on hashed tint, image fades in 150ms; group overlaps with 2px bg ring. Skeleton matches final layout dimensions, 1.5-2s shimmer or pulse, `prefers-reduced-motion` = static; show only after 300ms delay; no layout shift.
24. **Empty / error / form states.** Empty: title + one-line why + primary action (+ docs link); never use for loading. Error: what happened + how to fix, plain, no "please/sorry/invalid" (GOV.UK), no blame, keep entered data, summary at top of form with links to fields, same text as inline. Success: confirm in place, undo over confirm dialogs.

## 5. Rules for the skill (checkable)
1. Every interactive element has distinct rest, hover, `:focus-visible`, active and disabled styles (grep the CSS).
2. Never `outline:none` without a `:focus-visible` replacement of >= 3:1 against its surroundings.
3. Hover styles wrapped in `@media (hover:hover)`.
4. Control heights come from 24/28/32/36/40/48; hit area >= 24px, >= 44px on `pointer:coarse`.
5. Radii from {4,6,8,12,16,9999}; nested radius <= parent minus padding.
6. Spacing only from the 4px scale; no arbitrary 13/18/22px.
7. Verify every text/bg pair >= 4.5:1 (large text and icons >= 3:1) by computing, not eyeballing.
8. Form field boundary >= 3:1 against its background, or the field is filled with a 3:1 distinct surface.
9. Placeholder never carries the label, hint or example; label always visible.
10. Transitions list explicit properties (never `all` on large surfaces), 100-200ms for hover, <= 300ms for any UI motion, ease-out for entrances.
11. Press feedback on buttons: `:active` scale .97 or darker layer, <= 100ms.
12. Popovers/menus animate from the trigger origin, scale from >= .93, never from 0.
13. High-frequency rows (sidebar, menu items, table rows) have no or 0-80ms hover transition.
14. `prefers-reduced-motion` disables transform animations, keeps opacity/state changes.
15. Dialog: `role=dialog`, `aria-modal`, labelled, focus trapped, Esc closes, focus returns to trigger, initial focus chosen deliberately.
16. Menus/tabs/radios/listboxes use the APG keyboard map; one tab stop per composite (roving tabindex or activedescendant).
17. Tooltip: never focusable, `aria-describedby`, opens on focus, 0 delay after the first, no essential info inside.
18. Toast: no focus steal, `status`/`alert`, pauses on hover/focus, errors persist, includes undo where destructive.
19. Switch label never changes with state; switch used only for immediate effects.
20. Loading buttons stay focusable, lock width, set `aria-busy`; skeletons match final geometry and appear after a delay.
21. Disabled controls explain why (tooltip or helper text); prefer enabled + validation message for forms (GOV.UK: "avoid them if possible").
22. Errors: specific, say how to fix, sit after the label/hint, red + icon + text, `aria-invalid` + `aria-describedby`, user input preserved.
23. Status/colour meaning always paired with text or icon.
24. Use native elements first (`button`, `select`, `dialog`, `details`, `input`); custom widgets only for a stated reason.
25. Tables: real `<table>`, `aria-sort`, right-aligned `tabular-nums` numbers, sticky header, empty/loading/error rows designed.
26. Both light and dark token sets shipped and contrast-checked; dark uses lighter elevation, not heavier shadow.
27. Surfaces separated by ring/1px low-alpha border plus <= 2 soft shadows; no heavy drop shadows or card-in-card.
28. Button labels: verb + object, sentence or title case consistently, no "Submit"/"Click here"; icon-only buttons have `aria-label` naming action and target.
29. Empty states: title, one-line reason, one primary action; never a bare "No data".
30. Every component demo in the kit shows all states side by side so they are screenshot-verifiable.

## 6. Could not verify
Linear sign-up button, toast/menu exit timings, Geist light focus colour (truncated), HN/Reddit threads, "Designing Fluid Interfaces", Notion/Arc/Figma.
