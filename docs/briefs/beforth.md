# Strategy brief: BeForth redirect intro (REAL brand, beforth.in) — REVISED
PROJECT: BeForth, custom ERP, CRM, HRMS, web and mobile software, Nashik, India. MODE: P, intro / redirect page. This is NOT the main site. It lives on BeForth's other domain and only hands the visitor off to https://beforth.in.
REVISION NOTE: first brief assumed a full landing page with an estimate CTA. User corrected: the other domain only redirects to beforth.in. Estimate conversion, proof sections, method, client list move to beforth.in and are out of scope here.

ONE-SENTENCE GOAL: A visitor who lands on BeForth's other domain understands in one short beat what BeForth does and arrives on beforth.in, instead of bouncing, because the hand-off feels intentional and on-brand.

1 SHOWPIECE TESTS: cannot be photographed (software is invisible)? yes. Argument felt in seconds ("your process stays, the software adapts")? yes. Short enough to justify motion? yes, a 3-4 s beat. Dial 3.
2 AUDIENCE: anyone who types or follows the other domain (customers, referrals, business cards, WhatsApp links). Arrive on laptop or phone, give it a few seconds. Intent: reach BeForth. Feeling wanted: "this is the right company, take me there".
3 ONE ACTION: Enter beforth.in. Auto-redirect after the beat, with a visible "Enter beforth.in" link that works immediately (also the no-JS path via meta refresh / plain anchor).
4 STORY (only from beforth.in): "Custom software built around how your company works." Cells (spreadsheet) become one system.
5 SITE TYPE: single-screen intro / redirect. No scroll sections.
6 MOTION DIAL: 3. One living object, one handoff.
7 BUDGETS: first load under 600 KB; this intro IS the only loading moment, so the loader rule applies: total beat max 1.2 s of blocking, then redirect may follow once the cell animation resolves (target 3 s total, Skip link and Esc go instantly, reduced motion = static final frame + immediate link, redirect after 1 s). No scroll hijack. At most one canvas, or SVG/CSS only. 390px designed. Redirect must not trap the back button: use location.replace. Fallback `<noscript><meta refresh>` and visible anchor. tel/mailto not needed.
8 FIRST-SCREEN TEST: "BeForth, custom software built around your process" + "Enter beforth.in".

BRAND (live site CSS): ink #231F20, paper #F2F7F9, bone #D6E7F1, signal #1C75BC, signal-deep #165B93, wave #75BAE6, ash #5F6571; Plus Jakarta Sans + JetBrains Mono.

CONCEPT (one sentence): loose spreadsheet cells drift, snap into one tidy system, and that system opens into beforth.in, so the visitor feels "mess becomes order" and is handed to the real site.
RIVAL SWAP: another ERP vendor's domain cannot truthfully reuse the cell-to-system beat with BeForth's own words; passes.
SPINE: the cell. Scattered, then aligned grid, then one module that expands into the destination.
ARC: opening (scattered cells, wordmark), turn (cells align into a system, line "Built around your process."), action (hand-off, "Entering beforth.in"). 

FACTS THE PAGE MAY STATE: BeForth; Nashik, India; custom ERP, CRM, software, web and mobile; "Custom software built around your process"; beforth.in. Nothing else (no clients, no numbers).
BANNED: cursor effects, tilt, magnets, glow, glass, purple gradients, icon card grids, eyebrow pill over centred h1, stock photos, emoji, fake stats, fake progress bar that lies about loading.
OPEN QUESTION for user: the other domain's name (for the page title only), and whether redirect should be automatic or click-to-enter.

---
# PHASES 1-4 (decided, user said "do what you think best")
REFERENCES (BeForth's own space, 8 rated: Ramp 35, Rippling 34, Zapier 34, Retool 32, Razorpay 31, thoughtbot 30, Vyapar 27, Airtable 27; design-studio set Lusion 35, Raycast 34, basement 34, Darkroom 33, Resend 33 used for craft only). Picked: Ramp (paper becomes a record), Rippling (one record updates everything), Zapier (process as labelled square-node chain, one accent). Craft from Lusion: framed stage, registration marks, tiny mono labels.
TEARDOWN: Zapier node 160x34, padding 6/8, 1px border, radius 0, 14px/400/-0.14px; connectors 1px with arrowheads inside a dashed frame. Ramp button 34px tall, radius 6, 0.3s colour transitions. Rippling record card NOT torn down (element not found) so not copied.
CONCEPT (shipped): the user preferred the original cell-field idea over the paper-register idea, so it was rebuilt on a canvas spring engine. A mess of sheets, sticky notes and chat bubbles (BEFORE) resolves into BEFORTH, which sorts into six labelled module columns (Sales, Inventory, Service, People, Finance, Reports); a trend line lights the columns, an end marker opens a blue wipe and the page hands off with location.replace to https://www.beforth.in/.
TIMING (shipped): scenes at 0 / 2.4 s / 4.6 s, countdown from 6.9 s, auto-redirect about 10 s. Skip, Stay here, Esc, noscript meta refresh, destination cue ("Taking you to beforth.in in Ns"). Reduced motion: final frame, redirect about 1 s. `#s=1|2|3` freezes a scene for review.
VERIFIED: headless Chrome, `audit.mjs --type redirect`: 0 hard fails, 0 AI-tells; contrast >= 4.86:1; 60 fps frame pacing. NOT VERIFIED: Safari, Firefox, real GPU, phone.
NOTE: the earlier "target 3 s" in this brief was superseded; the ~10 s beat is the shipped, user-approved length.
