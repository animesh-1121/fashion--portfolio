import { gsap } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { useGsap } from "../motion/useGsap";
import { RevealImage, SplitReveal } from "../motion/Reveal";
import { DepthImage } from "../motion/DepthImage";
import { Tilt } from "../components/Tilt";
import { TLink } from "../motion/Transition";
import { collections, digital, disciplines, illustrations, site } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <SelectedWork />
      <StudioRail />
      <ExpandingFeature />
      <Practice />
    </>
  );
}

/* Small reusable section header: label left, link right, a hairline under. */
function SectionHead({ label, title, to, cta }: { label: string; title: string; to?: string; cta?: string }) {
  return (
    <div className="flex items-end justify-between gap-6 pb-6 mb-10 md:mb-14 border-b hairline">
      <div>
        <p className="eyebrow text-stone mb-3">{label}</p>
        <h2 className="display text-[clamp(2rem,4vw,3.5rem)]">{title}</h2>
      </div>
      {to && (
        <TLink to={to} className="eyebrow ulink shrink-0">
          {cta} →
        </TLink>
      )}
    </div>
  );
}

/* ── 1. Hero: name + three images ───────────────────────── */

function Hero() {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const meta = root.querySelectorAll("[data-meta]");
    gsap.set(meta, { opacity: 0, y: 14 });
    return whenRevealed(() => gsap.to(meta, { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, delay: 0.5 }));
  });
  const side = ["/illustration", "/digital"].map((to) => disciplines.find((d) => d.to === to)!);

  return (
    <section ref={ref} className="gutter pt-28 md:pt-36 pb-20 md:pb-28">
      <div className="grid md:grid-cols-12 gap-6 items-end mb-10 md:mb-14">
        <SplitReveal
          as="h1"
          text={site.name}
          immediate
          delay={0.1}
          className="md:col-span-8 display text-[clamp(3.2rem,9vw,9.5rem)]"
        />
        <div className="md:col-span-4 md:pb-4 flex flex-col gap-4 md:items-end md:text-right">
          <p data-meta className="eyebrow text-stone">{site.role} · {site.location}</p>
          <p data-meta className="text-bone/80">{site.discipline}</p>
          <TLink data-meta to="/work" data-cursor="Enter" className="inline-flex w-fit items-center gap-3 rounded-full bg-bone text-paper px-6 py-3 text-sm hover:bg-clay transition-colors duration-500">
            View portfolio <span aria-hidden>→</span>
          </TLink>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4">
        <DepthImage
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          className="col-span-2 md:col-span-6 aspect-[4/3] md:aspect-auto md:h-[68vh]"
          imgClassName="object-[70%_72%]"
          immediate
          eager
        />
        {side.map((d, i) => (
          <TLink key={d.to} to={d.to} className="group relative md:col-span-3 block overflow-hidden">
            <RevealImage
              src={d.cover}
              alt={d.title}
              immediate
              eager
              delay={0.15 + i * 0.15}
              className="aspect-[3/4] md:aspect-auto md:h-[68vh]"
              imgClassName="transition-transform duration-[1.4s] group-hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 text-white flex items-end justify-between gap-3">
                <div>
                  <p className="eyebrow text-white/70 mb-1">{d.n}</p>
                  <p className="text-xl md:text-2xl tracking-[-0.02em]">{d.title}</p>
                </div>
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </div>
            </RevealImage>
          </TLink>
        ))}
      </div>
      <div data-meta className="mt-4 flex justify-between eyebrow text-stone">
        <span>B.Des Fashion Design · Pearl Academy · 2028</span>
        <span className="hidden md:inline">Scroll for selected work ↓</span>
      </div>
    </section>
  );
}

/* ── 2. Selected work: large collection cards ───────────── */

const layout = [
  { span: "md:col-span-7", offset: "", aspect: "aspect-[4/5]" },
  { span: "md:col-span-5", offset: "md:mt-40", aspect: "aspect-[3/4]" },
  { span: "md:col-span-5", offset: "", aspect: "aspect-[3/4]" },
  { span: "md:col-span-7", offset: "md:-mt-40", aspect: "aspect-[4/5]" },
];

