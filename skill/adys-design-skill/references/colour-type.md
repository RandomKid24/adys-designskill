# Colour and type (Phase 2-3 craft, read before choosing tokens)
Part of Ady's Design Skill. Flat red/yellow/green on white, or one safe sans at one weight, reads as a template even when everything else is right. Decide colour and type as a system, then prove it.

## Colour: build it, do not pick it
1. **Roles, not swatches.** Write the role list first: `paper`, `paper-2` (second surface), `line`, `ink`, `mute`, `accent`, `accent-soft`, `dk` (dark chapter), `dk-2`, `dk-mute`, `dk-accent`. Pages with more than one accent need a *meaning* for each (e.g. red = fails, green = passes); otherwise one accent.
2. **Tinted neutrals.** Paper and ink share a hue with the brand (chroma 0.005-0.012 in OKLCH). Pure `#fff`/`#000` and grey `#f5f5f5` look unowned. The dark chapter may sit on a *different* hue from paper (warm paper, cool dark) for tension.
3. **Accent budget.** Accent covers at most about 10% of any screen except one full chapter where it may take the whole surface. Three tones of the accent (soft, base, dark-surface variant) beat three different hues.
4. **Generate, then check:** `node templates/palette.mjs --hue <0-360> --mood calm|loud|technical [--dark-hue <h>]` prints variables and WCAG pairs (ink/paper 7:1, mute 4.5:1, accent text 4.5:1, dark-mode pairs). Hand-tune the accent hue and lightness, rerun until all pairs pass. Light accents on dark need their own `dk-accent`; never reuse the paper accent.
5. **Surface rhythm.** At least three surfaces over the page (paper, paper-2 or dark, accent) so chapters feel different; change surface only at section boundaries.
6. **Brand wins.** If the brand has tokens, derive tints from them with the same tool, do not invent.

## Type: one voice with real contrast
1. **Two families at most** (display+text can be one variable family; mono is the second). Budget: 2 font requests.
2. **Prefer variable fonts with axes** (width, optical size, weight) so one request gives a loud display and a quiet text: `Archivo` (wdth 62-125), `Bricolage Grotesque` (opsz, wdth), `Fraunces` (opsz, SOFT), `Anybody`, `Big Shoulders Display`, `Unbounded`, `Schibsted Grotesk`, `Hanken Grotesk`, `Newsreader`, `Geist Mono`, `JetBrains Mono`, `Martian Mono`. Check `font-variation-settings` and `font-stretch` actually apply.
3. **Pair by contrast of role, not of look:** display (width or weight extreme) + calm text (default width, 400-500) + mono for data and labels. Never two display faces.
4. **Scale.** Fluid with `clamp()`, display 8-14vw for a poster moment, h2 5-7vw, body 17-19px. Ratio between neighbouring steps at least 1.5 for display. Display tracking -0.02 to -0.05em, line-height 0.85-0.95; body 1.5-1.6; mono labels 0.04em uppercase only on tiny labels.
5. **Measure.** Body 45-75 characters per line, `text-wrap:balance` on headings, `pretty` on paragraphs.
6. **Banned as the only voice:** Inter, Roboto, Arial, system-ui default, Space Grotesk (the "AI" font). Serif-italic accent word. All-caps everywhere.
7. **Verify rendered:** screenshot the first view at 1440 and 390 and look at headline weight/width and the second line; check `document.fonts` loaded both, `font-display:swap`, preload the display file.

## Gate rule
Phase 2-3 output includes a token table (from `palette.mjs`) and the type pair with its axes, each with the reason. Phase 6 `audit.mjs` checks contrast and font count; look at the shots for the rest.
