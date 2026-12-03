# Awwwards pattern library (observed, not guessed)

Sites opened and scrolled in the terminal browser, Dec 2026: Cyera AI Guardian, Polpharma Biologics, Santal, Huxley Saga, Bulletproof, Auge Experience. Tech detected with `eval` on the live page.

## Tech facts (4 sites probed)
| Site | Smooth scroll (Lenis) | Canvas/WebGL | Sticky sections | Page height | Display type |
|---|---|---|---|---|---|
| Santal | yes | 4 canvases | 19 | ~39 screens | Helvetica, huge, clean |
| Huxley Saga | yes | 1 | 2 | ~17 screens | custom light architect face |
| Bulletproof | yes | 0 (video + DOM) | 2 | ~6 screens | grotesk, uppercase |
| Auge | no | 1 (whole page is a canvas, no scroll) | 0 | 1 screen | PP Neue Montreal |
No GSAP/ScrollTrigger global was exposed on any (bundled), so do not assume the library; the *behaviours* matter.

Detect on any site: `eval "JSON.stringify({lenis:!!window.lenis||!!window.Lenis||!!document.querySelector('.lenis'),canvas:document.querySelectorAll('canvas').length,sticky:[...document.querySelectorAll('*')].filter(e=>getComputedStyle(e).position==='sticky').length,h:document.documentElement.scrollHeight/innerHeight})"`

## Behaviours worth borrowing (craft, not looks)
1. **One hero object / one idea per screen.** Cyera: a single character-object that changes between moments. Polpharma: one huge sphere/arc. Santal: one texture. Never three competing effects.
2. **Pinned scenes (`position:sticky`) with scroll-linked progress.** The page height is long, content is pinned, a 0..1 progress value drives the object. Santal uses ~19 pinned blocks. This is the "scroll Awwwards" feeling.
3. **Smooth/inertial scroll** (Lenis-style, ~0.08–0.12 lerp) so scroll feels weighted; pair with eased transforms, never linear.
4. **Scale contrast in type.** Giant display words (60–100% of viewport width) next to tiny 12–14px UI labels. Huge letters sometimes knock out to an image (Bulletproof: letters over a photo with blend/clip).
5. **Background colour/mode changes between moments** (Polpharma dark teal → pale; Santal "invert color" toggle). The surface change signals a new chapter.
6. **Masked text reveals** (line/letter rise from an `overflow:hidden` wrapper), staggered 60–120ms.
7. **Tactile UI chrome**: small pill/outline nav buttons, big "Begin"/CTA button with an arrow tile (Cyera), round menu button. Chunky, obviously clickable.
8. **Full-bleed media** (video/texture) under minimal type; chrome stays tiny so the media is the hero.
9. **A canvas can be the whole page** (Auge, no scroll at all): good for intros and microsites; fall back to a static frame when `prefers-reduced-motion` or WebGL fails.
10. **Cookie/consent UI is part of the design** (still bold, flat, same grid). Do not leave a default grey banner.

## What they all avoid (the "AI look")
Particle networks on black; purple/blue gradient orbs with glow; glassmorphism cards; centered gradient-text headlines; three identical feature cards; emoji; stock 3D blobs. Winners use ONE material, one palette, real type, real media.

## Applying this to a brand that has a design system
Read the brand's design doc and its motion rules FIRST. They override everything in this library. Then pick a mode:
- **Mode A: separate surface** (intro, splash, campaign microsite, hand-off page). The user asked for expressive motion. Full choreography, pinned scenes, parallax and smooth scroll are allowed, but colours, type, shapes and tone still come from the brand's tokens.
- **Mode B: the brand's main site.** Stay inside the design system. Usually safe to borrow: scale-contrast type, a masked reveal on page navigation, tactile buttons in the brand's shape, a surface change between two brand colours, drawn-in illustration. Usually NOT borrowable without the owner changing the design system: pinned scroll scenes, smooth-scroll libraries, parallax, marquees. Ask before proposing them.

Example of reading the rules (not a template): one business-software brand's doc said "one orchestrated moment per navigation, nothing else moves", banned shadows/glows/gradients/grain, required square corners, one accent and left-aligned headings. So its intro page (Mode A) used flat colour, square shapes and a single accent, while its main site (Mode B) was left alone. See `examples/beforth.html`.

## Reusable scroll recipe (Mode A only)
```html
<section class="pin" style="height:300vh"><div class="sticky" style="position:sticky;top:0;height:100vh">…object…</div></section>
```
```js
// progress 0..1 for the pinned section, smoothed
const s=document.querySelector('.pin'); let p=0,t=0;
addEventListener('scroll',()=>{const r=s.getBoundingClientRect();t=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))},{passive:true});
(function f(){p+=(t-p)*.1;document.documentElement.style.setProperty('--p',p.toFixed(4));requestAnimationFrame(f)})();
```
Drive everything from `--p` in CSS (`calc(var(--p)*…)`, `clip-path`, `scale`). Lenis can be added later; the recipe already feels smooth via the lerp. Reduced motion: set `--p` from scroll without the lerp, drop parallax.

## Deep study: Huxley Saga (stepped through 8 scroll positions + DOM probe)
Structure (measured): hero is `position:sticky;top:0` inside a ~10,650px parent, so the hero stays pinned and every later section (`s-small-header`, `s-featured` with its own sticky progress bar, `s-parallax`, `s-character`, `s-testimonial`, `u-block-list`) scrolls OVER it like a curtain. Sections separated by fixed `u-spacer` blocks (64/96px). Easings found in CSS: `cubic-bezier(.23,1,.32,1)` (easeOutQuint) for entrances, `cubic-bezier(.86,0,.07,1)` (easeInOutQuint) for big moves, `cubic-bezier(.785,.135,.15,.86)` (easeInOutCirc), and `steps(2/3)` for a stepped, glitchy hover. Adopt the two quints as defaults.

**The real lesson: one consistent visual language, invented from the subject.** Huxley (sci-fi) uses monospace caps everywhere, 1px hairlines, tiny crosshair/registration ticks at screen corners and section edges, `[ BRACKET ]` buttons, white label chips with black text, film grain, a gigantic wordmark. Nothing is a stock component; every element belongs to the same HUD world. It is NOT effects that make it look expensive, it is that every detail speaks one language.
- Method: ask "what is this brand's *world*?" and re-skin every small thing in it (labels, buttons, dividers, counters, cursor, corners).
- Worked example: a business-software brand's world was the spreadsheet, so the details became column letters A-H and row numbers 1-5 around a grid, cell squares, corner ticks, a scene chip ("02 FORTH"), tabular numerals and square buttons. Other worlds: a map/atlas brand (coordinates, contour lines, compass ticks); a pharma brand (lab labels, molecule diagrams, batch codes); a restaurant (menu typography, price leaders, plate rings); a bank (ledger rules, serial numbers, watermark guilloche done flat).
- A rising trend line through uneven bars looks like a zigzag. Use ONE smooth S-curve (cubic bezier) with a square end marker, never a polyline through raw data points.
