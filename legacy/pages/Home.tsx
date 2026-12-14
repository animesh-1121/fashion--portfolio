import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SilkShaderCanvas } from '../components/SilkShaderCanvas';

export const Home: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
{/*  1. HERO SECTION  */}
<section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between px-margin md:px-margin-tablet lg:px-margin-desktop py-space-md lg:py-space-lg overflow-hidden bg-surface">
{/*  WebGL Fluid Fabric Wave Shader  */}
<SilkShaderCanvas className="absolute inset-0 w-full h-full pointer-events-none" opacity={0.6} />
{/*  Atmospheric Ambient Textile Mesh Graphic Overlay  */}
<div className="absolute inset-0 pointer-events-none opacity-30 select-none overflow-hidden">
<svg className="w-full h-full object-cover" fill="none" viewBox="0 0 1440 900" xmlns="http://www.w3.org/2000/svg">
<path d="M-120 280C240 180 520 420 880 260C1240 100 1380 340 1620 210" opacity="0.45" stroke="#C9908A" stroke-dasharray="3 6" strokeWidth="1.2"></path>
<path d="M-80 380C280 260 580 510 940 370C1300 230 1420 470 1680 320" opacity="0.35" stroke="#9AA88F" strokeWidth="0.8"></path>
<path d="M-40 480C340 360 640 600 1000 480C1360 360 1460 580 1720 450" opacity="0.3" stroke="#C27C5B" stroke-dasharray="2 8" strokeWidth="0.75"></path>
<ellipse cx="980" cy="340" fill="url(#hero-radiance)" rx="360" ry="240"></ellipse>
<defs>
<radialGradient cx="0" cy="0" gradientTransform="translate(980 340) rotate(24) scale(420 280)" gradientUnits="userSpaceOnUse" id="hero-radiance" r="1">
<stop stopColor="#C9908A" stopOpacity="0.14"></stop>
<stop offset="0.6" stopColor="#F1EADC" stopOpacity="0.08"></stop>
<stop offset="1" stopColor="#FAF6EE" stopOpacity="0"></stop>
</radialGradient>
</defs>
</svg>
</div>
{/*  Top Label / Chapter Marker  */}
<div className="relative z-10 flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-3">
<span className="w-2 h-2 rounded-full bg-[#C27C5B]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary">Atelier Digital • Studio Portfolio</span>
</div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary/60 hidden sm:inline-block">Folio 2024—2025</span>
</div>
{/*  Central Hero Headline & Atmospheric Stance with Atelier Portrait  */}
<div className="relative z-10 my-auto py-space-md w-full">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-12 items-center">
{/*  Left: Headline & Manifesto  */}
<div className="lg:col-span-7 xl:col-span-8">
<p className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.22em] text-[#C27C5B] mb-space-xs font-medium">
            Digital Fashion Designer &amp; Patternist
          </p>
<h1 className="font-display-hero text-headline-xl md:text-display-hero text-primary tracking-tight leading-[0.96] mb-space-md">
            Nishita Bajirao
          </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed max-w-2xl mb-space-md">
            Bridging tactile atelier craftsmanship and digital 3D garment exploration. From fluid paper drape to hyper-realistic virtual cloth, engineering silken tension across physical and synthetic worlds.
          </p>
<div className="flex flex-wrap items-center gap-4 pt-1">
<Link className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-on-primary font-label-eyebrow text-label-eyebrow uppercase tracking-[0.18em] transition-all duration-300 hover:bg-[#C27C5B] hover:text-white shadow-sm" to="/work">
              View Work
            </Link>
<Link className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent text-primary border border-primary/30 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.18em] transition-all duration-300 hover:border-[#C9908A] hover:text-[#C9908A]" to="/contact">
              Contact
            </Link>
<div className="hidden sm:inline-flex items-center gap-2 pl-4 text-secondary/70">
<span className="w-1.5 h-1.5 rounded-full bg-[#9AA88F] animate-pulse"></span>
<span className="font-label-caption text-label-caption italic">Open for commissions</span>
</div>
</div>
</div>
{/*  Right: Featured Atelier Studio Portrait  */}
<div className="lg:col-span-5 xl:col-span-4 mt-8 lg:mt-0">
<div className="relative group mx-auto max-w-[340px] lg:max-w-none">
{/*  Decorative cream / rose framed border offset  */}
<div className="absolute -inset-2 bg-gradient-to-tr from-[#eaded2]/60 via-transparent to-[#C9908A]/20 -rotate-1 border border-primary/10 transition-transform duration-500 group-hover:rotate-0"></div>
<div className="relative bg-surface-container border border-primary/15 shadow-[0_12px_40px_-15px_rgba(22,18,14,0.12)] overflow-hidden">
<div className="aspect-[3/4] overflow-hidden bg-surface-container-high">
<img alt="Editorial studio portrait of Nishita Bajirao, a sophisticated South Asian fashion designer and creative technologist in her late 20s, wearing an asymmetric raw silk unbleached cream atelier tunic, standing poised in a warm minimalist sunlit design studio surrounded by draped calico fabrics and tailor dressforms, natural soft lighting, warm cream and sand palette, quiet luxury magazine photography" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLQwGCRG6vBJpoiUUBvYZvhzLG4z5qA4hPXwknwBloN3d0FQVwKob5N_Ok96YHbub9HWqKiPqeg2tTChC-X83rhwFBbDPja2LIEIaXUWH8cx0z6jPs67uaWsTZFpgH2KyVPVQr3INtba3bUD7qi-ViIE_1lSx3hAXtnmgoY0Zg_deYd9i1eyoPWFJSPBETHifrr5BnAA1a6D64-Kta0NFPYRgdIVjmFQDt6fyhrjg"/>
</div>
<div className="p-3.5 bg-surface/95 backdrop-blur-sm border-t border-primary/10 flex items-center justify-between">
<span className="font-label-eyebrow text-[10px] tracking-[0.2em] uppercase text-primary font-medium">FIG. 01 — ATELIER PORTRAIT</span>
<span className="font-label-caption text-[11px] italic text-[#C9908A]">Nishita Bajirao</span>
</div>
</div>
</div>
</div>
</div>
</div>
{/*  Bottom Indicator  */}
<div className="relative z-10 flex items-end justify-between pb-space-xs">
<div className="flex items-center gap-4 group">
<div className="w-px h-10 bg-primary/25 relative overflow-hidden">
<div className="w-full h-1/2 bg-primary absolute top-0 -translate-y-full animate-[marquee_2s_ease-in-out_infinite]"></div>
</div>
<Link className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary hover:text-primary transition-colors" to="/work">
          Scroll to Explore
        </Link>
</div>
<div className="text-right hidden sm:block">
<span className="font-label-caption text-label-caption italic text-secondary">Spatial Garment Simulation &amp; Pattern Dossiers</span>
</div>
</div>
</section>
{/*  2. FEATURED WORK SECTION  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl bg-surface" id="featured-work">
{/*  Header & Interactive Category Filter Pills  */}
<div className="flex flex-col md:flex-row md:items-end justify-between mb-space-md gap-4">
<div>
<div className="inline-flex items-center gap-2 mb-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-[#9AA88F]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F] font-medium">01 / Selected Projects</span>
</div>
<h2 className="font-headline-xl text-headline-xl text-primary">Featured Work</h2>
</div>
<p className="font-label-caption text-label-caption text-secondary mt-2 md:mt-0 italic">
        Three tactile case studies spanning physical tailoring to CLO 3D simulation
      </p>
</div>
{/*  Interactive Filter Pills  */}
<div className="flex flex-wrap items-center gap-2 mb-space-lg pb-2 border-b border-primary/10">
<button className="px-4 py-1.5 bg-primary text-on-primary font-label-eyebrow text-[11px] uppercase tracking-[0.16em] transition-all duration-300">All Dossiers</button>
<button className="px-4 py-1.5 bg-surface-container hover:bg-secondary-container text-secondary hover:text-primary font-label-eyebrow text-[11px] uppercase tracking-[0.16em] transition-all duration-300">3D Simulation</button>
<button className="px-4 py-1.5 bg-surface-container hover:bg-secondary-container text-secondary hover:text-primary font-label-eyebrow text-[11px] uppercase tracking-[0.16em] transition-all duration-300">Bespoke Tailoring</button>
<button className="px-4 py-1.5 bg-surface-container hover:bg-secondary-container text-secondary hover:text-primary font-label-eyebrow text-[11px] uppercase tracking-[0.16em] transition-all duration-300">Textile Research</button>
</div>
{/*  Editorial Project Stream with Hover Animations  */}
<div className="space-y-space-lg">
{/*  Project 1: Anatomy of the Lapel  */}
<article className="bg-surface-container rounded-none p-6 md:p-10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-15px_rgba(201,144,138,0.25)] border border-transparent hover:border-[#C9908A]/30 group">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
<div className="lg:col-span-7 overflow-hidden relative bg-surface-container-high aspect-[16/10]">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" data-alt="Monochrome couture editorial photograph of a tailored architectural jacket with an exaggerated asymmetrical lapel, photographed on warm unbleached parchment set with dramatic side raking light emphasizing wool gabardine texture." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0PIYWEFIy4Jkn36gbg1yq82rh8y5Ns8waKXU1yRz_XDl7je5TwHHhvoz60GYlAKzg2g87J4FaiPz602ezOckl5Xpcu3sHxL6RU45Fdq--uvxLWL8XSSPTKKDm49aSY4JVLQYVoDa-j97hfwAlYRn_etNqg1Z-qDjtf5CeNq3nnbHs-nB92AtVrqZtHa4urOJLS5Wuakzw0ZCZ1DlkvOgJR2VeX7Yp-a-i6Q8JvQE"/>
<div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.16em] text-primary">
              Couture Tailoring • 3D Flattening
            </div>
</div>
<div className="lg:col-span-5 flex flex-col justify-between h-full pl-0 lg:pl-6 pt-6 lg:pt-0">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C27C5B]">Autumn / Winter 2024</span>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2 mb-4 leading-tight group-hover:text-[#C27C5B] transition-colors duration-300">
                Anatomy of the Lapel
              </h3>
