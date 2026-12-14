import { useParams } from "react-router-dom";
import { gsap } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { useGsap } from "../motion/useGsap";
import { FadeUp, RevealImage, Rule, ScrubText, SplitReveal } from "../motion/Reveal";
import { TLink } from "../motion/Transition";
import { collections, type Collection as C } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";
import { NotFound } from "./NotFound";

export function Collection() {
  const { slug } = useParams();
  const i = collections.findIndex((c) => c.slug === slug);
  const c = collections[i];
  usePageTitle(c?.title ?? "Not found");
  if (!c) return <NotFound />;
  const next = collections[(i + 1) % collections.length];

  // key={slug} remounts everything so animations replay when moving between collections.
  return (
    <div key={c.slug} className="bg-ink text-bone">
      <Hero c={c} />
      <Statement c={c} />
      <Runway c={c} />
      <ProcessStrip c={c} />
      <Next c={next} />
    </div>
  );
}

/* ── Hero: full-bleed cover that settles from a zoom, title rises over it ── */

function Hero({ c }: { c: C }) {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const img = root.querySelector("[data-hero-img]");
    const meta = root.querySelectorAll("[data-meta]");
    gsap.set(img, { scale: 1.25, filter: "brightness(0.4)" });
    gsap.set(meta, { opacity: 0, y: 20 });
    const off = whenRevealed(() => {
      gsap.to(img, { scale: 1, filter: "brightness(0.78)", duration: 2.4, ease: "expo.out" });
      gsap.to(meta, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.6 });
    });
    gsap.to("[data-hero-inner]", {
      yPercent: 25, ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
    return off;
  }, [c.slug]);

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden">
      <div data-hero-inner className="absolute inset-0">
        <img data-hero-img src={c.cover} alt={`${c.title} — cover look`} className="w-full h-full object-cover" style={{ filter: "brightness(0.78)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/30" />
      </div>
      <div className="relative h-full gutter pt-28 pb-10 flex flex-col justify-between">
        <div className="flex justify-between eyebrow text-bone/70">
          <TLink data-meta to="/collections" className="ulink">← All collections</TLink>
          <span data-meta>Collection {c.index} / {String(collections.length).padStart(2, "0")}</span>
        </div>
        <div>
          <p data-meta className="eyebrow text-bone/70 mb-6">{c.season} — {c.year}</p>
          <SplitReveal as="h1" text={c.title} immediate delay={0.2} className="display text-[clamp(3.5rem,11vw,12rem)] max-w-[14ch]" />
          <p data-meta className="mt-8 text-lg md:text-xl text-bone/80 max-w-xl italic font-[family-name:var(--font-display)]">{c.tagline}</p>
        </div>
      </div>
    </section>
  );
}

/* ── Statement, palette and materials ─────────────────────── */

