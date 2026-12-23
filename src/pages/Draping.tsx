import { gsap } from "../motion/gsap";
import { useGsap } from "../motion/useGsap";
import { FadeUp, RevealImage, SplitReveal } from "../motion/Reveal";
import { PageHeader } from "../components/PageHeader";
import { Compare } from "../components/Compare";
import { NextSection } from "../components/NextSection";
import { drapingProjects } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Draping() {
  usePageTitle("Draping & Construction");
  return (
    <>
      <PageHeader
        tag="Draping & construction"
        lines={["Draping &", "Construction"]}
        intro="Proof of making, not just designing: toiles, fittings, the corrections in between, and the finished garment. Drag the sliders to compare toile and final."
      />
      {drapingProjects.map((p, i) => (
        <Project key={p.title} p={p} i={i} />
      ))}
      <NextSection to="/digital" label="Digital" />
    </>
  );
}

function Project({ p, i }: { p: (typeof drapingProjects)[number]; i: number }) {
  // A connecting thread draws across the four steps as they scroll in.
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.fromTo(root.querySelector("[data-thread]"), { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: root.querySelector("[data-steps]"), start: "top 80%", end: "bottom 60%", scrub: true },
    });
  });
  const toile = p.steps[0], final = p.steps[p.steps.length - 1];

  return (
    <section ref={ref} className="gutter pb-28 md:pb-40">
      <div className="grid md:grid-cols-12 gap-10 mb-12">
        <div className="md:col-span-5">
          <p className="eyebrow text-stone mb-4">0{i + 1} — {p.collection}</p>
          <SplitReveal as="h2" text={p.title} className="display text-[clamp(2.25rem,4.5vw,4.5rem)]" />
        </div>
        <FadeUp className="md:col-span-5 md:col-start-8 self-end flex flex-col gap-6">
          <p data-fade className="text-lg leading-relaxed text-bone/75">{p.text}</p>
          <ul data-fade className="flex flex-wrap gap-2">
            {p.skills.map((s) => (
              <li key={s} className="glass rounded-full px-4 py-2 text-sm">{s}</li>
            ))}
          </ul>
        </FadeUp>
      </div>

      <Compare
        before={toile.src}
        after={final.src}
        beforeLabel={toile.label}
        afterLabel={final.label}
        className="aspect-[4/5] md:aspect-[16/9] rounded-[4px] mb-14"
      />

      <div data-steps className="relative">
        <div className="hidden md:block absolute top-5 left-0 right-0 h-px bg-bone/15">
          <div data-thread className="h-px bg-clay origin-left" />
        </div>
        <ol className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {p.steps.map((s, si) => (
            <li key={s.label}>
              <span className="relative z-10 glass rounded-full inline-flex items-center gap-2 px-4 py-2 eyebrow mb-5">
                <span className="text-clay">{String(si + 1).padStart(2, "0")}</span> {s.label}
              </span>
              <RevealImage src={s.src} alt={s.note} className="aspect-[3/4] rounded-[4px]" delay={si * 0.1} />
              <p className="mt-3 text-sm text-bone/70">{s.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
