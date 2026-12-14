import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const CaseStudy: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
{/*  Case Study Header / Contextual Title Unit  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-md lg:pt-space-lg">
<div className="flex flex-col max-w-5xl">
{/*  Collection Eyebrow Label  */}
<div className="flex items-center gap-space-xs mb-space-xs">
<span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary-fixed-dim"></span>
<span className="font-label-eyebrow text-label-eyebrow tracking-[0.2em] uppercase text-secondary">
          CAPSULE N° 03 — AUTUMN / WINTER
        </span>
</div>
{/*  Main Collection Display Title  */}
<h1 className="font-headline-xl text-headline-xl text-primary font-normal tracking-tight mt-1 mb-space-sm">
        Anatomy of the Lapel
      </h1>
{/*  Architectural Spec / Metadata Strip  */}
<div className="flex flex-wrap items-center gap-y-2 gap-x-space-md text-secondary font-body-sm text-body-sm pb-space-md">
<div className="flex items-center gap-2">
<span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">Date</span>
<span className="text-primary font-light">October 2024</span>
</div>
<span className="text-outline-variant font-light">•</span>
<div className="flex items-center gap-2">
<span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">Atelier Code</span>
<span className="text-primary font-light">AT-LON-24/09</span>
</div>
<span className="text-outline-variant font-light">•</span>
<div className="flex items-center gap-2">
<span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">Materials</span>
<span className="text-primary font-light">Organic Wool, Ahimsa Silk, Hand-turned Horn Buttons</span>
</div>
</div>
</div>
{/*  Soft Tonal Divider Line  */}
<div className="w-full h-px bg-primary-container/[0.08] my-space-sm"></div>
</section>
{/*  Editorial Dual Spreads: Conceptual Discourse + Asymmetric Mood Board Grid  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-lg">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-gutter-desktop items-start">
{/*  Left Column: Essay, Pull Quote, and Curatorial Annotations (5 Columns)  */}
<div className="lg:col-span-5 flex flex-col justify-between pr-0 lg:pr-space-sm">
<div className="space-y-space-md">
{/*  Featured Opening Pull Quote  */}
<blockquote className="font-headline-md text-headline-md text-primary italic font-normal leading-snug pl-space-sm border-l border-on-tertiary-container/40">
            “We dissected the rigid geometry of British tailoring not to dismantle discipline, but to allow air, posture, and fragile gravity to rewrite the silhouette.”
          </blockquote>
{/*  Curatorial Narrative Body  */}
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed font-light">
            Capsule N° 03 investigates the architectural tension between historic Savile Row pad-stitching and post-modern kinetic draping. By subverting chest canvassing through featherlight unspun worsted fibers and raw, softly distressed edges, the garments shed structural stiffness while preserving authoritative proportion. Each lapel folds organically around the collarbone, mirroring the curved stonework of Brutalist peristyles.
          </p>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed font-light">
            Hand-rolled seams are paired with natural undyed canvas interlinings, yielding jackets that mold to somatic movement over decades of wear.
          </p>
</div>
{/*  Curatorial Metadata Card (Oatmeal Surface)  */}
<div className="mt-space-lg p-space-md bg-surface-container rounded-none flex flex-col gap-space-xs">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest">
            Pattern Construction Index
          </span>
