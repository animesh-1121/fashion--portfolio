import { useState } from "react";
import { gsap, ScrollTrigger } from "../motion/gsap";
import { useGsap } from "../motion/useGsap";
import { FadeUp, Marquee, RevealImage, SplitReveal } from "../motion/Reveal";
import { processSteps, collections } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Process() {
  usePageTitle("Process");
  return (
    <>
      <header className="gutter pt-36 md:pt-44 pb-20 md:pb-32 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-9">
          <p className="eyebrow text-stone mb-6">How I work</p>
          <SplitReveal
            as="h1"
            text={["From archive", "to atelier."]}
            lineClass={(i) => (i ? "italic pl-[10vw]" : "")}
            immediate
            className="display text-[clamp(3.5rem,11vw,11rem)]"
          />
        </div>
        <FadeUp className="md:col-span-3 self-end">
          <p data-fade className="text-lg leading-relaxed text-bone/80">
            Five stages, repeated for every collection. Nothing skips the stand; nothing ships without a fitting.
          </p>
        </FadeUp>
      </header>
      <Steps />
      <Marquee
        items={["Research", "Sketch", "Drape", "Toile", "Fit", "Finish"]}
        className="display italic text-[clamp(3rem,10vw,9rem)] py-10 md:py-16 border-y hairline"
        speed={35}
      />
      <Materials />
    </>
  );
}

/** Sticky image column on the left swaps (with a wipe) as each step scrolls past on the right. */
function Steps() {
  const [active, setActive] = useState(0);
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    const steps = root.querySelectorAll<HTMLElement>("[data-step]");
    steps.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el, start: "top 55%", end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(i),
      });
    });
    if (reduced) return;
    steps.forEach((el) => {
      gsap.from(el.querySelectorAll("[data-step-fade]"), {
        opacity: 0, y: 40, stagger: 0.08, duration: 1.2,
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
    });
  });

  return (
    <section ref={ref} className="gutter grid md:grid-cols-12 gap-10 pb-28 md:pb-40">
      <div className="hidden md:block md:col-span-6">
        <div className="sticky top-24 h-[calc(100svh-8rem)]">
          <div className="relative w-full h-full overflow-hidden">
            {processSteps.map((s, i) => (
              <img
                key={s.n}
                src={s.src}
                alt={s.title}
                className="absolute inset-0 w-full h-full object-cover transition-[clip-path,transform] duration-[1.2s] ease-[var(--ease-in-out-quart)]"
                style={{
                  clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                  transform: i === active ? "scale(1)" : "scale(1.15)",
                  zIndex: i,
                }}
              />
            ))}
            <div className="absolute z-10 left-5 bottom-5 bg-ink text-bone px-4 py-2 eyebrow tabular-nums">
              {processSteps[active].n} / {String(processSteps.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-5 md:col-start-8">
        {processSteps.map((s, i) => (
          <article key={s.n} data-step className="md:min-h-[85svh] flex flex-col justify-center py-14 md:py-0 border-t hairline">
            <div className="md:hidden mb-8">
              <RevealImage src={s.src} alt={s.title} className="aspect-[4/5]" />
            </div>
            <span data-step-fade className={`display text-[clamp(4rem,9vw,8rem)] leading-none transition-colors duration-700 ${active === i ? "text-clay" : "text-sand"}`}>
              {s.n}
            </span>
            <h2 data-step-fade className="display text-[clamp(2.5rem,4.5vw,4.5rem)] mt-4">{s.title}</h2>
            <p data-step-fade className="text-lg leading-relaxed text-bone/75 mt-6 max-w-md">{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Materials() {
  const all = Array.from(new Set(collections.flatMap((c) => c.materials)));
  const swatches = collections.flatMap((c) => c.palette);
  return (
    <section className="gutter py-28 md:py-40 grid md:grid-cols-12 gap-12">
      <div className="md:col-span-5">
        <p className="eyebrow text-stone mb-6">The library</p>
        <SplitReveal as="h2" text={["Materials", "I return to."]} lineClass={(i) => (i ? "italic" : "")} className="display text-[clamp(2.5rem,6vw,6rem)]" />
        <div className="flex flex-wrap gap-2 mt-12">
          {swatches.map((s, i) => (
            <span key={s.hex + i} title={s.name} className="w-9 h-9 rounded-full ring-1 ring-bone/10 transition-transform duration-500 hover:scale-125" style={{ background: s.hex }} />
          ))}
        </div>
      </div>
      <FadeUp as="div" className="md:col-span-6 md:col-start-7">
        <ul>
          {all.map((m, i) => (
            <li data-fade key={m} className="group flex items-baseline justify-between py-5 border-b hairline">
              <span className="display text-2xl md:text-3xl transition-all duration-500 group-hover:font-serif group-hover:italic group-hover:translate-x-3">{m}</span>
              <span className="eyebrow text-stone">{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </FadeUp>
    </section>
  );
}
