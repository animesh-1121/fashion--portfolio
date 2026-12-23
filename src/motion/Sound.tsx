import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Optional sound, generated live with the Web Audio API (no audio files):
 *  · a soft ambient bed — two detuned low tones plus breathy filtered noise
 *  · a faint tick when hovering links, and a whoosh on page transitions
 * Off by default; the choice is remembered. Browsers only allow audio after a click,
 * so the context is created when the visitor turns sound on.
 */

type SoundApi = { on: boolean; toggle: () => void; whoosh: () => void };
const Ctx = createContext<SoundApi>({ on: false, toggle: () => {}, whoosh: () => {} });
export const useSound = () => useContext(Ctx);

let soundApi: SoundApi | null = null;
/** Lets non-React code (the page transition) trigger sounds. */
export const getSound = () => soundApi;

function noiseBuffer(ac: AudioContext, seconds = 2) {
  const b = ac.createBuffer(1, ac.sampleRate * seconds, ac.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  const ac = useRef<AudioContext | null>(null);
  const master = useRef<GainNode | null>(null);
  const ambient = useRef<GainNode | null>(null);
  const lastTick = useRef(0);

  const ensure = () => {
    if (ac.current) return ac.current;
    const a = new AudioContext();
    const m = a.createGain();
    m.gain.value = 0;
    m.connect(a.destination);

    // Ambient bed
    const amb = a.createGain();
    amb.gain.value = 0.5;
    amb.connect(m);
    [55, 82.6, 110.3].forEach((f, i) => {
      const o = a.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = a.createGain();
      g.gain.value = [0.06, 0.035, 0.015][i];
      o.connect(g).connect(amb);
      o.start();
    });
    const n = a.createBufferSource();
    n.buffer = noiseBuffer(a, 4);
    n.loop = true;
    const lp = a.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 500;
    const ng = a.createGain();
    ng.gain.value = 0.02;
    const lfo = a.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = a.createGain();
    lfoGain.gain.value = 250;
    lfo.connect(lfoGain).connect(lp.frequency);
    n.connect(lp).connect(ng).connect(amb);
    n.start();
    lfo.start();

    ac.current = a;
    master.current = m;
    ambient.current = amb;
    return a;
  };

  const fade = (to: number) => {
    const a = ac.current, m = master.current;
    if (!a || !m) return;
    m.gain.cancelScheduledValues(a.currentTime);
    m.gain.setTargetAtTime(to, a.currentTime, 0.6);
  };

  const toggle = useCallback(() => {
    setOn((v) => {
      const next = !v;
      if (next) {
        const a = ensure();
        a.resume();
        fade(0.9);
      } else {
        fade(0);
      }
      localStorage.setItem("sound", next ? "on" : "off");
      return next;
    });
  }, []);

  const tick = useCallback(() => {
    const a = ac.current;
    if (!a || !master.current) return;
    const now = a.currentTime;
    if (now - lastTick.current < 0.06) return;
    lastTick.current = now;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(1900, now);
    o.frequency.exponentialRampToValueAtTime(1100, now + 0.05);
    g.gain.setValueAtTime(0.025, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    o.connect(g).connect(master.current);
    o.start(now);
    o.stop(now + 0.08);
  }, []);

  const whoosh = useCallback(() => {
    const a = ac.current;
    if (!a || !master.current || !on) return;
    const now = a.currentTime;
    const n = a.createBufferSource();
    n.buffer = noiseBuffer(a, 1.5);
    const bp = a.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(200, now);
    bp.frequency.exponentialRampToValueAtTime(2400, now + 0.7);
    bp.frequency.exponentialRampToValueAtTime(300, now + 1.4);
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.12, now + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    n.connect(bp).connect(g).connect(master.current);
    n.start(now);
  }, [on]);

  // Faint tick when hovering interactive elements while sound is on.
  useEffect(() => {
    if (!on) return;
    const over = (e: MouseEvent) => {
      const t = e.target as Element;
      const el = t.closest("a, button");
      if (el && !el.contains(e.relatedTarget as Node)) tick();
    };
    window.addEventListener("mouseover", over);
    return () => window.removeEventListener("mouseover", over);
  }, [on, tick]);

  const api = { on, toggle, whoosh };
  soundApi = api;
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

/** Round glass button with animated equaliser bars. */
export function SoundToggle({ className = "" }: { className?: string }) {
  const { on, toggle } = useSound();
  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      className={`glass rounded-full w-11 h-11 flex items-center justify-center gap-[3px] ${className}`}
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[2px] rounded-full bg-current origin-bottom"
          style={{
            height: 14,
            transform: on ? undefined : "scaleY(0.2)",
            animation: on ? `eq 0.9s ${i * 0.15}s ease-in-out infinite alternate` : "none",
            transition: "transform 0.4s",
          }}
        />
      ))}
      <style>{`@keyframes eq{0%{transform:scaleY(.25)}100%{transform:scaleY(1)}}`}</style>
    </button>
  );
}