<div className="grid grid-cols-2 gap-space-xs pt-1 font-body-sm text-body-sm text-primary">
<div>
<span className="block text-secondary font-label-eyebrow text-label-eyebrow text-[0.7rem] uppercase">Gorge Height</span>
<span>11.4 cm (Elevated)</span>
</div>
<div>
<span className="block text-secondary font-label-eyebrow text-label-eyebrow text-[0.7rem] uppercase">Shoulder Roll</span>
<span>Unpadded Con Rollino</span>
</div>
<div>
<span className="block text-secondary font-label-eyebrow text-label-eyebrow text-[0.7rem] uppercase">Hem Finishing</span>
<span>Raw French Blind-Hem</span>
</div>
<div>
<span className="block text-secondary font-label-eyebrow text-label-eyebrow text-[0.7rem] uppercase">Thread Count</span>
<span>Pure Spun Silk 80/3</span>
</div>
</div>
</div>
</div>
{/*  Right Column: Tactile Mood Board Bento Grid (7 Columns)  */}
<div className="lg:col-span-7">
<div className="grid grid-cols-1 md:grid-cols-12 gap-space-sm">
{/*  Image 1: Draped Muslin Mockup (Tall / Dominant)  */}
<div className="md:col-span-7 group relative overflow-hidden bg-surface-container-high">
<div className="aspect-[3/4] w-full overflow-hidden">
<img className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="Editorial photograph of an unbleached ecru cotton toile drape pinned onto a minimalist tailor mannequin, dramatic side lighting casting deep shadows into structural lapel pleats, fine basting threads exposed, warm linen studio backdrop, high-fashion atelier documentation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDAmGnK4Pgp57K8X3tTjRXvRzDdfE2onmV1uWpWzeAV1o1_4dfEmEeA8AjCQ4EIktu7JUl24UKVOkQVWIVYwL2qVkKBkPRQs_PMZQL7xJMXmOnw86f8x8p6WX7qC95HCThevay_UhUmYXC9MsrRJGN6GQ5oBnoYxn4cHmyKdIfhDsH4Jjg4JdJw-8IksNIannE6ReXC8w_YX896TwMJ7dTIQaZmnLQyQq3FP9AM1U"/>
</div>
<div className="p-space-xs flex justify-between items-center text-secondary">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest">Fig. 01 — Toile Stage IV</span>
<span className="font-body-sm text-body-sm italic">Pinned calico drape</span>
</div>
</div>
{/*  Image 2 & 3: Stacked Column (Architecture & Swatch Weave)  */}
<div className="md:col-span-5 flex flex-col gap-space-sm">
{/*  Architectural inspiration  */}
<div className="group relative overflow-hidden bg-surface-container-high">
<div className="aspect-[4/3] w-full overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="Monochrome architectural study of curved brutalist concrete cantilever and sharp shadows, natural stone texture with morning sun, stark contrast and sculptural forms echoing tailored fabric folds, editorial aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC6hzDICKgH0n5Ozk751s24_336O49HHNQ7e-sRCg7GfuCcZSYde-4SmYXFt_8uQVRTLwKNvQv_CDjSPLBtosQjqs8ZJKYq84YZGevpvtQpgncAWr4oDqCqCotz9UJZdDFJHnWG5Sk6v7UHz2D5TDpBZlxyV5qSibmCrsTaxXKrn5blMUF5pu2LYMPDsNl48xr5VZQcAgcxk3JTJ4L-OD_PuE4u56zZxZ9FCBbpl0"/>
</div>
<div className="p-space-xs text-secondary">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest">Fig. 02 — Barbican Cantilever</span>
</div>
</div>
{/*  Hand-turned Horn Buttons  */}
<div className="group relative overflow-hidden bg-surface-container-high">
<div className="aspect-square w-full overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="Extreme macro overhead view of hand-carved organic dark horn buttons resting on a natural beige cashmere herringbone textile swatch, natural diffused atelier daylight, tactile depth, subtle organic marbling on the horn." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6bunrFl0NHbC4333AYOgNcIDSh5VjGx5godoHhtZEBQojXz_WzLD5HHVTDB7bJHcUjULEs5wMMV1Yprrg1AGoq35KBrpplCktSoSHwFV5tFNWvFhxm0zFVDD3RxwTlAD6EjsMghoEVcHInuo5aSOB3sR4rPFCxJaCbuEcdEs2mSuMPBZXHliXx4o1Cz6EKNP9ljRJMob8ZiFTAWRBVSAxpc9xdxATkUUWvXh1K7U"/>
</div>
<div className="p-space-xs text-secondary">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest">Fig. 03 — Horn Artifacts</span>
</div>
</div>
</div>
{/*  Image 4: Sculptural Shoulder Seam Construction Detail (Full Width of Bento Span)  */}
<div className="md:col-span-12 group relative overflow-hidden bg-surface-container-high mt-space-xs">
<div className="aspect-[16/9] w-full overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="Macro close-up photograph of an artisanal lapel and shoulder roll seam on a dark oatmeal wool jacket, meticulous cream silk pick-stitching visible along the edge, soft matte wool texture, atmospheric warm ambient light, museum archival quality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXV4xe8JRXlkGa0yw8T3Tc3LZZFeMGzb9-RRHbN6wphq-5BQt8OUxp7Mnf0iQRuKy-bdHQhvstHBaaFz1NStSSpTnyONXmnYjhF-550t34OEu3htIhS0A_XHNI4KKHL8qit66tfGSEJmdWexj3B7WofdYQdoiXh-Y2_ajIdvO1DLI9WZ-Ii3yN2sHSa4k3DntROByF-gUuZvUb5YoisWCFI7FRCqIpRi0OFv_zy7s"/>
</div>
<div className="p-space-xs flex justify-between items-center text-secondary">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest">Fig. 04 — Hand Pick-Stitch Micrograph</span>
<span className="font-body-sm text-body-sm italic">8 stitches per inch</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Materiality & Palette Component  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-lg bg-surface-container-low">
<div className="max-w-6xl mx-auto flex flex-col">
{/*  Section Title  */}
<div className="flex items-center gap-space-xs mb-space-md">
<span className="w-1.5 h-1.5 bg-on-tertiary-container rounded-full inline-block"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary">
          Materiality &amp; Palette
        </span>