<p className="font-body-md text-body-md text-on-surface-variant font-light mb-6">
                A formal inquiry into the structural interior of the double-breasted canvas coat. Hand-basted horsehair interfacings mapped against 3D stress tensors to simulate generational crease memory.
              </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#C9908A]/40 transition-colors">CLO 3D</span>
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#C9908A]/40 transition-colors">Horsehair Canvas</span>
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#C9908A]/40 transition-colors">Laser Calibrated</span>
</div>
</div>
<div>
<Link className="inline-flex items-center gap-3 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.18em] text-primary group/link" to="/work">
<span className="border-b border-[#C9908A] pb-1 transition-all duration-300 group-hover/link:text-[#C9908A] group-hover/link:border-primary">Explore Case Dossier</span>
<span className="material-symbols-outlined text-[16px] transition-transform group-hover/link:translate-x-1 text-[#C9908A]">arrow_forward</span>
</Link>
</div>
</div>
</div>
</article>
{/*  Project 2: Kora: Unbleached Reverie  */}
<article className="bg-surface-container rounded-none p-6 md:p-10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-15px_rgba(154,168,143,0.3)] border border-transparent hover:border-[#9AA88F]/40 group">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
<div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between h-full pr-0 lg:pr-6 pt-6 lg:pt-0">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F]">Spring / Summer 2025</span>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2 mb-4 leading-tight group-hover:text-[#9AA88F] transition-colors duration-300">
                Kora: Unbleached Reverie
              </h3>
<p className="font-body-md text-body-md text-on-surface-variant font-light mb-6">
                Rooted in traditional handspun khadi and raw unbleached calico. Physical yardage was digitized at microscopic weave scale, preserving seed husk flecks within high-velocity kinematic drape rigs.
              </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#9AA88F]/40 transition-colors">Indigenous Khadi</span>
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#9AA88F]/40 transition-colors">Zero Waste Flat</span>
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#9AA88F]/40 transition-colors">Kinematic Rig</span>
</div>
</div>
<div>
<Link className="inline-flex items-center gap-3 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.18em] text-primary group/link" to="/work">
<span className="border-b border-[#C9908A] pb-1 transition-all duration-300 group-hover/link:text-[#C9908A] group-hover/link:border-primary">Explore Case Dossier</span>
<span className="material-symbols-outlined text-[16px] transition-transform group-hover/link:translate-x-1 text-[#C9908A]">arrow_forward</span>
</Link>
</div>
</div>
<div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden relative bg-surface-container-high aspect-[16/10]">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" data-alt="Atmospheric studio look of a model enveloped in flowing unbleached kora cotton fabric with subtle folds and earthy natural texture, styled in a minimalist sunlit atelier with muted ivory and warm oat tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnQVEOP7UzsUxzxCWFbkKP49T-9UFziLHah700pHDJO-QRsLKqHSgf7z7Z3FeQ2thaujDztnyYxE-dicbyQEiTj_mncrzAYHF88iI18PT1fv04FaLhSaFm5rFMtLPdSoj0W9pOpcJ6EWYaKobt9Cr1M38Dt0TGzW1UxmZGTW2qJGOqqZpCDs-aE4J4Tto6JteSkabGPUVzIfBpGTcrYx2jIqmrCReQNWnbAcSjb0g"/>
<div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.16em] text-primary">
              Textile Archive • Physical-Digital
            </div>
