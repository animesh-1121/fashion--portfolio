import { gsap } from "../motion/gsap";
import { useGsap } from "../motion/useGsap";
import { FadeUp, RevealImage, Rule, SplitReveal } from "../motion/Reveal";
import { about, selectedPress, site } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function About() {
  usePageTitle("About");

  // The portrait counter-scrolls slightly against the bio for depth.
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.matchMedia().add("(min-width: 768px)", () => {
      gsap.to(root.querySelector("[data-portrait]"), {
        yPercent: -12, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    });
  });

  return (
    <>
      <section ref={ref} className="gutter pt-36 md:pt-44 pb-24 md:pb-36 grid md:grid-cols-12 gap-10 md:gap-6">
        <div className="md:col-span-7 flex flex-col justify-between gap-16">
          <div>
            <p className="eyebrow text-stone mb-6">About</p>
            <SplitReveal
              as="h1"
              text={["Made by hand,", "thought through", "on screen."]}
              lineClass={(i) => (i === 1 ? "italic pl-[6vw]" : "")}
              immediate
              className="display text-[clamp(3rem,8vw,8.5rem)]"
            />
          </div>
          <SplitReveal as="p" text={about.intro} immediate delay={0.4} stagger={0.015} className="display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.2] tracking-[-0.015em] max-w-[30ch]" />
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <div data-portrait>
            <RevealImage src={about.portrait} alt={`Portrait of ${site.name}`} className="aspect-[3/4]" immediate delay={0.3} eager />
          </div>
          <FadeUp className="mt-8 flex flex-col gap-5 text-bone/80 leading-relaxed">
            {about.bio.map((p, i) => <p data-fade key={i}>{p}</p>)}
            <a data-fade href={`mailto:${site.email}`} className="eyebrow ulink w-fit text-bone mt-2">Download CV on request →</a>
          </FadeUp>
        </div>
      </section>

      <section className="gutter pb-28 md:pb-40 grid md:grid-cols-12 gap-10">
        <p className="md:col-span-3 eyebrow text-stone">(Education & experience)</p>
        <ul className="md:col-span-9">
          {about.cv.map((row) => (
            <li key={row.title}>
              <Rule />
              <FadeUp className="grid grid-cols-12 gap-4 py-6 md:py-8 items-baseline">
                <span data-fade className="col-span-12 md:col-span-3 eyebrow text-stone tabular-nums">{row.year}</span>
                <span data-fade className="col-span-12 md:col-span-6 display text-2xl md:text-4xl">{row.title}</span>
                <span data-fade className="col-span-12 md:col-span-3 text-bone/70 md:text-right">{row.place}</span>
              </FadeUp>
            </li>
          ))}
          <li><Rule /></li>
        </ul>
      </section>

      <section className="bg-bone text-ink gutter py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <p className="md:col-span-3 eyebrow text-stone">(Capabilities)</p>
          <SplitReveal as="h2" text={["What I bring", "to a studio."]} lineClass={(i) => (i ? "italic text-clay" : "")} className="md:col-span-9 display text-[clamp(2.5rem,6vw,6rem)]" />
        </div>
        <div className="grid md:grid-cols-12 gap-12">
          {Object.entries(about.skills).map(([group, items], gi) => (
            <FadeUp key={group} className={`md:col-span-3 ${gi === 0 ? "md:col-start-4" : ""}`} delay={gi * 0.1}>
              <p data-fade className="eyebrow text-stone mb-6">{group}</p>
              <ul className="flex flex-col gap-3">
                {items.map((s) => (
                  <li data-fade key={s} className="display text-2xl">{s}</li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
        <FadeUp className="mt-24 pt-10 border-t border-ink/15 flex flex-wrap gap-x-10 gap-y-3 eyebrow text-ink/70">
          <span data-fade className="text-stone">Recognition</span>
          {selectedPress.map((p) => <span data-fade key={p}>{p}</span>)}
        </FadeUp>
      </section>
    </>
  );
}