</div>
{/*  Swatches Grid with Tactile Discs & Origin Story  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md lg:gap-gutter-desktop">
{/*  Swatch 01  */}
<div className="flex flex-col items-center md:items-start text-center md:text-left p-space-sm bg-surface rounded-none shadow-sm transition-all duration-300 hover:shadow-md">
<div className="w-24 h-24 rounded-full overflow-hidden mb-space-sm bg-surface-container-highest shadow-inner flex items-center justify-center p-1">
<img className="w-full h-full object-cover rounded-full" data-alt="Macro photograph circular crop of warm oatmeal wool-cashmere herringbone weave pattern, soft fibrous tactile surface, natural unbleached fleece texture." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNkbjngInSeVsKMHWjLwLwzXzG9fZ1oboZdXZLl8jD2ifNEYe9xFx1yu6fjo2bQ5iWkRwRi0hEjlmRSFk54_Xaj6xdHHvMrzRGN_4cwgHkOGL4TY_55HEjgICBr52SB9pPqNoKVknSJNF2iM-5TcfuVSYdyGw75YLp69AHj2lK73fj1V3Fn5bH0z2I-g72qE3v7cJNAanXCu1TZ4wZqMRCQfKLwkMxljt6kc7snQQ"/>
</div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-on-tertiary-container tracking-widest mb-1">
            Swatch 01 / Primary Shell
          </span>
<h3 className="font-headline-md text-headline-md text-primary font-normal leading-snug">
            Wool-Cashmere Herringbone
          </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2 font-light">
            Warm oatmeal weave with natural melange variation. Spun in the Biella valley by Lanificio Tessile, utilizing 85% certified organic virgin wool and 15% recycled inner-Mongolian cashmere.
          </p>
<div className="mt-space-sm pt-space-xs w-full flex justify-between font-label-eyebrow text-label-eyebrow text-secondary">
<span>Weight: 420 g/m²</span>
<span>Origin: Italy</span>
</div>
</div>
{/*  Swatch 02  */}
<div className="flex flex-col items-center md:items-start text-center md:text-left p-space-sm bg-surface rounded-none shadow-sm transition-all duration-300 hover:shadow-md">
<div className="w-24 h-24 rounded-full overflow-hidden mb-space-sm bg-surface-container-highest shadow-inner flex items-center justify-center p-1">
<img className="w-full h-full object-cover rounded-full" data-alt="Macro circular crop of natural ecru Ahimsa peace silk satin, subtle liquid pearl sheen, fine drape folds, delicate luminous creamy fiber weave." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd4JtLt3mYUoFSwagabOQMpZHj7e6hGr8ek7Sr5pmUgukIHgjd3CG3nTXBxPh6zDvSugEI-rcVyEP7VMcEXjofeb0vvettMxQj5ifmSqH5HkJ1iwNJyCmyI7bTASwvuMPYQlpOUHPHimKoIC_CCCHMgsUNJgAARoVdU3TF8oaSraAb0i4o0CBvekGGIvgudHG_8OfZ0RcUCRng_J3PlfjJ1PmhXUyLxuZoU8haaKQ"/>
</div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-on-tertiary-container tracking-widest mb-1">
            Swatch 02 / Lining &amp; Facing
          </span>
<h3 className="font-headline-md text-headline-md text-primary font-normal leading-snug">
            Raw Peace Silk Satin
          </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2 font-light">
            Harvested cruelty-free post-emergence in Assam. Woven in 40 momme heavyweight satin with a whisper-soft matte face that glides smoothly against knitwear layers.
          </p>
