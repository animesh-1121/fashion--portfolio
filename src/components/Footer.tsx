import { useLocation } from "react-router-dom";
import { gsap } from "../motion/gsap";
import { useGsap } from "../motion/useGsap";
import { Magnetic, SplitReveal } from "../motion/Reveal";
import { TLink } from "../motion/Transition";
import { lenisRef } from "../motion/SmoothScroll";
import { navLinks, useLocalTime } from "./Nav";
import { site } from "../data/content";

export function Footer() {
  const { pathname } = useLocation();
  const time = useLocalTime();
  const compact = pathname === "/contact";

  // The giant wordmark rises into place as the footer scrolls in.
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.fromTo(root.querySelectorAll("[data-mark]"), { yPercent: 60 }, {
      yPercent: 0, ease: "none", stagger: 0.04,
      scrollTrigger: { trigger: root.querySelector("[data-wordmark]"), start: "top bottom", end: "bottom bottom", scrub: true },
    });
  }, [pathname]);

  const toTop = () => (lenisRef.current ? lenisRef.current.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer ref={ref} className="relative bg-ink-soft text-bone overflow-hidden border-t border-bone/10">
      {!compact && (
        <div className="gutter pt-28 md:pt-40 pb-20 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-9">
            <p className="eyebrow text-stone mb-8">Next step</p>
            <SplitReveal
              as="h2"
              text={["Let's make", "something worth", "keeping."]}
              lineClass={(i) => (i === 2 ? "italic text-clay" : "")}
              className="display text-[clamp(3rem,9vw,9.5rem)]"
            />
          </div>
          <div className="md:col-span-3 flex md:justify-end">
            <Magnetic strength={0.4}>
              <TLink
                to="/contact"
                data-cursor="Say hi"
                className="group relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-bone text-paper flex items-center justify-center overflow-hidden"
              >
                <span className="absolute inset-0 bg-bone scale-0 rounded-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-100" />
                <span className="relative eyebrow group-hover:text-ink transition-colors duration-500">Get in touch</span>
              </TLink>
            </Magnetic>
          </div>
        </div>
      )}

      <div className={`gutter grid grid-cols-2 md:grid-cols-4 gap-10 py-12 border-t border-bone/15 ${compact ? "pt-20" : ""}`}>
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-stone">Contact</span>
          <a href={`mailto:${site.email}`} className="ulink w-fit break-all">{site.email}</a>
          <a href={site.phoneHref} className="ulink w-fit">{site.phone}</a>
        </div>
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-stone">Elsewhere</span>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink w-fit">{s.label}</a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-stone">Pages</span>
          {navLinks.map((l) => (
            <TLink key={l.to} to={l.to} className="ulink w-fit">{l.label}</TLink>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-stone">Studio</span>
          <span>{site.location}</span>
          <span className="tabular-nums text-bone/70">{time} IST</span>
        </div>
      </div>

      <div data-wordmark className="gutter overflow-hidden" aria-hidden>
        <div className="display text-[15.2vw] leading-[0.8] whitespace-nowrap flex justify-between translate-y-[6%]">
          {site.name.split("").map((c, i) => (
            <span key={i} data-mark className={`inline-block ${c === " " ? "w-[0.2em]" : ""} ${i > site.first.length ? "italic" : ""}`}>{c}</span>
          ))}
        </div>
      </div>

      <div className="gutter py-6 flex flex-wrap gap-4 justify-between eyebrow text-stone border-t border-bone/15 relative bg-ink">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="hidden sm:inline">{site.discipline}</span>
        <button onClick={toTop} className="ulink">Back to top ↑</button>
      </div>
    </footer>
  );
}
