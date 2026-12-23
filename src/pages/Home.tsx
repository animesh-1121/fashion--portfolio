import { useEffect, useRef, useState } from "react";
import { gsap, finePointer } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { useGsap } from "../motion/useGsap";
import { FadeUp, Magnetic, Marquee, RevealImage, Rule, ScrubText, SplitReveal } from "../motion/Reveal";
import { DepthImage } from "../motion/DepthImage";
import { Tilt } from "../components/Tilt";
import { TLink } from "../motion/Transition";
import { collections, disciplines, processSteps, site } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Intro />
      <CollectionIndex />
      <ExpandingFeature />
      <Disciplines />
      <Marquee
        items={["Womenswear", "Tailoring", "Draping", "Natural Dye", "Zero Waste", "Digital Fashion"]}
        className="display italic text-[clamp(3rem,10vw,9rem)] py-10 md:py-16 border-y hairline"
        speed={45}
      />
      <ProcessTeaser />
    </>
  );
}

/* ── 1. Hero: full-bleed WebGL portrait, glass labels, headline ── */

function Hero() {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const meta = root.querySelectorAll("[data-meta]");
    gsap.set(meta, { opacity: 0, y: 16 });
    const off = whenRevealed(() => gsap.to(meta, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.8 }));
    // Scrolling away: the image sinks and darkens, the type lifts and fades.
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
    tl.to("[data-hero-media]", { yPercent: 18, scale: 1.08, ease: "none" }, 0)
      .to("[data-hero-shade]", { opacity: 0.85, ease: "none" }, 0)
      .to("[data-hero-copy]", { yPercent: -30, opacity: 0, ease: "none" }, 0);
    return off;
  });

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        <DepthImage src={site.portrait} alt={`Portrait of ${site.name}`} className="w-full h-full" dim={0.95} immediate delay={0.1} eager />
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
      <div data-hero-shade className="absolute inset-0 pointer-events-none bg-ink opacity-0" />

      <div data-hero-copy className="relative h-full gutter pt-28 pb-10 flex flex-col justify-end pointer-events-none">
        <p data-meta className="tag text-bone/80 mb-8">{site.role} · {site.location}</p>
        <SplitReveal
          as="h1"
          text={["Clothes cut", "by hand,", "tested on screen."]}
          lineClass={(i) => (i === 1 ? "italic text-clay" : "")}
          immediate
          delay={0.2}
          className="display text-[clamp(3.2rem,9.5vw,10rem)] max-w-[12ch] text-bone"
        />
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8 pointer-events-auto">
          <p data-meta className="text-bone/80 max-w-[34ch] leading-relaxed">
            {site.name} — {site.discipline.toLowerCase()}. {site.status}.
          </p>
          <div data-meta className="flex items-center gap-3">
            <span className="glass rounded-full px-4 py-2.5 text-sm hidden sm:flex items-center gap-2">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-clay animate-ping opacity-60" />
                <span className="relative w-2 h-2 rounded-full bg-clay" />
              </span>
              Open to internships
            </span>
            <Magnetic strength={0.35}>
              <TLink to="/work" data-cursor="Enter" className="glass rounded-full w-28 h-28 flex items-center justify-center text-center text-sm leading-tight hover:bg-white/20 transition-colors">
                Explore<br />work
              </TLink>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Disciplines: tilting glass cards ─────────────────────── */

function Disciplines() {
  return (
    <section className="gutter pb-28 md:pb-40">
      <div className="grid md:grid-cols-12 gap-8 mb-12 md:mb-16">
        <div className="md:col-span-7">
          <p className="tag text-bone/70 mb-6">Beyond the collections</p>
          <SplitReveal as="h2" text={["Drawing, draping,", "digital, industry."]} lineClass={(i) => (i ? "italic" : "")} className="display text-[clamp(2.5rem,6vw,6rem)]" />
        </div>
        <FadeUp className="md:col-span-4 md:col-start-9 self-end">
          <p data-fade className="text-lg leading-relaxed text-bone/75">
            The skills behind the garments: how I draw, how I make, the software I design in, and the work I've done with real studios and brands.
          </p>
        </FadeUp>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {disciplines.map((d, i) => (
          <FadeUp key={d.to} delay={i * 0.08} className="h-full">
            <Tilt className="h-full">
              <TLink to={d.to} data-cursor="Open" className="group relative block overflow-hidden rounded-[4px] aspect-[3/4]">
                <img src={d.cover} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover brightness-[0.6] transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
                <div className="relative h-full flex flex-col justify-between p-6 text-paper" style={{ transform: "translateZ(40px)" }}>
                  <span className="glass rounded-full w-fit px-3 py-1.5 eyebrow">{d.n}</span>
                  <div>
                    <h3 className="display text-[2.1rem] mb-3">{d.title}</h3>
                    <p className="text-paper/85 text-sm leading-relaxed">{d.text}</p>
                  </div>
                </div>
              </TLink>
            </Tilt>
          </FadeUp>
        ))}
      </div>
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
              <span className={`col-span-10 md:col-span-6 display text-[clamp(2rem,5.2vw,5rem)] transition-all duration-700 ease-[var(--ease-out-expo)] md:group-hover:translate-x-6 md:group-hover:font-serif group-hover:italic ${active >= 0 && active !== i ? "md:opacity-25" : ""}`}>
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
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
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
          <p data-fade className="text-lg leading-relaxed text-bone/80">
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
              <span className="display text-2xl group-hover:font-serif group-hover:italic transition-all">{s.title}</span>
            </div>
          </TLink>
        ))}
      </div>
    </section>
  );
}