<div className="mt-space-sm pt-space-xs w-full flex justify-between font-label-eyebrow text-label-eyebrow text-secondary">
<span>Density: 40 Momme</span>
<span>Origin: India</span>
</div>
</div>
{/*  Swatch 03  */}
<div className="flex flex-col items-center md:items-start text-center md:text-left p-space-sm bg-surface rounded-none shadow-sm transition-all duration-300 hover:shadow-md">
<div className="w-24 h-24 rounded-full overflow-hidden mb-space-sm bg-surface-container-highest shadow-inner flex items-center justify-center p-1">
<img className="w-full h-full object-cover rounded-full" data-alt="Macro circular crop of soft dusty terracotta vegetable-dyed heavy linen cloth, rich earthy madder root color variation, tactile slubby natural texture." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2_3xPOplMjgMQjQIg0eEhgjYLtAySqw6GxXy1ucd1Y32Te-BUxpKKQqTAiBP4x0YOpgJOpl_XYxQKg2Y1Wh543zUYfo5GzFaIgwZ1pYSHvLIzQWjw-g8zN33uaHEbv57ESA4YgAIs6CQ4yX_aoyVQ8ETkK2M8IlAfh1Uh6Yu-W5zwNA9ZBayw5hbqCqsZfx9O6NMU2S0lw_eZSnc3cW2wVDOTYtpq0achYEAirfA"/>
</div>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-on-tertiary-container tracking-widest mb-1">
            Swatch 03 / Accent Undercollar
          </span>
<h3 className="font-headline-md text-headline-md text-primary font-normal leading-snug">
            Vegetable-Dyed Flax Linen
          </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2 font-light">
            Field-grown Belgian long-staple flax. Steeped in small copper vat infusions of wild madder root and pomegranate rind to yield a muted, dusty earthen terracotta luster.
          </p>
<div className="mt-space-sm pt-space-xs w-full flex justify-between font-label-eyebrow text-label-eyebrow text-secondary">
<span>Dye: Madder Root</span>
<span>Origin: Belgium</span>
</div>
</div>
</div>
</div>
</section>
{/*  Editorial Separation Hairline  */}
<div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
<div className="w-full h-px bg-primary-container/[0.08]"></div>
</div>
{/*  Final Look Hero Statement: Full-Width Cinematic Climax  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-xl">
<div className="flex flex-col w-full">
{/*  Look Caption & Roman Numeral Pre-header  */}
<div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-space-sm gap-2">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary">
            The Climax • Look 01
          </span>
<h2 className="font-headline-lg text-headline-lg text-primary font-normal mt-1">
            The Deconstructed Cape Trench
          </h2>
</div>
<p className="font-body-sm text-body-sm text-secondary font-light max-w-sm text-left md:text-right">
          Oatmeal herringbone wool exterior with floating unanchored cape back and hand-hammered horn closures.
        </p>
</div>
{/*  Hero Visual Plate  */}
<div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9] overflow-hidden bg-surface-container-high shadow-lg">
<img className="w-full h-full object-cover object-top" data-alt="Wide dramatic high-fashion editorial runway shot of an elegant model in motion wearing an oversized sculptural oatmeal wool trench-coat with a sweeping draped back cape, walking across a minimalist cast-concrete gallery floor, soft low-angle golden hour sunlight casting elongated architectural shadows, serene contemplative quiet luxury mood." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrFgmRjLRZAhuZFd4RiVClTroR04qqqjGZWs4OwKK0_WGzBfu31xBGo3b4WmT72cxmV0G0nol4m9mtjYwE7E6CCMXDu27XVZiNUAkFxcJRCzOV0Wm_Yj385HHRt9dbDoNyS2GQunUCs0inkGLPRl1ZIfTucDuRYPxhnQAmuzq1RAzRwa_2pzh6MIN8qT1j-jYOAg9orxlzLfHWSPaW_WcM7OKjaKKD59m3BgMknP0"/>
{/*  Subtle Floating Curatorial Overlay Card  */}
<div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 bg-surface/90 backdrop-blur-md p-space-sm max-w-xs shadow-md hidden sm:block">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-on-tertiary-container block mb-1">
            Silhouetted Volumetrics
          </span>
<p className="font-label-caption text-label-caption text-primary italic leading-relaxed">
            “A back yoke split into three independent panels that expand as the wearer strides forward, revealing the raw terracotta silk underneath.”
          </p>
</div>
</div>
{/*  Fine Detail Captions / Micro Navigation  */}
<div className="flex flex-col sm:flex-row justify-between items-center gap-space-sm pt-space-sm text-secondary font-body-sm text-body-sm">
<div className="flex items-center gap-4">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Archived in Paris Salon</span>
<span>—</span>
<span>Lookbook Ref. N° 03-A</span>
</div>
<div className="flex items-center gap-space-md">
<Link className="inline-flex items-center gap-2 group text-primary font-body-sm hover:text-on-tertiary-container transition-colors duration-300" to="/work">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest">Next Capsule</span>
<span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
</Link>
</div>
</div>
</div>
</section>
</div>
    </div>
  );
};
