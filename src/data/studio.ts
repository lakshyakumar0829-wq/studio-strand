export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image: {
    url: string;
    alt: string;
  };
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  focus: string;
  image: {
    url: string;
    alt: string;
  };
}

export interface MaterialCard {
  id: string;
  name: string;
  origin: string;
  note: string;
  image: {
    url: string;
    alt: string;
  };
  speed: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
}

export const studioStats = [
  { label: "Completed Commissions", value: 64, suffix: "+" },
  { label: "Years of Practice", value: 14, suffix: "" },
  { label: "International Honors", value: 28, suffix: "" },
];

export const services: ServiceItem[] = [
  {
    id: "residential",
    index: "01",
    title: "Residential Architecture",
    tagline: "Private villas, penthouses, and historic townhomes crafted as lifelong sanctuaries.",
    description:
      "We oversee every architectural layer from structural gut-remodeling to the final placement of linen drapery—shaping serene, light-attuned homes tailored to how our clients actually inhabit stillness and gathering.",
    deliverables: [
      "Architectural Envelope & Spatial Remodeling",
      "Bespoke Kitchens, Stone Baths & Millwork",
      "Lighting & Acoustic Choreography",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      alt: "Quiet luxury residential living space designed by Studio Strand",
    },
  },
  {
    id: "commercial",
    index: "02",
    title: "Commercial & Hospitality",
    tagline: "Flagship ateliers, boutique hotels, and calm executive sanctuaries.",
    description:
      "We reject sterile corporate templates in favor of tactile, residentially scaled spaces that elevate brand presence, encourage focused dialogue, and age with quiet dignity.",
    deliverables: [
      "Flagship Retail & Gallery Concepts",
      "Boutique Hospitality & Private Members Clubs",
      "Brand-Aligned Material Direction",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
      alt: "Minimalist commercial hospitality interior with sculptural pendant lighting",
    },
  },
  {
    id: "space-planning",
    index: "03",
    title: "Space Planning & Flow",
    tagline: "Proportional clarity, axial sightlines, and intuitive circulation.",
    description:
      "Before a single material is specified, we resolve the spatial choreography—sculpting volume, daylight trajectories, and hidden storage so every square meter feels effortless and unhurried.",
    deliverables: [
      "Feasibility & Structural Reconfiguration",
      "Daylight & Sightline Mapping",
      "Technical CAD & Permit Documentation",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
      alt: "Open architectural space planning with crisp structural lines",
    },
  },
  {
    id: "furniture-design",
    index: "04",
    title: "Bespoke Furniture Design",
    tagline: "One-of-a-kind stone tables, joinery, and hand-finished bronze pieces.",
    description:
      "In partnership with master cabinetmakers, stone fabricators, and bronze foundries across Europe, we design limited-edition furnishings and built-in millwork calibrated strictly to each room's scale.",
    deliverables: [
      "Custom Dining & Monolithic Stone Tables",
      "Integrated Architectural Joinery",
      "Artisanal Upholstery & Hardware",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85",
      alt: "Custom crafted oak chair and bespoke minimalist furnishings",
    },
  },
  {
    id: "visualization",
    index: "05",
    title: "3D Architectural Visualization",
    tagline: "Photorealistic lighting studies and material twin simulations prior to build.",
    description:
      "Our in-house visualization studio produces physically accurate daylight studies across seasons, allowing clients to feel shadow depth, stone veining, and fabric drape months before construction begins.",
    deliverables: [
      "Seasonal Daylight & Shadow Simulations",
      "Physically Accurate Material Twin Renders",
      "Interactive Spatial Walkthroughs",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85",
      alt: "Photorealistic architectural staircase and plaster lighting render",
    },
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation",
    duration: "Weeks 01 — 03",
    description:
      "An unhurried dialogue on site and in studio. We study the architecture's existing bones, natural light patterns, surrounding context, and the rituals you want the space to hold.",
    focus: "Briefing, site survey, solar orientation & feasibility study.",
    image: {
      url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
      alt: "Studio Strand initial architectural consultation and spatial evaluation",
    },
  },
  {
    step: "02",
    title: "Concept",
    duration: "Weeks 04 — 08",
    description:
      "We translate intuition into spatial proportion and physical touch. Expect hand-curated trays of honed stone, oiled oak, raw linen, and patinated bronze alongside massing studies.",
    focus: "Spatial zoning, material mood trays & initial 3D atmospheric studies.",
    image: {
      url: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1400&q=85",
      alt: "Concept phase material boards and sculptural spatial atmosphere",
    },
  },
  {
    step: "03",
    title: "Design",
    duration: "Weeks 09 — 18",
    description:
      "Every shadow gap, mitered stone joint, recessed luminaire, and custom millwork profile is drawn to millimeter precision—eliminating guesswork on site.",
    focus: "Full construction drawings, bespoke furniture CAD & lighting specs.",
    image: {
      url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1400&q=85",
      alt: "Precision architectural kitchen and stone joinery detailing",
    },
  },
  {
    step: "04",
    title: "Execution",
    duration: "Months 05 — 12",
    description:
      "We lead weekly site walks alongside master artisans, stone masons, and structural engineers, guarding every tolerance, plaster texture, and patina finish.",
    focus: "Contractor tendering, artisan fabrication & continuous site supervision.",
    image: {
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      alt: "Architectural construction execution with clean stone and timber lines",
    },
  },
  {
    step: "05",
    title: "Handover",
    duration: "Final Curation",
    description:
      "Furnishings arrive, custom textiles are steamed and hung, lighting scenes are calibrated at dusk, and artworks are placed—leaving a tranquil, turnkey sanctuary ready to live in.",
    focus: "White-glove installation, scene calibration & archival care dossier.",
    image: {
      url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85",
      alt: "Completed serene bedroom sanctuary ready for handover",
    },
  },
];

