import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Process: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
{/*  Top Curatorial Header / Chapter Marker  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-lg pb-space-md">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="space-y-space-xs max-w-2xl">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-on-tertiary-container inline-block"></span>
<span className="font-label-eyebrow text-label-eyebrow tracking-[0.2em] text-secondary uppercase">03 / METHODOLOGY</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">The Design Process</h1>
<p className="font-body-lg text-body-lg text-secondary pt-space-xs">
          From raw fibre and tactile archive research to precise toile manipulation.
        </p>
</div>
{/*  Curatorial Specimen Stamp / Metadata Box  */}
<div className="hidden lg:flex flex-col items-end text-right font-label-eyebrow text-label-eyebrow text-secondary space-y-1">
<span className="tracking-widest uppercase text-on-tertiary-container">ATELIER MONOGRAPH</span>
<span className="text-on-surface-variant font-mono">SERIES: NB-2025-ARCH</span>
<span className="text-secondary/70">CHRONOLOGY: STAGES 01—04</span>
</div>
</div>
</section>
{/*  Main Timeline & Interactive Methodology Archive  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-xl">
<div className="relative w-full">
{/*  Thin continuous sage timeline track line  */}
<div className="absolute left-4 md:left-6 top-6 bottom-12 w-[1.5px] bg-secondary-fixed-dim/60 pointer-events-none"></div>
<div className="flex flex-col space-y-space-xl">
{/*  STEP 01  */}
<article className="relative pl-12 md:pl-20 group">
{/*  Hollow Circle Node  */}
<div className="absolute left-[11px] md:left-[19px] top-2 w-[11px] h-[11px] rounded-full bg-surface shadow-[0_0_0_1.5px_#958c87] transition-all duration-500 group-hover:bg-on-tertiary-container group-hover:shadow-[0_0_0_2px_#c37d5c]"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-gutter-desktop items-start">
<div className="lg:col-span-5 space-y-space-xs">
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-[0.2em] uppercase">STEP 01</span>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight">Research &amp; Tactile Archiving</h2>
<p className="font-body-md text-body-md text-on-surface-variant pt-space-xs">
                Investigating historical textile traditions, antique woven selvages, and botanical specimen drapes. Each collection begins with field explorations, gathering unspun flax, wild tussar silks, and natural mineral pigments from regional artisan mills.
              </p>
{/*  Interactive Archive Swatch Specimen Card  */}
<div className="bg-surface-container p-space-sm mt-space-md space-y-space-xs">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-eyebrow text-label-eyebrow tracking-wider uppercase">Archival Dossier #084</span>
<span className="font-label-caption text-label-caption italic text-on-surface-variant">Loom index: Kutch</span>
</div>
<div className="flex items-center gap-space-xs pt-1">
<button className="swatch-btn px-space-xs py-1 text-label-eyebrow uppercase bg-surface text-primary transition-all duration-300 hover:text-on-tertiary-container" data-swatch="linen" type="button">01. Raw Flax Linen</button>
<button className="swatch-btn px-space-xs py-1 text-label-eyebrow uppercase bg-transparent text-secondary hover:text-primary transition-all duration-300" data-swatch="silk" type="button">02. Ahimsa Eri Silk</button>
<button className="swatch-btn px-space-xs py-1 text-label-eyebrow uppercase bg-transparent text-secondary hover:text-primary transition-all duration-300" data-swatch="madder" type="button">03. Rubia Pigment</button>
</div>
</div>
</div>
{/*  Mood Imagery Strip  */}
<div className="lg:col-span-7">
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs bg-surface-container-high p-space-xs">
<div className="relative overflow-hidden aspect-[3/4] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="High-fashion close-up of textured raw handspun linen yarns and natural flax fibers draped across an antique wooden loom frame, warm tactile sunlight, studio lighting, beige and muted oatmeal tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6407FrIY4Os8Yt_vAcu4GSzPq0-eYxO6aLBFqRc3bIW_gFPpfbB1C1M81xmCzc7MCT7ett0Cr7YhDvHb5LoOLGAzO8PpWFAvnVHKS4SGV6JMlszPbUuQsbAVdWFUH4D2TmrbKWmGqQrYtsloVv01MAhZpI6k0t7hMgEQ4fy9aDM4-wqHSXyZxvRaAKJ8S-v-ZV9q-q5AQnhDqMhyALxJxGgjfulHyAhaWRs7cdS0"/>
<span className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-surface/90 text-primary font-label-eyebrow text-[0.65rem] tracking-wider uppercase">Flax Specimen</span>
</div>
<div className="relative overflow-hidden aspect-[3/4] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Archival vintage textile fragment with delicate indigo botanical dye test swatches laid on cream parchment paper with handwritten French couture margin notations" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlT6IbrOnKK3DZRX_ttskuH6iHP9Y4ABbXxwFEydj2NoKPVYoSu17LNxEMF_f9NAG1UT_jpRKT0xaavi8is8Zcb3yLOaJ54_Yenv_QU7yRsPY4gMSGtw79XxwqweIRhpuQoWRJJ4y9RszbDnDpX3dN8R0OOq3x2dw5FEMtRiCbugaH43XkYHuhh7TudZ3xof1D0THpmwqP66T5eYOLbDUyxIP5sNBe_0K5YP-BBAk"/>
<span className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-surface/90 text-primary font-label-eyebrow text-[0.65rem] tracking-wider uppercase">Weave Analysis</span>
</div>
<div className="relative overflow-hidden aspect-[3/4] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Architectural study of gathered sheer organza silk catching warm diffused daylight in an empty Paris atelier, sculptural folds and diaphanous shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcGUTo68TNLxF7PD32LQe51LExfJ80eiEN962EqUXyreDRgDm9CMHqCN-dzd8SD2V0XuzO4jPEm8PqfoLKlJyoMjDEzZWmMILUuXywmw2A12-MOGugSNUmOJfuARWRoY1aDEb7oFNjiitpgg4fZm7DdvIgyzmIsHpeG4y63Tk2VVyxNWgQW8eU1BviLklptfNHOPsWBkLYySr_S3u0_ZlAQle4K2ouGVbZxgpEe5M"/>
<span className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-surface/90 text-primary font-label-eyebrow text-[0.65rem] tracking-wider uppercase">Drape Study</span>
</div>
</div>
<p className="font-label-caption text-label-caption text-secondary mt-space-xs italic text-right">
                Plate 1.1 — Tactile specimen assemblage and loom tension tests, Winter 2025.
              </p>
