import { createContext, useCallback, useContext, useEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gsap, ScrollTrigger, reducedMotion } from "./gsap";
import { closeGate, openGate } from "./gate";
import { lenisRef, scrollToTop } from "./SmoothScroll";
import { getSound } from "./Sound";

type Go = (to: string) => void;
const TransitionCtx = createContext<Go>(() => {});
export const useGo = () => useContext(TransitionCtx);

const titleFor = (path: string) => {
  if (path === "/") return "Index";
  const seg = path.split("/").filter(Boolean).pop() ?? "";
  return seg.replace(/-/g, " ");
};

/** Curtain transition: an ink panel rises to cover, the route swaps, then the panel lifts away. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const curtain = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);
  const path = useRef(pathname);
  path.current = pathname;

  const go = useCallback<Go>((to) => {
    if (busy.current) return;
    if (to === path.current) {
      lenisRef.current ? lenisRef.current.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (reducedMotion()) {
      navigate(to);
      return;
    }
    busy.current = true;
    lenisRef.current?.stop();
    getSound()?.whoosh();
    if (label.current) label.current.textContent = titleFor(to);
    const c = curtain.current!;
    gsap.timeline()
      .set(c, { display: "flex", clipPath: "inset(100% 0% 0% 0%)" })
      .set(label.current, { yPercent: 100 })
      .to(c, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" })
      .to(label.current, { yPercent: 0, duration: 0.6, ease: "expo.out" }, "-=0.35")
      .add(() => {
        closeGate();
        navigate(to);
      })
      .to(label.current, { yPercent: -100, duration: 0.5, ease: "expo.in" }, "+=0.15")
      .to(c, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, "-=0.15")
      .add(() => {
        lenisRef.current?.start();
        openGate();
      }, "-=0.6")
      .add(() => {
        busy.current = false;
        gsap.set(c, { display: "none" });
      });
  }, [navigate]);

  // Reset scroll on every route change (including browser back/forward).
  useEffect(() => {
    scrollToTop();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return (
    <TransitionCtx.Provider value={go}>
      {children}
      <div
        ref={curtain}
        aria-hidden
        className="fixed inset-0 z-[80] bg-ink-soft text-bone items-center justify-center hidden"
      >
        <span className="block overflow-hidden">
          <span ref={label} className="block font-serif italic text-[clamp(2.5rem,7vw,6rem)] capitalize tracking-[-0.02em]">Index</span>
        </span>
      </div>
    </TransitionCtx.Provider>
  );
}

type TLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

/** A link that routes through the curtain transition. Modifier-clicks still open in a new tab. */
export function TLink({ to, onClick, children, ...rest }: TLinkProps) {
  const go = useGo();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