</div>
</div>
</article>
{/*  Project 3: Virtual Silk Pavilion  */}
<article className="bg-surface-container rounded-none p-6 md:p-10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-15px_rgba(201,144,138,0.25)] border border-transparent hover:border-[#C9908A]/30 group">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
<div className="lg:col-span-7 overflow-hidden relative bg-surface-container-high aspect-[16/10]">
<img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" data-alt="Digital haute couture render of a billowy habotai silk gown floating in zero-gravity space, rendered with soft pinkish terracotta and champagne sheen, capturing delicate translucent weave edges." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmngzm8PoPTBV5rJUe0Hz3wj_kbLjPaBio5mgj0AAGf8ciLYRPsAkW2Ij5YawtunbB8ET09ogzQzBtXxaPHq6qkAcgBhx9GawLnnpxp3ezpeUX95jfjIczuB1diGjmyZW6VbL-KPhbfFHuOj6YN_z8pWEhhr-9rC6ETSpCCz04OGbvITi1a8DQyUHmJsIsIIJ49fUPMxqbDnfyvpPL2SiDPYi9q_Rrgt2Co3TOTJs"/>
<div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.16em] text-primary">
              Volumetric Simulation • Meta Wear
            </div>
</div>
<div className="lg:col-span-5 flex flex-col justify-between h-full pl-0 lg:pl-6 pt-6 lg:pt-0">
<div>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C9908A]">Capsule N° 03</span>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2 mb-4 leading-tight group-hover:text-[#C9908A] transition-colors duration-300">
                Virtual Silk Pavilion
              </h3>
