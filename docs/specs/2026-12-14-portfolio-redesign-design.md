# Nishita Bajirao portfolio redesign — short design

**Intent.** A portfolio for a fashion design student that she can send to fashion houses, internships and grad programmes, where the polish itself shows she has a designer's eye. The motion has to feel expert, not like a template.

**Goals**
- Editorial, high-end look: big serif display type, generous white space, warm cream palette, plus a near-black "runway" mode on collection pages.
- Motion throughout: Lenis smooth scroll, a preloader that "stitches" her name, line-by-line headline reveals, images that open up as they scroll in (clip-path), a pinned horizontal scroll through each collection, a custom cursor ("View" over projects), and page transitions.
- 5 pages: Home, Collections (index plus one page per collection, from concept to final look), Process, About + CV, Contact.
- All images listed in one data file (`src/data/content.ts`), so real photos can be swapped in quickly.

**Non-goals.** No CMS, no backend (the contact form opens an email), no e-commerce.

**Anti-goals.** Janky or slow motion; motion that hides the work; anything that breaks on phones or ignores `prefers-reduced-motion`.

**Constraints.** Keep the existing Vite + React + Tailwind v4 project. Until her real photos arrive, use the existing AI placeholder images, gathered in the data file.

**Approaches considered**
1. *Rebuild inside the existing project with GSAP + Lenis* — **chosen**. Keeps the tooling, and GSAP ScrollTrigger is the industry standard for pinned and horizontal scroll choreography.
2. Polish the converted Stitch pages in place — rejected: the converted markup is huge and brittle, and motion can't be added cleanly.
3. Framer Motion only — rejected: weaker for pinned and scrubbed scroll sequences.

**Left to the builder.** Exact copy, collection names and stories (placeholder text in her voice), micro-timings, the colour palette's fine detail.
