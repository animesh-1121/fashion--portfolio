import { RevealImage, SplitReveal, FadeUp } from "../motion/Reveal";
import { TLink } from "../motion/Transition";
import { collections } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

// Editorial grid: alternating sizes and offsets so the page reads like a magazine spread.
const layout = [
  "md:col-span-7",
  "md:col-span-4 md:col-start-9 md:mt-48",
  "md:col-span-5 md:col-start-2",
  "md:col-span-6 md:col-start-7 md:mt-32",
];

export function Collections() {
  usePageTitle("Collections");
  return (
    <div className="pt-36 md:pt-44 pb-32">
      <header className="gutter grid md:grid-cols-12 gap-8 mb-20 md:mb-32">
        <div className="md:col-span-8">
          <p className="eyebrow text-stone mb-6">Work — {collections.length} collections</p>
          <SplitReveal
            as="h1"
            text={["Collections"]}
            immediate
            className="display text-[clamp(4rem,14vw,14rem)]"
          />
        </div>
        <FadeUp className="md:col-span-4 self-end">
          <p data-fade className="text-lg leading-relaxed text-bone/80 max-w-md">
            Four bodies of work from my degree: tailoring, zero-waste draping, natural dye and digital fashion. Each opens into the full story, from first sketch to final look.
          </p>
        </FadeUp>
      </header>

      <div className="gutter grid md:grid-cols-12 gap-x-6 gap-y-24 md:gap-y-16">
        {collections.map((c, i) => (
          <TLink key={c.slug} to={`/collections/${c.slug}`} data-cursor="View" className={`group block ${layout[i % layout.length]}`}>
            <div className="overflow-hidden">
              <RevealImage
                src={c.cover}
                alt={`${c.title} — cover look`}
                className={`${i % 2 ? "aspect-[3/4]" : "aspect-[4/5]"} transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]`}
                parallax={10}
                immediate={i < 2}
                delay={i < 2 ? 0.2 + i * 0.15 : 0}
              />
            </div>
            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow text-stone mb-2">{c.index} — {c.season}</p>
                <h2 className="display text-[clamp(2rem,4vw,3.6rem)] transition-all duration-700 group-hover:font-serif group-hover:italic">{c.title}</h2>
              </div>
              <span className="eyebrow pt-1">{c.year}</span>
            </div>
            <p className="mt-3 text-bone/70 max-w-md">{c.tagline}</p>
          </TLink>
        ))}
      </div>
    </div>
  );
}
