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

## Round 2 study: Casa Momo, Delta Cafés, Kiss Branding (opened, scrolled, probed)
Probe results: Casa Momo = Lenis, 1 video, 28 images, 41 SVG, mix-blend, 16 elements moving at ~.82 of scroll speed (image parallax). Delta = Lenis, 5 canvases, 4 videos, 154 images, 126 SVG, fonts delta-season + trade-gothic. Kiss = Lenis, 1 canvas, 7 videos, 0 images, page height 1 screen (scroll-jacked, clip-path on 66 elements).

### Assets (what they actually use)
- **Real photography or video is the hero** on Casa Momo and Delta. A page for a physical product, place or food without real imagery will look thin. Ask the user for assets in Phase 0; if none exist, draw flat SVG illustrations (see `templates/` and the samples) and say so.
- Photos are treated as **objects**, not wallpaper: Delta scatters archive photos as polaroid cards on a curved orbit; Casa Momo stacks full-width frames with a title row and spec chips underneath.
- Sections often **swap the surface** (dark brown to cream) with a **grain overlay** on the light one.
- **Line illustration** (beans, cups, leaves) sits between photos to carry the brand.

### Parallax (measured)
- Image frames use `overflow:hidden` with the image scaled ~1.15 and moved at a different speed from the page (about .82). Implemented in `templates/kit.js` (`data-par`).
- Smooth inertial scroll (Lenis) was on all three. Pinned/scroll-jacked scenes on Kiss.

### Micro-interactions
- **Split pill button**: a text pill plus a separate round arrow tile; the tile scales and the arrow rotates on hover.
- **Spec chips** (icon + value, pill shape, translucent) as small labelled facts.
- **Floating blurred pill nav** (language + menu) instead of a bar.
- **Wordmark that shrinks into the fixed logo** after the hero.
- Cursor label bubbles, magnetic buttons, card tilt: seen on some winners but NOT in the kit. Removed because they were built from a screenshot, not a teardown. Add one back only with a teardown row of the exact component.

### Colour placement
- Casa Momo: near-black olive (#0E1201) base, cream type and chips, photos carry all the colour.
- Delta: deep brown base, peach cream pills, a single red (the brand logo) as the only saturated colour.
- Rule: one dark base, one warm cream, one accent; let imagery supply the rest.

### Mistakes seen on winners (do not copy)
Default cookie banner over the first screen (Delta); fixed logo colliding with body text (Delta); translucent glass button with low contrast over bright photos (Casa Momo); blank first screen for several seconds (Kiss).

## Teardown findings (measured with templates/teardown.js, not guessed)
**Delta Cafés primary button** (`a.cta`, a Vue/Nuxt component): `display:inline-flex; height:52px; gap:0`. Layers: `.bg.full` (pill background, `border-radius:60px`, `width:calc(100% - 62px)`, transitions `width, scale` in .325s at `cubic-bezier(.86,0,.07,1)`), `.icon-wrapper` (round tile, `order:2`, `border-radius:48px`, `overflow:hidden`, margin and radius transition in .45s) holding TWO arrow icons (a visible one and a "ghost" one parked at `right:calc(100% + 12px)`), and `.label-outer` (grid-template-columns transition). `::before` extends the hit area by 20px on every side. Whole button: `transition: scale .25s cubic-bezier(.55,.085,.68,.53)` (press feedback). Hover-label variant: bg `scale:.99; width:100%`, label container `scale:.95; opacity:0`, icon wrapper `left:0`. Lesson: the hover is a sequence of small coordinated moves on separate layers, not one transform.
**Casa Momo chip** (Framer): wrapper `display:flex; padding:4px 12px; border-radius:64px; height:28px; background: rgba(255,240,202,.07)` (a 7% tint of the cream text colour), text 13px, colour `rgb(255,240,202)`, no blur. Lesson: chips are a faint tint, not a grey blur.
**Casa Momo Menu button**: the word is split into one `span` per letter, two stacked copies ("Menu" and "Close", the second `position:absolute`) inside an `overflow:hidden` wrapper; letters translate with a stagger on hover/toggle (applied by Framer's JS; at rest `transform:none`). Lesson: per-letter roll text = two copies + stagger.
The kit (`templates/kit.css`, `kit.js`) implements these three; the earlier guessed pill and blurred chip were replaced.
