import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Collections: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
{/*  Top Curatorial Header Section  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-lg lg:pt-space-xl pb-space-lg">
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-space-md border-b border-primary-container/[0.08]">
<div className="max-w-2xl">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.25em] text-[#9AA88F] block mb-space-xs">
          02 / ARCHIVE
        </span>
<h1 className="font-headline-xl text-headline-xl text-primary-container font-light tracking-tight mt-1">
          Selected Collections
        </h1>
<p className="font-body-lg text-body-lg text-secondary font-light mt-space-sm max-w-xl">
          A curation of seasonal studies exploring drape, form, and organic dyes.
        </p>
</div>
{/*  Atelier Index Metadata & Switcher  */}
<div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-space-xs text-right">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-on-surface-variant/70">
          Curated Cycle 2024 — 2025
        </span>
<div className="flex items-center gap-space-xs text-secondary font-body-sm text-body-sm">
<span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C27C5B]"></span>
<span>3 Complete Portfolios In Catalogue</span>
</div>
</div>
</div>
</section>
{/*  Collections Curated Editorial Layout  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-lg">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter lg:gap-gutter-desktop items-start">
{/*  Card 1: Kora: Unbleached Reverie (Large Asymmetric Anchor)  */}
<div className="lg:col-span-7 flex flex-col group cursor-pointer bg-surface-container p-space-md md:p-space-lg transition-colors duration-500 hover:bg-[#eae3d5]/70">
{/*  Image Canvas Container  */}
<div className="w-full aspect-[4/5] overflow-hidden relative bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" data-alt="Editorial fashion photography featuring an architectural draped coat made of raw unbleached oyster-silk. Soft natural studio daylight against a warm neutral plaster wall, minimalist sculptural silhouette with subtle textured folds, high-end museum lookbook aesthetic in ivory, oatmeal, and bone tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7lhPJcXHAE-ywI7yrrvw2835-GJDR49uinu5W-LBhtUalqGckadFOeRPYOBJYqPh2MqfUduvkezb1MQPxGGsoxQs4REiCl8q8n3-MkBzIONJ-3dt47SHn559iyxYhr3qY32AEJpU17VxQVt9V7q9j3Lu0D5v3BtP7kDSZePq4MNvw9HWu1VJrxyBoCTcAp1jt_gIB3Ya99xH02VwAnE9H5d2JUx3YQZDQbLzSTaE"/>
<div className="absolute top-4 right-4 bg-surface/85 backdrop-blur-md px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-label-eyebrow text-primary">
            Look 01 / 06
          </div>
</div>
{/*  Typography & Metadata Block  */}
<div className="mt-space-md flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F]">
              Spring / Summer 2025
            </span>
<span className="font-body-sm text-body-sm text-secondary font-light">
              N° 01
            </span>
</div>
{/*  Collection Title with interactive dusty-rose underline  */}
<div className="inline-block self-start relative pt-1">
<h2 className="font-headline-lg text-headline-lg text-primary-container font-normal leading-tight">
              Kora: Unbleached Reverie
            </h2>
<span className="block h-[1px] w-0 bg-[#C9908A] transition-all duration-500 ease-out group-hover:w-full mt-1.5"></span>
</div>
{/*  Material & Construction Specs  */}
<div className="mt-space-xs pt-space-xs border-t border-primary-container/[0.06] flex flex-wrap items-center justify-between gap-y-2 text-secondary font-body-sm text-body-sm">
<span>6 looks — zero-waste pattern making</span>
<span className="text-on-surface-variant font-light text-[0.8125rem]">Handspun Eri Silk • Raw Linen</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant/90 font-light mt-space-xs line-clamp-2">
            An investigation into undyed silkworm casings and tensioned bias draping, avoiding synthetic chemistry to honor raw fiber integrity.
          </p>
