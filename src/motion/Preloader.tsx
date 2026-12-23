import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, reducedMotion } from "./gsap";
import { openGate } from "./gate";
import { lenisRef } from "./SmoothScroll";
import { site } from "../data/content";

/**
 * First-load intro, kept quiet: the name rises into place, a single hairline
 * draws beneath it, then the white panel lifts away to reveal the page.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!reducedMotion()) lenisRef.current?.stop();
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion()) {
      openGate();
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.from("[data-name]", { yPercent: 105, duration: 1.4 }, 0.15)
        .from("[data-role]", { opacity: 0, y: 8, duration: 1 }, 0.55)
        .fromTo("[data-line]", { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power3.inOut" }, 0.4)
        .to("[data-inner]", { opacity: 0, y: -12, duration: 0.6, ease: "power2.in" }, 1.85)
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, 2.2)
        .add(() => {
          document.documentElement.style.overflow = "";
          lenisRef.current?.start();
          openGate();
        }, 2.5)
        .add(() => setDone(true));
      // Wait for fonts so the name doesn't swap mid-animation.
      (document.fonts?.ready ?? Promise.resolve()).then(() => tl.play());
    }, root);
    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] bg-ink text-bone flex items-center justify-center" aria-hidden="true">
      <div data-inner className="flex flex-col items-center text-center">
        <div className="overflow-hidden pb-1">
          <p data-name className="text-[clamp(1.6rem,3.2vw,2.6rem)] tracking-[-0.03em] font-[family-name:var(--font-display)]">
            {site.name}
          </p>
        </div>
        <div className="w-[min(46vw,260px)] h-px bg-bone/10 my-5 overflow-hidden">
          <div data-line className="h-full bg-bone origin-left" />
        </div>
        <p data-role className="eyebrow text-stone">{site.role}</p>
      </div>
    </div>
  );
}
