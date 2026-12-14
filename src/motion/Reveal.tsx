import { createElement, Fragment, useRef, useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger, refreshSoon } from "./gsap";
import { whenRevealed } from "./gate";
import { useGsap } from "./useGsap";

type Tag = "h1" | "h2" | "h3" | "p" | "div" | "span";

type SplitProps = {
  /** A string is split into words; an array is treated as explicit lines. */
  text: string | string[];
  as?: Tag;
  className?: string;
  /** Per-line classes, used with an array of lines (e.g. to indent or italicise a line). */
  lineClass?: (i: number) => string;
  delay?: number;
  stagger?: number;
  /** Play as soon as the page is revealed instead of on scroll. */
  immediate?: boolean;
};

/** Masked text reveal: each word or line slides up from behind its own mask. */
export function SplitReveal({ text, as = "div", className = "", lineClass, delay = 0, stagger, immediate }: SplitProps) {
  const isLines = Array.isArray(text);
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    const inners = root.querySelectorAll(".line-inner");
    if (reduced) return;
    gsap.set(inners, { yPercent: 115, rotate: isLines ? 0 : 3 });
    const play = () =>
      gsap.to(inners, { yPercent: 0, rotate: 0, duration: 1.3, ease: "expo.out", stagger: stagger ?? (isLines ? 0.1 : 0.03), delay });
    if (immediate) return whenRevealed(play);
    let st: ScrollTrigger | undefined;
    const off = whenRevealed(() => {
      st = ScrollTrigger.create({ trigger: root, start: "top 88%", once: true, onEnter: play });
    });
    return () => { off(); st?.kill(); };
  }, [JSON.stringify(text)]);

  const label = isLines ? (text as string[]).join(" ") : (text as string);
  const content = isLines
    ? (text as string[]).map((line, i) => (
        <span key={i} className={`line-mask ${lineClass?.(i) ?? ""}`}>
          <span className="line-inner">{line}</span>
        </span>
      ))
    : (text as string).split(" ").map((w, i, arr) => (
        <Fragment key={i}>
          <span className="line-mask !inline-block align-top">
            <span className="line-inner">{w}</span>
          </span>
          {i < arr.length - 1 ? " " : null}
        </Fragment>
      ));

  return createElement(as, { ref, className, "aria-label": label }, <span aria-hidden="true">{content}</span>);
}

/** Words brighten one after another as the paragraph scrolls through the viewport. */
export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useGsap<HTMLParagraphElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.fromTo(root.querySelectorAll("[data-w]"), { opacity: 0.14 }, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: root, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  }, [text]);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w>{w} </span>
      ))}
    </p>
  );
}

type ImgProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Parallax travel as a percentage of the frame height (0 = none). */
  parallax?: number;
  delay?: number;
  immediate?: boolean;
  eager?: boolean;
  children?: ReactNode;
};

/** Image that unveils with a clip-path wipe and settles from a slight zoom, with optional parallax. */
export function RevealImage({ src, alt, className = "", imgClassName = "", parallax = 0, delay = 0, immediate, eager, children }: ImgProps) {
  const ref = useGsap<HTMLDivElement>(({ reduced, root }) => {
    const frame = root.querySelector("[data-frame]");
    const im = root.querySelector("img");
    const mover = root.querySelector("[data-par]");
    if (reduced) return;
    if (parallax) {
      gsap.fromTo(mover, { yPercent: -parallax }, {
        yPercent: parallax, ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
    gsap.set(frame, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(im, { scale: 1.3 });
    const play = () => {
      gsap.to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay });
      gsap.to(im, { scale: 1, duration: 2.2, ease: "expo.out", delay: delay + 0.15 });
    };
    if (immediate) return whenRevealed(play);
    let st: ScrollTrigger | undefined;
    const off = whenRevealed(() => {
      st = ScrollTrigger.create({ trigger: root, start: "top 90%", once: true, onEnter: play });
    });
    return () => { off(); st?.kill(); };
  }, [src]);

  const pad = parallax ? `${parallax}%` : "0%";
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div data-frame className="absolute inset-0 overflow-hidden">
        <div data-par className="absolute inset-x-0" style={{ top: `-${pad}`, bottom: `-${pad}` }}>
          <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onLoad={refreshSoon}
            className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
          />
        </div>
      </div>
      {children}
    </div>
  );
}

/** Generic fade-up for small UI pieces. Children with [data-fade] are staggered. */
export function FadeUp({ children, className = "", delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: Tag }) {
  const ref = useGsap<HTMLElement>(({ reduced, root }) => {
    if (reduced) return;
    const items = root.querySelectorAll("[data-fade]");
    const targets = items.length ? items : [root];
    gsap.set(targets, { opacity: 0, y: 30 });
    let st: ScrollTrigger | undefined;
    const off = whenRevealed(() => {
      st = ScrollTrigger.create({
        trigger: root, start: "top 92%", once: true,
        onEnter: () => gsap.to(targets, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, delay, ease: "expo.out" }),
      });
    });
    return () => { off(); st?.kill(); };
  });
  return createElement(as, { ref, className }, children);
}

/** Hairline that draws itself across when scrolled into view. */
export function Rule({ className = "" }: { className?: string }) {
  const ref = useGsap<HTMLDivElement>(({ reduced, root }) => {
    if (reduced) return;
    gsap.fromTo(root, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: root, start: "top 95%", once: true } });
  });
  return <div ref={ref} className={`h-px bg-current opacity-20 origin-left ${className}`} />;
}

/** Endless horizontal ticker. Direction flips with scroll direction for a bit of life. */
export function Marquee({ items, className = "", speed = 40 }: { items: string[]; className?: string; speed?: number }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        if (track.current) track.current.style.animationDirection = self.direction === 1 ? "normal" : "reverse";
      },
    });
    return () => st.kill();
  }, []);
  const row = items.map((t, i) => (
    <span key={i} className="flex items-center shrink-0">
      <span className="px-[0.4em]">{t}</span>
      <span className="text-clay text-[0.4em] px-[0.6em]">✦</span>
    </span>
  ));
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-label={items.join(", ")}>
      <div ref={track} aria-hidden className="marquee-track inline-flex" style={{ ["--marquee-speed" as string]: `${speed}s` }}>
        {row}
        {row}
      </div>
    </div>
  );
}

/** Pulls its child toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, [strength]);
  return <span ref={ref} className={`inline-block ${className}`}>{children}</span>;
}