</div>
<div className="mt-space-md pt-space-xs flex items-center justify-between">
<Link className="inline-flex items-center gap-1.5 text-on-tertiary-container text-body-sm font-body-sm uppercase tracking-wider group-hover:text-primary transition-colors" to="/collections">
<span>View Full Lookbook</span>
<span className="material-symbols-outlined text-[1rem] transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
</Link>
<span className="material-symbols-outlined text-secondary/40 text-[1.25rem]">crop_portrait</span>
</div>
</div>
{/*  Right Column: Staggered Secondary Cards  */}
<div className="lg:col-span-5 flex flex-col gap-space-lg lg:pt-space-xl">
{/*  Card 2: Anatomy of the Lapel  */}
<div className="w-full flex flex-col group cursor-pointer bg-surface-container p-space-md transition-colors duration-500 hover:bg-[#eae3d5]/70">
<div className="w-full aspect-[4/5] overflow-hidden relative bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" data-alt="Editorial lookbook photograph showing architectural tailoring. A tailored overcoat constructed from charcoal melton wool and ecru twill lapel accents, strict sharp shoulders and asymmetric closure, captured in soft muted gallery lighting with high contrast cloth textures." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHnxBmwpq_1xb7P36Zh1qhmXf5J5xVZO2SROhbrk1S0rbCB0-H7L30X7rBmBnEgZxXvhzt_bVeAsn5g3hZYHNPuyEZXelfPQa9Bl1lxouams1-7G_RGv2oqeWKy3zdvKVtqciMNuxgjAtRYGU8cHo_A4eBPYbcQom6FML9e_2p0pavMd5FbLM3s2J-oGh0hEbf60GnZCvqQ_KJd5Ob0suv5nHwuAGcMViYp7wNHAs"/>
<div className="absolute top-3 right-3 bg-surface/85 backdrop-blur-md px-2.5 py-0.5 text-[10px] tracking-[0.2em] uppercase font-label-eyebrow text-primary">
              Look 04 / 08
            </div>
</div>
<div className="mt-space-md flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F]">
                Autumn / Winter 2024
              </span>
<span className="font-body-sm text-body-sm text-secondary font-light">
                N° 02
              </span>
</div>
<div className="inline-block self-start relative pt-1">
<h2 className="font-headline-md text-headline-md text-primary-container font-normal leading-snug">
                Anatomy of the Lapel
              </h2>
<span className="block h-[1px] w-0 bg-[#C9908A] transition-all duration-500 ease-out group-hover:w-full mt-1.5"></span>
</div>
<div className="mt-space-xs pt-space-xs border-t border-primary-container/[0.06] flex items-center justify-between text-secondary font-body-sm text-body-sm">
<span>8 looks — structured bespoke outerwear</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant font-light mt-1">
              Deconstructed Savile Row fundamentals paired with heavy winter canvas and hand-padded horsehair canvas chest pieces.
            </p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between">
<Link className="inline-flex items-center gap-1.5 text-on-tertiary-container text-body-sm font-body-sm uppercase tracking-wider group-hover:text-primary transition-colors" to="/collections">
<span>View Full Lookbook</span>
<span className="material-symbols-outlined text-[0.9rem] transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
</Link>
<span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase">Tailoring</span>
</div>
</div>
{/*  Card 3: Folded Horizon  */}
<div className="w-full flex flex-col group cursor-pointer bg-surface-container p-space-md transition-colors duration-500 hover:bg-[#eae3d5]/70">
<div className="w-full aspect-[4/5] overflow-hidden relative bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" data-alt="Editorial couture photograph featuring fluid organic khadi cotton and wild tussar silk pleated dresses dyed in natural madder root terracotta and faint indigo wash, billowing sculptural drape, tactile textile grain visible, cinematic serene atelier lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-DPtYRIPcOZ12slmpRgT4h0aHWlc_tGL9iRHr7-zaVY5qC93WqzliiZN4Ycve_c76kRxRuCLmWnwds0j4PIOg8gbqbr_L3aDUQd96QWg2Oyps5w6E3jDAufTNJNRiyUEjzSc06MHJ5NQ5o7nHa-s65lwe1BufHM55fZ7SzvwYsPEzT03T27YR3evhzdbvtOnGh6jdrIqOrsy5JVA8xj4jZKuLpT2Qi3GIbr1_CHY"/>
<div className="absolute top-3 right-3 bg-surface/85 backdrop-blur-md px-2.5 py-0.5 text-[10px] tracking-[0.2em] uppercase font-label-eyebrow text-primary">
              Look 07 / 10
            </div>
