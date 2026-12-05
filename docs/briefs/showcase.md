# Strategy brief: Ady's Design Skill showcase (index.html) — v3 rebuild
MODE: P, product showcase / install page. Decided on autopilot (user: "use adys design skill, make this freaking best"; user also said the old page just reused the demos' look and had far too much text).
ONE-SENTENCE GOAL: A developer deciding whether to give their coding agent this skill installs it because they SEE it catch the exact tells that make AI pages look AI-made, with real check names, not claims.
1 SHOWPIECE TESTS: product invisible (a process)? yes. Argument felt (it proves work)? yes. Site proves the claim? yes: the page runs the audit on a fake generic page in front of you. Dial 3.
2 AUDIENCE: developers and designers using coding agents (Claude Code, Codex, Cursor). Arrive from GitHub / a link, laptop mostly, 20-40 s. Sceptical: have seen "AI design" claims. Want: proof, then the command.
3 ONE ACTION: copy the install command (npx github:RandomKid24/adys-designskill).
4 STORY (only true things): the audit really has 11 AI-tell checks (src-purple, src-glass, src-glow, src-tailwind, src-leftborder, tell-fonts, tell-copy, tell-emoji, tell-eyebrow, tell-3cards, tell-centred-hero); 3+ blocks delivery; 8 gates; four demos all 0 hard fails 0/11; Mode U-edit measured 5 control heights to 1.
5 SITE TYPE: short single page, scroll story with ONE pinned scene. No smooth-scroll library (native scroll), no shader, no kit reuse (user complaint: index looked like the demos).
6 BUDGET: < 150 KB own code, no JS library, 2 font families, 390 px designed, reduced motion = final state, visible text <= ~600 words.
7 COPY RULE: sentences short; detail stays in README. No paragraphs over 2 lines.

REFERENCES (dev-tool industry, opened and scrolled 4 positions + 390 px, 5 Dec 2026; est. /40, craft not copied):
Warp 34 (labelled "fig." frames, mono, hairline, live data figure) · Resend 34 (one object, big type) · Linear 33 (product UI as hero, restraint) · Zed 33 (serif over sans, real artefacts, text links) · Raycast 32 · Claude Code page 29 (cookie banner covers 1/4 of first view) · Vercel 28 (almost empty) · Cursor: UNRATEABLE (page returned an error state when automated).
All 7 rated are from the audience's own industry. Picked: Warp (figure frame + mono caption), Linear (product artefact IS the hero, small controls), Zed (type contrast, plain links).
TEARDOWN (computed with teardown.js by text): Warp figure.w-fig: 1px border rgba(ink,.12), radius 0, bg #F6F5FB, caption bar with mono "[ fig. 1 — the factory ]", controls get border-color on hover/aria-pressed, focus 2px accent outline offset 1px, transition bg/border .2s. Warp panels: mono (Azeret Semi Mono), 1px border .18, radius 0. Linear primary button: 32px high, padding 0 12px, radius 9999, 13px/510, .16s cubic-bezier(.25,.46,.45,.94), hover bg + brightness 1.3 in .1s. Zed: plain underlined text links, no buttons (not copied).

CONCEPT (one sentence): "The skill makes the agent prove its work, shown as an audit that strips a generic AI page of its 11 tells one by one until a designed page is left, so the developer feels this will not embarrass them and installs it."
RIVAL SWAP: another design skill cannot show these check ids and verdicts; passes.
SPINE: the specimen (a deliberately generic AI landing page, labelled as a specimen) + the red-pen tags with real audit ids.
LOOK: proof paper #F5F5F2, ink #101114, fail red #E4322B, pass green #12805C, mono (Geist Mono) captions in "[ fig. n ]" frames, Familjen Grotesk display. Distinct from demos (no contours, no guilloche, no halftone, no pills, no Lenis).
STORYBOARD: 1 hero (headline "AI pages fail the same 11 checks.", one line, install command, figure frame idle with tags ticking) · 2 pinned scene scrubbed by scroll: scan line, tags land with ids and counter 0→11, stamp BLOCKED, tells strike out, specimen wipes to the designed version, counter 11→0, stamp PASS · 3 eight gates as a checklist that ticks · 4 proof: four demo posters with their audit line · 5 Mode U-edit before/after compare (real fixture screenshots, 5→1 heights) · 6 install. Reduced motion: scene shows the end state with before and after side by side.
