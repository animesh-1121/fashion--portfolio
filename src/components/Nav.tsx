import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, reducedMotion } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { lenisRef } from "../motion/SmoothScroll";
import { TLink } from "../motion/Transition";
import { site } from "../data/content";

export const navLinks = [
  { to: "/collections", label: "Collections" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Nav() {
  const header = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const time = useLocalTime();

  // Fade in after the intro, then hide on scroll down and show on scroll up.
  useLayoutEffect(() => {
    const h = header.current!;
    if (reducedMotion()) return;
    gsap.set(h, { yPercent: -100, opacity: 0 });
    const off = whenRevealed(() => gsap.to(h, { yPercent: 0, opacity: 1, duration: 1.2, delay: 0.4 }));
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > 240;
        gsap.to(h, { yPercent: hide ? -110 : 0, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      },
    });
    return () => { off(); st.kill(); };
  }, []);

  // Menu overlay open / close animation.
  useEffect(() => {
    const o = overlay.current!;
    if (open) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
      gsap.timeline()
        .set(o, { display: "flex" })
        .fromTo(o, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
        .fromTo(o.querySelectorAll("[data-menu-item]"), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: "expo.out" }, "-=0.4")
        .fromTo(o.querySelectorAll("[data-menu-fade]"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.6");
      o.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", esc);
      return () => window.removeEventListener("keydown", esc);
    } else if (o.style.display === "flex") {
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
      gsap.to(o, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut", onComplete: () => { o.style.display = "none"; } });
    }
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to: string) => pathname === to || pathname.startsWith(to + "/");

  return (
    <>
      <header ref={header} className="fixed top-0 inset-x-0 z-[70] gutter py-5 text-white mix-blend-difference">
        <nav className="flex items-center justify-between gap-6" aria-label="Main">
          <TLink to="/" className="display text-[1.35rem] tracking-tight leading-none" aria-label={`${site.name} — home`}>
            {site.first} <span className="italic">{site.last}</span>
          </TLink>

          <span className="eyebrow hidden lg:inline tabular-nums opacity-80">
            Mumbai — {time} IST
          </span>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.to}>
                <TLink to={l.to} className="eyebrow ulink flex items-center gap-2" aria-current={isActive(l.to) ? "page" : undefined}>
                  <span className={`w-1 h-1 rounded-full bg-current transition-transform duration-500 ${isActive(l.to) ? "scale-100" : "scale-0"}`} />
                  {l.label}
                </TLink>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden eyebrow flex items-center gap-3"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-overlay"
          >
            {open ? "Close" : "Menu"}
            <span className="relative w-5 h-2.5 flex flex-col justify-between">
              <span className={`h-px bg-current transition-transform duration-500 ${open ? "translate-y-[4.5px] rotate-45" : ""}`} />
              <span className={`h-px bg-current transition-transform duration-500 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="menu-overlay"
        ref={overlay}
        className="fixed inset-0 z-[65] bg-ink text-bone hidden flex-col justify-between gutter pt-28 pb-10"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <ul className="flex flex-col gap-2">
          {[{ to: "/", label: "Index" }, ...navLinks].map((l, i) => (
            <li key={l.to} className="overflow-hidden">
              <TLink to={l.to} data-menu-item className="flex items-baseline gap-4 display text-[13vw] leading-[1.02]">
                <span className="eyebrow text-stone">0{i + 1}</span>
                <span className={isActive(l.to) || (l.to === "/" && pathname === "/") ? "italic text-clay" : ""}>{l.label}</span>
              </TLink>
            </li>
          ))}
        </ul>
        <div data-menu-fade className="flex flex-col gap-3 eyebrow text-bone/70">
          <a href={`mailto:${site.email}`} className="normal-case tracking-normal text-base text-bone">{site.email}</a>
          <div className="flex gap-6">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