<p className="font-body-md text-body-md text-on-surface-variant font-light mb-6">
                Weightless garment engineering. A digital study evaluating shear resistance and aerodynamic lift of mulberry silk organza in simulated micro-gust wind tunnels.
              </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#C9908A]/40 transition-colors">Physics Drape</span>
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#C9908A]/40 transition-colors">Mulberry Organza</span>
<span className="px-2.5 py-1 bg-surface text-secondary font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-[10px] border border-primary/5 hover:border-[#C9908A]/40 transition-colors">Octane Render</span>
</div>
</div>
<div>
<Link className="inline-flex items-center gap-3 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.18em] text-primary group/link" to="/work">
<span className="border-b border-[#C9908A] pb-1 transition-all duration-300 group-hover/link:text-[#C9908A] group-hover/link:border-primary">Explore Case Dossier</span>
<span className="material-symbols-outlined text-[16px] transition-transform group-hover/link:translate-x-1 text-[#C9908A]">arrow_forward</span>
</Link>
</div>
</div>
</div>
</article>
</div>
</section>
{/*  3. SKILLS GRID  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl bg-surface-container-low">
<div className="max-w-6xl mx-auto">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
<div>
<div className="inline-flex items-center gap-2 mb-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-[#9AA88F]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F] font-medium">02 / Expertise &amp; Tooling</span>
</div>
<h2 className="font-headline-xl text-headline-xl text-primary">Technical &amp; Creative Discipline</h2>
</div>
<span className="font-label-caption text-label-caption text-secondary mt-2 md:mt-0 italic">Continuous dialogue between loom, tablet, and pattern table</span>
</div>
{/*  3-Column Asymmetric Matrix  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
{/*  Col 1: Digital Design  */}
<div className="bg-surface p-8 shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md border border-transparent hover:border-[#9AA88F]/30">
<div>
<div className="flex items-center justify-between pb-6 mb-6">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#9AA88F]">Discipline I</span>
<span className="material-symbols-outlined text-secondary text-xl">view_in_ar</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-4">Digital Design</h3>
<p className="font-body-sm text-body-sm text-secondary font-light mb-6">
              Simulation engines and vector precision to articulate complex volumetric concepts without physical material waste.
            </p>
