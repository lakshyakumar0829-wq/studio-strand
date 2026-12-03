export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  category: "Residential" | "Commercial" | "Hospitality" | "Penthouse";
  area: string;
  duration: string;
  summary: string;
  narrative: string[];
  materials: string[];
  heroImage: {
    url: string;
    alt: string;
  };
  beforeImage: {
    url: string;
    alt: string;
    label: string;
  };
  afterImage: {
    url: string;
    alt: string;
    label: string;
  };
  masonryGallery: {
    url: string;
    alt: string;
    caption: string;
    aspect: "tall" | "wide" | "square";
  }[];
}

export const projects: Project[] = [
  {
    slug: "palazzo-solis-residence",
    index: "01",
    title: "Palazzo Solis",
    subtitle: "Monolithic travertine meets sun-washed oak in a quiet Milanese sanctuary.",
    location: "Milan, Italy",
    year: "2025",
    category: "Residential",
    area: "420 sq m",
    duration: "14 Months",
    summary:
      "A heritage 1920s courtyard apartment stripped back to its structural rhythm, reimagined with vein-cut Roman travertine, smoked European oak millwork, and diffused linen daylighting.",
    narrative: [
      "Palazzo Solis began as a compartmentalized series of dark parlors overlooking an inner courtyard in Brera. Our intervention removed non-structural partitions to establish a continuous 18-meter sightline from the entry gallery through to the winter garden.",
      "Every threshold is articulated through material transitions rather than doors: honed travertine plinths anchor the hearth and kitchen island, while rift-sawn white oak cabinetry conceals service zones behind shadow-gap reveals.",
    ],
    materials: [
      "Vein-cut Roman Travertine",
      "Rift-sawn White Oak",
      "Hand-troweled Limewash",
      "Unlacquered Brushed Bronze",
      "Heavyweight Belgian Linen",
    ],
    heroImage: {
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
      alt: "Sunlit living salon of Palazzo Solis with curved boucle seating and natural timber accents",
    },
    beforeImage: {
      url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85",
      alt: "Pre-renovation interior room showing original bare partitions and dated finishes",
      label: "Before — Original Shell (2024)",
    },
    afterImage: {
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      alt: "Completed Palazzo Solis living space with open sightlines, timber ceiling, and stone hearth",
      label: "After — Studio Strand Intervention",
    },
    masonryGallery: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        alt: "Main reception salon looking toward terrace glazing",
        caption: "Primary Living Pavilion & Perimeter Glazing",
        aspect: "wide",
      },
      {
        url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=85",
        alt: "Sculptural stone and oak kitchen island",
        caption: "Monolithic Stone Kitchen & Concealed Pantry",
        aspect: "tall",
      },
      {
        url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
        alt: "Quiet lounge corner with low-slung linen sofa and natural oak coffee table",
        caption: "Reading Alcove in Belgian Linen & Smoked Oak",
        aspect: "square",
      },
      {
        url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85",
        alt: "Serene primary bedroom suite with layered natural textiles",
        caption: "Primary Suite with Soft Plaster Acoustics",
        aspect: "wide",
      },
      {
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85",
        alt: "Custom oak lounge chair beside warm textured wall",
        caption: "Bespoke Joinery & Tactile Lounge Seating",
        aspect: "tall",
      },
    ],
  },
  {
    slug: "kyoto-pavilion-atelier",
    index: "02",
    title: "Kamo River Atelier",
    subtitle: "Shadow, cedar, and hushed stone crafted for contemplation and hospitality.",
    location: "Kyoto, Japan",
    year: "2024",
    category: "Hospitality",
    area: "310 sq m",
    duration: "11 Months",
    summary:
      "An intimate private gallery and tea salon uniting Japanese joinery traditions with European stone proportions, sculpted around shifting river light.",
    narrative: [
      "Set along a quiet lane overlooking the Kamo River, this former merchant townhouse was restored to house a collector's ceramic archive alongside an eight-seat tasting salon.",
      "We paired charred hinoki cypress screens with Honed Pietra Grey limestone and hand-cast bronze hardware, allowing light to graze across textured plaster throughout the afternoon.",
    ],
    materials: [
      "Brushed Hinoki Cypress",
      "Honed Pietra Grey Limestone",
      "Washi & Raw Silk Screens",
      "Oxidized Bronze Hardware",
      "Charred Cedar Soffits",
    ],
    heroImage: {
      url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
      alt: "Kamo River Atelier warm minimalist interior with sculptural pendant and timber wall paneling",
    },
    beforeImage: {
      url: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=85",
      alt: "Original dark timber room prior to architectural restoration",
      label: "Before — Existing Townhouse",
    },
    afterImage: {
      url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
      alt: "Restored Kamo River Atelier salon with warm indirect illumination and bespoke millwork",
      label: "After — Completed Atelier",
    },
    masonryGallery: [
      {
        url: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85",
        alt: "Minimalist dining pavilion with linear pendant lighting",
        caption: "Eight-Seat Tasting & Dialogue Table",
        aspect: "wide",
      },
      {
        url: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=85",
        alt: "Quiet gallery lounge with organic sculptural forms",
        caption: "Collector Lounge & Ceramic Niche",
        aspect: "tall",
      },
      {
        url: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=85",
        alt: "Warm sunlit timber and neutral linen seating area",
        caption: "South Courtyard Threshold",
        aspect: "square",
      },
      {
        url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85",
        alt: "Architectural staircase and plaster volume",
        caption: "Sculpted Plaster Stair & Skylight Well",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "maison-verriere-paris",
    index: "03",
    title: "Maison Verrière",
    subtitle: "Restoring Haussmannian volume with crisp bronze geometry and soft limestone.",
    location: "Paris, France",
    year: "2024",
    category: "Penthouse",
    area: "365 sq m",
    duration: "12 Months",
    summary:
      "Above the zinc rooftops of the 7th arrondissement, Maison Verrière balances classical Parisian proportions with serene contemporary restraint.",
    narrative: [
      "Original herringbone parquet and tall French casements were painstakingly conserved, then set in dialogue with custom patinated-bronze portals and monolithic stone bath volumes.",
      "Rather than competing with the Eiffel Tower horizon, every furniture silhouette remains low, tactile, and hushed—letting sky and proportion take precedence.",
    ],
    materials: [
      "French Burgundy Limestone",
      "Reclaimed Chevron Oak",
      "Patinated Brass & Bronze",
      "Bouclé & Unbleached Wool",
      "Fluted Smoked Glass",
    ],
    heroImage: {
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      alt: "Maison Verrière expansive living space bathed in warm afternoon sunlight",
    },
    beforeImage: {
      url: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1600&q=85",
      alt: "Pre-renovation apartment shell before custom bronze and stone joinery",
      label: "Before — Pre-Intervention State",
    },
    afterImage: {
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
      alt: "Completed Maison Verrière open living room with architectural glazing",
      label: "After — Studio Strand Residence",
    },
    masonryGallery: [
      {
        url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
        alt: "Double-height interior gallery with warm stone floors",
        caption: "Double-Height Reception & Loggia",
        aspect: "wide",
      },
      {
        url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=85",
        alt: "Minimalist marble and oak culinary workspace",
        caption: "Burgundy Limestone Culinary Block",
        aspect: "tall",
      },
      {
        url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=85",
        alt: "Minimalist Parisian bedroom in soft ivory linen",
        caption: "Quiet Primary Suite in Unbleached Wool",
        aspect: "square",
      },
      {
        url: "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1400&q=85",
        alt: "Curated study with warm oak shelving and sculptural chair",
        caption: "Private Library & Architectural Study",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "alpen-haus-zurich",
    index: "04",
    title: "Alpen Haus",
    subtitle: "Grounded alpine stone, brushed larch, and serene winter warmth.",
    location: "Zurich, Switzerland",
    year: "2023",
    category: "Commercial",
    area: "540 sq m",
    duration: "16 Months",
    summary:
      "A private wealth & architecture headquarters overlooking Lake Zurich, designed as a residentially scaled retreat rather than a conventional office.",
    narrative: [
      "Boardrooms dissolve into hearth-anchored salons where clients experience tactile wool acoustic drapery, monolithic Vals quartzite tables, and custom bronze task luminaires.",
      "Hidden acoustic engineering and circadian lighting allow the building to transition effortlessly from crisp morning workshops to evening private salons.",
    ],
    materials: [
      "Swiss Vals Quartzite",
      "Brushed Alpine Larch",
      "Acoustic Merino Felt",
      "Hand-rubbed Waxed Bronze",
      "Natural Saddle Leather",
    ],
    heroImage: {
      url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85",
      alt: "Alpen Haus architectural lounge with warm wood ceilings and generous glazing",
    },
    beforeImage: {
      url: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=85",
      alt: "Standard commercial floorplate prior to residential-grade transformation",
      label: "Before — Raw Commercial Floorplate",
    },
    afterImage: {
      url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
      alt: "Completed Alpen Haus sanctuary headquarters with natural stone and larch millwork",
      label: "After — Quiet Luxury Headquarters",
    },
    masonryGallery: [
      {
        url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
        alt: "Alpen Haus main architectural gallery",
        caption: "Lakefront Salon & Reception Spine",
        aspect: "wide",
      },
      {
        url: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=85",
        alt: "Private client suite with serene timber walls",
        caption: "Executive Salon & Acoustic Drapery",
        aspect: "tall",
      },
      {
        url: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=85",
        alt: "Warm material palette and minimalist seating alcove",
        caption: "Private Listening & Briefing Room",
        aspect: "square",
      },
    ],
  },
];
