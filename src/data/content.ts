import { img } from "./images";

// ─────────────────────────────────────────────────────────────
// Everything written on the site lives here. Edit freely.
// Text marked (placeholder) should be replaced with real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Nishita Bajirao",
  first: "Nishita",
  last: "Bajirao",
  role: "Fashion Designer",
  discipline: "Womenswear · Tailoring · Textile",
  location: "Mumbai, India",
  status: "Final-year fashion design student — open to internships 2027",
  email: "hello@nishitabajirao.com", // (placeholder)
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Behance", href: "https://behance.net/" },
  ],
  portrait: img.portrait,
};

export type Look = { src: string; caption: string };

export type Collection = {
  slug: string;
  index: string;
  title: string;
  year: string;
  season: string;
  tagline: string;
  statement: string;
  cover: string;
  palette: { name: string; hex: string }[];
  materials: string[];
  looks: Look[];
  process: Look[];
};

export const collections: Collection[] = [
  {
    slug: "anatomy-of-the-lapel",
    index: "01",
    title: "Anatomy of the Lapel",
    year: "2026",
    season: "Graduate Collection",
    tagline: "Tailoring, taken apart and rebuilt with intent.",
    statement:
      "A study of the most overlooked line in menswear tailoring, borrowed for women. Each piece exaggerates the roll of a lapel until it becomes architecture: unpadded shoulders, hand pick-stitched edges and horn buttons, cut from charcoal wool-cashmere.",
    cover: img.lapelCover,
    palette: [
      { name: "Charcoal", hex: "#2b2824" },
      { name: "Oatmeal", hex: "#cdbfa8" },
      { name: "Horn", hex: "#5b4636" },
      { name: "Chalk", hex: "#efe9df" },
    ],
    materials: ["Wool-cashmere herringbone", "Horsehair canvas", "Silk pick-stitch thread", "Buffalo horn"],
    looks: [
      { src: img.lapel1, caption: "Look 01 — Asymmetric roll jacket" },
      { src: img.lapel2, caption: "Look 02 — Unpadded long-line blazer" },
      { src: img.lapel3, caption: "Look 03 — Storm-flap trench" },
      { src: img.lapel4, caption: "Look 04 — Sculpted overcoat" },
      { src: img.lapelCover, caption: "Look 05 — Charcoal column coat" },
    ],
    process: [
      { src: img.lapelP1, caption: "Charcoal croquis" },
      { src: img.lapelP2, caption: "Calico toile, lapel roll" },
      { src: img.lapelP3, caption: "Digital pattern layout" },
      { src: img.lapelP4, caption: "1 mm hand pick-stitch" },
      { src: img.lapelP5, caption: "Horn buttons, silk shanks" },
    ],
  },
  {
    slug: "kora",
    index: "02",
    title: "Kora",
    year: "2025",
    season: "Zero-Waste Capsule",
    tagline: "One uncut length of cloth. Nothing thrown away.",
    statement:
      "Kora means unbleached. Every garment begins as a single rectangle of handloom cotton, draped directly on the stand and never cut into waste. The folds do the work of the pattern; the selvedge becomes the hem.",
    cover: img.koraCover,
    palette: [
      { name: "Kora", hex: "#e8dfcc" },
      { name: "Oyster", hex: "#d6ccbb" },
      { name: "Raw linen", hex: "#b8a98f" },
      { name: "Thread", hex: "#7a6a55" },
    ],
    materials: ["Handloom kora cotton", "Unbleached muslin", "Oyster silk", "Raw linen"],
    looks: [
      { src: img.koraCover, caption: "Look 01 — Single-length drape gown" },
      { src: img.kora1, caption: "Look 02 — Enveloping fold" },
      { src: img.kora2, caption: "Look 03 — Oyster silk coat" },
      { src: img.kora4, caption: "Look 04 — Gallery coat" },
    ],
    process: [
      { src: img.kora3, caption: "Draping on the stand" },
      { src: img.koraP1, caption: "Pinning the uncut length" },
      { src: img.koraP2, caption: "Fitting on the body" },
      { src: img.koraP3, caption: "Raw linen, slub detail" },
      { src: img.koraP4, caption: "Hand-finished seam" },
    ],
  },
  {
    slug: "madder-and-monsoon",
    index: "03",
    title: "Madder & Monsoon",
    year: "2025",
    season: "Natural Dye Study",
    tagline: "Colour grown from roots, rinds and rain.",
    statement:
      "A dye journal turned into a collection. Khadi and tussar silk are dyed with madder root, pomegranate rind and indigo, then pleated so the light catches every uneven tone. No two pieces share a colour.",
    cover: img.madderCover,
    palette: [
      { name: "Madder", hex: "#a5492c" },
      { name: "Ochre", hex: "#c99a4b" },
      { name: "Rose dust", hex: "#c9908a" },
      { name: "Sage", hex: "#9aa88f" },
    ],
    materials: ["Khadi cotton", "Wild tussar silk", "Madder root", "Pomegranate rind", "Indigo"],
    looks: [
      { src: img.madderCover, caption: "Look 01 — Pleated khadi dress" },
      { src: img.madder1, caption: "Look 02 — Ombré accordion gown" },
      { src: img.madder2, caption: "Look 03 — Madder linen" },
      { src: img.madder4, caption: "Look 04 — Tussar sheen" },
    ],
    process: [
      { src: img.madderP1, caption: "Dye test swatches" },
      { src: img.madderP2, caption: "Handspun yarns" },
      { src: img.madderP3, caption: "Madder on heavy linen" },
      { src: img.madder3, caption: "Cotton gauze, dyed" },
    ],
  },
  {
    slug: "weightless",
    index: "04",
    title: "Weightless",
    year: "2024",
    season: "Digital Fashion · 3D",
    tagline: "Garments made for a body that floats.",
    statement:
      "Designed entirely in 3D cloth simulation, Weightless asks what silk does without gravity. Organza and habotai are simulated, re-patterned and fed back into real samples, so the physical and digital pieces inform each other.",
    cover: img.weightCover,
    palette: [
      { name: "Pearl", hex: "#efe7dd" },
      { name: "Iris", hex: "#b9a7c4" },
      { name: "Sky", hex: "#a9bcc8" },
      { name: "Void", hex: "#16120e" },
    ],
    materials: ["Simulated habotai silk", "Silk organza", "CLO 3D", "Blender"],
    looks: [
      { src: img.weightCover, caption: "Render 01 — Zero-gravity gown" },
      { src: img.weight1, caption: "Render 02 — Iridescent organza" },
      { src: img.weight2, caption: "Sample — Gathered organza" },
    ],
    process: [
      { src: img.weightP1, caption: "Gesture sketch" },
      { src: img.weight3, caption: "3D avatar + 2D pattern" },
      { src: img.weightP2, caption: "Physical lapel sample" },
    ],
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Research",
    text: "Every collection starts with an archive: textile fragments, architecture, dye tests and the stories behind the cloth.",
    src: img.madderP1,
  },
  {
    n: "02",
    title: "Sketch",
    text: "Fast gestural croquis in charcoal, then technical flats, until the silhouette feels inevitable.",
    src: img.weightP1,
  },
  {
    n: "03",
    title: "Drape",
    text: "Muslin goes straight onto the stand. Draping decides proportion far better than a drawing can.",
    src: img.koraP1,
  },
  {
    n: "04",
    title: "Toile & Fit",
    text: "Toiles are fitted on a real body, marked in chalk and adjusted, sometimes five times over.",
    src: img.koraP2,
  },
  {
    n: "05",
    title: "Finish",
    text: "Hand-finished seams, pick-stitched edges, natural buttons. The details are where the garment earns its price.",
    src: img.koraP4,
  },
];

