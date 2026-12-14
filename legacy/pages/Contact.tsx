import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Contact: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
{/*  Top Chapter Header  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-lg lg:pt-space-xl pb-space-md">
<div className="max-w-5xl flex flex-col gap-space-sm">
<div className="flex items-center gap-3">
<span className="w-2 h-2 rounded-full bg-[#9AA88F] inline-block"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F]">03 / Collaboration &amp; Inquiries</span>
</div>
<h1 className="font-display-hero text-headline-xl md:text-display-hero text-primary tracking-tight font-normal leading-[1.05]">
        Let’s work together.
      </h1>
<p className="font-headline-md text-headline-md text-secondary italic font-light max-w-3xl mt-space-xs leading-relaxed">
        Available for digital 3D garment visualization, technical vector flats, couture pattern drafting, and academic design residencies.
      </p>
</div>
</section>
{/*  Editorial Asymmetric Workspace Layout  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-lg">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-gutter-desktop items-start">
{/*  Left Column: Architectural Inquiry Form (7 Columns)  */}
<div className="lg:col-span-7 flex flex-col space-y-space-md">
{/*  Form Protocol Ledger Header  */}
<div className="flex items-baseline justify-between pb-space-xs border-b border-primary/10">
<div className="flex items-center gap-2">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">Direct Atelier Dispatch</span>
<span className="text-tertiary-fixed-dim text-xs">/</span>
<span className="font-label-caption text-label-caption text-secondary italic">Registry Ref: NB-2025/C</span>
</div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-on-surface-variant text-[11px]">Vol. 04</span>
</div>
<form className="flex flex-col space-y-space-lg pt-space-xs" id="atelier-dispatch-form" onSubmit={(e) => { e.preventDefault(); alert("Thank you for your inquiry. Nishita’s atelier will respond within 48 hours."); }}>
{/*  Full Name  */}
<div className="relative group flex flex-col">
<label className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest transition-colors duration-300 group-focus-within:text-primary" htmlFor="client-name">
              Full Name or Studio Coordinate <span className="text-[#C27C5B]">*</span>
</label>
<input className="w-full bg-transparent border-0 border-b border-primary/20 pt-space-xs pb-space-xs font-body-lg text-body-lg text-primary placeholder:text-outline-variant focus:outline-none focus:border-primary transition-all duration-300 rounded-none" id="client-name" name="client-name" placeholder="e.g. M. Laurent / Studio Arras" required type="text"/>
</div>
{/*  Email Coordinate  */}
<div className="relative group flex flex-col">
<label className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest transition-colors duration-300 group-focus-within:text-primary" htmlFor="client-email">
              Email Address <span className="text-[#C27C5B]">*</span>
</label>
<input className="w-full bg-transparent border-0 border-b border-primary/20 pt-space-xs pb-space-xs font-body-lg text-body-lg text-primary placeholder:text-outline-variant focus:outline-none focus:border-primary transition-all duration-300 rounded-none" id="client-email" name="client-email" placeholder="name@domain.com" required type="email"/>
</div>
{/*  Project Type Dropdown  */}
<div className="relative group flex flex-col">
<label className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest transition-colors duration-300 group-focus-within:text-primary" htmlFor="commission-scope">
              Project Typology &amp; Scope <span className="text-[#C27C5B]">*</span>
</label>
<div className="relative">
<select className="w-full bg-transparent border-0 border-b border-primary/20 pt-space-xs pb-space-xs font-body-lg text-body-lg text-primary focus:outline-none focus:border-primary appearance-none rounded-none pr-8 cursor-pointer" id="commission-scope" name="commission-scope" required>
<option className="text-outline-variant" disabled  value="">Select scope of engagement</option>
<option className="bg-surface text-primary" value="3d-garment">3D Garment Visualization &amp; Simulation (CLO / Marvelous)</option>
<option className="bg-surface text-primary" value="vector-flats">Technical Vector Flats &amp; Production Tech Packs</option>
<option className="bg-surface text-primary" value="couture-patterns">Bespoke Pattern Drafting &amp; Grading</option>
<option className="bg-surface text-primary" value="textile-res">Textile Development &amp; Material Mapping</option>
<option className="bg-surface text-primary" value="residency-lecture">Academic Design Residencies &amp; Guest Lectures</option>
<option className="bg-surface text-primary" value="general">General Atelier Inquiries</option>
</select>
<span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-secondary">
<span className="material-symbols-outlined text-[18px]">expand_more</span>
</span>
</div>
</div>
{/*  Narrative Brief  */}
<div className="relative group flex flex-col">
<label className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest transition-colors duration-300 group-focus-within:text-primary" htmlFor="project-narrative">
              Narrative &amp; Timeline Brief <span className="text-[#C27C5B]">*</span>
