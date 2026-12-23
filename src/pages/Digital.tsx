import { useCallback, useState } from "react";
import { gsap } from "../motion/gsap";
import { useGsap } from "../motion/useGsap";
import { DepthImage } from "../motion/DepthImage";
import { FadeUp, RevealImage, SplitReveal } from "../motion/Reveal";
import { PageHeader } from "../components/PageHeader";
import { Compare } from "../components/Compare";
import { Lightbox } from "../components/Lightbox";
import { NextSection } from "../components/NextSection";
import { digital } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Digital() {
  usePageTitle("Digital");
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <PageHeader tag="Digital fashion & CAD" lines={["Screen", "to stitch."]} intro={digital.intro} />

      {/* Render vs real garment */}
      <section className="gutter pb-24 md:pb-36">
        <h2 className="display text-[clamp(2rem,4vw,3.5rem)] mb-10">3D render <span className="italic">vs</span> real garment</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {digital.renders.map((r) => (
            <figure key={r.title}>
              <Compare before={r.render} after={r.real} beforeLabel="CLO 3D" afterLabel="Sample" className="aspect-[4/5] rounded-[4px]" />
              <figcaption className="mt-5">
                <p className="display text-3xl">{r.title}</p>
                <p className="text-bone/70 mt-2">{r.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Flats on a light "paper" band, as they'd appear in a tech pack */}
      <section className="bg-paper text-bone gutter py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SplitReveal as="h2" text={["Flats, specs", "& boards."]} lineClass={(i) => (i ? "italic" : "")} className="display text-[clamp(2.5rem,6vw,6rem)]" />
          <p className="max-w-sm text-bone/70">Technical flats and pattern layouts drawn for production, plus the boards used to present each collection.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {digital.flats.map((f, i) => (
            <button key={f.title} onClick={() => setOpen(i)} data-cursor="Open" className="group text-left">
              <RevealImage src={f.src} alt={f.title} className="aspect-square rounded-[4px] ring-1 ring-bone/10" delay={i * 0.08} />
              <p className="mt-3 text-sm">{f.title}</p>
              <p className="eyebrow text-bone/50 mt-1">{f.meta}</p>
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {digital.boards.map((b, i) => (
            <button key={b.title} onClick={() => setOpen(digital.flats.length + i)} data-cursor="Open" className="text-left">
              <DepthImage src={b.src} alt={b.title} className="aspect-[16/10] rounded-[4px]" />
              <p className="mt-3 text-sm">{b.title}</p>
            </button>
          ))}
        </div>
      </section>

      <Tools />
      <Lightbox
        items={[...digital.flats, ...digital.boards.map((b) => ({ ...b, meta: "Presentation board" }))]}
        index={open}
        onClose={close}
        onIndex={setOpen}
      />
      <NextSection to="/industry" label="Industry" />
    </>
  );
}

function Tools() {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    root.querySelectorAll<HTMLElement>("[data-bar]").forEach((bar) => {
      gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: bar, start: "top 92%", once: true } });
    });
  });
  return (
    <section ref={ref} className="gutter py-24 md:py-36 grid md:grid-cols-12 gap-10">
      <div className="md:col-span-4">
        <p className="tag text-bone/70 mb-6">Software</p>
        <h2 className="display text-[clamp(2.25rem,4.5vw,4.5rem)]">The <span className="italic">toolkit</span></h2>
      </div>
      <FadeUp className="md:col-span-7 md:col-start-6 flex flex-col gap-7">
        {digital.tools.map((t) => (
          <div data-fade key={t.name}>
            <div className="flex justify-between mb-3">
              <span className="text-lg">{t.name}</span>
              <span className="eyebrow text-stone tabular-nums">{t.level}%</span>
            </div>
            <div className="h-[3px] rounded-full bg-bone/10 overflow-hidden">
              <div data-bar className="h-full rounded-full bg-gradient-to-r from-clay to-sand origin-left" style={{ width: `${t.level}%` }} />
            </div>
          </div>
        ))}
      </FadeUp>
    </section>
  );
}
