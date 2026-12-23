import { SplitReveal } from "../motion/Reveal";
import { TLink } from "../motion/Transition";
import { usePageTitle } from "../components/usePageTitle";

export function NotFound() {
  usePageTitle("Not found");
  return (
    <section className="min-h-[100svh] gutter pt-36 pb-20 flex flex-col justify-center gap-10">
      <p className="eyebrow text-stone">Error 404</p>
      <SplitReveal as="h1" text={["Page not found"]} immediate className="display text-[clamp(3rem,10vw,10rem)]" />
      <TLink to="/" className="eyebrow ulink w-fit">← Back to the index</TLink>
    </section>
  );
}