</label>
<textarea className="w-full bg-transparent border-0 border-b border-primary/20 pt-space-xs pb-space-xs font-body-lg text-body-lg text-primary placeholder:text-outline-variant focus:outline-none focus:border-primary transition-all duration-300 resize-y rounded-none" id="project-narrative" name="project-narrative" placeholder="Outline your silhouette concepts, key deliverable milestones, source format (paper/CAD), and schedule specifications..." required rows={4}></textarea>
</div>
{/*  Submission Controls & Microcopy  */}
<div className="pt-space-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<button className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-[#C9908A] text-primary hover:bg-[#C9908A]/10 hover:border-primary transition-all duration-500 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] group cursor-pointer" id="submit-btn" type="submit">
<span>Transmit Inquiry</span>
<span className="material-symbols-outlined text-[16px] text-primary transition-transform duration-300 group-hover:translate-x-1.5">arrow_forward</span>
</button>
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-[#9AA88F] animate-pulse"></span>
<p className="font-label-caption text-label-caption text-secondary italic">
                Estimated response within 24–48 hours.
              </p>
</div>
</div>
{/*  Inline Success State Notification (Hidden initially)  */}
<div className="hidden p-space-md bg-surface-container-low transition-all duration-500" id="dispatch-success">
<div className="flex items-start gap-3">
<span className="material-symbols-outlined text-[#C27C5B] text-xl mt-0.5">check_circle</span>
<div className="flex flex-col gap-1">
<span className="font-headline-md text-headline-md text-primary">Inquiry Dispatched</span>
<p className="font-body-sm text-body-sm text-secondary">Your commission brief has entered the studio docket. A confirmation note with secure file upload credentials has been mirrored to your inbox.</p>
</div>
</div>
</div>
</form>
{/*  Atelier Working Rhythm Footnote  */}
<div className="pt-space-lg flex items-center justify-between border-t border-primary/10">
<div className="flex items-center gap-4 text-secondary">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[11px]">Timezone Operative:</span>
<span className="font-body-sm text-body-sm text-primary font-normal">GMT (London) / IST (Mumbai)</span>
</div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary text-[11px]">Encryption: SSL/TLS</span>
</div>
</div>
{/*  Right Column: Studio Dossier, Visual Evidence & Logistics (5 Columns)  */}
<div className="lg:col-span-5 flex flex-col space-y-space-md lg:pl-space-sm">
{/*  Curated Atelier Imagery Frame  */}
<div className="w-full flex flex-col">
<div className="relative bg-surface-container overflow-hidden group">
<img className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" data-alt="Close-up editorial photograph of an artisanal fashion cutting table with raw unbleached muslin fabric delicately draped, heavy brass tailoring shears, hand-drawn pencil pattern markings on thick ivory drafting paper, soft diffused morning studio daylight with muted earthy tones and subtle shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC66yYBuGV1PYOo0rmQGNwqK68JCcoliZxQeXc0otbo8PVR2OwOCa5MjA3WlTX2hJxd1TCqej1Zn0yhJI2yWUiu1UyUizp2IHPsL1nWEnqE5nAThApf-bUwaSmgzzduNbwilGiq_D-kwIZjDmiSaatRM1gNUd9aTqRfgs8S_AL_gzD86NrukYFEIFoWcxwHE48dS3tcoofw6G_LeRHGFGcDBGQUXA8079LuSytLRYA"/>
<div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1 text-[11px] font-label-eyebrow uppercase tracking-widest text-primary">
              Fig. 01 — Tactile to Digital Translation
            </div>
</div>
<span className="mt-2 font-label-caption text-label-caption text-secondary italic">
            Physical draping verification prior to volumetric CLO 3D simulation.
          </span>
</div>
{/*  Current Availability Live Status Indicator  */}
<div className="p-space-sm bg-surface-container flex items-center justify-between">
<div className="flex items-center gap-3">
<span className="relative flex h-2 w-2">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9AA88F] opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-[#9AA88F]"></span>
</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary">
              Atelier Status
            </span>
</div>
<span className="font-body-sm text-body-sm text-secondary text-right">
            Autumn / Winter Researches — Open for Select Commissions
          </span>
</div>
{/*  Direct Contact Ledger  */}
<div className="flex flex-col divide-y divide-primary/10">
{/*  Direct Email  */}
<div className="py-space-xs flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary text-[11px]">Direct Coordinates</span>
<Link className="font-headline-md text-headline-md text-[#C27C5B] hover:opacity-80 transition-opacity" to="/work">
              nishita@bajirao-atelier.com
            </Link>
</div>
{/*  Studio Bases  */}
<div className="py-space-xs flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary text-[11px]">Atelier Hubs</span>
<span className="font-body-md text-body-md text-primary">
              London &amp; Mumbai <span className="text-secondary italic text-body-sm">(By private appointment)</span>
</span>
</div>
{/*  Social Archive  */}
<div className="py-space-xs flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary text-[11px]">Visual Monograph</span>
<Link className="font-body-md text-body-md text-primary hover:text-[#C27C5B] transition-colors flex items-center gap-1 group" to="/work" rel="noopener noreferrer" target="_blank">
<span>@nishitabajirao.design</span>
<span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">north_east</span>
</Link>
</div>
{/*  CV & Portfolio Download  */}
<div className="pt-space-xs pb-space-xs flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary text-[11px]">Curriculum &amp; Index</span>
<Link className="font-body-md text-body-md text-[#C27C5B] hover:text-primary transition-colors flex items-center gap-1 group font-medium" to="/work">
<span>Download CV / Full Portfolio PDF</span>
<span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">arrow_outward</span>
</Link>
</div>
</div>
{/*  Technical Preparation Guidance Card  */}
<div className="p-space-md bg-surface-container flex flex-col space-y-space-xs">
<div className="flex items-center gap-2 text-[#9AA88F]">
<span className="material-symbols-outlined text-[18px]">architecture</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest font-semibold">Technical Dossier Protocol</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary font-normal leading-snug">
            For Paper-to-Digital Inquiries
          </h3>
<p className="font-body-sm text-body-sm text-secondary leading-relaxed">
            Please capture paper sketches as clear, orthographic photos taken in flat, balanced natural daylight or calibrated 300 DPI flatbed scans. When available, note target fabric compositions, linear weights (GSM), and grainline stretch tolerances.
          </p>
<div className="pt-space-xs flex items-center gap-3">
<span className="px-2 py-0.5 bg-surface text-secondary font-label-eyebrow text-[10px] uppercase tracking-wider">.DXF / .AAMA</span>
<span className="px-2 py-0.5 bg-surface text-secondary font-label-eyebrow text-[10px] uppercase tracking-wider">.ZPRJ / .OBJ</span>
<span className="px-2 py-0.5 bg-surface text-secondary font-label-eyebrow text-[10px] uppercase tracking-wider">Vector .AI</span>
</div>
</div>
</div>
</div>
</section>
{/*  Editorial Secondary Chapter Strip: Global Academic & Workshop Footprint  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl bg-surface-container-low mt-space-lg">
<div className="flex flex-col space-y-space-md">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-space-xs border-b border-primary/10">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[#9AA88F] block mb-1">Pedagogy &amp; Discourse</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Academic Residencies &amp; Critiques</h2>
</div>
<p className="font-body-sm text-body-sm text-secondary max-w-md">
          Nishita Bajirao partners with fashion institutes and design faculties across Europe and South Asia, leading masterclasses in algorithmic draping and structural zero-waste digitizing.
        </p>
</div>
{/*  3-Column Minimal Schedule  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
<div className="flex flex-col space-y-2 p-space-sm bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-widest">Spring Term 2025</span>
<h4 className="font-headline-md text-headline-md text-primary">London College of Fashion</h4>
<p className="font-body-sm text-body-sm text-secondary">Guest Critic &amp; Digital Pattern Simulation Masterclass Series.</p>
</div>
<div className="flex flex-col space-y-2 p-space-sm bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-widest">Autumn 2024 (Archive)</span>
<h4 className="font-headline-md text-headline-md text-primary">National Institute of Fashion Tech</h4>
<p className="font-body-sm text-body-sm text-secondary">Traditional Chanderi Silk Weaving mapped to 3D Physics Modules.</p>
</div>
<div className="flex flex-col space-y-2 p-space-sm bg-surface">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-[#C27C5B] tracking-widest">Open Syllabus</span>
<h4 className="font-headline-md text-headline-md text-primary">Independent Atelier Workshops</h4>
<p className="font-body-sm text-body-sm text-secondary">One-on-one intensive vector tech pack mentoring for emerging designers.</p>
</div>
</div>
</div>
</section>
{/*  Interactive Client-side Script  */}

</div>
    </div>
  );
};