</div>
<div className="mt-space-md flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F]">
                Graduation Capsule 2024
              </span>
<span className="font-body-sm text-body-sm text-secondary font-light">
                N° 03
              </span>
</div>
<div className="inline-block self-start relative pt-1">
<h2 className="font-headline-md text-headline-md text-primary-container font-normal leading-snug">
                Folded Horizon
              </h2>
<span className="block h-[1px] w-0 bg-[#C9908A] transition-all duration-500 ease-out group-hover:w-full mt-1.5"></span>
</div>
<div className="mt-space-xs pt-space-xs border-t border-primary-container/[0.06] flex items-center justify-between text-secondary font-body-sm text-body-sm">
<span>10 looks — naturally dyed madder and indigo</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant font-light mt-1">
              Hand-loomed Bengal khadi treated with slow fermentation vats, generating soft horizon ombré lines along origami gussets.
            </p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between">
<Link className="inline-flex items-center gap-1.5 text-on-tertiary-container text-body-sm font-body-sm uppercase tracking-wider group-hover:text-primary transition-colors" to="/collections">
<span>View Full Lookbook</span>
<span className="material-symbols-outlined text-[0.9rem] transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
</Link>
<span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase">Drape / Dye</span>
</div>
</div>
</div>
</div>
</section>
{/*  Editorial Material Index & Process Citation  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl border-t border-primary-container/[0.08] mt-space-lg">
<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter lg:gap-gutter-desktop">
<div className="md:col-span-4">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F] block mb-2">
          Methodology Note
        </span>
<h3 className="font-headline-md text-headline-md text-primary font-normal">
          The Living Garment
        </h3>
</div>
<div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-gutter">
<div className="flex flex-col">
<span className="font-headline-lg text-headline-lg text-primary-container/20 font-light mb-1">I</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-wider text-primary mb-1">Zero Waste Patterning</span>
<p className="font-body-sm text-body-sm text-on-surface-variant font-light">
            Every millimeter of handloomed width is resolved through geometric origami tucks and interlocked panels.
          </p>
</div>
<div className="flex flex-col">
<span className="font-headline-lg text-headline-lg text-primary-container/20 font-light mb-1">II</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-wider text-primary mb-1">Living Vat Dyes</span>
<p className="font-body-sm text-body-sm text-on-surface-variant font-light">
            Alum mordants, wild madder root, and hard-water indigo creating chromatic subtleties that deepen with age.
          </p>
</div>
<div className="flex flex-col">
<span className="font-headline-lg text-headline-lg text-primary-container/20 font-light mb-1">III</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-wider text-primary mb-1">Atelier Archive</span>
<p className="font-body-sm text-body-sm text-on-surface-variant font-light">
            Each piece is cataloged with thread origin certificates, weaver guild provenance, and care instructions.
          </p>
</div>
</div>
</div>
</section>
{/*  Lookbook Inquiry / Curatorial CTA Ribbon  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pb-space-xl">
<div className="bg-surface-container p-space-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
<div className="max-w-xl">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[#9AA88F]">
          Private Appointments &amp; Acquisitions
        </span>
<h4 className="font-headline-md text-headline-md text-primary mt-1">
          Request Archival Portfolio or Commission
        </h4>
<p className="font-body-sm text-body-sm text-secondary font-light mt-1">
          Complete high-resolution lookbooks, fabric swatch ledgers, and bespoke fittings available by appointment.
        </p>
</div>
<div className="flex items-center gap-space-md shrink-0">
<Link className="px-6 py-3 border border-primary-container text-primary uppercase font-label-eyebrow text-label-eyebrow tracking-widest transition-all duration-300 hover:border-[#C9908A] hover:text-[#C9908A] bg-transparent" to="/contact">
          Contact Atelier
        </Link>
</div>
</div>
</section>
</div>
    </div>
  );
};
