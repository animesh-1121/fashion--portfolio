import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "../motion/gsap";
import { lenisRef } from "../motion/SmoothScroll";

export type LightboxItem = { src: string; title: string; meta?: string };

/** Full-screen viewer. Esc closes, arrow keys step through, focus stays inside. */
export function Lightbox({ items, index, onClose, onIndex }: { items: LightboxItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    lenisRef.current?.stop();
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    if (!reducedMotion()) {
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index! + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index! - 1 + items.length) % items.length);
      if (e.key === "Tab") {
        const f = root.current!.querySelectorAll<HTMLElement>("button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      lenisRef.current?.start();
      prevFocus?.focus?.();
    };
  }, [open, index, items.length, onClose, onIndex]);

  // Image swap animation between items.
  useEffect(() => {
    if (!open || reducedMotion()) return;
    gsap.fromTo(root.current!.querySelector("[data-lb-img]"), { opacity: 0, scale: 0.96, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "expo.out" });
  }, [index, open]);

  if (!item) return null;
  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[85] bg-ink/85 backdrop-blur-xl flex flex-col"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="gutter pt-6 flex items-center justify-between">
        <span className="eyebrow text-bone/60 tabular-nums">{String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button ref={closeBtn} onClick={onClose} className="glass rounded-full px-5 py-2.5 eyebrow">Close ✕</button>
      </div>
      <div className="flex-1 min-h-0 flex items-center justify-center gap-4 gutter py-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <button onClick={() => onIndex((index! - 1 + items.length) % items.length)} aria-label="Previous" className="glass rounded-full w-12 h-12 shrink-0 hidden sm:flex items-center justify-center">←</button>
        <img data-lb-img src={item.src} alt={item.title} className="max-h-full max-w-full object-contain shadow-2xl" />
        <button onClick={() => onIndex((index! + 1) % items.length)} aria-label="Next" className="glass rounded-full w-12 h-12 shrink-0 hidden sm:flex items-center justify-center">→</button>
      </div>
      <div className="gutter pb-8 flex flex-wrap items-baseline justify-between gap-4">
        <span className="display text-3xl">{item.title}</span>
        {item.meta && <span className="eyebrow text-bone/60">{item.meta}</span>}
      </div>
    </div>
  );
}
