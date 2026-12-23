import { useCallback, useState } from "react";
import { gsap } from "../motion/gsap";
import { useGsap } from "../motion/useGsap";
import { RevealImage } from "../motion/Reveal";
import { PageHeader } from "../components/PageHeader";
import { Lightbox } from "../components/Lightbox";
import { NextSection } from "../components/NextSection";
import { illustrations } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Illustration() {
  usePageTitle("Illustration");
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  // Columns drift at different speeds while scrolling, like pages on a wall.
  const ref = useGsap<HTMLDivElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.matchMedia().add("(min-width: 768px)", () => {
      root.querySelectorAll<HTMLElement>("[data-col]").forEach((col, i) => {
        gsap.to(col, {
          yPercent: [-6, 6, -10][i % 3], ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
  });

  const cols = [0, 1, 2].map((c) => illustrations.map((it, i) => ({ ...it, i })).filter((x) => x.i % 3 === c));

  return (
    <>
      <PageHeader
        tag="Fashion illustration"
        lines={["Drawn", "by hand."]}
        intro="Croquis, line-ups and studies. Drawing is where every collection starts, before a single pin goes into cloth."
      />
      <section className="gutter pb-28 md:pb-40">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 items-start">
          {cols.map((col, ci) => (
            <div key={ci} data-col className={`flex flex-col gap-4 md:gap-6 ${ci === 1 ? "md:pt-24" : ""} ${ci === 2 ? "hidden md:flex" : ""}`}>
              {col.map((it) => (
                <figure key={it.i}>
                  <button onClick={() => setOpen(it.i)} data-cursor="Open" className="group block w-full text-left">
                    <RevealImage
                      src={it.src}
                      alt={it.title}
                      className={`${it.i % 2 ? "aspect-[3/4]" : "aspect-[4/5]"} rounded-[4px] transition-transform duration-700 group-hover:scale-[0.98]`}
                    />
                    <figcaption className="mt-3 flex justify-between gap-3">
                      <span className="text-bone/90">{it.title}</span>
                      <span className="eyebrow text-stone hidden sm:inline">{it.meta.split("·")[1]?.trim()}</span>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>
          ))}
          {/* On small screens the third column's drawings join the first two */}
          <div className="contents md:hidden">
            {cols[2].map((it) => (
              <figure key={`m${it.i}`}>
                <button onClick={() => setOpen(it.i)} className="block w-full text-left">
                  <RevealImage src={it.src} alt={it.title} className="aspect-[3/4] rounded-[4px]" />
                  <figcaption className="mt-3 text-bone/90">{it.title}</figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Lightbox items={illustrations} index={open} onClose={close} onIndex={setOpen} />
      <NextSection to="/draping" label="Draping & Construction" />
    </>
  );
}