</div>
</div>
</article>
{/*  STEP 02  */}
<article className="relative pl-12 md:pl-20 group">
{/*  Hollow Circle Node  */}
<div className="absolute left-[11px] md:left-[19px] top-2 w-[11px] h-[11px] rounded-full bg-surface shadow-[0_0_0_1.5px_#958c87] transition-all duration-500 group-hover:bg-on-tertiary-container group-hover:shadow-[0_0_0_2px_#c37d5c]"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-gutter-desktop items-start">
<div className="lg:col-span-5 space-y-space-xs order-1 lg:order-2">
<span className="font-label-eyebrow text-label-eyebrow text-secondary-fixed-dim text-on-surface-variant tracking-[0.2em] uppercase font-semibold">STEP 02</span>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight">2D &amp; 3D Sketching</h2>
<p className="font-body-md text-body-md text-on-surface-variant pt-space-xs">
                Fluid charcoal gestures and direct mannequin pinning without flat paper patterns to discover accidental volumes. Intuitive bias twists are captured in rapid, expressive charcoal illustrations before transferring tensions straight onto the dress stand.
              </p>
{/*  Atelier Principle Callout  */}
<div className="bg-surface-container-low p-space-md mt-space-sm space-y-space-xs">
<div className="flex items-center gap-space-xs text-on-tertiary-container">
<span className="material-symbols-outlined text-[18px]">gesture</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest">Philosophy of the Fold</span>
</div>
<blockquote className="font-headline-md text-headline-md text-primary italic leading-snug">
                  “Form must yield to gravity before structure dictates line.”
                </blockquote>
<p className="font-body-sm text-body-sm text-secondary">
                  Direct draping preserves the inherent memory of raw selvages, celebrating asymmetries that paper drafting often erases.
                </p>
