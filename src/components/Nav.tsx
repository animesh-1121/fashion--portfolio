import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, reducedMotion } from "../motion/gsap";
import { whenRevealed } from "../motion/gate";
import { lenisRef } from "../motion/SmoothScroll";
import { TLink } from "../motion/Transition";
import { SoundToggle } from "../motion/Sound";
import { disciplines, site } from "../data/content";

export const navLinks = [
  { to: "/work", label: "Work" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const secondary = [{ to: "/collections", label: "Collections" }, ...disciplines.map((d) => ({ to: d.to, label: d.title }))];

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

  // Slide in after the intro, then hide on scroll down / show on scroll up.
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
        gsap.to(h, { yPercent: hide ? -130 : 0, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      },
    });
    return () => { off(); st.kill(); };
  }, []);

  // Menu overlay: frosted panel wipes down, links rise in.
  useEffect(() => {
    const o = overlay.current!;
    if (open) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
      gsap.timeline()
        .set(o, { display: "flex" })
        .fromTo(o, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
        .fromTo(o.querySelectorAll("[data-menu-item]"), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.05, ease: "expo.out" }, "-=0.4")
        .fromTo(o.querySelectorAll("[data-menu-fade]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.6 }, "-=0.7");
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

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/"));

  return (
    <>
      <header ref={header} className="fixed top-0 inset-x-0 z-[70] gutter py-5">
        <nav className="flex items-center justify-between gap-6" aria-label="Main">
          <TLink to="/" className="text-[1.35rem] font-[family-name:var(--font-display)] tracking-[-0.04em] leading-none text-bone" aria-label={`${site.name} — home`}>
            nishita <span className="font-serif italic">bajirao</span>
          </TLink>

          <span className="eyebrow hidden lg:inline tabular-nums text-bone/70">Mumbai — {time} IST</span>

          <div className="flex items-center gap-2">
            <ul className="glass rounded-full hidden md:flex items-center gap-1 p-1">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <TLink
                    to={l.to}
                    aria-current={isActive(l.to) ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm transition-colors duration-500 ${isActive(l.to) ? "bg-bone text-ink" : "hover:bg-white/10"}`}
                  >
                    {l.label}
                  </TLink>
                </li>
              ))}
            </ul>
            <SoundToggle />
            <button
              className="glass rounded-full h-11 px-5 text-sm flex items-center gap-3"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-overlay"
            >
              {open ? "Close" : "Menu"}
              <span className="relative w-4 h-2 flex flex-col justify-between">
                <span className={`h-px bg-current transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
                <span className={`h-px bg-current transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="menu-overlay"
        ref={overlay}
        className="fixed inset-0 z-[65] bg-ink/80 backdrop-blur-2xl text-bone hidden flex-col justify-between gutter pt-28 pb-10"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="grid md:grid-cols-12 gap-10">
          <ul className="md:col-span-8 flex flex-col">
            {[{ to: "/", label: "Index" }, ...navLinks].map((l, i) => (
              <li key={l.to} className="overflow-hidden">
                <TLink to={l.to} data-menu-item className="group flex items-baseline gap-4 display text-[clamp(3rem,10vw,8.5rem)] leading-[1]">
                  <span className="eyebrow text-stone w-8">0{i + 1}</span>
                  <span className={`transition-all duration-500 ${isActive(l.to) ? "font-serif italic text-clay" : "group-hover:font-serif group-hover:italic"}`}>{l.label}</span>
                </TLink>
              </li>
            ))}
          </ul>
          <div className="md:col-span-4 flex flex-col justify-end gap-3">
            <p data-menu-fade className="eyebrow text-stone mb-2">The work</p>
            {secondary.map((l) => (
              <TLink data-menu-fade key={l.to} to={l.to} className={`text-xl md:text-2xl w-fit ulink ${isActive(l.to) ? "text-clay" : ""}`}>
                {l.label}
              </TLink>
            ))}
          </div>
        </div>
        <div data-menu-fade className="flex flex-wrap justify-between gap-4 eyebrow text-bone/70">
          <span className="flex flex-wrap gap-x-6 gap-y-1 normal-case tracking-normal text-base text-bone">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
          </span>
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
