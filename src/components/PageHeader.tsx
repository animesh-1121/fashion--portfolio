import type { ReactNode } from "react";
import { FadeUp, SplitReveal } from "../motion/Reveal";

/** Shared page opening: small label, a clean title and a short intro. */
export function PageHeader({ tag, lines, intro, children }: { tag?: string; lines: string[]; italicLine?: number; intro?: string; children?: ReactNode }) {
  return (
    <header className="gutter pt-36 md:pt-44 pb-14 md:pb-24 grid md:grid-cols-12 gap-8 items-end">
      <div className="md:col-span-8">
        {tag && <p className="eyebrow text-stone mb-6">{tag}</p>}
        <SplitReveal as="h1" text={lines} immediate className="display text-[clamp(3rem,8vw,8rem)]" />
      </div>
      {(intro || children) && (
        <FadeUp className="md:col-span-4 flex flex-col gap-6">
          {intro && <p data-fade className="leading-relaxed text-bone/70">{intro}</p>}
          {children}
        </FadeUp>
      )}
    </header>
  );
}