</div>
</div>
<div className="lg:col-span-7 order-2 lg:order-1">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Expressive charcoal fashion figure sketch on heavyweight warm deckle-edge paper, gestural minimalist stroke lines representing an asymmetrical cocoon silhouette coat with dynamic drapery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtRj44_KtCTEZwDQTzEFQ_zhxL2tHNi5JJC8QhfIPU_GO-Es716ldWxNdBsZi1NvtO5aQT7UzMOOAnmSQOnIkWr0is7BzyV0rDBkCbFxZgOoSdziNmzR-_VPfwqA8jECseSXgPLcI-cKvsfOXU17T37QBUjVAoO3ZssSKOmyjJutkkH4M_SGcg-7-2IcBSowswzPdherrWizRwSslYDsRJrA-LwakWcWi2cpzjEnY"/>
<div className="p-space-xs bg-surface-container">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-primary">Fig. A — Rapid Charcoal Motion</span>
<p className="font-label-caption text-label-caption text-secondary">Bias tension release at shoulder apex</p>
</div>
</div>
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Hands of fashion designer pinning heavy undyed muslin fabric directly to a vintage tailor mannequin form, silver dressmaker pins, warm shadows, focused artisan workshop atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6f2LF7pbQUtrml5o5-p44ODFZ6aSnom-cIUHaRpy7EMxaSJrwA-fCjcyFsKzSzP0GbAvmWS4iMrcuvDWBcxrJSRvifnNKKAJIWNkeqyjpmZ_-pgx0li33bijbOgn9cAMIVybwee_DP__c6XQlZMQvvWn0Nyiswi6UmNKkxwvRuPsRram_yBDdEiPQJZf4M_VrUcDN67OId8tyyUaRZCpT0YndIaSPqHOJ3nNuikk"/>
<div className="p-space-xs bg-surface-container">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-primary">Fig. B — Stand Manipulation</span>
<p className="font-label-caption text-label-caption text-secondary">Three-dimensional silhouette pinning</p>
</div>
</div>
</div>
</div>
</div>
</article>
{/*  STEP 03  */}
<article className="relative pl-12 md:pl-20 group">
{/*  Hollow Circle Node  */}
<div className="absolute left-[11px] md:left-[19px] top-2 w-[11px] h-[11px] rounded-full bg-surface shadow-[0_0_0_1.5px_#958c87] transition-all duration-500 group-hover:bg-on-tertiary-container group-hover:shadow-[0_0_0_2px_#c37d5c]"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-gutter-desktop items-start">
<div className="lg:col-span-5 space-y-space-xs">
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-[0.2em] uppercase">STEP 03</span>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight">Toile Prototyping &amp; Fit Fitting</h2>
<p className="font-body-md text-body-md text-on-surface-variant pt-space-xs">
                Cutting unbleached calico muslin, adjusting balance lines, refining drape over live movement. Multiple toile iterations reconcile kinetic movement with statuesque repose, assessing walking ease and hemline resonance in live daylight conditions.
              </p>
{/*  Technical Specifications Data List  */}
<div className="bg-surface-container p-space-md space-y-space-xs mt-space-sm">
<span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest block">Prototyping Protocol</span>
<div className="grid grid-cols-2 gap-space-xs pt-1">
<div className="bg-surface p-space-xs">
<span className="font-label-eyebrow text-[0.65rem] text-secondary tracking-widest uppercase block">Fabric Grade</span>
<span className="font-body-md text-body-md text-primary font-medium">180 GSM Calico</span>
</div>
<div className="bg-surface p-space-xs">
<span className="font-label-eyebrow text-[0.65rem] text-secondary tracking-widest uppercase block">Tolerances</span>
<span className="font-body-md text-body-md text-primary font-medium">± 1.5mm Seam</span>
</div>
<div className="bg-surface p-space-xs">
<span className="font-label-eyebrow text-[0.65rem] text-secondary tracking-widest uppercase block">Fit Sessions</span>
<span className="font-body-md text-body-md text-primary font-medium">3 Kinetic Tests</span>
</div>
<div className="bg-surface p-space-xs">
<span className="font-label-eyebrow text-[0.65rem] text-secondary tracking-widest uppercase block">Grain Alignment</span>
<span className="font-body-md text-body-md text-primary font-medium">True Bias 45°</span>
</div>
</div>
</div>
</div>
<div className="lg:col-span-7">
<div className="relative overflow-hidden aspect-[16/10] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-102" data-alt="Full atelier fitting room scene with an unbleached muslin calico toile dress on a live fashion model, tailor adjusting pencil grainlines and balance marks, chalk notations, neutral cream architectural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3wmBmDscifhL06OCg--XOleL29jpozRZjMt5mgQ8sNlFkP_ruzKVWuO3JP-vJD1BY6SZMsdhdri-yfW6hDAr0qZvbRoRn4ZjwFOy56S7XbFzFa7XJGBRSLXowVxK2smM1nWSDqMmPusI6bODa34-CGpVGsQo_pb3o92EZa95s6i-hPwkb5_pZOz-JQhiIO3EBteaamKi5L5Z9PdVq3I-SvWK-OQoiHOQ87HeZ2mw"/>
<div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent p-space-md text-on-primary flex items-center justify-between">
<div>
<span className="font-label-eyebrow text-label-eyebrow tracking-widest uppercase text-tertiary-fixed">Balance Calibration</span>
<p className="font-headline-md text-headline-md font-light">Look 04 Muslin Master Stage</p>
</div>
<span className="material-symbols-outlined text-[28px] text-tertiary-fixed">straighten</span>
</div>
</div>
<div className="flex items-center justify-between font-label-caption text-label-caption text-secondary mt-space-xs italic px-1">
<span>Subject: Dynamic Armscye &amp; Collar Inset</span>
<span>Atelier Session IV</span>
</div>
</div>
</div>
</article>
{/*  STEP 04  */}
<article className="relative pl-12 md:pl-20 group">
{/*  Hollow Circle Node  */}
<div className="absolute left-[11px] md:left-[19px] top-2 w-[11px] h-[11px] rounded-full bg-surface shadow-[0_0_0_1.5px_#958c87] transition-all duration-500 group-hover:bg-on-tertiary-container group-hover:shadow-[0_0_0_2px_#c37d5c]"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-gutter-desktop items-start">
<div className="lg:col-span-5 space-y-space-xs order-1 lg:order-2">
<span className="font-label-eyebrow text-label-eyebrow text-secondary-fixed-dim text-on-surface-variant tracking-[0.2em] uppercase font-semibold">STEP 04</span>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight">Final Garment Craft &amp; Finishing</h2>
<p className="font-body-md text-body-md text-on-surface-variant pt-space-xs">
                Hand-tailored horsehair canvassing, French seams, natural dye bath immersion, and bespoke hand-embroidery finishing touches. Every seam is bound internally with habotai silk tape, ensuring the reverse of each garment is as immaculate as the exterior.
              </p>
{/*  Material & Tailoring Specs  */}
<div className="bg-surface-container-high p-space-md space-y-space-xs mt-space-sm">
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-widest uppercase block">Atelier Finishing Checklist</span>
<ul className="font-body-sm text-body-sm text-on-surface space-y-2 pt-1">
<li className="flex items-center gap-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
<span>Single-needle French seaming (8 stitches per cm)</span>
</li>
<li className="flex items-center gap-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
<span>Hand-stitched floating horsehair chest canvas</span>
</li>
<li className="flex items-center gap-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
<span>Madder root and iron vat botanical bath baths</span>
</li>
<li className="flex items-center gap-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
<span>Horn buttons turned from ethically recovered water buffalo</span>
</li>
</ul>
</div>
</div>
<div className="lg:col-span-7 order-2 lg:order-1">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Macro macro view of exquisite hand-sewn couture seam with silk thread, fine bone needle resting on heavy woven sand-washed twill garment edge, tactile sartorial craftsmanship" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_V_DfKGQBn2FpBLZphM1Dy9OZIz4rdaFYurNLa3Gz8x5GDGCURWxPZXbI47ZoYR8OwtbvES_xIm-t1jNGYmrPZL8gBWEp83NM39FWT4dlM8Qc3I2zHw23W9BKa9u60Q3mW4qxdNmqqMAnZL34mrUnx8TxG6485LqGokaQasSrR7vcD0MJfRKK_30Tgm0y3yJR4Bh4wHs7R7RcopYTP66i-As5fTByw4meAndvHnI"/>
<div className="p-space-xs bg-surface-container">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-primary">French Bound Seamwork</span>
<p className="font-label-caption text-label-caption text-secondary">Internal habotai edge encasement</p>
</div>
</div>
<div className="relative overflow-hidden aspect-[4/5] bg-surface-container">
<img className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Editorial look of the finished bespoke coat hanging gracefully in minimalist studio gallery against limestone wall, immaculate silhouette drape and sculptural lapels" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFM7-sJwIlqiGEkuZfyHsWXN4IBNOUCC4TUTx01HAiqo3PW4i3khJd18xSD3imoosNj3CFoaQsK2VoZenfxg_uwkvCilKDQ894mt--p1RJIXhT-YPMUSIALTqkG5JoM-CTTm0elHpuG-5KSlc9MnJnEcr5nu7QWYzxxUXNEetotoz3l9GqVkqiPUN34yb8zOyFvipb5WnZDhOWz-YFI_PIQ5sXsrIBl276TqywU_Y"/>
<div className="p-space-xs bg-surface-container">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-primary">Master Garment #01</span>
<p className="font-label-caption text-label-caption text-secondary">Complete architectural realization</p>
</div>
</div>
</div>
</div>
</div>
</article>
</div>
</div>
</section>
{/*  Tactile Material & Swatch Interactive Drawer Section  */}
<section className="w-full bg-surface-container py-space-xl px-margin md:px-margin-tablet lg:px-margin-desktop">
<div className="max-w-6xl mx-auto space-y-space-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
<div>
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-[0.2em] uppercase">MATERIAL INDEX</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Living Atelier Materials</h2>
</div>
<p className="font-body-md text-body-md text-secondary max-w-md">
          Sourced directly from heritage weaving collectives adhering to non-violent silkworm harvesting and indigenous plant bath dyeing.
        </p>
