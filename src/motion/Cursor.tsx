import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { gsap, finePointer, reducedMotion } from "./gsap";

/**
 * Two-part cursor: a small dot that tracks exactly, and a ring that trails.
 * Any element with data-cursor="Label" turns the ring into a filled disc showing the label.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);
  const { pathname } = useLocation();
  const currentRef = useRef("");

  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    return () => document.documentElement.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const d = dot.current!, r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3" });

    let hoverLink = false;

    const move = (e: MouseEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      gsap.to([d, r], { opacity: 1, duration: 0.3, overwrite: "auto" });
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element;
      const withLabel = t.closest<HTMLElement>("[data-cursor]");
      const next = withLabel?.dataset.cursor ?? "";
      const link = !!t.closest("a, button, [role=button], input, textarea, label");
      if (next !== currentRef.current) {
        currentRef.current = next;
        setLabel(next);
        gsap.to(r, { width: next ? 96 : 36, height: next ? 96 : 36, backgroundColor: next ? "#111111" : "rgba(0,0,0,0)", borderColor: next ? "#111111" : "#7a766f", duration: 0.5, ease: "expo.out" });
        gsap.to(d, { scale: next ? 0 : 1, duration: 0.3 });
      }
      if (!next && link !== hoverLink) {
        hoverLink = link;
        gsap.to(r, { width: link ? 56 : 36, height: link ? 56 : 36, duration: 0.5, ease: "expo.out" });
      }
    };
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.3 });
    const down = () => gsap.to(r, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.4, ease: "elastic.out(1,0.5)" });

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [enabled]);

  // Reset the label when the page changes under a hovered element.
  useEffect(() => {
    if (!enabled) return;
    currentRef.current = "";
    setLabel("");
    gsap.to(ring.current, { width: 36, height: 36, backgroundColor: "rgba(0,0,0,0)", borderColor: "#7a766f", duration: 0.3 });
    gsap.to(dot.current, { scale: 1, duration: 0.3 });
  }, [pathname, enabled]);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="fixed top-0 left-0 z-[95] pointer-events-none rounded-full border border-stone flex items-center justify-center"
        style={{ width: 36, height: 36 }}
      >
        <span className="eyebrow text-[10px] text-paper">{label}</span>
      </div>
      <div ref={dot} aria-hidden className="fixed top-0 left-0 z-[96] pointer-events-none w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
    </>
  );
}
