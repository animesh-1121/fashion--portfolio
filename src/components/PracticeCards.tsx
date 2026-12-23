import { TLink } from "../motion/Transition";
import { disciplines } from "../data/content";

/** Image cards linking to Illustration, Draping & Construction, Digital and Industry. */
export function PracticeCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {disciplines.map((d) => (
        <TLink key={d.to} to={d.to} className="group relative block overflow-hidden rounded-[4px] aspect-[3/4]">
          <img
            src={d.cover}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover brightness-[0.6] transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110"
          />
          <div className="relative h-full flex flex-col justify-between p-6 text-paper">
            <span className="glass rounded-full w-fit px-3 py-1.5 eyebrow">{d.n}</span>
            <div>
              <h3 className="display text-4xl mb-3">{d.title}</h3>
              <p className="text-paper/85 text-sm leading-relaxed">{d.text}</p>
            </div>
          </div>
        </TLink>
      ))}
    </div>
  );
}