function Statement({ c }: { c: C }) {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.from(root.querySelectorAll("[data-swatch]"), {
      scale: 0, duration: 1.2, stagger: 0.1, ease: "expo.out",
      scrollTrigger: { trigger: root.querySelector("[data-swatches]"), start: "top 85%", once: true },
    });
  }, [c.slug]);

  return (
    <section ref={ref} className="gutter py-28 md:py-40 grid md:grid-cols-12 gap-12">
      <p className="md:col-span-3 eyebrow text-stone">(The idea)</p>
      <div className="md:col-span-9">
        <ScrubText text={c.statement} className="display text-[clamp(1.7rem,3.6vw,3.6rem)] leading-[1.12] tracking-[-0.02em]" />

        <div className="grid sm:grid-cols-2 gap-14 mt-20">
          <div>
            <p className="eyebrow text-stone mb-6">Palette</p>
            <div data-swatches className="flex flex-wrap gap-5">
              {c.palette.map((p) => (
                <div key={p.hex} className="flex flex-col items-center gap-3">
                  <span data-swatch className="block w-16 h-16 md:w-20 md:h-20 rounded-full ring-1 ring-bone/15" style={{ background: p.hex }} />
                  <span className="eyebrow text-[10px] text-bone/70">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
          <FadeUp>
            <p className="eyebrow text-stone mb-6">Materials</p>
            <ul>
              {c.materials.map((m) => (
                <li data-fade key={m} className="py-3 border-b border-bone/15 flex justify-between">
                  <span>{m}</span>
                  <span className="text-clay">✦</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ── The runway: looks scroll sideways while the section is pinned ── */

function Runway({ c }: { c: C }) {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set("[data-progress]", { scaleX: self.progress }),
        },
      });
      // Each look's image drifts against the scroll for depth.
      root.querySelectorAll<HTMLElement>("[data-look-img]").forEach((im) => {
        gsap.fromTo(im, { xPercent: -8 }, {
          xPercent: 8, ease: "none",
          scrollTrigger: { trigger: im.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, [c.slug]);

  return (
    <section ref={ref} className="relative md:h-[100svh] md:overflow-hidden bg-ink-soft">
      <div className="gutter pt-16 md:pt-24 pb-10 md:absolute md:top-0 md:inset-x-0 flex items-end justify-between z-10">
        <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">The <span className="italic">looks</span></h2>
        <span className="eyebrow text-bone/60">{c.looks.length} looks</span>
      </div>

      <div data-track className="flex flex-col md:flex-row gap-16 md:gap-8 gutter md:pl-[38vw] md:pr-[8vw] md:h-full md:items-end md:pb-20 pb-24 will-change-transform">
        {c.looks.map((l, i) => (
          <figure key={l.src + i} className="md:shrink-0 md:w-[30vw] lg:w-[26vw]" data-cursor="Look">
            <div className={`relative overflow-hidden aspect-[3/4] ${i % 2 ? "md:-translate-y-[6vh]" : ""}`}>
              <img data-look-img src={l.src} alt={l.caption} loading="lazy" className="absolute inset-0 w-[116%] max-w-none h-full -left-[8%] object-cover" />
            </div>
            <figcaption className="mt-4 flex justify-between gap-4 eyebrow text-bone/70">
              <span>{l.caption}</span>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="hidden md:block absolute bottom-8 left-0 right-0 gutter">
        <div className="h-px bg-bone/15">
          <div data-progress className="h-px bg-clay origin-left scale-x-0" />
        </div>
      </div>
    </section>
  );
}

/* ── Process strip ──────────────────────────────────────── */

function ProcessStrip({ c }: { c: C }) {
  return (
    <section className="gutter py-28 md:py-40">
      <div className="grid md:grid-cols-12 gap-8 mb-16">
        <p className="md:col-span-3 eyebrow text-stone">(Behind the work)</p>
        <SplitReveal as="h2" text={["Sketch, toile,", "detail."]} lineClass={(i) => (i ? "italic" : "")} className="md:col-span-9 display text-[clamp(2.5rem,6vw,6rem)]" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6">
        {c.process.map((p, i) => (
          <figure
            key={p.src + i}
            className={i === 0 ? "col-span-2 md:col-span-6 md:row-span-2" : "md:col-span-3"}
          >
            <RevealImage src={p.src} alt={p.caption} className={i === 0 ? "aspect-[4/5]" : "aspect-square"} delay={(i % 3) * 0.1} />
            <figcaption className="mt-3 eyebrow text-bone/60">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ── Next collection ────────────────────────────────────── */

function Next({ c }: { c: C }) {
  return (
    <section className="relative">
      <Rule className="mx-[clamp(1.25rem,4vw,3.5rem)]" />
      <TLink to={`/collections/${c.slug}`} data-cursor="Next" className="group block relative gutter py-24 md:py-36 overflow-hidden">
        <img
          src={c.cover}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 scale-110 group-hover:opacity-40 group-hover:scale-100 transition-all duration-[1.2s] ease-[var(--ease-out-expo)]"
        />
        <div className="relative flex flex-col items-center text-center gap-6">
          <span className="eyebrow text-bone/60">Next collection — {c.index}</span>
          <span className="display text-[clamp(3rem,10vw,10rem)] group-hover:italic transition-all duration-700">{c.title}</span>
          <span className="eyebrow ulink">Continue →</span>
        </div>
      </TLink>
    </section>
  );
}