export const materialsMood: MaterialCard[] = [
  {
    id: "travertine",
    name: "Vein-Cut Roman Travertine",
    origin: "Tivoli, Italy",
    note: "Unfilled natural pores and linear mineral strata honed to a quiet matte sheen.",
    image: {
      url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
      alt: "Natural stone and warm travertine architectural surface",
    },
    speed: -30,
  },
  {
    id: "white-oak",
    name: "Rift-Sawn Smoked Oak",
    origin: "Bavaria, Germany",
    note: "Invisible matte soap finish preserving raw timber grain without synthetic gloss.",
    image: {
      url: "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=85",
      alt: "Warm smoked European oak paneling and custom joinery",
    },
    speed: 45,
  },
  {
    id: "belgian-linen",
    name: "Unbleached Belgian Linen",
    origin: "Kortrijk, Belgium",
    note: "Heavyweight stone-washed weave that filters daylight into soft architectural diffusion.",
    image: {
      url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=85",
      alt: "Layered unbleached Belgian linen textiles in natural sunlight",
    },
    speed: -20,
  },
  {
    id: "brushed-bronze",
    name: "Hand-Waxed Architectural Bronze",
    origin: "Milan, Italy",
    note: "Living metallic finish engineered to deepen gently with touch and time.",
    image: {
      url: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",
      alt: "Warm bronze lighting fixture and dining architecture",
    },
    speed: 35,
  },
  {
    id: "limewash",
    name: "Mineral Lime Plaster",
    origin: "Provence, France",
    note: "Breathable mineral walls applied in four hand-troweled coats for subtle tonal depth.",
    image: {
      url: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=85",
      alt: "Soft limewash plaster walls paired with warm organic furnishings",
    },
    speed: -15,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Studio Strand didn't simply decorate our Milan apartment—they quieted it. Every morning light hits the travertine wall at a deliberate angle, and the house feels completely timeless.",
    author: "Elena & Marco Bellini",
    role: "Private Collectors",
    project: "Palazzo Solis, Milan",
  },
  {
    id: "t2",
    quote:
      "Rarely do you encounter an architecture studio with such reverence for emptiness and proportion. Their joinery tolerances and acoustic restraint transformed how our clients experience our Zurich house.",
    author: "Lukas Haldimann",
    role: "Managing Partner",
    project: "Alpen Haus, Zurich",
  },
  {
    id: "t3",
    quote:
      "From the first material tray to the evening lighting calibration, the process felt calm, transparent, and obsessively considered. Nothing shouts; everything belongs.",
    author: "Claire Moreau",
    role: "Founder, Editions Verrière",
    project: "Maison Verrière, Paris",
  },
];

export const pressAwards = [
  { name: "Architectural Digest", detail: "AD100 Watchlist 2025" },
  { name: "Wallpaper*", detail: "Design Awards Shortlist" },
  { name: "Dezeen", detail: "Interior Project of the Year" },
  { name: "Frame Magazine", detail: "Spatial Restraint Honor" },
  { name: "Elle Decor", detail: "Best Residential Sanctuary" },
  { name: "Rethinking The Future", detail: "Gold Award — Interior Architecture" },
];

export const studioContact = {
  studioName: "Studio Strand",
  email: "atelier@studiostrand.com",
  phone: "+41 44 580 24 90",
  whatsappNumber: "41445802490",
  address: "Talstrasse 82, 8001 Zürich, Switzerland",
  secondaryAtelier: "Via Solferino 18, 20121 Milano MI, Italy",
  hours: "Monday – Friday, 09:00 – 18:30 CET",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "ArchDaily", href: "https://archdaily.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};
