# Portfolio Redesign Implementation Plan

**Goal:** Rebuild Nishita Bajirao's portfolio as a 5-page, motion-led editorial site.

**Architecture:** Vite + React 19 + Tailwind v4 (existing). GSAP + ScrollTrigger handle reveals, pinning and horizontal scroll. Lenis provides smooth scroll and drives ScrollTrigger. All copy and image URLs live in `src/data/content.ts`. The old Stitch-converted pages move to `legacy/` (kept, not deleted).

**Tech Stack:** react-router-dom 7, gsap 3, lenis 1, Tailwind v4, Bodoni Moda + Instrument Sans (Google Fonts).

**Spec:** `docs/specs/2026-12-14-portfolio-redesign-design.md`

## Global Constraints
- Every animation must check `prefers-reduced-motion` and show its final state instantly when it is set.
- No horizontal pinning below 768px; collection looks stack vertically on phones.
- The custom cursor only appears on `(pointer: fine)` devices.
- Images are referenced only through `src/data/content.ts`.

## Review Focus
- Route change mid-animation: ScrollTriggers must be killed on unmount (use `gsap.context` + revert).
- Unknown collection slug → a "not found" state with a link back, never a blank page.
- Window resize across 768px → ScrollTrigger refresh via `gsap.matchMedia`.
- A slow image load must not break pin positions → `ScrollTrigger.refresh()` after the images load.
- Keyboard users: the menu overlay is focusable, closes on Esc, and links keep visible focus.

## Tasks
1. **Deps + theme:** `npm i gsap lenis`; replace `index.css` tokens (ink `#0e0c0a`, bone `#f4efe6`, clay `#b4532a`, sand `#d9cbb6`), fonts in `index.html`, grain overlay.
2. **Content:** `src/data/content.ts` exports `site`, `collections: Collection[]` (`slug, title, year, season, tagline, statement, cover, palette[], materials[], looks: {img, caption}[], process: {img, caption}[]`), `processSteps`, `about`.
3. **Motion core (`src/motion/`):** `SmoothScroll` (Lenis ↔ ScrollTrigger), `Preloader`, `Cursor`, `PageTransition`, `SplitReveal` (line/char reveal), `RevealImage` (clip-path + scale), `Marquee`, `Magnetic`, `useReducedMotion`.
4. **Chrome:** `Nav` (wordmark, time-of-day clock, full-screen menu overlay with staggered links), `Footer` (giant name, contact links).
5. **Pages:** `Home` (hero with large type + parallax image, intro statement, featured collections list with a hover image that follows the cursor, marquee, process teaser, CTA); `Collections` (index); `Collection` (dark runway hero, statement, palette and materials, pinned horizontal looks, process strip, next collection); `Process` (pinned step sequence); `About` (portrait, bio, CV timeline, skills); `Contact` (large email, form that opens a mailto link).
6. **Verify:** `npm run build` passes; check each page in the browser at desktop and 375px; check reduced motion.