<ul className="space-y-4 font-body-sm text-body-sm text-on-surface-variant font-light">
<li className="flex items-start justify-between py-1">
<span>CLO 3D Simulation</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Dynamic Mesh</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Adobe Illustrator</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Precision CAD</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Adobe Photoshop</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Surface Map</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Canva Atelier Packs</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Brand Boards</span>
</li>
</ul>
</div>
<div className="mt-8 pt-4">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-primary/40 text-[10px]">Virtual Drape • Tension Analysis</span>
</div>
</div>
{/*  Col 2: Fashion Design  */}
<div className="bg-surface p-8 shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md border border-transparent hover:border-[#C27C5B]/30">
<div>
<div className="flex items-center justify-between pb-6 mb-6">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C27C5B]">Discipline II</span>
<span className="material-symbols-outlined text-secondary text-xl">architecture</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-4">Fashion Design</h3>
<p className="font-body-sm text-body-sm text-secondary font-light mb-6">
              Old-world bespoke tailoring traditions, anatomical dart manipulation, and rigorous industrial documentation.
            </p>
<ul className="space-y-4 font-body-sm text-body-sm text-on-surface-variant font-light">
<li className="flex items-start justify-between py-1">
<span>Bespoke Pattern Making</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Flat &amp; Drape</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Apparel Architecture</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Silhouette</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Technical Flats</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">2D Production</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Tech Packs &amp; Grading</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">POM Dossiers</span>
</li>
</ul>
</div>
<div className="mt-8 pt-4">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-primary/40 text-[10px]">Garment Geometry • Seam Mechanics</span>
</div>
</div>
{/*  Col 3: Textiles  */}
<div className="bg-surface p-8 shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md border border-transparent hover:border-[#C9908A]/30">
<div>
<div className="flex items-center justify-between pb-6 mb-6">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C9908A]">Discipline III</span>
<span className="material-symbols-outlined text-secondary text-xl">grain</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-4">Textile Science</h3>
<p className="font-body-sm text-body-sm text-secondary font-light mb-6">
              Direct physical engagement with raw yarns, handloom structures, warp-weft ratios, and surface pigments.
            </p>
<ul className="space-y-4 font-body-sm text-body-sm text-on-surface-variant font-light">
<li className="flex items-start justify-between py-1">
<span>Practical Fabric Making</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Warp &amp; Weft</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Tactile Swatching</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Fiber Tension</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Surface &amp; Print Works</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Resist &amp; Block</span>
</li>
<li className="flex items-start justify-between py-1">
<span>Handloom Investigations</span>
<span className="font-label-caption text-label-caption text-secondary/70 italic">Raw Fiber</span>
</li>
</ul>
</div>
<div className="mt-8 pt-4">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-primary/40 text-[10px]">Material Tactility • Weft Analysis</span>
</div>
</div>
</div>
</div>
</section>
{/*  4. SERVICES ("PAPER TO DIGITAL")  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl bg-surface">
<div className="bg-surface-container p-8 md:p-14 lg:p-16">
<div className="max-w-3xl mb-space-lg">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C27C5B]">Methodology</span>
<h2 className="font-headline-xl text-headline-xl text-primary mt-2 mb-4">Paper to Digital Atelier</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant font-light">
          Translating spontaneous physical sketches and draping into production-ready digital assets. An iterative bridge designed for independent designers, ateliers, and innovative retail labels.
        </p>
</div>
{/*  3 Service Columns  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/*  Service 1  */}
<div className="bg-surface p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
<div>
<span className="font-headline-md text-headline-md text-secondary/30 mb-4 block">01</span>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Digital Flats from Hand Sketches</h3>
<p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
              Converting notebook pencil sketches into calibrated vector CAD drawings. Includes razor-accurate seam positions, topstitch gauges, hardware placements, and callout matrices ready for factory interpretation.
            </p>
