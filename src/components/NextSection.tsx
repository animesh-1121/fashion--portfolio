import { TLink } from "../motion/Transition";
import { Rule } from "../motion/Reveal";

/** Big "next" link at the end of a section page, so visitors keep moving through the work. */
export function NextSection({ to, label }: { to: string; label: string }) {
  return (
    <section className="gutter pb-24">
      <Rule />
      <TLink to={to} data-cursor="Next" className="group flex flex-col md:flex-row md:items-end justify-between gap-6 pt-14">
        <span className="eyebrow text-stone">Next</span>
        <span className="display text-[clamp(2.75rem,8vw,8rem)] transition-all duration-700 group-hover:font-serif group-hover:italic group-hover:text-clay">
          {label} →
        </span>
      </TLink>
    </section>
  );
}
