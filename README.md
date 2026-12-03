# Ady's Design Skill

A skill for AI coding agents that builds **award-level animated brand pages** (intros, splash pages, landing pages, hand-off pages) for any brand. It is inspired by Awwwards winners but built from the client's own colours, type and story, so the result does not look AI-made.

It is **gated and interactive**. It asks what you are making, researches and rates real reference sites, proposes concepts, gets a storyboard approved, then builds and verifies. It never skips ahead.

## Install

```bash
npx github:RandomKid24/adys-designskill
```

This copies the skill into every agent it finds on your machine:

| Agent | Folder |
|---|---|
| Claude Code | `~/.claude/skills/adys-design-skill` |
| Codex CLI | `~/.codex/skills/adys-design-skill` |
| Gemini CLI | `~/.gemini/skills/adys-design-skill` |
| GitHub Copilot | `~/.copilot/skills/adys-design-skill` |
| Cursor | `~/.cursor/skills/adys-design-skill` |
| OpenCode | `~/.config/opencode/skills/adys-design-skill` |
| Shared agents | `~/.agents/skills/adys-design-skill` |

Options:

```bash
npx github:RandomKid24/adys-designskill list              # show which agents were found
npx github:RandomKid24/adys-designskill --all             # install for every agent, found or not
npx github:RandomKid24/adys-designskill --agent claude    # one agent only
npx github:RandomKid24/adys-designskill --project         # into ./ for this project only
npx github:RandomKid24/adys-designskill uninstall
```

Needs Node 16+. It is not on the npm registry yet, so use the `github:` form above. Agents that do not read these skill folders (or read a different folder) are not covered; copy `skill/adys-design-skill` by hand.

## Use it

Restart your agent, then say:

> **use adys design skill to create** an intro page for my bakery that redirects to mysite.com

Other ways to say it: "use adys design skill for my landing page", "make this site Awwwards-style with adys design skill".

## What it does

| Phase | What happens | Gate |
|---|---|---|
| 0 Understand | Works out what you are making, asks with real choices, repeats the brief back | you confirm the brief |
| 1 Research and rate | Opens at least 6 real sites from 3+ sources, rates each out of 40 ([rubric](skill/adys-design-skill/references/site-rating-rubric.md)) with relevance and confidence, recommends 2-3 references | you pick references |
| 2 Read the brand | Colours, type, logo and allowed facts from your design doc or live site | you confirm tokens and facts |
| 3 Concept | 2-3 concepts and a visual language, built from your brand's own story | you choose one |
| 4 Storyboard | Timeline and exact copy | you approve before any code |
| 5 Build | One `index.html` from [`templates/starter.html`](skill/adys-design-skill/templates/starter.html) | built, not yet claimed working |
| 6 Verify | Frozen scenes, paused mid-motion frames, desktop check, then the page is rated against the references | you see the rating and the gaps |
| 7 Deliver | Show it, take feedback, route it back to the right phase | |

## Samples

Made from the same starter by changing only the colours and a `CONFIG` block. Tallow & Rye and Northline Freight are **fictional demo brands**. The BeForth page is a real worked example with a custom concept.

| Sample | Scene 2 | Scene 3 |
|---|---|---|
| [Tallow & Rye](samples/tallow-and-rye.html) (bakery, warm) | ![](docs/tallow-2.png) | ![](docs/tallow-3.png) |
| [Northline Freight](samples/northline-freight.html) (logistics, teal) | ![](docs/northline-2.png) | |
| [BeForth](samples/beforth.html) (real brand, custom concept) | ![](docs/scene-2-forth.png) | ![](docs/scene-3-system.png) |

Open any file in a browser. Add `#s=1`, `#s=2` or `#s=3` to freeze a scene.

Screenshots were taken in a narrow (about 440 px) pane. Not yet verified: real-time playback feel, cursor effects on a physical device, desktop width for the two fictional samples, and the redirect end to end (the samples have it switched off).

## Use the starter without an agent

Copy `skill/adys-design-skill/templates/starter.html`, edit the colour tokens in `:root` and the `CONFIG` block (name, logo, copy, headline, button, optional redirect), open it. `redirect.url: null` means no redirect.

## Repo layout

```
bin/cli.js                         the npx installer
skill/adys-design-skill/SKILL.md   the gated process
  references/                      rating rubric, measured Awwwards patterns
  templates/starter.html           configurable starter
  examples/beforth.html            worked example
samples/                           three finished pages
```

## Licence

MIT
