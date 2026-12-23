import { useEffect, useRef, useState } from "react";
import { gsap, refreshSoon, reducedMotion } from "../motion/gsap";
import { Rule } from "../motion/Reveal";
import { PageHeader } from "../components/PageHeader";
import { NextSection } from "../components/NextSection";
import { industryProjects } from "../data/content";
import { usePageTitle } from "../components/usePageTitle";

export function Industry() {
  usePageTitle("Industry");
  const [open, setOpen] = useState(0);
  const kinds = Array.from(new Set(industryProjects.map((p) => p.kind)));

  return (
    <>
      <PageHeader
        tag="Industry & live projects"
        lines={["Out in", "the world."]}
        intro="Internships, briefs set by real brands, competitions and craft collaborations: where the studio work meets the industry."
      >
        <div data-fade className="flex flex-wrap gap-2">
          {kinds.map((k) => (
            <span key={k} className="glass rounded-full px-4 py-2 text-sm">{k}</span>
          ))}
        </div>
      </PageHeader>

      <section className="gutter pb-28 md:pb-40">
        <ul>
          {industryProjects.map((p, i) => (
            <Row key={p.title} p={p} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
          <li><Rule /></li>
        </ul>
      </section>
      <NextSection to="/about" label="About" />
    </>
  );
}

function Row({ p, i, open, onToggle }: { p: (typeof industryProjects)[number]; i: number; open: boolean; onToggle: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Smooth height animation for the expanding panel.
  useEffect(() => {
    const el = panel.current!;
    if (first.current || reducedMotion()) {
      first.current = false;
      el.style.height = open ? "auto" : "0px";
      return;
    }
    if (open) {
      gsap.fromTo(el, { height: 0 }, { height: el.scrollHeight, duration: 0.9, ease: "expo.out", onComplete: () => { el.style.height = "auto"; refreshSoon(); } });
      gsap.fromTo(el.querySelectorAll("[data-in]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.9, delay: 0.1 });
    } else {
      gsap.to(el, { height: 0, duration: 0.6, ease: "expo.inOut", onComplete: refreshSoon });
    }
  }, [open]);

  const id = `industry-${i}`;
  return (
    <li>
      <Rule />
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        data-cursor={open ? "Close" : "Open"}
        className="group w-full grid grid-cols-12 gap-4 items-center py-8 md:py-10 text-left"
      >
        <span className="col-span-12 md:col-span-2">
          <span className="glass rounded-full px-3 py-1.5 eyebrow">{p.kind}</span>
        </span>
        <span className={`col-span-10 md:col-span-6 display text-[clamp(1.8rem,3.6vw,3.4rem)] transition-all duration-500 ${open ? "font-serif italic text-clay" : "group-hover:translate-x-3"}`}>
          {p.title}
        </span>
        <span className="hidden md:block col-span-3 text-bone/60">{p.org}</span>
        <span className="col-span-2 md:col-span-1 flex justify-end items-center gap-4">
          <span className="eyebrow hidden md:inline">{p.year}</span>
          <span className={`text-2xl leading-none transition-transform duration-500 ${open ? "rotate-45" : ""}`}>+</span>
        </span>
      </button>
      <div ref={panel} id={id} className="overflow-hidden" style={{ height: 0 }}>
        <div className="grid md:grid-cols-12 gap-8 pb-12">
          <div className="md:col-span-4 md:col-start-3 flex flex-col gap-6">
            <div data-in>
              <p className="eyebrow text-stone mb-2">Role</p>
              <p>{p.role}</p>
            </div>
            <p data-in className="text-lg leading-relaxed text-bone/80">{p.summary}</p>
            <div data-in className="glass rounded-[4px] p-5">
              <p className="eyebrow text-clay mb-2">Outcome</p>
              <p>{p.outcome}</p>
            </div>
          </div>
          <div className="md:col-span-6 grid grid-cols-2 gap-4">
            {p.images.map((src, k) => (
              <img data-in key={k} src={src} alt={`${p.title} — image ${k + 1}`} loading="lazy" className={`w-full object-cover rounded-[4px] ${k ? "aspect-[3/4] mt-10" : "aspect-[3/4]"}`} />
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
