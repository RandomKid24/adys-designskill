# Performance: what to check and what headless cannot prove
User reports of "lag" are usually one of: (1) shader/canvas fill cost at high DPR, (2) several live canvases/WebGL contexts, (3) permanent `will-change`/layer promotion on many elements, (4) scroll handlers doing layout reads, (5) big images/fonts, (6) heavy `backdrop-filter`/blur/mix-blend on scrolling content.

## Measure
- `audit.mjs`: `perf-transfer, perf-lcp(+throttled), perf-longtasks, perf-cls, perf-webgl, perf-layers (will-change count, canvases), perf-dpr (canvas DPR cap), motion-runtime-props`.
- Count: `document.querySelectorAll('canvas').length`, elements with `getComputedStyle(e).willChange!=='auto'`, rAF loops that never stop.
- Trace on a real browser: Chrome DevTools → Performance (CPU 4x throttle, record 5 s of scroll) → look for long tasks (>50 ms), Layout/Recalc style per frame, GPU raster. Safari: Timelines → Layout & Rendering. Firefox: Profiler.
## Fix order
Stop loops when hidden/off-screen (IntersectionObserver + `visibilitychange`) → cap DPR (1.5) and render scale adaptively (the motion layer does) → one WebGL context → `will-change` only during the animation → animate `transform/opacity` only → shrink images (AVIF/WebP, `sizes`) → subset fonts, `font-display:swap`, <= 2 families → remove blur/blend from big surfaces.
## Honesty
Headless Chrome runs software GL and cannot reproduce GPU jank; frame pacing there only proves there is no JS bottleneck. State which of these you verified: unthrottled load, throttled load, DOM/layers counts, real-device scroll (not verified unless the user tried it).