function SelectedWork() {
  return (
    <section className="gutter pb-24 md:pb-36">
      <SectionHead label="Collections 2024 — 2026" title="Selected work" to="/work" cta="All work" />
      <div className="grid md:grid-cols-12 gap-x-6 gap-y-14 md:gap-y-20">
        {collections.map((c, i) => {
          const l = layout[i % layout.length];
          return (
            <TLink key={c.slug} to={`/collections/${c.slug}`} data-cursor="View" className={`group block ${l.span} ${l.offset}`}>
              <RevealImage
                src={c.cover}
                alt={`${c.title} — cover look`}
                parallax={6}
                className={`${l.aspect} bg-ink-soft`}
                imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
              />
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-xl md:text-2xl tracking-[-0.02em]">
                  <span className="text-stone tabular-nums mr-3 text-base">{c.index}</span>
                  {c.title}
                </h3>
                <span className="eyebrow text-stone shrink-0">{c.season} · {c.year}</span>
              </div>
            </TLink>
          );
        })}
      </div>
    </section>
  );
}

/* ── 3. From the studio: sketches, toiles, samples, flats ─ */

function StudioRail() {
  const items = [
    ...collections.flatMap((c) => c.process.map((p) => ({ src: p.src, caption: p.caption, source: c.title, to: `/collections/${c.slug}` }))),
    ...illustrations.slice(0, 4).map((it) => ({ src: it.src, caption: it.title, source: "Illustration", to: "/illustration" })),
    ...digital.flats.map((f) => ({ src: f.src, caption: f.title, source: "Technical flats", to: "/digital" })),
  ];
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const dist = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: () => `+=${dist()}`, scrub: 1, pin: true, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="bg-ink-soft py-16 md:py-0 md:h-[100svh] md:flex md:flex-col md:justify-center overflow-hidden">
      <div className="gutter mb-8 md:mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-stone mb-3">Sketches · toiles · samples · flats</p>
          <h2 className="display text-[clamp(2rem,4vw,3.5rem)]">From the studio</h2>
        </div>
        <TLink to="/process" className="eyebrow ulink shrink-0">How I work →</TLink>
      </div>
      <div className="overflow-x-auto md:overflow-visible [scrollbar-width:none]">
        <div data-track className="flex gap-4 gutter w-max snap-x snap-mandatory md:snap-none">
          {items.map((it, i) => (
            <TLink key={i} to={it.to} className="group snap-start shrink-0 w-[58vw] md:w-[19vw]">
              <div className="aspect-square overflow-hidden bg-ink">
                <img src={it.src} alt={it.caption} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <p className="mt-3 text-sm truncate">{it.caption}</p>
              <p className="eyebrow text-stone mt-1">{it.source}</p>
            </TLink>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4. Expanding feature: graduate collection ──────────── */

function ExpandingFeature() {
  const featured = collections[0];
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top top", end: "+=120%", scrub: 1, pin: true },
      });
      tl.fromTo("[data-frame-box]", { clipPath: "inset(14% 30% 14% 30%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
        .fromTo("[data-frame-img]", { scale: 1.3 }, { scale: 1, ease: "none" }, 0)
        .fromTo("[data-frame-caption]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "none" }, 0.55);
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden bg-ink">
      <div data-frame-box className="absolute inset-0">
        <img data-frame-img src={featured.looks[1].src} alt={featured.looks[1].caption} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      </div>
      <div data-frame-caption className="absolute bottom-0 inset-x-0 gutter pb-10 text-white flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-white/75 mb-3">{featured.season} · {featured.year}</p>
          <h3 className="display text-[clamp(2.5rem,6vw,6rem)]">{featured.title}</h3>
        </div>
        <TLink to={`/collections/${featured.slug}`} data-cursor="Open" className="w-fit rounded-full bg-white text-black px-6 py-3 text-sm">
          Explore the collection →
        </TLink>
      </div>
    </section>
  );
}

/* ── 5. Practice: illustration, draping, digital, industry ─ */

function Practice() {
  return (
    <section className="gutter py-24 md:py-36">
      <SectionHead label="Beyond the collections" title="Craft & practice" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {disciplines.map((d) => (
          <Tilt key={d.to} className="h-full">
            <TLink to={d.to} data-cursor="Open" className="group relative block overflow-hidden aspect-[3/4]">
              <img src={d.cover} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
              <div className="relative h-full flex flex-col justify-end p-5 text-white" style={{ transform: "translateZ(40px)" }}>
                <span className="eyebrow text-white/70 mb-2">{d.n}</span>
                <h3 className="text-2xl tracking-[-0.02em] flex items-center justify-between">
                  {d.title}
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </h3>
              </div>
            </TLink>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
