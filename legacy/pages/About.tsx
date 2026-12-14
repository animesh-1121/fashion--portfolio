import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="flex flex-col w-full">
<div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-lg lg:py-space-xl">
<div className="flex flex-col lg:flex-row gap-space-lg lg:gap-gutter-desktop items-start">
{/*  Left Column (~55%)  */}
<div className="w-full lg:w-[55%] flex flex-col space-y-space-md lg:space-y-space-lg">
{/*  Section Label  */}
<div className="flex items-center gap-space-xs">
<span className="w-1.5 h-1.5 rounded-full bg-outline-variant inline-block"></span>
<p className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-secondary">
            01 / BIOGRAPHY &amp; PHILOSOPHY
          </p>
</div>
{/*  Opening Serif Statement  */}
<h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary leading-tight font-normal">
          Clothing as tactile sculpture — investigating the quiet tension between structural tailoring and fluid Indian drape.
        </h1>
{/*  Biography Body  */}
<div className="font-body-md text-body-md text-on-surface-variant max-w-xl space-y-space-sm leading-relaxed">
<p>
            Trained across the rigorous architectural traditions of Central Saint Martins and the rich artisanal heritage of NIFT, Nishita Bajirao interrogates the membrane between garment and skin. Her studio operates at the nexus of zero-waste geometric pattern drafting and time-honored handloom techniques. By collaborating directly with heritage weaver collectives in Maheshwar and Varanasi, she creates bespoke garments cut from raw organic silks, undyed hand-spun wools, and slubbed tussar.
          </p>
<p>
            Her silhouettes celebrate weight, suspension, and somatic memory. Each piece is treated not as seasonal product, but as an evolving textile document designed to hold quiet presence through decades of wear.
          </p>
</div>
{/*  Discipline Tags  */}
<div className="flex flex-wrap gap-2 pt-space-xs">
<span className="px-3.5 py-1 rounded-full text-label-eyebrow font-label-eyebrow uppercase text-secondary bg-surface-container-low shadow-sm">
            Draping
          </span>
<span className="px-3.5 py-1 rounded-full text-label-eyebrow font-label-eyebrow uppercase text-secondary bg-surface-container-low shadow-sm">
            Tailoring
          </span>
<span className="px-3.5 py-1 rounded-full text-label-eyebrow font-label-eyebrow uppercase text-secondary bg-surface-container-low shadow-sm">
            Sustainable Textiles
          </span>
<span className="px-3.5 py-1 rounded-full text-label-eyebrow font-label-eyebrow uppercase text-secondary bg-surface-container-low shadow-sm">
            Pattern Making
          </span>
<span className="px-3.5 py-1 rounded-full text-label-eyebrow font-label-eyebrow uppercase text-secondary bg-surface-container-low shadow-sm">
            Handloom Weaves
          </span>
</div>
{/*  Education & Residency Index  */}
<div className="pt-space-md max-w-xl w-full flex flex-col space-y-3">
<div className="bg-surface-container-low p-4 rounded-DEFAULT flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 shadow-sm">
<span className="font-body-sm text-body-sm text-primary font-medium">MA Fashion &amp; Textile Futures</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Central Saint Martins, London • 2021</span>
</div>
<div className="bg-surface-container-low p-4 rounded-DEFAULT flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 shadow-sm">
<span className="font-body-sm text-body-sm text-primary font-medium">B.Des Fashion Design &amp; Technology</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">NIFT New Delhi • First Class Honours</span>
</div>
<div className="bg-surface-container-low p-4 rounded-DEFAULT flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 shadow-sm">
<span className="font-body-sm text-body-sm text-primary font-medium">Atelier Artisan Residency</span>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Kashmir Wool Trust • Hand-Spun Pashmina Archive</span>
</div>
</div>
{/*  Quote Callout  */}
<div className="p-space-md bg-secondary-container/40 rounded-DEFAULT max-w-xl">
<p className="font-headline-md text-headline-md italic text-primary leading-snug">
            “We do not impose structure onto fabric; we uncover where the drape insists on falling.”
          </p>
<span className="block mt-2 font-label-eyebrow text-label-eyebrow uppercase text-on-secondary-container">
            Studio Note No. 44 — Autumn Solstice
          </span>
</div>
</div>
{/*  Right Column (~45%)  */}
<div className="w-full lg:w-[45%] flex flex-col items-center lg:items-end">
<div className="w-full max-w-md lg:max-w-none flex flex-col space-y-space-sm">
{/*  Portrait Container  */}
<div className="relative w-full aspect-[3/4] bg-surface-container-high overflow-hidden shadow-xl rounded-DEFAULT">
<img alt="Portrait of Nishita Bajirao wearing an architectural draped cream linen blouse in a softly lit studio with raw linen canvas backdrops" className="w-full h-full object-cover object-center grayscale-[15%] contrast-[98%] transition-transform duration-700 ease-out hover:scale-[1.02]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4j3N-1g6MO4sYCfUMUuccQTv_04i2k35FrnBYau9Gr3AZ282Hd1G6nAI5edYrKyukhL7sOpD6acJZqJAmThx1DUJ6t0aRWHBueuirfhclm7zifyeE84M7UAa26xV2oN5hmIER26kXv35r7Qpnra11z1FqNyckzUINbhU_DgVe52q66vBnpy3-jS9HAdUX9r_EGwqbjqrQYih2IITZUvxVYKyNFIbq6JYk5OMyKxA"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none"></div>
</div>
{/*  Delicate Archival Caption  */}
<div className="flex items-center justify-between w-full pt-1 px-1">
<p className="font-label-caption text-label-caption italic text-secondary">
              Nishita Bajirao in the studio wearing folded slub linen tunic (Piece 09/IV)
            </p>
<span className="font-label-eyebrow text-label-eyebrow uppercase text-on-tertiary-container shrink-0 ml-4">
              Fig. 1.0 — Atelier
            </span>
</div>
{/*  Studio Materials Micro-Index  */}
<div className="grid grid-cols-2 gap-space-xs mt-space-md w-full">
<div className="bg-surface-container p-4 rounded-DEFAULT shadow-sm flex flex-col space-y-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Archive Location</span>
<span className="font-body-sm text-body-sm text-primary">Jaipur &amp; London</span>
</div>
<div className="bg-surface-container p-4 rounded-DEFAULT shadow-sm flex flex-col space-y-1">
<span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary">Studio Practice</span>
<span className="font-body-sm text-body-sm text-primary">Slow Artisanal Couture</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
    </div>
  );
};
