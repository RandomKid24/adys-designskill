# Phases 2, 3, 4: brand, concept, storyboard
Part of Ady's Design Skill. Read when you reach Phase 2-4. Router and rules: `../SKILL.md`.

## Phase 2: Read the brand (evidence, not guesses)
Priority: a design-system doc the user gave, then the live site.
- Tokens: `getComputedStyle` of `body`, `h1`, the primary button. Note radius, flat vs gradient, accents, alignment, motion rules.
- Colour and type: read `../references/colour-type.md`. Build the palette with `templates/palette.mjs` (tinted neutrals, accent budget, checked pairs) and choose a variable-font pair with real width/weight contrast. Show the token table at Gate 2.
- Logo: header `<img>/<svg>`, hotlink the brand's own URL, recolour via CSS on dark surfaces.
- Facts: only from the brief/doc. Never invent clients, numbers, reviews or claims. List the exact facts the page may state.
- If the brief and the brand disagree, ask.
**Gate 2:** token table, brand rules, facts list confirmed.

## Phase 3: Concept and visual language (PROPOSE OPTIONS)
**Concept = one sentence** `[AW 4]`: "[Brand truth], shown as [one object or action], so the visitor feels [x] and does [action]." **Rival-swap test:** put a competitor's name in; if it still works, reject it. Derive it from the strategy brief, the brand's before/after, its name or its core verb; choose a transformation (scattered → ordered, noise → signal, many → one, rough → refined).
- **Spine:** one object that appears in at least 3 scenes `[AW 5]`; visual consistency beats individual flashy moments.
- **Signature object (Mode P):** one living hero object from the brand's world that keeps moving when idle (shader terrain, engraving that breathes, halftone field, drawn machine). A static hero is a defect.
- **Arc** `[AW 6]`: opening (hook in 3 s, one gesture) / tension (the problem made felt) / proof (real evidence) / action (one CTA, repeated). Write the headline for each beat now.
- **Visual language:** how every small thing looks (labels, chips, axis marks, corners, buttons, counters), all from the brand's world.
- **Propose at least 3 directions** and say why the recommended one wins `[CV 22]`: idea in one sentence, what transforms, visual-language details, signature object, reference it borrows craft from, motion dial, main risk. The user chooses.
- **Banned (AI tells, ranked by how many sources name them, `[CV a]`):** purple/indigo gradients; icon-topped 3-card feature grids; default Inter/one safe sans; rounded cards and pills on everything; Tailwind/shadcn default tokens; centred hero with eyebrow badge; glass, glow, coloured shadows; everything fading in on scroll; buzzword copy and fake reviews; stat banners, numbered 1-2-3 steps, coloured left borders, emoji, serif-italic accent word. Also particle networks on black, gradient orbs, "Welcome to the future", stock 3D blobs, cursor bubbles/tilt/magnets/followers (unless a teardown row proves the behaviour).
**Gate 3:** the user picks a direction (or merges two).

## Phase 4: Storyboard (APPROVE BEFORE BUILDING)
Write: the arc with each beat's headline, the exact **copy** (written before motion, at least one line only this brand could say, real proof only), then per section the **motion beat** (enter, idle, scroll-linked, exit) and surface colour. Include: the CTA appears at least 3 times; **no loader by default** (content first); add one only if the concept needs a reveal, never to mask slow loading, never a fake counter, cap 1.2 s, Skip + Esc `[AW 10,11]`; sound off by default with a visible mute; consent UI limited to the bottom strip of the first view; redirect behaviour if any; reduced-motion version; the **390px layout designed**, not shrunk; the motion dial and weight budget. Mode U: the component list with every state to be shown.
Before the gate, read `references/ui-rules.md` sections 1, 3, 4 and 8 and write, per screen: the primary task, the states it needs (empty, loading, error, long content), the form fields with their types, and the button labels. These belong in the storyboard, not in the build.
**Gate 4:** the user approves storyboard and copy. Nothing is built until now.
