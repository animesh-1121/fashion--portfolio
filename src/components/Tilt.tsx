import { useEffect, useRef, type ReactNode } from "react";
import { gsap, finePointer, reducedMotion } from "../motion/gsap";

/** Card that tilts in 3D toward the pointer, with a moving glass glare. */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    const o = outer.current!, i = inner.current!, gl = glare.current!;
    const rx = gsap.quickTo(i, "rotationX", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(i, "rotationY", { duration: 0.8, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = o.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * max * 2);
      rx(-(y - 0.5) * max * 2);
      gl.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgb(255 255 255 / 0.22), transparent 55%)`;
      gl.style.opacity = "1";
    };
    const leave = () => { rx(0); ry(0); gl.style.opacity = "0"; };
    o.addEventListener("pointermove", move);
    o.addEventListener("pointerleave", leave);
    return () => { o.removeEventListener("pointermove", move); o.removeEventListener("pointerleave", leave); };
  }, [max]);

  return (
    <div ref={outer} className={className} style={{ perspective: 1000 }}>
      <div ref={inner} className="relative h-full will-change-transform" style={{ transformStyle: "preserve-3d" }}>
        {children}
        <div ref={glare} aria-hidden className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 mix-blend-overlay" />
      </div>
    </div>
  );
}
