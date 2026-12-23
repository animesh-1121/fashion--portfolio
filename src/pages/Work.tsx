import { DepthImage } from "../motion/DepthImage";
import { Rule } from "../motion/Reveal";
import { TLink } from "../motion/Transition";
import { PageHeader } from "../components/PageHeader";
import { Tilt } from "../components/Tilt";
import { collections, disciplines } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Work() {
  usePageTitle("Work");
  return (
    <>
      <PageHeader
        tag="Index of work"
        lines={["Everything", "I make."]}
        intro="Four collections, plus the skills behind them: drawing, draping and construction, digital design, and work with industry."
      />

      {/* Collections as large cinematic cards */}
      <section className="gutter pb-24 md:pb-36">
        <div className="flex items-end justify-between mb-8">
          <h2 className="display text-[clamp(2rem,4vw,3.5rem)]">Collections</h2>
          <TLink to="/collections" className="eyebrow ulink">All collections →</TLink>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {collections.map((c) => (
            <TLink key={c.slug} to={`/collections/${c.slug}`} data-cursor="View" className="group block">
              <div className="relative">
                <DepthImage src={c.cover} alt={c.title} className="aspect-[4/5] md:aspect-[5/6] rounded-[4px]" />
                <span className="glass absolute right-4 bottom-4 rounded-full px-4 py-2 eyebrow opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  View collection
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="display text-[clamp(1.8rem,3vw,2.8rem)] transition-all duration-500 group-hover:font-serif group-hover:italic">{c.title}</h3>
                <span className="eyebrow text-stone">{c.season} · {c.year}</span>
              </div>
            </TLink>
          ))}
        </div>
      </section>

      {/* Disciplines as tilting glass cards */}
      <section className="gutter pb-28 md:pb-40">
        <Rule className="mb-12" />
        <h2 className="display text-[clamp(2rem,4vw,3.5rem)] mb-10">Craft & <span className="italic">practice</span></h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {disciplines.map((d) => (
            <Tilt key={d.to} className="h-full">
              <TLink to={d.to} data-cursor="Open" className="group relative block h-full overflow-hidden rounded-[4px] aspect-[3/4]">
                <img src={d.cover} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover brightness-[0.6] transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
                <div className="relative h-full flex flex-col justify-between p-6 text-paper" style={{ transform: "translateZ(40px)" }}>
                  <span className="glass rounded-full w-fit px-3 py-1.5 eyebrow">{d.n}</span>
                  <div>
                    <h3 className="display text-4xl mb-3">{d.title}</h3>
                    <p className="text-paper/85 text-sm leading-relaxed">{d.text}</p>
                  </div>
                </div>
              </TLink>
            </Tilt>
          ))}
        </div>
      </section>
    </>
  );
}
