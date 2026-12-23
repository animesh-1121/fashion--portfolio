import { useParams } from "react-router-dom";
import { gsap } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { useGsap } from "../motion/useGsap";
import { DepthImage } from "../motion/DepthImage";
import { FadeUp, Rule, ScrubText, SplitReveal } from "../motion/Reveal";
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
      <Development c={c} />
      <Next c={next} />
    </div>
  );
}

/* ── Hero: full-bleed cover that settles from a zoom, title rises over it ── */

function Hero({ c }: { c: C }) {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const meta = root.querySelectorAll("[data-meta]");
    gsap.set(meta, { opacity: 0, y: 20 });
    const off = whenRevealed(() => {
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
        <DepthImage src={c.cover} alt={`${c.title} — cover look`} className="w-full h-full" dim={0.95} immediate eager />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-ink via-ink/25 to-ink/20" />
      </div>
      <div className="relative h-full gutter pt-28 pb-10 flex flex-col justify-between pointer-events-none [&_a]:pointer-events-auto">
        <div className="flex justify-between eyebrow text-bone/70">
          <TLink data-meta to="/collections" className="ulink">← All collections</TLink>
          <span data-meta>Collection {c.index} / {String(collections.length).padStart(2, "0")}</span>
        </div>
        <div>
          <p data-meta className="eyebrow text-bone/70 mb-6">{c.season} — {c.year}</p>
          <SplitReveal as="h1" text={c.title} immediate delay={0.2} className="display text-[clamp(3.5rem,11vw,12rem)] max-w-[14ch]" />
          <p data-meta className="mt-8 text-lg md:text-xl text-bone/80 max-w-xl font-[family-name:var(--font-display)]">{c.tagline}</p>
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
      <p className="md:col-span-3 eyebrow text-stone">The idea</p>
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
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ── Development: each stage from first sketch to final piece, scrolling sideways ── */

function Development({ c }: { c: C }) {
  const stages = [
    ...c.process.map((p) => ({ src: p.src, caption: p.caption })),
    { src: c.cover, caption: "Final piece" },
  ];
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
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
    });
    return () => mm.revert();
  }, [c.slug]);

  return (
    <section ref={ref} className="relative md:h-[100svh] md:overflow-hidden bg-ink-soft">
      <div className="gutter pt-16 md:pt-24 pb-10 md:absolute md:top-0 md:inset-x-0 flex items-end justify-between gap-6 z-10">
        <div>
          <p className="eyebrow text-stone mb-3">Research · sketch · toile · finish</p>
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">Development</h2>
        </div>
        <span className="eyebrow text-bone/60">{stages.length} stages</span>
      </div>

      <div data-track className="flex flex-col md:flex-row gap-12 md:gap-6 gutter md:pr-[8vw] md:h-full md:items-center md:pt-28 pb-24 will-change-transform">
        {stages.map((s, i) => {
          const last = i === stages.length - 1;
          return (
            <figure key={s.src + i} className={`md:shrink-0 ${last ? "md:w-[30vw] lg:w-[26vw]" : "md:w-[26vw] lg:w-[23vw]"}`}>
              <div className={`overflow-hidden bg-ink ${last ? "aspect-[3/4]" : "aspect-square"}`}>
                <img src={s.src} alt={s.caption} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <figcaption className="mt-4 flex items-baseline gap-4">
                <span className="eyebrow text-stone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className={last ? "font-medium" : "text-bone/80"}>{s.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="hidden md:block absolute bottom-8 left-0 right-0 gutter">
        <div className="h-px bg-bone/15">
          <div data-progress className="h-px bg-bone origin-left scale-x-0" />
        </div>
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
          <span className="display text-[clamp(3rem,10vw,10rem)]  transition-all duration-700">{c.title}</span>
          <span className="eyebrow ulink">Continue →</span>
        </div>
      </TLink>
    </section>
  );
}