</div>
{/*  Swatch Matrix Cards  */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/*  Swatch 1  */}
<div className="bg-surface p-space-md space-y-space-xs group transition-all duration-300 hover:shadow-sm">
<div className="w-full aspect-square bg-surface-container-high overflow-hidden relative">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Extreme close-up macro texture of unbleached organic raw linen cloth showing natural slub yarn variations and warm ecru weave texture in soft side lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyQKdXCgFhgxcK65FsR3pxyXrD47T_rnS6-tLp5fFndkRE6BYzFu4G4xFKTjoLwN2LrCerrN11iDfFM4Vc8hdLn5CTCdH2J5X4GLG6nF2p7aYpF2mO91RNkQWI2KtAEZ2F2x3inyfJkBQP3Kn2eaF7acCyxqTyaDMPOkBvFUejijQO8YA2eChcRo8fXFx9ZzwUH9zXudMkbQOzS6nWV1CEzTeXQWtGT7EakG4bvBE"/>
<div className="absolute top-2 right-2 bg-surface/90 px-1.5 py-0.5 font-mono text-[0.65rem] text-primary">
              240 GSM
            </div>
</div>
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-wider uppercase block pt-1">Specimen 01</span>
<h3 className="font-headline-md text-headline-md text-primary">Raw Flax Calico</h3>
<p className="font-body-sm text-body-sm text-secondary">
            Dry-spun Belgian flax harvested in Normandy, unwashed to retain its original stiff crispness for structural draping.
          </p>
