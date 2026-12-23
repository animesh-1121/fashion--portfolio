# Nishita Bajirao — Fashion Portfolio

A cinematic, motion-led portfolio built with React, Vite, Tailwind CSS v4, GSAP (ScrollTrigger), Lenis smooth scrolling and a small custom WebGL shader.

Highlights: WebGL depth images (pointer parallax, glass lens, scroll-velocity RGB glitch), frosted-glass UI, curtain page transitions, optional generated ambient sound, 3D tilt cards, before/after sliders, accessible lightbox, and reduced-motion fallbacks throughout.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

- **Text** (bio, collections, captions, CV, links): `src/data/content.ts`
- **Photos**: drop files into `src/photos/` named after a slot (e.g. `portrait.jpg`, `lapel-cover.jpg`). See `src/photos/README.md` for every slot. Empty slots show a placeholder.

## Pages

Home · Work · Collections · Collection detail (`/collections/:slug`) · Illustration · Draping & Construction · Digital · Industry · Process · About · Contact

## Deploying

Works on Vercel or Netlify as a static site; SPA rewrites are already configured (`vercel.json`, `public/_redirects`).

`legacy/` and `raw_screens/` hold the earlier mockup-based version, kept for reference.