export const about = {
  portrait: img.aboutPortrait,
  intro:
    "I design clothes that hold a quiet tension between the hand and the machine: tailoring that's been taken apart, cloth that's barely cut, colour grown from plants.",
  bio: [
    "I'm a final-year fashion design student based in Mumbai, working mostly in womenswear and tailoring. My practice moves between the cutting table and 3D software, using each to question the other.",
    "I care about slow materials, handloom and natural dye, and about building garments that last longer than a season. Right now I'm looking for internships with houses that take craft seriously.",
  ],
  // (placeholder) Replace with real education and experience
  cv: [
    { year: "2023 — 2027", title: "B.Des, Fashion Design", place: "Fashion design school, India" },
    { year: "2026", title: "Design Intern, Tailoring Studio", place: "Couture atelier, Mumbai" },
    { year: "2025", title: "Graduate preview, Kora capsule", place: "Student showcase" },
    { year: "2025", title: "Natural Dye Residency", place: "Handloom cluster, Gujarat" },
    { year: "2024", title: "Digital Fashion Workshop", place: "CLO 3D & Blender" },
  ],
  skills: {
    Design: ["Womenswear", "Tailoring", "Draping", "Zero-waste cutting", "Natural dyeing"],
    Technical: ["Pattern making", "Toile & fitting", "Hand finishing", "Garment construction"],
    Digital: ["CLO 3D", "Blender", "Illustrator", "Photoshop", "Procreate"],
  },
};