</div>
{/*  Swatch 2  */}
<div className="bg-surface p-space-md space-y-space-xs group transition-all duration-300 hover:shadow-sm">
<div className="w-full aspect-square bg-surface-container-high overflow-hidden relative">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Macro detail shot of rich textured Eri raw tussar peace silk with subtle cream golden sheen and earthy irregularities in thread thickness" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBezoHSqdw64GyW3q126R1oybmnmvfYFGeB3ZhzxkDAcTkn4Dq7jF3UC_KYasFYXeAz_vXsXXe1jGR253JY-TAj9RCHZJZ-SttmJt1VDBozTIYf6p_u-vqS2YX5cgyuNgElb-0NezuS3E6q5LFNKw8Jj-30sL1iJIjsE9Zi0EQ-bflfWt-pVLkkqqeEY0Y9RKGRKB9BP44zzQhrd9ITrGCh2clbHXvB1ZsUsSshn0U"/>
<div className="absolute top-2 right-2 bg-surface/90 px-1.5 py-0.5 font-mono text-[0.65rem] text-primary">
              110 GSM
            </div>
</div>
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-wider uppercase block pt-1">Specimen 02</span>
<h3 className="font-headline-md text-headline-md text-primary">Ahimsa Peace Silk</h3>
<p className="font-body-sm text-body-sm text-secondary">
            Cultivated non-violently in Assam, producing a textured, breathable matte filament with a wool-like thermal memory.
          </p>
