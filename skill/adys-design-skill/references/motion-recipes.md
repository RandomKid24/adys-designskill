# Motion recipes (what makes award sites feel handcrafted)

Static CSS reading cannot see what winners do. Their craft is **choreography over time**: text that rises word by word out of masks, images that open and settle, a hero that keeps breathing, scroll that is smoothed and drives a timeline, a loader that hands off to the first frame. This layer gives every page the same toolbox. Run `examples/motion-lab.html` to see every recipe.

## Stack (pinned CDN, load before `motion.js`)
```html
<link rel="stylesheet" href="templates/motion.css">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="templates/motion.js"></script><script src="templates/shaders.js"></script>
<script>Motion.init()</script>  <!-- no loader by default; Motion.init({loader:true}) only if the concept needs one -->
```
Offline or CDN blocked: `Motion.ok` is false, every hidden state is released, the page shows its final state. Reduced motion does the same.

## Recipes
| Recipe | Markup | Behaviour (defaults) | World it suits |
|---|---|---|---|
| Char/word reveal | `data-split="chars\|words"` `data-on="load"` | each glyph in its own overflow mask, rises 118% to 0, `expo.out` 1.15 s, 22 ms (chars) / 45 ms (words) stagger | headlines, hero |
| Line reveal | `data-split="lines"` | words grouped by measured line, each line 110 ms after the last, 1.25 s; re-splits on width change | paragraphs, intros |
| Rise | `data-in` (+ `data-stagger` on a parent) | y 44 to 0 with opacity, 1.2 s `expo.out`, 90 ms stagger | small items, lists |
| Mask reveal | `data-mask="up\|down\|left\|right"` | clip-path inset opens 1.5 s `power4.inOut` while the media inside settles from scale 1.25 over 1.9 s | images, plates, illustrations |
| Parallax | `data-speed=".85"` | first child scrubbed against scroll at that ratio of page speed, scaled to hide edges | image frames |
| Count up | `data-count="1284309" data-pre="$" data-dec="2"` | 2.2 s `expo.out`, tabular numerals | stats, ledgers |
| Marquee | `data-marquee data-speed="70"` | seamless; scroll velocity adds speed and skews up to 8 degrees | slogans, flavour lists |
| Pinned scene | `Motion.scene(el,{length:'260%',onProgress},build)` | pins, scrubs a 0..1 timeline (scrub .6) | process, product reveals, drawing a route |
| Horizontal travel | `Motion.hscroll(section,track)` | pins and translates the track by its overflow | galleries, flavours, case studies |
| Loader | `data-loader` + `Motion.loader()` | OPT-IN, not the default. No fake wait: ends as soon as fonts and load are ready, hard cap 1.2 s, Skip button + Esc built in, curtain wipe 0.7 s. Use only when the concept needs a reveal (a studio showpiece), never to hide slow loading | intros |
| Shader canvas | `<canvas class="gl">` + `Motion.shader(c, Motion.shaders.contour, {colors, uniforms:{uZoom:1,uPos:[0,0]}})`; later `shader.set('uZoom',2)` (floats, vec2, vec3) | full-screen triangle, hairline antialiasing via derivatives, pauses off-screen, still frame when reduced | signature object |

## Shader library (`templates/shaders.js`)
- `contour`: drifting terrain as isolines, every 5th an index line, one accent. Maps, surveys, outdoors.
- `guilloche`: interfering engraved rosettes in two inks. Finance, legal, certificates.
- `halftone`: print dots sized by a drifting field. Packaging, posters, zines.
Rules: no glow, no neon, no gradient orbs. One material, flat palette, hairline detail, slow (a full change takes 30 s or more). Re-skin the structure AND the palette for the brand; never ship one as a generic effect. A new shader must belong to the brand's world (write it, do not pick the nearest).

## How the numbers were obtained (honest status)
- The defaults are standard GSAP practice (expo/power4 eases, ~1.1 s rises, ~20-45 ms stagger), chosen to match the easings already measured on Huxley Saga (`cubic-bezier(.23,1,.32,1)`, `(.86,0,.07,1)`).
- `templates/probe-motion.mjs` is the instrument for measuring a reference site. It was validated on `motion-lab.html`: real stagger 22 ms, probe read 21 ms; durations are reported to 98% of travel and the ease is an approximate best fit.
- Probing a real site needs its selectors (find them with `teardown.js`). Most sites use a different split structure. Measure the 2-3 references you chose at Gate 1, write the numbers in the teardown row, and change the recipe defaults for that project if they differ. Do not claim a measurement you did not run.

## Rules of use
1. Without a loader the hero text still waits only for fonts (`data-on="load"` waits on `Motion.ready`), so it never flashes a fallback font. With a loader it starts under the curtain edge.
2. Every section gets a motion beat. Text on a flat colour is unfinished.
3. Never animate what the user must read faster than they can read it: 1.2 s per reveal max, nothing re-triggers on scroll back.
4. Reveals fire once (`once:true`). Scrubbed things (parallax, scenes, marquee) respond to scroll both ways.
5. Check frames, not stills: `node templates/capture.mjs <url> <outDir>`.

## Known limits
- `Motion.scene` and `Motion.hscroll` return `null` when motion is reduced or GSAP is missing: guard the return value and show the final state yourself.
- `Motion.shader(...).stop()` cannot be restarted; create a new one.
- Software GL (headless capture) is far slower than a real GPU. Heavy pages can time out screenshots in `capture.mjs`; judge shader cost on real hardware before shipping.
- Several full-screen shaders at once are expensive: keep one active at a time (the helper already pauses off-screen canvases) and lower `scale`/`dpr`.