export const selectedPress = ["Graduate Preview 2026", "Craft Council Student Prize — shortlist", "Slow Fashion Week"]; // (placeholder)

// ─────────────────────────────────────────────────────────────
// Illustration · Draping & construction · Digital · Industry
// (placeholder) text below — replace with Nishita's real projects.
// ─────────────────────────────────────────────────────────────

export const disciplines = [
  { to: "/illustration", n: "01", title: "Illustration", text: "Croquis, line-ups and fashion drawing by hand.", cover: img.illus2 },
  { to: "/draping", n: "02", title: "Draping & Construction", text: "Toiles, fittings and the garments that came out of them.", cover: img.drape1Toile },
  { to: "/digital", n: "03", title: "Digital", text: "CLO 3D, technical flats and presentation boards.", cover: img.digital1Render },
  { to: "/industry", n: "04", title: "Industry", text: "Internships, live briefs, competitions and collaborations.", cover: img.industry1a },
];

export const illustrations = [
  { src: img.illus1, title: "Gesture study I", meta: "Charcoal on cartridge · 2026" },
  { src: img.illus2, title: "Lapel croquis", meta: "Charcoal & graphite · 2026" },
  { src: img.illus3, title: "Dye journal page", meta: "Watercolour & swatches · 2025" },
  { src: img.illus4, title: "Line-up, look 01", meta: "Ink & gouache · 2026" },
  { src: img.illus5, title: "Pleat movement", meta: "Watercolour · 2025" },
  { src: img.illus6, title: "Kora drape", meta: "Pencil · 2025" },
  { src: img.illus7, title: "Organza in motion", meta: "Procreate · 2024" },
  { src: img.illus8, title: "Storm-flap trench", meta: "Marker · 2026" },
];