</div>
{/*  Swatch 3  */}
<div className="bg-surface p-space-md space-y-space-xs group transition-all duration-300 hover:shadow-sm">
<div className="w-full aspect-square bg-surface-container-high overflow-hidden relative">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Macro view of pure natural wool canvas interlining with fine horsehair weave structure used for sartorial couture jacket structuring, earthy neutral taupe tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdNUMdJy7dGlcVfWb9vglYXL2stYm6cQpTO7yYQRqKiRJTIU5_QUdQtUrD_1_c4kw1liYrBni_NJrdPNS8PB0t40ixbboxZlSYMAl5LT4pqTlI8J9CvmANVih7mVet8oN230Pxap6W0n_LwQveSHIdle2pX4jgSyQW5P8SBaS5b8_iuJzigSImDJe6gQ4qhmLIQUAMR11u4Qgs3-QUDzEoR42BKrKjg43vw85Cl_I"/>
<div className="absolute top-2 right-2 bg-surface/90 px-1.5 py-0.5 font-mono text-[0.65rem] text-primary">
              320 GSM
            </div>
</div>
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-wider uppercase block pt-1">Specimen 03</span>
<h3 className="font-headline-md text-headline-md text-primary">Horsehair Canvas</h3>
<p className="font-body-sm text-body-sm text-secondary">
            Natural spring interlining layered inside jacket fronts, shaped entirely via iron steam and hand pick-stitching.
          </p>
</div>
{/*  Swatch 4  */}
<div className="bg-surface p-space-md space-y-space-xs group transition-all duration-300 hover:shadow-sm">
<div className="w-full aspect-square bg-surface-container-high overflow-hidden relative">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Detailed macro of botanical madder root plant pigment dyed heavy cotton gauze cloth showing soft terracotta gradients and natural mineral color variation" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCMWiL6qSOwPVfgZUoX_stZ6uaoXJK3zIWoY-xytur-taPRPogawNTK9iggb4sCm-0wHDNjtLTaFpf4_lgH8aW-HgmnutlZa4VNItYrsFGXb67iJyXvicPZZ41GmW1oJD3jyVw0os6lBS-l032WtxKYo69_31l9FD01UJvkq1k4AjphqYN_OgxCvkL715NFEK-akr7K8e-w9D7U903Sb-LgQr6M1891PA6uIQ9d4M"/>
<div className="absolute top-2 right-2 bg-surface/90 px-1.5 py-0.5 font-mono text-[0.65rem] text-primary">
              160 GSM
            </div>
</div>
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-wider uppercase block pt-1">Specimen 04</span>
<h3 className="font-headline-md text-headline-md text-primary">Madder Extract</h3>
<p className="font-body-sm text-body-sm text-secondary">
            Rubia tinctorum bath with alum mordant, yielding warm brick and terracotta notes that mellow gracefully over decades.
          </p>
</div>
</div>
</div>
</section>
{/*  Curatorial Inquiry & Atelier Visit Callout  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
<div className="bg-surface-container-highest p-space-lg lg:p-space-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
<div className="space-y-space-xs max-w-xl">
<span className="font-label-eyebrow text-label-eyebrow text-on-tertiary-container tracking-widest uppercase">PRIVATE APPOINTMENTS</span>
<h2 className="font-headline-xl text-headline-xl text-primary leading-tight">Observe the Practice</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
          We welcome textile researchers, museum curators, and bespoke couture patrons to examine our tactile archive and ongoing toile experiments by appointment at the studio.
        </p>
</div>
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm w-full lg:w-auto">
<button className="px-space-md py-space-sm bg-primary text-on-primary font-label-eyebrow text-label-eyebrow tracking-widest uppercase transition-colors duration-300 hover:bg-tertiary-container hover:text-tertiary-fixed text-center" type="button">
          Request Studio Visit
        </button>
<button className="px-space-md py-space-sm bg-surface text-primary font-label-eyebrow text-label-eyebrow tracking-widest uppercase transition-colors duration-300 hover:text-on-tertiary-container text-center" type="button">
          Download Methodology PDF
        </button>
</div>
</div>
</section>
{/*  Interactive Swatch State Handler  */}

</div>
    </div>
  );
};