</div>
<div className="mt-8 pt-4">
<span className="font-label-caption text-label-caption text-[#9AA88F] uppercase tracking-wider font-medium">Deliverable: Vector AI + Layered PDF</span>
</div>
</div>
{/*  Service 2  */}
<div className="bg-surface p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
<div>
<span className="font-headline-md text-headline-md text-secondary/30 mb-4 block">02</span>
<h3 className="font-headline-md text-headline-md text-primary mb-3">3D Garment Visualization</h3>
<p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
              Photorealistic CLO 3D simulation calibrated against authentic textile parameters (bending, shear, density). Dynamic avatar animations that showcase fit behavior without producing physical prototypes.
            </p>
</div>
<div className="mt-8 pt-4">
<span className="font-label-caption text-label-caption text-[#C27C5B] uppercase tracking-wider font-medium">Deliverable: 360° Renders + OBJ / GLB</span>
</div>
</div>
{/*  Service 3  */}
<div className="bg-surface p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
<div>
<span className="font-headline-md text-headline-md text-secondary/30 mb-4 block">03</span>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Technical Production Packs</h3>
<p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
              End-to-end manufacturing packages. Point of Measure (POM) grading charts, Bill of Materials (BOM), stitch per inch (SPI) criteria, fabric shrinkage yields, and cutter's lay guides to minimize overseas production errors.
            </p>
</div>
<div className="mt-8 pt-4">
<span className="font-label-caption text-label-caption text-[#C9908A] uppercase tracking-wider font-medium">Deliverable: Industrial Spec Binder</span>
</div>
</div>
</div>
</div>
</section>
{/*  5. ABOUT TEASER / ATELIER PHILOSOPHY  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl bg-surface-container-low">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
{/*  Dual-Image Atelier Composition featuring Studio Portrait & Worktable  */}
<div className="lg:col-span-5 relative">
<div className="relative">
{/*  Studio Portrait Feature Card  */}
<div className="aspect-[4/5] bg-surface-container-high overflow-hidden shadow-sm border border-primary/10 group">
<img alt="Editorial studio portrait of Nishita Bajirao, a sophisticated South Asian fashion designer and creative technologist in her late 20s, wearing an asymmetric raw silk unbleached cream atelier tunic, standing poised in a warm minimalist sunlit design studio surrounded by draped calico fabrics and tailor dressforms, natural soft lighting, warm cream and sand palette, quiet luxury magazine photography" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLQwGCRG6vBJpoiUUBvYZvhzLG4z5qA4hPXwknwBloN3d0FQVwKob5N_Ok96YHbub9HWqKiPqeg2tTChC-X83rhwFBbDPja2LIEIaXUWH8cx0z6jPs67uaWsTZFpgH2KyVPVQr3INtba3bUD7qi-ViIE_1lSx3hAXtnmgoY0Zg_deYd9i1eyoPWFJSPBETHifrr5BnAA1a6D64-Kta0NFPYRgdIVjmFQDt6fyhrjg"/>
</div>
{/*  Inset Worktable vignette  */}
<div className="absolute -bottom-6 -right-6 w-44 sm:w-52 aspect-square border-2 border-surface bg-surface-container-high overflow-hidden shadow-lg hidden sm:block">
<img className="w-full h-full object-cover" data-alt="Quiet atelier worktable with hand-drawn fashion flats, a wooden dress form draped with muslin toile, tailoring shears, and an open laptop displaying 3D pattern software in soft ambient studio daylight." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWUTO5N2XeUxV4M1aMWRtEzYzcswZ587K660Kb6oodHZi1yrDw99nGsVefp8T4B9YwPplN3qIKTVC4WT6sacYpZtCZu45T_o75Ae7MCGddykR7QHTlxKE2qZgK9jKsdFQL4ctsivtZaF_nlgt5WGuxDftqognvCj3CJpVN6NOSk6kFpdp_LLYWcpMctZfBhhKaRD8eD0EEDmCMH6RH9fLSDck5PzVa3pagYt3Ofuk"/>
<div className="absolute bottom-0 inset-x-0 bg-surface/90 backdrop-blur-sm p-1.5 text-center">
<span className="font-label-eyebrow text-[9px] uppercase tracking-widest text-primary">CAD / Dressform Study</span>
</div>
</div>
</div>
<div className="mt-8 sm:mt-10 bg-surface p-4 max-w-sm shadow-sm border-l-2 border-[#C27C5B]">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C27C5B] block mb-1">Observation</span>
<p className="font-label-caption text-label-caption text-secondary italic">Physical muslin toile informing the digital tension map.</p>
</div>
</div>
{/*  Curatorial Quote & Studio Ethos  */}
<div className="lg:col-span-7 pl-0 lg:pl-8 mt-10 lg:mt-0">
<div className="inline-flex items-center gap-2 mb-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-[#C9908A]"></span>
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary">Atelier Philosophy</span>
</div>
<blockquote className="font-headline-lg text-headline-md md:text-headline-lg text-primary italic leading-snug mb-space-md">
          “Cloth is not merely tailored; it is listened to—whether draped over a wooden mannequin or simulated across digital vertices.”
        </blockquote>