export const drapingProjects = [
  {
    title: "The asymmetric roll jacket",
    collection: "Anatomy of the Lapel",
    text: "Five toiles to find a lapel that rolls without padding. Every adjustment was marked in chalk on the body, then trued on paper.",
    steps: [
      { label: "Toile", src: img.drape1Toile, note: "Calico toile, first lapel roll" },
      { label: "Fitting", src: img.drape1Fit, note: "Fitting three — balance and shoulder" },
      { label: "Detail", src: img.drape1Detail, note: "Hand pick-stitched edge, 1 mm" },
      { label: "Final", src: img.drape1Final, note: "Finished jacket in wool-cashmere" },
    ],
    skills: ["Tailoring canvas", "Pad-stitching", "Hand finishing", "Pattern truing"],
  },
  {
    title: "Single-length drape gown",
    collection: "Kora",
    text: "Draped straight on the stand from one uncut rectangle of kora cotton. The only cuts are the ones the fold refused to make.",
    steps: [
      { label: "Drape", src: img.drape2Toile, note: "Uncut length pinned to the stand" },
      { label: "Fitting", src: img.drape2Fit, note: "Fitting on the body" },
      { label: "Detail", src: img.drape2Detail, note: "French seams, selvedge hem" },
      { label: "Final", src: img.drape2Final, note: "Finished gown" },
    ],
    skills: ["Zero-waste draping", "Stand work", "French seams", "Hand rolling"],
  },
];

export const digital = {
  intro: "I use 3D to test silhouettes and fabric behaviour before cutting, and digital flats and boards to communicate the work clearly to a studio.",
  renders: [
    { title: "Zero-gravity gown", text: "Habotai silk simulated in CLO 3D, then sampled in real silk.", render: img.digital1Render, real: img.digital1Real },
    { title: "Lapel study", text: "Avatar fitting of the roll jacket next to the physical sample.", render: img.digital2Render, real: img.digital2Real },
  ],
  flats: [
    { src: img.flat1, title: "Jacket — flat & pattern layout", meta: "Illustrator · CLO 3D" },
    { src: img.flat2, title: "3D avatar fitting", meta: "CLO 3D" },
    { src: img.flat3, title: "Trench — technical flat", meta: "Illustrator" },
    { src: img.flat4, title: "Colour & dye board", meta: "Photoshop" },
  ],
  boards: [
    { src: img.board1, title: "Material board — Madder & Monsoon" },
    { src: img.board2, title: "Fabric story — Kora" },
  ],
  tools: [
    { name: "CLO 3D", level: 85 },
    { name: "Adobe Illustrator", level: 90 },
    { name: "Adobe Photoshop", level: 85 },
    { name: "Blender", level: 60 },
    { name: "Procreate", level: 80 },
    { name: "Textile CAD / print repeat", level: 70 },
  ],
};

export const industryProjects = [
  {
    kind: "Internship",
    title: "Design intern, tailoring studio",
    org: "Couture atelier, Mumbai",
    year: "2026",
    role: "Design & sampling assistant",
    summary: "Assisted the head designer on a bridal-tailoring capsule: tech packs, fabric sourcing, toile fittings and finishing on six looks.",
    outcome: "Two of my toile corrections were adopted into the final pattern block.",
    images: [img.industry1a, img.industry1b],
  },
  {
    kind: "Live brief",
    title: "Sustainable denim capsule",
    org: "Brand brief set through college",
    year: "2025",
    role: "Designer (team of 4)",
    summary: "A 6-look capsule using deadstock denim and natural dye, presented to the brand's design team with costing and line sheets.",
    outcome: "Shortlisted for the brand's in-store showcase.",
    images: [img.industry2a, img.industry2b],
  },
  {
    kind: "Competition",
    title: "Craft Council student prize",
    org: "National student competition",
    year: "2025",
    role: "Individual entry",
    summary: "Entered the Kora capsule: zero-waste draping in handloom cotton, with a process book documenting every fold.",
    outcome: "Shortlisted — top 12 nationally.",
    images: [img.industry3a, img.industry3b],
  },
  {
    kind: "Collaboration",
    title: "Handloom cluster residency",
    org: "Weaving cluster, Gujarat",
    year: "2025",
    role: "Design residency",
    summary: "Two weeks with a weaving and dyeing cluster, developing madder and indigo swatches with artisans for the Madder & Monsoon collection.",
    outcome: "Fabric developed here became the base of the collection.",
    images: [img.industry4a, img.industry4b],
  },
];
