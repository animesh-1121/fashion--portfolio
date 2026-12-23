import type { ReactNode } from "react";
import { FadeUp, SplitReveal } from "../motion/Reveal";

/** Shared page opening: a glowing tag, a split-reveal headline and a short intro. */
export function PageHeader({ tag, lines, italicLine = 1, intro, children }: { tag: string; lines: string[]; italicLine?: number; intro?: string; children?: ReactNode }) {
  return (
    <header className="gutter pt-36 md:pt-44 pb-16 md:pb-28 grid md:grid-cols-12 gap-8">
      <div className="md:col-span-8">
        <p className="tag text-bone/70 mb-8">{tag}</p>
        <SplitReveal
          as="h1"
          text={lines}
          immediate
          lineClass={(i) => (i === italicLine ? "italic text-clay" : "")}
          className="display text-[clamp(3.5rem,10.5vw,10.5rem)]"
        />
      </div>
      {(intro || children) && (
        <FadeUp className="md:col-span-4 self-end flex flex-col gap-6">
          {intro && <p data-fade className="text-lg leading-relaxed text-bone/75">{intro}</p>}
          {children}
        </FadeUp>
      )}
    </header>
  );
}