<div className="space-y-4 font-body-md text-body-md text-on-surface-variant font-light mb-8 max-w-2xl leading-relaxed">
<p>
            Nishita Bajirao operates at the cross-section of traditional craft and spatial computation. Having developed tactile intuitions on the handloom and at the cutting table, she brings physical weight, grain sensitivity, and tactile grace into the world of digital fashion.
          </p>
<p>
            Her practice de-accelerates 3D modeling, treating polygons like silk fibers and virtual avatars like flesh with genuine posture, breathing space, and vulnerability.
          </p>
</div>
<Link className="inline-flex items-center gap-2 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-[#C27C5B] hover:text-primary transition-colors group" to="/contact">
<span className="border-b border-[#C27C5B] pb-1 transition-colors group-hover:border-primary">Read Studio Biography &amp; Inquiries</span>
<span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">north_east</span>
</Link>
</div>
</div>
</section>
{/*  6. CLOSING CALL TO ACTION  */}
<section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl bg-surface" id="contact-section">
<div className="max-w-4xl mx-auto text-center flex flex-col items-center">
<span className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.22em] text-[#9AA88F] mb-space-xs">
        Initiate Dialogue
      </span>
<h2 className="font-headline-xl text-headline-xl text-primary tracking-tight mb-space-sm">
        Let’s work together.
      </h2>
<p className="font-body-lg text-body-lg text-on-surface-variant font-light max-w-xl mx-auto mb-space-md leading-relaxed">
        Available for digital 3D garment commissions, technical consulting, physical-to-digital collection translation, and atelier collaborations.
      </p>
<div className="flex flex-col sm:flex-row items-center gap-4">
<Link className="px-8 py-4 bg-primary text-on-primary font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#C27C5B] hover:text-on-primary shadow-sm" to="/contact">
          Send Atelier Inquiry
        </Link>
<Link className="px-8 py-4 bg-transparent text-primary border border-primary/30 font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] transition-all duration-300 hover:border-[#C9908A] hover:text-[#C9908A]" to="/work">
          Download 2025 Spec Sheet
        </Link>
</div>
<div className="mt-space-lg flex items-center justify-center gap-6 font-label-caption text-label-caption text-secondary italic">
<span>Studio: Mumbai • Virtual Worldwide</span>
<span>•</span>
<span>Average Response: 48 Hours</span>
</div>
</div>
</section>
</div>
    </div>
  );
};
