import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Work: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
{/*  SECTION 1: Archive Header & Curatorial Filter  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-lg lg:pt-space-xl pb-space-lg">
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="max-w-3xl">
<div className="inline-flex items-center gap-2.5 mb-space-xs">
<span className="w-2 h-2 rounded-full bg-[#9AA88F]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#9AA88F] tracking-[0.2em]">01 / ARCHIVE &amp; CASE STUDIES</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight mt-1">Work &amp; Design</h1>
<p className="font-body-lg text-body-lg text-secondary mt-space-sm max-w-2xl">
          A comprehensive index of digital fashion artifacts, physical tailoring studies, and virtual cloth prototyping crafted at the convergence of traditional atelier discipline and generative garment rendering.
        </p>
</div>
{/*  Quick Metrics Ribbon  */}
<div className="flex items-center gap-6 lg:gap-10 pb-2 border-b border-primary/10">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest block">Collection Cycle</span>
<span className="font-headline-md text-headline-md text-primary">2022—2025</span>
</div>
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest block">Artifacts Indexed</span>
<span className="font-headline-md text-headline-md text-primary">28 Looks</span>
</div>
</div>
</div>
{/*  Filter Bar (Interactive via JS)  */}
<div className="mt-space-lg pt-space-md border-t border-primary/10 flex flex-wrap items-center gap-3">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest mr-2">Discipline:</span>
<button className="filter-pill active-pill px-5 py-2 text-label-eyebrow uppercase tracking-widest font-label-eyebrow rounded-none transition-all duration-300 bg-primary text-on-primary shadow-sm" data-filter="all" type="button">
        All (06)
      </button>
<button className="filter-pill px-5 py-2 text-label-eyebrow uppercase tracking-widest font-label-eyebrow rounded-none transition-all duration-300 bg-surface-container-low text-secondary hover:text-primary hover:bg-[#9AA88F]/20" data-filter="digital-design" type="button">
        Digital Design
      </button>
<button className="filter-pill px-5 py-2 text-label-eyebrow uppercase tracking-widest font-label-eyebrow rounded-none transition-all duration-300 bg-surface-container-low text-secondary hover:text-primary hover:bg-[#9AA88F]/20" data-filter="3d-garments" type="button">
        3D Garments
      </button>
<button className="filter-pill px-5 py-2 text-label-eyebrow uppercase tracking-widest font-label-eyebrow rounded-none transition-all duration-300 bg-surface-container-low text-secondary hover:text-primary hover:bg-[#9AA88F]/20" data-filter="pattern-making" type="button">
        Pattern Making
      </button>
<button className="filter-pill px-5 py-2 text-label-eyebrow uppercase tracking-widest font-label-eyebrow rounded-none transition-all duration-300 bg-surface-container-low text-secondary hover:text-primary hover:bg-[#9AA88F]/20" data-filter="fabric-dev" type="button">
        Fabric Development
      </button>
