import { FadeUp, RevealImage, SplitReveal } from "../motion/Reveal";
import { about, site } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";
import { PracticeCards } from "../components/PracticeCards";
import { TLink } from "../motion/Transition";

export function About() {
  usePageTitle("About");

  return (
    <>
      <section className="gutter pt-32 md:pt-40 pb-20 md:pb-28 grid md:grid-cols-12 gap-10 md:gap-8 items-start">
        <div className="md:col-span-7">
          <p className="eyebrow text-stone mb-5">B.Des Fashion Design · Pearl Academy</p>
          <SplitReveal as="h1" text={["About"]} immediate className="display text-[clamp(3rem,7vw,7rem)]" />
          <SplitReveal
            as="p"
            text={about.intro}
            immediate
            delay={0.3}
            stagger={0.015}
            className="mt-8 text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.25] tracking-[-0.02em] max-w-[32ch]"
          />
          <FadeUp className="mt-10 grid sm:grid-cols-2 gap-6 text-bone/75 leading-relaxed max-w-2xl">
            {about.bio.map((p, i) => <p data-fade key={i}>{p}</p>)}
          </FadeUp>
          <FadeUp className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t hairline pt-6 max-w-2xl">
            <div data-fade>
              <p className="eyebrow text-stone mb-2">Based in</p>
              <p>{site.location}</p>
            </div>
            <div data-fade>
              <p className="eyebrow text-stone mb-2">Focus</p>
              <p>{site.discipline}</p>
            </div>
            <div data-fade>
              <p className="eyebrow text-stone mb-2">CV</p>
              <a href={`mailto:${site.email}?subject=CV%20request`} className="ulink">On request →</a>
            </div>
          </FadeUp>
        </div>
        <div className="md:col-span-5">
          <RevealImage src={about.portrait} alt={`Portrait of ${site.name}`} className="aspect-[4/5] bg-ink-soft" imgClassName="object-[68%_50%]" immediate delay={0.2} eager />
        </div>
      </section>

      <section className="gutter pb-24 md:pb-32">
        <div className="grid md:grid-cols-12 gap-6 md:gap-8 border-t hairline pt-8">
          <p className="md:col-span-3 eyebrow text-stone">Education</p>
          <ul className="md:col-span-9">
            {about.cv.map((row) => (
              <li key={row.title} className="grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-12 md:col-span-6 text-2xl md:text-3xl tracking-[-0.02em]">{row.title}</span>
                <span className="col-span-6 md:col-span-3 text-bone/70">{row.place}</span>
                <span className="col-span-6 md:col-span-3 eyebrow text-stone md:text-right">{row.year}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-8 border-t hairline pt-8 mt-16">
          <p className="md:col-span-3 eyebrow text-stone">Skills</p>
          <div className="md:col-span-9 grid sm:grid-cols-3 gap-10">
            {Object.entries(about.skills).map(([group, items]) => (
              <FadeUp key={group}>
                <p data-fade className="text-sm text-stone mb-4">{group}</p>
                <ul className="flex flex-col gap-2">
                  {items.map((s) => (
                    <li data-fade key={s} className="text-lg">{s}</li>
                  ))}
                </ul>
              </FadeUp>
            ))}
          </div>
        </div>

        <div className="border-t hairline pt-8 mt-16">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="eyebrow text-stone mb-3">Beyond the collections</p>
              <h2 className="display text-[clamp(2rem,4vw,3.5rem)]">Craft & practice</h2>
            </div>
            <TLink to="/work" className="eyebrow ulink shrink-0">All work →</TLink>
          </div>
          <PracticeCards />
        </div>
      </section>
    </>
  );
}
