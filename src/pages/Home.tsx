import { useEffect, useRef, useState } from "react";
import { gsap, finePointer } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { useGsap } from "../motion/useGsap";
import { FadeUp, Marquee, RevealImage, Rule, ScrubText, SplitReveal } from "../motion/Reveal";
import { TLink } from "../motion/Transition";
import { collections, processSteps, site } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Intro />
      <CollectionIndex />
      <ExpandingFeature />
      <Marquee
        items={["Womenswear", "Tailoring", "Draping", "Natural Dye", "Zero Waste", "Digital Fashion"]}
        className="display italic text-[clamp(3rem,10vw,9rem)] py-10 md:py-16 border-y hairline"
        speed={45}
      />
      <ProcessTeaser />
    </>
  );
}

/* ── 1. Hero ──────────────────────────────────────────────── */

function Hero() {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const meta = root.querySelectorAll("[data-meta]");
    gsap.set(meta, { opacity: 0, y: 16 });
    const off = whenRevealed(() => gsap.to(meta, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.7 }));
    // On scroll, the two halves of the name drift apart and the portrait grows.
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
    tl.to("[data-first]", { xPercent: -14, ease: "none" }, 0)
      .to("[data-last]", { xPercent: 14, ease: "none" }, 0)
      .to("[data-portrait]", { scale: 1.12, yPercent: 10, ease: "none" }, 0)
      .to("[data-hero-fade]", { opacity: 0, ease: "none" }, 0);
    return off;
  });

  return (
    <section ref={ref} className="relative min-h-[100svh] gutter pt-28 pb-8 flex flex-col justify-between overflow-hidden">
      <div className="flex justify-between eyebrow text-stone">
        <span data-meta>{site.role} — Portfolio {new Date().getFullYear()}</span>
        <span data-meta className="hidden sm:inline">{site.location}</span>
      </div>

      <div className="relative my-10 md:my-0">
        <h1 className="display text-[25vw] md:text-[clamp(4.2rem,19vw,22rem)] leading-[0.82] relative z-10 select-none" aria-label={site.name}>
          <span data-first className="block will-change-transform">
            <SplitReveal as="span" text={[site.first]} immediate delay={0.1} />
          </span>
          <span data-last className="block text-right italic will-change-transform">
            <SplitReveal as="span" text={[site.last]} immediate delay={0.25} />
          </span>
        </h1>
        {/* Portrait sits between the two lines of the name */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[46vw] max-w-[300px] md:w-[19vw] aspect-[3/4] z-0">
          <div data-portrait className="w-full h-full will-change-transform">
            <RevealImage src={site.portrait} alt={`Portrait of ${site.name}`} className="w-full h-full" immediate delay={0.35} eager />
          </div>
        </div>
      </div>

      <div data-hero-fade className="grid grid-cols-2 md:grid-cols-3 gap-6 items-end">
        <p data-meta className="text-sm md:text-base max-w-[26ch] leading-snug">
          {site.discipline}. Designing between the cutting table and the screen.
        </p>
        <p data-meta className="hidden md:flex items-center justify-center gap-2 eyebrow">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-clay animate-ping opacity-60" />
            <span className="relative w-2 h-2 rounded-full bg-clay" />
          </span>
          Open to internships
        </p>
        <div data-meta className="flex justify-end">
          <span className="eyebrow flex items-center gap-3">
            Scroll
            <span className="relative block w-px h-10 bg-ink/20 overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-ink animate-[scrollcue_1.8s_ease-in-out_infinite]" />
            </span>
          </span>
        </div>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}

/* ── 2. Intro statement ───────────────────────────────────── */

function Intro() {
  return (
    <section className="gutter py-28 md:py-44 grid md:grid-cols-12 gap-10">
      <FadeUp className="md:col-span-3 flex flex-col gap-2 eyebrow text-stone">
        <span data-fade>(About the practice)</span>
      </FadeUp>
      <div className="md:col-span-9">
        <ScrubText
          className="display text-[clamp(1.9rem,4.4vw,4.4rem)] leading-[1.08] tracking-[-0.02em]"
          text="I design clothes that hold a quiet tension between the hand and the machine — tailoring taken apart, cloth that is barely cut, and colour grown from plants."
        />
        <FadeUp className="mt-12 flex flex-wrap gap-8 items-center">
          <TLink data-fade to="/about" className="eyebrow ulink">More about me →</TLink>
          <TLink data-fade to="/process" className="eyebrow ulink">How I work →</TLink>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── 3. Collection index with cursor-following preview ───── */

function CollectionIndex() {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (!finePointer()) return;
    setFine(true);
  }, []);

  useEffect(() => {
    if (!fine || !preview.current) return;
    const p = preview.current;
    gsap.set(p, { xPercent: -50, yPercent: -50, scale: 0 });
    const xTo = gsap.quickTo(p, "x", { duration: 0.7, ease: "power3" });
    const yTo = gsap.quickTo(p, "y", { duration: 0.7, ease: "power3" });
    const rTo = gsap.quickTo(p, "rotate", { duration: 0.9, ease: "power3" });
    let lastX = 0;
    const move = (e: MouseEvent) => {
      xTo(e.clientX); yTo(e.clientY);
      rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4));
      lastX = e.clientX;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [fine]);

  useEffect(() => {
    if (!fine) return;
    gsap.to(preview.current, { scale: active >= 0 ? 1 : 0, duration: 0.7, ease: "expo.out" });
  }, [active, fine]);

  return (
    <section className="gutter pb-28 md:pb-40" onMouseLeave={() => setActive(-1)}>
      <div className="flex items-end justify-between mb-10 md:mb-16">
        <SplitReveal as="h2" text="Selected collections" className="display text-[clamp(2.5rem,6vw,5.5rem)]" />
        <span className="eyebrow text-stone">({String(collections.length).padStart(2, "0")})</span>
      </div>

      <ul className="relative z-10">
        {collections.map((c, i) => (
          <li key={c.slug} onMouseEnter={() => setActive(i)}>
            <Rule />
            <TLink
              to={`/collections/${c.slug}`}
              data-cursor="View"
              className="group grid grid-cols-12 items-center gap-4 py-7 md:py-10"
            >
              <span className="col-span-2 md:col-span-1 eyebrow text-stone">{c.index}</span>
              <span className={`col-span-10 md:col-span-6 display text-[clamp(2rem,5.2vw,5rem)] transition-all duration-700 ease-[var(--ease-out-expo)] md:group-hover:translate-x-6 md:group-hover:italic ${active >= 0 && active !== i ? "md:opacity-25" : ""}`}>
                {c.title}
              </span>
              <span className="hidden md:block col-span-3 eyebrow text-stone">{c.season}</span>
              <span className="hidden md:flex col-span-2 justify-end eyebrow">{c.year}</span>
              {/* On touch screens there is no hover preview, so show the image inline */}
              {!fine && (
                <div className="col-span-12 mt-4">
                  <RevealImage src={c.cover} alt={c.title} className="w-full aspect-[4/5]" parallax={8} />
                </div>
              )}
            </TLink>
          </li>
        ))}
        <li><Rule /></li>
      </ul>

      {fine && (
        <div ref={preview} aria-hidden className="fixed top-0 left-0 z-0 pointer-events-none w-[22vw] max-w-[340px] aspect-[3/4] overflow-hidden">
          {collections.map((c, i) => (
            <img
              key={c.slug}
              src={c.cover}
              alt=""
              className="absolute inset-0 w-full h-full object-cover transition-[clip-path,transform] duration-700 ease-[var(--ease-out-expo)]"
              style={{
                clipPath: i === active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                transform: i === active ? "scale(1)" : "scale(1.2)",
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/* ── 4. A framed image that grows to full-bleed as you scroll ─ */

function ExpandingFeature() {
  const featured = collections[0];
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top top", end: "+=140%", scrub: 1, pin: true },
      });
      tl.fromTo("[data-frame-box]", { clipPath: "inset(18% 32% 18% 32%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
        .fromTo("[data-frame-img]", { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
        .fromTo("[data-frame-l]", { xPercent: 0 }, { xPercent: -60, opacity: 0, ease: "none" }, 0)
        .fromTo("[data-frame-r]", { xPercent: 0 }, { xPercent: 60, opacity: 0, ease: "none" }, 0)
        .fromTo("[data-frame-caption]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "none" }, 0.6);
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden bg-ink text-bone">
      <div data-frame-box className="absolute inset-0">
        <img data-frame-img src={featured.looks[1].src} alt={featured.looks[1].caption} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
      </div>
      <div className="absolute inset-0 hidden md:flex items-center justify-between gutter pointer-events-none">
        <span data-frame-l className="display text-[8vw] text-bone">Graduate</span>
        <span data-frame-r className="display italic text-[8vw] text-bone">Collection</span>
      </div>
      <div data-frame-caption className="absolute bottom-0 inset-x-0 gutter pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-bone/70 mb-3">{featured.season} · {featured.year}</p>
          <h3 className="display text-[clamp(2.5rem,6vw,6rem)]">{featured.title}</h3>
        </div>
        <TLink to={`/collections/${featured.slug}`} data-cursor="Open" className="eyebrow ulink pointer-events-auto w-fit">
          Explore the collection →
        </TLink>
      </div>
    </section>
  );
}

/* ── 5. Process teaser ───────────────────────────────────── */

function ProcessTeaser() {
  return (
    <section className="gutter py-28 md:py-40">
      <div className="grid md:grid-cols-12 gap-10 mb-14 md:mb-20">
        <div className="md:col-span-7">
          <p className="eyebrow text-stone mb-6">The process</p>
          <SplitReveal
            as="h2"
            text={["From archive", "to atelier."]}
            lineClass={(i) => (i === 1 ? "italic pl-[8vw]" : "")}
            className="display text-[clamp(2.75rem,7vw,7rem)]"
          />
        </div>
        <FadeUp className="md:col-span-4 md:col-start-9 self-end flex flex-col gap-6">
          <p data-fade className="text-lg leading-relaxed text-ink/80">
            Every piece moves through five stages — research, sketch, drape, toile and finish. The making is part of the design.
          </p>
          <TLink data-fade to="/process" className="eyebrow ulink w-fit">See the full process →</TLink>
        </FadeUp>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5">
        {processSteps.map((s, i) => (
          <TLink key={s.n} to="/process" data-cursor="Process" className={`group block ${i % 2 ? "md:mt-20" : ""}`}>
            <RevealImage src={s.src} alt={s.title} className="aspect-[3/4] transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[0.97]" delay={i * 0.08} />
            <div className="flex items-baseline gap-3 mt-4">
              <span className="eyebrow text-stone">{s.n}</span>
              <span className="display text-2xl group-hover:italic transition-all">{s.title}</span>
            </div>
          </TLink>
        ))}
      </div>
    </section>
  );
}