</div>
</section>
{/*  SECTION 2: Project Grid (6 Projects)  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter lg:gap-gutter-desktop" id="project-grid">
{/*  Project 01  */}
<article className="project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1" data-category="pattern-making">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="High editorial studio photograph of structured tailored jacket lapel, heavy textured wool-cashmere fabric, charcoal and warm ivory tones, dramatic directional natural shadow, minimalist luxury fashion aesthetic, high definition textile grain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_fbgqTKtKFFgRBoutiLU36W5n0MRPSHVFQq_B7ukvCr8kJ1_TCmkMDLEwFdbDt64IseCDZTMhE0FHSgSb_Q2Qcd35SPqDuMepTWmSaD7dhgDy9VDo2CwgmgK7WEeXzHZad6_sqyPmYsCi5uq8BQAU_1di_Kmc23w9DUQHmghOIJor5hRYekK4gYUj766wXWHMRxIOPREEnxi8X9LqumdTOIAjKZS9kErheru81Y4"/>
<div className="absolute top-4 left-4">
<span className="bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Look 01</span>
</div>
<div className="absolute top-4 right-4">
<span className="bg-[#C9908A]/90 backdrop-blur-sm text-surface px-2.5 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-wider">AW 24</span>
</div>
</div>
<div className="p-space-md flex flex-col flex-grow justify-between bg-surface-container">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-[#C27C5B]"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-widest">Tailoring &amp; Digital CAD</p>
</div>
<h3 className="font-headline-md text-headline-md text-primary relative inline-block">
              Anatomy of the Lapel
              <span className="block h-[1px] w-full bg-[#C9908A] mt-1 scale-x-100 group-hover:scale-x-110 origin-left transition-transform duration-300"></span>
</h3>
<p className="font-body-sm text-body-sm text-secondary mt-3 line-clamp-2">
              Deconstructing British bespoke canvassing through millimeter-exact algorithmic pattern vectors and curved gorge lines.
            </p>
</div>
<div className="pt-6 mt-6 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Pattern Making</span>
<span className="material-symbols-outlined text-primary text-xl transition-transform group-hover:translate-x-1">arrow_outward</span>
</div>
</div>
</article>
{/*  Project 02  */}
<article className="project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1" data-category="3d-garments">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Zero-waste draped sculptural gown in raw unbleached natural calico fabric, warm off-white and oatmeal studio background, delicate folds catching sunlight, museum-grade sculptural fashion photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLzneLk0FNIpXSFMWl6S_zFfz9-jMMGA8thFyc6KPjkIBmTRD2FcM0hq9qZzKJ6Mahrniu1HEE-BcXuV4q-lHYCMauG5k17Zi2r_qZ5stkRg-JwgB3L0ct0JZfyVEGfbtNNKfYC-hgD1R5-GEUfayTGW8fspRVBsXFVROeLFcj5u1nF_c9fpyvqp6FW8UncMdKRrmfpFnBLqYnBq9C5vKgDAz74b7tRaZq9UNKkDs"/>
<div className="absolute top-4 left-4">
<span className="bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Look 02</span>
</div>
<div className="absolute top-4 right-4">
<span className="bg-[#9AA88F]/90 backdrop-blur-sm text-surface px-2.5 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-wider">SS 25</span>
</div>
</div>
<div className="p-space-md flex flex-col flex-grow justify-between bg-surface-container">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-[#9AA88F]"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase text-[#6E655C] tracking-widest">3D Garments &amp; Zero-Waste</p>
</div>
<h3 className="font-headline-md text-headline-md text-primary relative inline-block">
              Kora: Unbleached Reverie
              <span className="block h-[1px] w-full bg-[#C9908A] mt-1 scale-x-100 group-hover:scale-x-110 origin-left transition-transform duration-300"></span>
</h3>
<p className="font-body-sm text-body-sm text-secondary mt-3 line-clamp-2">
              Parametric drape exploration utilizing unrefined Indian cotton, eliminating pattern cut waste to zero percent via fold physics.
            </p>
</div>
<div className="pt-6 mt-6 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">3D Garments</span>
<span className="material-symbols-outlined text-primary text-xl transition-transform group-hover:translate-x-1">arrow_outward</span>
</div>
</div>
</article>
{/*  Project 03  */}
<article className="project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1" data-category="digital-design">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Hyper-realistic 3D cloth simulation of billowy iridescent silk organza floating in architectural space, warm blush and champagne light refractions, ethereal digital textile physics rendering" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwPTumgXYYizhOE67xMSnlmK6y9F4dIMvI6KiuzLMbVRR46WYvE1cOF-Opzx6fE_VevrbcqHQQRhTcEp4ae_4ANxjYudhEv2GuoveOidzKWIARO2IxazVN0WGB-xT6c6alyIm78O3EvEwsHpypJ-RgMTWRM0jkHbNTvjH4UR1UQHx6z8N86x9auCpgnoAhxMQdZjWn0T1bMiSCA23bKdQyCA4fizxTPlA2p3NddlQ"/>
<div className="absolute top-4 left-4">
<span className="bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Look 03</span>
</div>
<div className="absolute top-4 right-4">
<span className="bg-[#C9908A]/90 backdrop-blur-sm text-surface px-2.5 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-wider">FW 24</span>
</div>
</div>
<div className="p-space-md flex flex-col flex-grow justify-between bg-surface-container">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-[#C9908A]"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase text-[#C9908A] tracking-widest">CLO 3D Garment Simulation</p>
</div>
<h3 className="font-headline-md text-headline-md text-primary relative inline-block">
              Virtual Silk Pavilion
              <span className="block h-[1px] w-full bg-[#C9908A] mt-1 scale-x-100 group-hover:scale-x-110 origin-left transition-transform duration-300"></span>
</h3>
<p className="font-body-sm text-body-sm text-secondary mt-3 line-clamp-2">
              Weightless digital habotai fabric mechanics mapped across virtual avatar anatomy during ambient micro-draft air turbulence.
            </p>
</div>
<div className="pt-6 mt-6 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Digital Design</span>
<span className="material-symbols-outlined text-primary text-xl transition-transform group-hover:translate-x-1">arrow_outward</span>
</div>
</div>
</article>
{/*  Project 04  */}
<article className="project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1" data-category="fabric-dev">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Macro textile photography of heavy flax linen dyed with organic madder root and pomegranate rind, earthy terracotta and sage hues, visible organic woven yarn fibers, soft raking studio daylight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALTer_2pMbr19WCimDbNBabwQ5NAJZ1aVjGDuahET2CGxAYE7xVdG1FQ3h6m2FM2Xqa9e0VlI6f1I05K0bVSqi7O6MYzRKqly-BGu1PhOJebAKMUi0dJKKjrNc2dpm8UUpxIiKOxTtko3HRXAmmKpm3lC2Vbvwib96SDh3xYgVJcbRBWNd2Xc9w-5ZkeDohQlhaarkAChVhv_J_3n5H3NqhRP6u7hcvJ4BCR4gnJQ"/>
<div className="absolute top-4 left-4">
<span className="bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Look 04</span>
</div>
<div className="absolute top-4 right-4">
<span className="bg-[#C27C5B]/90 backdrop-blur-sm text-surface px-2.5 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-wider">RESORT 25</span>
</div>
</div>
<div className="p-space-md flex flex-col flex-grow justify-between bg-surface-container">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-[#C27C5B]"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-widest">Fabric Dev &amp; Plant Dyes</p>
</div>
<h3 className="font-headline-md text-headline-md text-primary relative inline-block">
              Somatic Grain
              <span className="block h-[1px] w-full bg-[#C9908A] mt-1 scale-x-100 group-hover:scale-x-110 origin-left transition-transform duration-300"></span>
</h3>
<p className="font-body-sm text-body-sm text-secondary mt-3 line-clamp-2">
              Extraction of botanical pigments merged with digital spectrophotometer readings to bridge sustainable dye batches into RGB render pipelines.
            </p>
</div>
<div className="pt-6 mt-6 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Fabric Development</span>
<span className="material-symbols-outlined text-primary text-xl transition-transform group-hover:translate-x-1">arrow_outward</span>
</div>
</div>
</article>
{/*  Project 05  */}
<article className="project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1" data-category="pattern-making">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Monochromatic architectural fashion trench coat silhouette, sharp origami-like storm flaps, unpadded raglan shoulders, matte heavyweight water-resistant gabardine, editorial studio lighting with subtle shadow play" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqeHvfAVNj67ozlhAIuS4HGGEU0clXM99bvpAB3invs-Rk5XaYcMFLG8E4FfvhKqx_CpkV5WRxdfKBANnoBSXdMcWQQXo5HsKiIO96ixzvO-sgPA-hR0j4pABROascBTQROWcgT-1xMxCLDfj1Pc7tFbExJ-Ik9CjbmWzk2iifPxWApaAPE4dCKuJs0CLVBprCJdHBJf_s14VJh89CtJThvJ96d78tzIZMoaEUmrM"/>
<div className="absolute top-4 left-4">
<span className="bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Look 05</span>
</div>
<div className="absolute top-4 right-4">
<span className="bg-primary/90 backdrop-blur-sm text-surface px-2.5 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-wider">AW 24</span>
</div>
</div>
<div className="p-space-md flex flex-col flex-grow justify-between bg-surface-container">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">Flats &amp; Pattern Engineering</p>
</div>
<h3 className="font-headline-md text-headline-md text-primary relative inline-block">
              Brutalist Trench Study
              <span className="block h-[1px] w-full bg-[#C9908A] mt-1 scale-x-100 group-hover:scale-x-110 origin-left transition-transform duration-300"></span>
</h3>
<p className="font-body-sm text-body-sm text-secondary mt-3 line-clamp-2">
              Geometric cantilevering applied to traditional military trench storm flaps, drafted with zero-curved drafting constraints.
            </p>
</div>
<div className="pt-6 mt-6 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Pattern Making</span>
<span className="material-symbols-outlined text-primary text-xl transition-transform group-hover:translate-x-1">arrow_outward</span>
</div>
</div>
</article>
{/*  Project 06  */}
<article className="project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1" data-category="digital-design">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container-high">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Fine accordion pleated digital evening gown with gradient ombré from soft ochre to dusty rose and sage green, sculpted virtual drape, clean museum gallery atmosphere with subtle warm floor reflection" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABfUdts_DNzL0njhWTMWKxiEy4xNDHLhNBthZbu_Uln-PflAYhuqM4IACSrKN-EBPt2igpx8BdfOad8Bv4NJ11U_xBsZwqH-VRV3klKUAONJKCmKV-eOSuSd_4h8eKvwZQ5UBQAd9R4yJg5zvqb_NQ8gFCAHSKxCKTs9aJPtVSmtdc3RI4CxIjwtppznA7m7TxF6h5lQALl0moWAaamlrG6zadFJdpz2vK-VmugpY"/>
<div className="absolute top-4 left-4">
<span className="bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Look 06</span>
</div>
<div className="absolute top-4 right-4">
<span className="bg-[#C9908A]/90 backdrop-blur-sm text-surface px-2.5 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-wider">SS 25</span>
</div>
</div>
<div className="p-space-md flex flex-col flex-grow justify-between bg-surface-container">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-1.5 h-1.5 rounded-full bg-[#C9908A]"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase text-[#C9908A] tracking-widest">Digital Drape &amp; Ombré</p>
</div>
<h3 className="font-headline-md text-headline-md text-primary relative inline-block">
              Folded Horizon
              <span className="block h-[1px] w-full bg-[#C9908A] mt-1 scale-x-100 group-hover:scale-x-110 origin-left transition-transform duration-300"></span>
</h3>
<p className="font-body-sm text-body-sm text-secondary mt-3 line-clamp-2">
              Kinetic study of accordian folds responding to avatar walk cycles with procedural tint shifts calibrated along the textile grain.
            </p>
</div>
<div className="pt-6 mt-6 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Digital Design</span>
<span className="material-symbols-outlined text-primary text-xl transition-transform group-hover:translate-x-1">arrow_outward</span>
</div>
</div>
</article>
</div>
</section>
{/*  SECTION 3: Detailed Case Study Showcase ("Anatomy of the Lapel")  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-xl pb-space-lg mt-space-lg bg-surface-container-low">
<div className="max-w-7xl mx-auto">
{/*  Chapter Marker & Meta Header  */}
<div className="flex flex-col md:flex-row md:items-baseline justify-between border-b border-primary/15 pb-space-sm mb-space-lg">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-[0.2em] block mb-1">Deep Dive Archive // 01</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Case Study: Anatomy of the Lapel</h2>
</div>
<p className="font-body-md text-body-md text-secondary mt-2 md:mt-0">
          Autumn / Winter 2024 — Commissioned Tailoring &amp; CAD Prototyping
        </p>
</div>
{/*  Two-Column Editorial Spread  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-gutter-desktop">
{/*  Left Column: Curatorial Text & Specifications  */}
<div className="lg:col-span-5 flex flex-col justify-between space-y-space-md">
<div className="space-y-space-sm">
<div>
<h3 className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest mb-2">Project Brief</h3>
<p className="font-body-md text-body-md text-on-surface">
                To rethink the internal architecture of the two-piece structured lapel without modern fusible interlinings, resurrecting horsehair canvas pad-stitching translated through automated CLO 3D tension parameters.
              </p>
</div>
<div className="pt-4 border-t border-primary/10">
<h3 className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest mb-2">Architectural Reference</h3>
<p className="font-body-md text-body-md text-on-surface">
                Marcel Breuer’s brutalist cantilevered masonry meets Savile Row floating chest canvas. The challenge lay in holding weight along the gorge angle without stiffening the roll line.
              </p>
</div>
<div className="pt-4 border-t border-primary/10">
<h3 className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest mb-3">Pattern &amp; Construction Specs</h3>
<dl className="grid grid-cols-2 gap-y-3 gap-x-4">
<div className="bg-surface p-3">
<dt className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-wider">Gorge Width</dt>
<dd className="font-headline-md text-headline-md text-primary mt-1">11.4 cm</dd>
</div>
<div className="bg-surface p-3">
<dt className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-wider">Shoulder Pitch</dt>
<dd className="font-headline-md text-headline-md text-primary mt-1">Con Rollino</dd>
</div>
<div className="bg-surface p-3">
<dt className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-wider">Internal Float</dt>
<dd className="font-headline-md text-headline-md text-primary mt-1">Horsehair 1.8mm</dd>
</div>
<div className="bg-surface p-3">
<dt className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-wider">Tension Variance</dt>
<dd className="font-headline-md text-headline-md text-primary mt-1">±0.04 gf/cm</dd>
</div>
</dl>
</div>
</div>
<div className="p-4 bg-surface flex items-start gap-4">
<span className="material-symbols-outlined text-[#C27C5B] mt-0.5">architecture</span>
<div>
<p className="font-label-caption text-label-caption text-primary italic">
                “A lapel does not merely fold; it announces the volume of the chest like an open portico.”
              </p>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest block mt-1">Atelier Log, Sept 2024</span>
</div>
</div>
</div>
{/*  Right Column: Moodboard Grid of 4 Detailed Images  */}
<div className="lg:col-span-7 grid grid-cols-2 gap-4">
{/*  Atelier 1: Toile Draping  */}
<div className="relative group bg-surface-container overflow-hidden">
<div className="aspect-[4/5] w-full">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Atelier fitting dressform with hand-pinned calico toile showcasing lapel roll, tailor chalk markings, sewing pins in collar, warm natural lighting from Parisian atelier window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxxhm1aHDoR9xyXZXKbvRCdyGLHOfFfrue_oCncSsO3wZBW3Q2uBDZdw43tduZp4grn1RlJHIDSbxuhVuk5NPNroK7anbXwr2RWYTRXI_PUd3mSPhgzOS2lquwThwVOCqtwtltjzg3BFrEDXBJYyhhHTcZdbdYa5xg0E9lf3QUD_-L2SupqK4fUY6EoyB0Up4e_9hnyFtqFsJx7hIvUFXxv6IZR09E-aMVxZIKQ_Y"/>
</div>
<div className="p-3 bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">Plate A — Toile Draping</span>
<p className="font-body-sm text-body-sm text-on-surface truncate">Hand-basted canvas roll proofing</p>
</div>
</div>
{/*  Atelier 2: Horn Buttons & Fastenings  */}
<div className="relative group bg-surface-container overflow-hidden">
<div className="aspect-[4/5] w-full">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Macro close-up of natural buffalo horn buttons with hand-wound silk thread shanks resting on textured charcoal wool cloth, precision craftsmanship detail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbfblE1A6Wp23Qq_kOntealovGVgbFaymGvnaOVAsISKqfTfM9-0_ynUkdpjhtLDrAX1PmdzqbS-gPGZHl7tWjL-IoTpaQCbqVj55TUj1SvylzljfHeWpbiYFnpqAF03O65GAuuRyzyt-uNUUEtOsQ0h6oC44hCKiOzsKO1adTn8lg1bo9iGNXdHdtiSb7ChPGmXIQNH7djZTGT3M5mq4WzQxl70fvp5lt1O7EjpM"/>
</div>
<div className="p-3 bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">Plate B — Fastenings</span>
<p className="font-body-sm text-body-sm text-on-surface truncate">Custom turned horn &amp; hand shank</p>
</div>
</div>
{/*  Atelier 3: Micro Stitch Detail  */}
<div className="relative group bg-surface-container overflow-hidden">
<div className="aspect-[4/5] w-full">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Extreme macro photography of pick-stitched lapel edge, 1mm spaced pure silk thread running along herringbone wool fabric, impeccable luxury tailoring detail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN5L0mjZvjbrGOSks4Bt4yBemnTG156o2UoT1RI6BBTuv9xMNKfIQuVydamm5xGXCi_nhI7HgGMjQt4-shBlboeMOmpnQa0Q7HULuUYwi33WSDTK1TUNUqeq2sxiygvV2yIn3nYJRd7-XVWjxMe69mvrcYFs7O43GBZhQ6yG5Qhy3w6Z4A_iD6OLmV0a-IDpGq0djt1oVt-VZuTiHPqe3kNz4NNh8lFRTNOnxW6Ig"/>
</div>
<div className="p-3 bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">Plate C — Micro Stitch</span>
<p className="font-body-sm text-body-sm text-on-surface truncate">Pick stitching at 6 stitches/cm</p>
</div>
</div>
{/*  Atelier 4: CAD Layout  */}
<div className="relative group bg-surface-container overflow-hidden">
<div className="aspect-[4/5] w-full">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Technical CAD vector pattern layout of tailored jacket pieces on cream coordinate graph, grading lines in subtle sage and terracotta, garment pattern engineering screen capture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_upK_YnbrYSbwOYYvz9AQIrAGGhGqXWgyLctrka3cTRho4_r_NGnYwjj1HbfDbkSZgp63cVi2hQ45xdnoMYMxaxMhJ0uOqfXqEv5feqW7wN0tN39LjbMpqXQd6_xLFS9IKiJNZpSIVPdpElwslWqShshMpJ1YJL3Ct9SgtfWN-mlbFMJ0nxYJ0v59dVwbNvN-Tj2KUUp3LWAi3T-HrvMlhvwHYXv6jL64B4LwH_Q"/>
</div>
<div className="p-3 bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">Plate D — CAD Layout</span>
<p className="font-body-sm text-body-sm text-on-surface truncate">Parametric Gerber grading matrix</p>
</div>
</div>
</div>
</div>
{/*  Fabric Swatch Bar  */}
<div className="mt-space-lg pt-space-md border-t border-primary/10">
<div className="flex items-center gap-3 mb-space-sm">
<span className="w-1.5 h-1.5 rounded-full bg-[#9AA88F]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">Materiality &amp; Tactile Substrates</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  Swatch 01  */}
<div className="flex items-center gap-4 bg-surface p-4 shadow-sm">
<div className="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-surface-container-high relative">
<img className="w-full h-full object-cover" data-alt="Round circular textile swatch of charcoal wool-cashmere herringbone weave with tactile diagonal surface texture, high resolution macro fabric" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtCtD6JB56Lnc6hyX3S331Kq9WesHiIEGGczFheudtuLuq5dw4_gN3eBxhQEz98Af98LJDBcXIa7rRCmBhQWFTc8GeVImESnxaJ6LtVlRCBFBJQHDCUxcMuvS8v1c6-jbnniAMtapBB7S9U1lnnePF2kBTd5KQpJJvCZPBkOByjCcQAUca1d0i6Kh2BzwzfahZmd_itzJZOqS_YVPKzhZOdgQwj5ZMbcUeGOzDdGE"/>
</div>
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-wider block">Swatch 01</span>
<h4 className="font-headline-md text-headline-md text-primary text-xl leading-none mt-0.5">Wool-Cashmere</h4>
<p className="font-body-sm text-body-sm text-secondary mt-1">420 g/m² • Biella, Italy</p>
</div>
</div>
{/*  Swatch 02  */}
<div className="flex items-center gap-4 bg-surface p-4 shadow-sm">
<div className="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-surface-container-high relative">
<img className="w-full h-full object-cover" data-alt="Round circular textile swatch of raw peace silk satin with lustrous champagne sheen and organic micro irregularities, macro fabric photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzQw9QrZE-FkE1u96Nkv0xs9OvN0EPM_EUNzCZ5MKZg0asXgXaweyrSu0poXMcTbSktE8o5VrH2U_iob8mEmmOXBvvt3G04zYCHuDy67p5YFiqZQcW2qNz05_1BBSQqWK5bW858f-DPzIyMeaiG_36eCLKNa4-UozYMY1ANvlgpFZotCWJGC8XE6nidYq3HRx7rs6vpo7WSgxFlGVN7U8VgSjXJP3ADpVGZbk39dw"/>
</div>
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-wider block">Swatch 02</span>
<h4 className="font-headline-md text-headline-md text-primary text-xl leading-none mt-0.5">Raw Peace Silk</h4>
<p className="font-body-sm text-body-sm text-secondary mt-1">40 Momme • Ahimsa Weave</p>
</div>
</div>
{/*  Swatch 03  */}
<div className="flex items-center gap-4 bg-surface p-4 shadow-sm">
<div className="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-surface-container-high relative">
<img className="w-full h-full object-cover" data-alt="Round circular textile swatch of vegetable-dyed flax linen in terracotta madder root tint, visible slub texture, natural plant dye finish" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs2q1bjSATe9h9NkGYEiDNFapRNTr8PAyFQWg8HNgPW8N48sOe2vK2_cykXzZwTJoR0wxxsgSJyq3t3NbVuJFLLT9ZWo4YqP91QlXOBfD8LIezz-59a70wDSBruvy8tSQRJlb6QRPeaT35DF91GJzXl76-nFTBID6-IvfCr8vuDCGBrUUofXey10r0sF-eHnFGrY3cDwWNXaM-Ayjdh_iIOuKpowgb_nPWr52Ei8Q"/>
</div>
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-wider block">Swatch 03</span>
<h4 className="font-headline-md text-headline-md text-primary text-xl leading-none mt-0.5">Flax Linen</h4>
<p className="font-body-sm text-body-sm text-secondary mt-1">310 g/m² • Madder Root Vats</p>
</div>
</div>
</div>
</div>
{/*  Full-Width Hero Final Garment Visual  */}
<div className="mt-space-lg">
<div className="relative w-full aspect-[21/9] max-h-[560px] overflow-hidden bg-surface-container-high shadow-md">
<img className="w-full h-full object-cover object-top" data-alt="Stunning full-length editorial wide fashion photograph of a model in the completed tailored jacket, unpadded shoulder silhouette, dramatic architectural concrete background, warm natural sunlight filtering across the drape and gorge line" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYtAdwAAjp_3RX8Z-LkYsPs4JO70NGQm0nIxPeu1tkq_1CjCdgL--J74CQZDE0CC6uwclFsKtX36WzLqXSylkWBSasAawpPFQGhGvQeNR7AamKaoG1e5WMVz6CaPNnB-tKllWr7sgfbcepSxZvOfEAPriJ1eYRbJJe8c-0f9sjlXE-VtWS4e-yRWRzotsZT_IwV-Az5hO0SeaZxCTyb10TK1xUVS25qstk4gbdiJ8"/>
<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent p-6 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
<div className="text-on-primary">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#ffdbcc] tracking-widest">Final Artifact Prototype</span>
<h3 className="font-headline-lg text-headline-lg text-on-primary mt-1">The Cantilever Single-Breasted Jacket</h3>
</div>
<p className="font-label-caption text-label-caption text-on-primary/90 max-w-md text-left md:text-right">
              Crafted in 420g herringbone wool with unpadded ‘con rollino’ shoulder sleeve head. Pattern engineered in CLO 3D; hand-finished across 48 atelier bench hours.
            </p>
</div>
</div>
</div>
</div>
</section>
{/*  SECTION 4: "Paper to Digital" Before-and-After Showcase  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
<div className="max-w-7xl mx-auto">
<div className="flex flex-col md:flex-row md:items-end justify-between pb-space-sm mb-space-lg">
<div>
<div className="flex items-center gap-2 mb-2">
<span className="w-2 h-2 rounded-full bg-[#C9908A]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C9908A] tracking-[0.2em]">Methodology &amp; Translation</span>
</div>
<h2 className="font-headline-xl text-headline-xl text-primary">Paper to Digital: Translation Study</h2>
</div>
<p className="font-body-md text-body-md text-secondary mt-2 md:mt-0 max-w-md">
          Bridging the tactile intuition of hand drawing with algorithmic polygon simulation.
        </p>
</div>
{/*  Side-by-Side Comparison Container  */}
<div className="relative grid grid-cols-1 md:grid-cols-2 bg-surface-container overflow-hidden shadow-sm">
{/*  Left: Paper Sketch  */}
<div className="p-6 md:p-10 flex flex-col justify-between bg-surface-container-low">
<div>
<div className="flex items-center justify-between pb-4 border-b border-primary/10 mb-6">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[#C27C5B]">Source Phase // 01</span>
<span className="font-label-caption text-label-caption text-secondary">Atelier Desk • 2B Charcoal</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Atelier Pencil &amp; Charcoal Study</h3>
<p className="font-body-sm text-body-sm text-secondary mb-6">
              Raw expressive silhouette draft on heavy tooth cotton-rag parchment. Hand-annotated tension markers indicate points where the fold must break over the collarbone.
            </p>
</div>
<div className="relative aspect-[3/4] w-full bg-surface-container-highest overflow-hidden shadow-sm">
<img className="w-full h-full object-cover" data-alt="High-contrast fine art fashion croquis hand-sketched in charcoal and graphite on textured cream watercolor paper, showing expressive gestural lines, measurement notes in calligraphy handwriting, and erased construction lines" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvjRhbdmXe3efcY-Bex1Z5fi5ZKFApsoJ7xpz7zp3z75PgIDL9RisCAheX2Z99z8n53tUhdwOgXojfNUNwJyeMtHJu2r6Xw2DLScEMqXHSny-rWSeRt3axWbpqPmfp6K2nFpR1z0xuckWGrfExo66w3Vb6JsEsDIIaZP-n4ElmvmGp6AfNDa2zjVUUCVO1NXzYypJBvlTcJYIBu5-iJGQxqNYkPsssd9u3_zGfrHY"/>
<div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">Hand Draft • Scale 1:5</span>
</div>
</div>
<div className="mt-6 pt-4 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-caption text-label-caption text-secondary">Medium: Compressed charcoal on 300gsm Arches</span>
<span className="font-label-caption text-label-caption text-[#9AA88F]">Intuitive Phase</span>
</div>
</div>
{/*  Center Divider Overlay (Visible on md+)  */}
<div className="hidden md:block absolute top-0 bottom-0 left-1/2 -ml-[0.5px] w-[1px] bg-primary/15 z-10 pointer-events-none">
<div className="absolute top-1/2 -translate-y-1/2 -left-3.5 w-7 h-7 rounded-full bg-surface shadow-sm border border-primary/10 flex items-center justify-center">
<span className="material-symbols-outlined text-xs text-primary">sync_alt</span>
</div>
</div>
{/*  Right: Digital CAD & 3D Simulation  */}
<div className="p-6 md:p-10 flex flex-col justify-between bg-surface-container">
<div>
<div className="flex items-center justify-between pb-4 border-b border-primary/10 mb-6">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[#9AA88F]">Translation Phase // 02</span>
<span className="font-label-caption text-label-caption text-secondary">CLO 3D • Parametric Flat</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Vector CAD Flat &amp; 3D Render</h3>
<p className="font-body-sm text-body-sm text-secondary mb-6">
              Crisp millimeter-precise digital pattern flats aligned with virtual physical fabric simulation. Seam shrink, thread tension, and particle density match laboratory yarn counts.
            </p>
</div>
<div className="relative aspect-[3/4] w-full bg-surface-container-high overflow-hidden shadow-sm">
<img className="w-full h-full object-cover" data-alt="High fidelity 3D garment rendering inside software workspace, 3D jacket avatar draped next to 2D vector CAD pattern with blue seam sew lines, internal stress map visible in soft green gradient overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQxWv2AscUVss6nMFTHwvmP2xcoX-hOuBVYyYO6S3cPtNaMc2ddRxhS6tBbZKTUMR20IPHn5VCGJaAzrhMZBGzFZ3EAbhk0pi4EsnxcWEAamumhJBTuVFyboAqDPD6Z4oRb6C8bjseSPKvVKDmmZ7Fr5ShAxgplaOQYQBB2epgFj7l6zcBvifZCj052tNue1kDT6434EnRPWbN5S7pSRzWuvjkowP-n6FCjMIr1Iw"/>
<div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">3D Mesh • 5mm Particle Dist</span>
</div>
</div>
<div className="mt-6 pt-4 border-t border-primary/10 flex items-center justify-between">
<span className="font-label-caption text-label-caption text-secondary">Pipeline: Adobe Illustrator → CLO 3D → Blender</span>
<span className="font-label-caption text-label-caption text-[#C27C5B]">Production Vector</span>
</div>
</div>
</div>
{/*  Explanatory Footnote Banner  */}
<div className="mt-space-md p-space-md bg-surface-container-low flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-sm">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-[#9AA88F] text-2xl">auto_fix_high</span>
<p className="font-body-md text-body-md text-on-surface">
<strong>Preserving Spontaneity:</strong> The core ethos of Nishita Bajirao’s studio lies in ensuring the accidental beauty of charcoal line pressure is not sanitized during mathematical CAD vectorization.
          </p>
</div>
<Link className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary font-label-eyebrow text-label-eyebrow uppercase tracking-widest transition-colors hover:bg-[#C27C5B] shrink-0" data-path="contact" to="/contact">
          Inquire on Atelier Commissions
          <span className="material-symbols-outlined text-sm">north_east</span>
</Link>
</div>
</div>
</section>
{/*  Interactive Filter Script  */}

</div>
    </div>
  );
};
