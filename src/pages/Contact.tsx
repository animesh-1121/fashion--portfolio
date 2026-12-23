import { useState, type FormEvent } from "react";
import { FadeUp, Magnetic, RevealImage, SplitReveal } from "../motion/Reveal";
import { site } from "../data/content";
import { img } from "../data/images";
import { usePageTitle } from "../components/usePageTitle";

const reasons = ["Internship", "Collaboration", "Commission", "Just saying hello"];

export function Contact() {
  usePageTitle("Contact");
  const [copied, setCopied] = useState(false);
  const [reason, setReason] = useState(reasons[0]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  // No backend: the form opens the visitor's email app with everything filled in.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${reason} — from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="gutter pt-36 md:pt-44 pb-28 md:pb-36">
      <p className="eyebrow text-stone mb-6">Internships · Collaborations</p>
      <SplitReveal
        as="h1"
        text={["Contact"]}
        lineClass={(i) => (i ? "italic text-clay pl-[12vw]" : "")}
        immediate
        className="display text-[clamp(4.5rem,17vw,17rem)]"
      />

      <div className="mt-16 md:mt-24 grid md:grid-cols-12 gap-14">
        <div className="md:col-span-5 flex flex-col gap-12">
          <FadeUp className="flex flex-col gap-4">
            <p data-fade className="eyebrow text-stone">Write to me</p>
            <Magnetic strength={0.15}>
              <button
                data-fade
                onClick={copy}
                data-cursor={copied ? "Copied" : "Copy"}
                className="display text-[clamp(1.6rem,3.4vw,3rem)] text-left ulink"
              >
                {site.email}
              </button>
            </Magnetic>
            <span data-fade className="eyebrow text-clay h-4" aria-live="polite">{copied ? "Copied to clipboard" : ""}</span>
          </FadeUp>

          <FadeUp className="grid grid-cols-2 gap-8">
            <div data-fade className="flex flex-col gap-3">
              <span className="eyebrow text-stone">Phone</span>
              <a href={site.phoneHref} className="ulink w-fit">{site.phone}</a>
              <span className="eyebrow text-stone mt-4">Elsewhere</span>
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink w-fit">{s.label} — @nishitabajirao_</a>
              ))}
            </div>
            <div data-fade className="flex flex-col gap-3">
              <span className="eyebrow text-stone">Based in</span>
              <span>{site.location}</span>
              <span className="text-bone/70">{site.status}</span>
            </div>
          </FadeUp>

          <RevealImage src={img.table} alt="Cutting table with muslin and tools" className="aspect-[4/3] hidden md:block" parallax={8} />
        </div>

        <FadeUp as="div" className="md:col-span-6 md:col-start-7">
          <form onSubmit={submit} className="flex flex-col gap-10">
            <fieldset data-fade>
              <legend className="eyebrow text-stone mb-5">I'm reaching out about</legend>
              <div className="flex flex-wrap gap-3">
                {reasons.map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setReason(r)}
                    aria-pressed={reason === r}
                    className={`px-5 py-2.5 rounded-full border text-sm transition-colors duration-500 ${reason === r ? "bg-bone text-ink border-bone" : "border-bone/20 hover:border-bone"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </fieldset>
            <Field name="name" label="Your name" />
            <Field name="email" label="Email" type="email" />
            <Field name="message" label="Tell me a little about it" textarea />
            <div data-fade>
              <Magnetic strength={0.3}>
                <button type="submit" className="group relative overflow-hidden rounded-full bg-bone text-ink px-10 py-5 eyebrow">
                  <span className="absolute inset-0 bg-clay translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[var(--ease-out-expo)]" />
                  <span className="relative">Send message →</span>
                </button>
              </Magnetic>
            </div>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", textarea }: { name: string; label: string; type?: string; textarea?: boolean }) {
  const cls =
    "peer w-full bg-transparent border-0 border-b border-bone/20 py-3 text-xl outline-none focus:border-bone transition-colors placeholder-transparent";
  return (
    <label data-fade className="relative block pt-5">
      {textarea ? (
        <textarea name={name} required rows={4} placeholder={label} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required placeholder={label} className={cls} />
      )}
      <span className="absolute left-0 top-8 text-bone/50 text-xl transition-all duration-500 ease-[var(--ease-out-expo)] pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:tracking-[0.2em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-[0.2em] peer-[:not(:placeholder-shown)]:uppercase">
        {label}
      </span>
      {/* Animated focus underline */}
      <span className="absolute left-0 right-0 bottom-0 h-px bg-clay scale-x-0 origin-left transition-transform duration-700 ease-[var(--ease-out-expo)] peer-focus:scale-x-100" />
    </label>
  );
}
