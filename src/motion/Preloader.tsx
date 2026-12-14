import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, reducedMotion } from "./gsap";
import { openGate } from "./gate";
import { lenisRef } from "./SmoothScroll";
import { site } from "../data/content";

/** First-load intro: a seam stitches across, a counter runs to 100, the name rises, then the panel lifts. */
export function Preloader() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Hold smooth scroll still while the intro plays (SmoothScroll mounts just before this).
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
    const counter = { v: 0 };
    const num = root.current!.querySelector<HTMLElement>("[data-count]")!;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from("[data-letter]", { yPercent: 120, duration: 1.1, stagger: 0.035, ease: "expo.out" }, 0.1)
        .fromTo("[data-seam]", { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0.2)
        .to(counter, {
          v: 100,
          duration: 1.8,
          ease: "power2.inOut",
          onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, "0")),
        }, 0.2)
        .to("[data-letter]", { yPercent: -120, duration: 0.7, stagger: 0.02, ease: "expo.in" }, 2.1)
        .to("[data-fade]", { opacity: 0, duration: 0.4 }, 2.2)
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, 2.5)
        .add(() => {
          document.documentElement.style.overflow = "";
          lenisRef.current?.start();
          openGate();
        }, 2.85)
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

  const letters = site.name.split("");
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] bg-ink text-bone flex flex-col justify-between gutter py-8"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <div data-fade className="flex justify-between eyebrow text-bone/60">
        <span>Portfolio</span>
        <span>{new Date().getFullYear()}</span>
      </div>

      <div className="flex flex-col items-center gap-8">
        <div className="display text-[clamp(2.5rem,8vw,7rem)] flex overflow-hidden pb-2">
          {letters.map((l, i) => (
            <span key={i} data-letter className={`inline-block ${l === " " ? "w-[0.3em]" : ""} ${i >= site.first.length ? "italic" : ""}`}>
              {l}
            </span>
          ))}
        </div>
        {/* The seam: a dashed stitch line drawing across */}
        <div data-fade className="w-[min(60vw,520px)] h-px relative overflow-hidden">
          <div
            data-seam
            className="absolute inset-0 origin-left"
            style={{ backgroundImage: "repeating-linear-gradient(90deg, #f3eee5 0 8px, transparent 8px 14px)" }}
          />
        </div>
      </div>

      <div data-fade className="flex justify-between items-end">
        <span className="eyebrow text-bone/60">{site.role}</span>
        <span data-count className="display text-[clamp(3rem,10vw,9rem)] tabular-nums leading-none">000</span>
      </div>
    </div>
  );
}
