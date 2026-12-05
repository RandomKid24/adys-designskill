# React / Next.js / other frameworks
The skill's output is framework-neutral (HTML/CSS/JS). Inside an existing React, Next, Vue or Svelte project, **port it, do not bolt a second page on**. Brand tokens, copy, concept and the audit stay the same.

## Decide where it lives
| Need | Do |
|---|---|
| Standalone intro/redirect on its own domain | Plain static `index.html` is still best (fast, no hydration). Only use the framework if the domain already deploys from it. |
| Page inside the app (landing, campaign route) | Route/page component + CSS (module or Tailwind theme tokens) + a small client component for motion. |
| UI components in the app | Mode U-edit (`ui-edit.md`): edit the project's tokens/components. |

## Next.js (App Router) rules
- **Server by default, client only where needed.** The page/shell stays a Server Component; each animated piece is a small `"use client"` component. Never mark the whole page client for one canvas.
- **Everything browser-only goes in `useEffect`** (`window`, `document`, `matchMedia`, canvas, GSAP, Lenis, `location.replace`). Rendering must produce the same HTML on server and client (no `Math.random()`/`Date.now()` in render: use a seeded PRNG inside the effect, or `useId`).
- **StrictMode double-mount** (dev): every effect must clean up fully (cancel rAF, clear timers, remove listeners, `lenis.destroy()`, `ScrollTrigger.kill()`/`gsap.context().revert()`, dispose WebGL, `canvas` context loss). Test by mounting twice.
- **Fonts**: `next/font` (self-hosted, no layout shift) instead of a Google `<link>`; set the CSS variable on `<html>`.
- **Images**: `next/image` with `sizes`, `priority` only for the LCP image.
- **Libraries**: `npm i gsap lenis` (do not CDN them in a bundled app); load heavy ones with `next/dynamic(() => import(...), {ssr:false})` inside a client component.
- **No-JS fallback for redirects**: put `<noscript><meta http-equiv="refresh" content="1;url=DEST"/></noscript>` in the layout `<head>`/body; keep the visible `<a href={DEST}>`. Alternatively a server-side `redirect()` if there is no intro at all.
- **Reduced motion**: `matchMedia('(prefers-reduced-motion: reduce)')` inside the effect AND a CSS `@media` block.
- **Route changes** (client navigation) keep components mounted/unmounted: kill scroll triggers on unmount, refresh on mount.
- Pages Router: same, but client-only code stays in `useEffect`; use `next/dynamic` with `ssr:false` for canvas parts.

## Templates
`templates/useRedirectIntro.js` = the redirect clock as a hook (`"use client"`; countdown, pause on hover/focus/hidden tab, Esc, Stay, Skip, reduced motion, `location.replace`). Verified: server render + `hydrateRoot` + StrictMode in real Chrome with no hydration warnings; auto-redirect at the set time, Esc, Skip, Stay, reduced motion all behave; jsdom tests for cleanup. A real-browser run caught a bug jsdom missed (an inline `navigate` prop restarted the clock every render; now held in a ref). **Not tested in a live Next build** (Next is not installed here): run `next build` and test the deployed preview.
Motion layer in React: copy `motion.css`/`motion.js` into `app/` or `public/`, init in an effect (`import` once, call `init()` after mount, destroy on cleanup).

## Verify (same gates)
`next dev`/`next start` → `node templates/audit.mjs http://localhost:3000/route --type page|redirect` (the audit serves nothing itself for URLs) → `capture.mjs`. Check hydration warnings in the console (the audit lists console errors).

## Vue / Nuxt / Svelte / Astro / plain Tailwind
Same split: static markup + tokens in the framework's styling system, motion in a mount hook with cleanup (`onMounted/onBeforeUnmount`, `onMount` return fn), no browser APIs at module scope, fonts through the framework's loader.
