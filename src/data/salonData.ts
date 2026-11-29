import { ServiceCategory, ServiceItem, Stylist, GalleryItem, Testimonial } from "@/types/salon";

export const SALON_INFO = {
  name: "Maison Élora Studio",
  shortName: "Maison Élora",
  tagline: "Haute Coiffure & Mindful Luxury Sanctuary",
  taglineSecondary: "Where architectural form meets restorative personal wellness",
  established: "2018",
  founderQuote:
    "We established Maison Élora to restore quiet reverence to the ritual of grooming — creating personal looks tailored to bone structure, lifestyle, and understated elegance.",
  address: {
    line1: "Suite 401, The Pavilion",
    line2: "Galleria Boulevard, 12th Main, Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    country: "India",
  },
  phone: "+91 89284 63736",
  phoneRaw: "+918928463736",
  whatsapp: "918928463736",
  whatsappMessage:
    "Hello Maison Élora, I would like to enquire about your salon services and appointments.",
  whatsappUrl:
    "https://wa.me/918928463736?text=Hello%20Maison%20%C3%89lora%2C%20I%20would%20like%20to%20enquire%20about%20your%20salon%20services%20and%20appointments.",
  email: "concierge@maison-elora.com",
  mapsUrl:
    "https://maps.google.com/?q=Galleria+Boulevard+Indiranagar+Bengaluru+Karnataka",
  hours: [
    { days: "Tuesday – Saturday", time: "10:00 AM – 8:00 PM" },
    { days: "Sunday", time: "11:00 AM – 7:00 PM" },
    { days: "Monday", time: "Closed (Private Bridal & Editorial Suite Only)" },
  ],
  amenities: [
    "Private Consultation Suites",
    "Single-Origin Pour-Over Coffee & Rare Botanicals Tea Bar",
    "Acoustically Treated Restorative Wash Sanctuary",
    "Complimentary Valet Parking",
    "Bespoke High-Frequency Scalp Analysis",
  ],
  socials: {
    instagram: "https://instagram.com/maisonelorastudio",
    pinterest: "https://pinterest.com/maisonelorastudio",
  },
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Haircuts and styling",
  "Hair colouring",
  "Hair treatments",
  "Skin and facial treatments",
  "Bridal and occasion styling",
  "Nail care",
];

export const SERVICES: ServiceItem[] = [
  // Haircuts and styling
  {
    id: "couture-haircut-styling",
    name: "Couture Haircut & Signature Blowout",
    category: "Haircuts and styling",
    priceInr: 3200,
    durationMinutes: 75,
    description:
      "Personalized cut tailored to face shape, paired with an organic botanical wash and thermal blowout.",
    benefits: [
      "Face-contour & bone structure diagnostic",
      "Invigorating botanical cleanse & scalp pressure-point massage",
      "Precision cut tailored for effortless grow-out",
      "Thermal styling with protective silk elixir",
    ],
    signature: true,
    badge: "Most Desired",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "creative-director-haircut",
    name: "Creative Director Master Haircut",
    category: "Haircuts and styling",
    priceInr: 5200,
    durationMinutes: 90,
    description:
      "One-on-one session with founder Éléonore Vance including 3D density mapping and bespoke styling.",
    benefits: [
      "Direct session with Creative Director Éléonore Vance",
      "Architectural dry and wet cutting fusion",
      "Luxury Kérastase bespoke conditioning infusion",
      "Editorial styling with lasting volume",
    ],
    signature: true,
    badge: "Master Artist",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "mens-executive-grooming",
    name: "Gentleman's Architectural Cut & Scalp Detox",
    category: "Haircuts and styling",
    priceInr: 2400,
    durationMinutes: 60,
    description:
      "Precision scissor-over-comb cut, scalp clarifying wash, and warm eucalyptus towel ritual.",
    benefits: [
      "Neck taper & temple razor outline",
      "Exfoliating bamboo scalp polish",
      "Steamed aromatic hot towel compress",
      "Beard alignment & styling touch-up",
    ],
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "editorial-waves-blowout",
    name: "Parisian Silk Blowout & Parisian Waves",
    category: "Haircuts and styling",
    priceInr: 2200,
    durationMinutes: 45,
    description:
      "Round-brush blowout finished with soft cascading waves and anti-humidity shield.",
    benefits: [
      "Deep moisture prep rinse",
      "Anti-humidity shield infusion",
      "Choice of glass-straight or tousled cascading waves",
    ],
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80",
  },

  // Hair colouring
  {
    id: "french-balayage-couture",
    name: "French Balayage Couture & Glass Gloss",
    category: "Hair colouring",
    priceInr: 9500,
    durationMinutes: 180,
    description:
      "Hand-painted sun-kissed placement customized to your skin tone, finished with a luminous gloss glaze.",
    benefits: [
      "Clay-based ammonia-free lightener with bond-builder",
      "Acidic gloss glaze for intense light reflection",
      "Olaplex or K18 molecular repair mask included",
      "Full salon blowout and styling",
    ],
    signature: true,
    badge: "Signature Ritual",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "rich-brunette-gloss-sculpt",
    name: "Dimension Mocha & Espresso Glaze",
    category: "Hair colouring",
    priceInr: 7200,
    durationMinutes: 120,
    description:
      "Multi-dimensional lowlights and demi-permanent botanical glaze for deep brunette luster.",
    benefits: [
      "Ammonia-free plant oil color technology",
      "Seals cuticle against tropical humidity",
      "Enriched with argan and camellia seed extract",
    ],
    image:
      "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "face-frame-money-piece",
    name: "Contour Illumina Foil & Face-Frame",
    category: "Hair colouring",
    priceInr: 4800,
    durationMinutes: 90,
    description:
      "Strategic micro-foiling around the hairline to brighten facial contours, complete with toning gloss.",
    benefits: [
      "Immediate brightening effect around the face",
      "Low-maintenance commitment",
      "Tonal customization for gold, beige, or pearlescent ash",
    ],
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "grey-blending-camoufler",
    name: "Mineral Grey Blending & Root Concealment",
    category: "Hair colouring",
    priceInr: 4200,
    durationMinutes: 75,
    description:
      "Natural, non-opaque grey harmonization with a hydrating botanical conditioning finish.",
    benefits: [
      "100% gentle coverage without blocky color build-up",
      "Hydrating botanical barrier balm applied",
      "Blowout finish included",
    ],
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
  },

  // Hair treatments
  {
    id: "caviar-scalp-metamorphosis",
    name: "The Élora Caviar Scalp & Fiber Metamorphosis",
    category: "Hair treatments",
    priceInr: 6800,
    durationMinutes: 90,
    description:
      "Deep restorative treatment with caviar pearls and hyaluronic acid micro-diffused into hair fibers.",
    benefits: [
      "Complete strand lipid replenishment",
      "Aromatherapeutic head & neck meridian release",
      "Infrared cold laser sealing for 6-week longevity",
      "Transforms brittle hair into liquid silk",
    ],
    signature: true,
    badge: "Élora Icon",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "botanical-scalp-detox-spa",
    name: "Trichology Botanical Scalp Detox Spa",
    category: "Hair treatments",
    priceInr: 4200,
    durationMinutes: 60,
    description:
      "Clarifying dermatoscope analysis, salt scalp scrub, and hyperbaric oxygen botanical serum.",
    benefits: [
      "Clears follicular sebum blockages & environmental residue",
      "Promotes micro-circulation and healthy hair growth",
      "Includes 25-minute deep rhythmic massage",
    ],
    image:
      "https://images.unsplash.com/photo-1512290900672-1f55b9385d56?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "k18-molecular-peptide-resurface",
    name: "K18 Bioactive Peptide Molecular Resurfacing",
    category: "Hair treatments",
    priceInr: 4900,
    durationMinutes: 45,
    description:
      "Targeted molecular peptide treatment that reconnects broken keratin chains and restores strand elasticity.",
    benefits: [
      "Restores 91% tensile strength & 94% original elasticity",
      "Non-greasy, featherweight finish",
      "Cumulative restorative benefits",
    ],
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
  },

  // Skin and facial treatments
  {
    id: "gold-cellular-radiance-facial",
    name: "24K Gold Cellular Radiance Facial",
    category: "Skin and facial treatments",
    priceInr: 7200,
    durationMinutes: 75,
    description:
      "Anti-aging ritual with pure 24K gold leaf, micro-current contour lifting, and lymphatic massage.",
    benefits: [
      "Pure gold leaf anti-inflammatory brightening mask",
      "Micro-current muscle sculpting for razor-sharp jawline",
      "Cryo-globe lymphatic drainage drainage massage",
      "Immediate red carpet dewy glow with zero downtime",
    ],
    signature: true,
    badge: "Red Carpet Favourite",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "hydra-dew-dermal-infusion",
    name: "O2 Hydra-Dew Dermal Infusion",
    category: "Skin and facial treatments",
    priceInr: 5800,
    durationMinutes: 60,
    description:
      "Gentle diamond-tip pore extraction with pressurized oxygen infusion of peptides and hyaluronic acid.",
    benefits: [
      "Non-invasive deep pore extraction",
      "Plumps fine dehydration lines immediately",
      "Calms redness with chamomile and cucumber botanicals",
    ],
    image:
      "https://images.unsplash.com/photo-1512290903671-17adc07e5f39?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "bakuchiol-sculpt-lift-ritual",
    name: "Gua Sha Bakuchiol Contour & Sculpt Ritual",
    category: "Skin and facial treatments",
    priceInr: 4500,
    durationMinutes: 60,
    description:
      "Holistic lifting facial using Bian stone Gua Sha sculpting and cold-pressed organic rosehip.",
    benefits: [
      "Relieves deep jaw tension and TMJ tightness",
      "Promotes intense microvascular blood flow",
      "Firming and pore-refining organic botanical mask",
    ],
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  },

  // Bridal and occasion styling
  {
    id: "royal-maharani-bridal-couture",
    name: "The Royal Élora Bridal Masterpiece (Full Suite)",
    category: "Bridal and occasion styling",
    priceInr: 28500,
    durationMinutes: 300,
    description:
      "Private bridal suite experience with bespoke hair architecture, 24-hour HD makeup, and drapery artistry.",
    benefits: [
      "Private luxury suite reserved exclusively for the bride",
      "Complimentary trial consultation and preview run",
      "Waterproof 24-hour HD airbrush makeup artistry",
      "Ornate hair architecture with fresh floral or pearl weaving",
      "Dupatta draping and fine jewelry anchoring",
    ],
    signature: true,
    badge: "Bespoke Bridal",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sangeet-cocktail-glam",
    name: "Cocktail Gala & Sangeet Sculpted Hair & Makeup",
    category: "Bridal and occasion styling",
    priceInr: 12500,
    durationMinutes: 120,
    description:
      "Camera-ready evening glam featuring luminous complexion, defined eyes, and textured waves.",
    benefits: [
      "Sweat-resistant, high-movement formula",
      "Individual faux-mink cluster lash customization",
      "Setting mist with micro-shimmer collarbone highlight",
    ],
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "bridal-party-entourage-styling",
    name: "Bridal Entourage & Bridesmaids Hair & Glam",
    category: "Bridal and occasion styling",
    priceInr: 6500,
    durationMinutes: 75,
    description:
      "Camera-ready updos or romantic waves with polished soft-focus makeup for bridesmaids and family.",
    benefits: [
      "Cohesive styling palette complementing the bridal aesthetic",
      "Long-wear setting technology",
      "Includes hair accessory pinning",
    ],
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80",
  },

  // Nail care
  {
    id: "japanese-gel-couture-manicure",
    name: "Japanese Apothecary Gel Couture Manicure",
    category: "Nail care",
    priceInr: 3200,
    durationMinutes: 60,
    description:
      "Waterless Russian e-file cuticle care, warm paraffin hydration, and chip-resistant Japanese gel.",
    benefits: [
      "Gentle non-damaging cuticle refinement",
      "4-week chip-proof glass shine finish",
      "Hand reflexology massage with pure neroli oil",
    ],
    signature: true,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "cashmere-pedicure-sanctuary",
    name: "Cashmere Rose Pedicure & Foot Sanctuary",
    category: "Nail care",
    priceInr: 3800,
    durationMinutes: 75,
    description:
      "Warm milk and Himalayan salt soak, gentle callus smoothing, and hot stone foot massage.",
    benefits: [
      "Soothes tired arches and calf muscles",
      "Intense heel restoration treatment",
      "Heated herbal booties during mask infusion",
    ],
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80",
  },
];

export const STYLISTS: Stylist[] = [
  {
    id: "eleonore-vance",
    name: "Éléonore Vance",
    role: "Founder & Creative Director",
    experienceYears: 15,
    bio:
      "Trained at the prestigious L’Académie de Coiffure in Paris with 7 years at Saint-Germain salons before establishing Maison Élora in Bengaluru. Éléonore is revered for architectural haircuts that grow out seamlessly and respect the natural grain of each client's hair.",
    specialties: [
      "Architectural Dry-Cutting",
      "French Balayage",
      "Couture Hair Architecture",
      "Personal Brand Consultation",
    ],
    education: "L’Académie de Coiffure de Paris (Haute Distinction)",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    quote:
      "True luxury is not ostentatious; it is the quiet perfection of cut and proportion tailored strictly for you.",
  },
  {
    id: "aarav-sen",
    name: "Aarav Sen",
    role: "Master Colorist & Tonal Artist",
    experienceYears: 11,
    bio:
      "A veteran of London's Mayfair color studios, Aarav is renowned for his signature dimensional brunettes, honey-champagne melts, and corrective color rescues. He approaches hair color as a fine artist works with canvas and light.",
    specialties: [
      "Seamless French Balayage",
      "Dimensional Brunettes",
      "Color Correction & Neutralization",
      "Gloss Glazes",
    ],
    education: "Vidal Sassoon Academy London, Master Color Diploma",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    quote:
      "Color should breathe with light. When you turn your head, every facet should tell an understated story.",
  },
  {
    id: "camille-dubois",
    name: "Camille Dubois",
    role: "Lead Aesthetician & Dermal Therapist",
    experienceYears: 13,
    bio:
      "Camille holds the French Diplôme d'État in advanced dermal biology. She fuses European lymphatic drainage, buccal sculpting, and cutting-edge non-invasive light therapies to restore natural cellular vitality and radiant elasticity.",
    specialties: [
      "24K Gold Cellular Lifting",
      "Buccal & Gua Sha Sculpting",
      "Hyperbaric Oxygen Infusions",
      "Custom Barrier Health",
    ],
    education: "Institut Universitaire de Dermato-Esthétique, Lyon",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    quote:
      "Great skin does not need to be covered. It requires gentle cellular awakening and deep nourishment.",
  },
  {
    id: "priya-nambiar",
    name: "Priya Nambiar",
    role: "Celebrity Bridal Couturière & Artist",
    experienceYears: 12,
    bio:
      "Having styled numerous high-profile Indian weddings and Vogue India covers, Priya specializes in bridging classical royal heritage styling with modern red-carpet weightlessness. Her brides look breathtakingly regal yet effortless.",
    specialties: [
      "Couture Bridal HD Airbrush",
      "Traditional & Contemporary Draping",
      "Ornate Hair Artistry & Flowers",
      "Runway & Gala Artistry",
    ],
    education: "Delamar Academy of Make-up London",
    image:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80",
    quote:
      "A bride's aura should illuminate the room. We elevate your inherent radiance without masking who you are.",
  },
  {
    id: "marcus-thorne",
    name: "Marcus Thorne",
    role: "Senior Texture & Styling Artisan",
    experienceYears: 9,
    bio:
      "Specializing in wavy, curly, and coily textures as well as precision men's grooming. Marcus champions botanical therapies, curly girl methods, and effortless textured bobs that flatter everyday lifestyles.",
    specialties: [
      "Curl Restoration & Cutting",
      "Executive Men’s Barbering",
      "Keratin & Silk Press Treatments",
      "Tousled Editorial Waves",
    ],
    education: "Toni & Guy Advanced Styling Academy",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    quote:
      "Working with your organic texture rather than fighting it is where effortless confidence begins.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Editorial French Balayage in Honey & Champagne",
    category: "Color",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
    description:
      "Seamless sun-kissed placement with soft shadow root and liquid glass glaze.",
    stylistCredit: "Aarav Sen",
  },
  {
    id: "gal-2",
    title: "The Main Styling Atelier & Marble Stations",
    category: "Studio Sanctuary",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    description:
      "Warm ambient brass accents, custom walnut woodwork, and private styling distances.",
  },
  {
    id: "gal-3",
    title: "Textured Parisian Bob & Dry Cut Detailing",
    category: "Hair",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
    description:
      "Architectural chin-length silhouette tailored to jawline contour.",
    stylistCredit: "Éléonore Vance",
  },
  {
    id: "gal-4",
    title: "24K Gold Cellular Rejuvenation Ritual",
    category: "Facial & Skin",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    description:
      "Pure gold leaf anti-aging therapy combined with cryo-globe lymphatic drainage.",
    stylistCredit: "Camille Dubois",
  },
  {
    id: "gal-5",
    title: "Haute Couture Bridal Veil & Crown Architecture",
    category: "Bridal",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    description:
      "Intricately pinned low chignon with diamond pins and hand-woven tulle veil.",
    stylistCredit: "Priya Nambiar",
  },
  {
    id: "gal-6",
    title: "Cascading Hollywood Glam Waves",
    category: "Hair",
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80",
    description:
      "Glossy S-waves crafted for red carpet appearance, finished with silk serum.",
    stylistCredit: "Marcus Thorne",
  },
  {
    id: "gal-7",
    title: "Restorative Scalp Therapy & Wash Basin Lounge",
    category: "Studio Sanctuary",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
    description:
      "Ergonomic lie-flat massage beds with dimmable amber mood lighting and soft acoustic tones.",
  },
  {
    id: "gal-8",
    title: "Apothecary Japanese Gel Minimalist Nail Art",
    category: "Studio Sanctuary",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
    description:
      "Clean nude manicure with delicate gold foil accents and high-gloss protective topcoat.",
  },
  {
    id: "gal-9",
    title: "Rich Velvet Brunette Dimension & Shine",
    category: "Color",
    image:
      "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80",
    description:
      "Espresso base with melted mocha ribbons for breathtaking movement under natural light.",
    stylistCredit: "Aarav Sen",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    author: "Ananya Krishnan",
    title: "Creative Director, V&K Studio",
    rating: 5,
    service: "French Balayage Couture & Glass Gloss",
    review:
      "The atmosphere at Maison Élora is reminiscent of high-end private salons in Paris or Zurich. Aarav transformed my color from dull brass into this luminous, creamy champagne balayage that looks completely natural. Truly exceptional artistry.",
    date: "November 2026",
    isIllustrativeDemo: true,
  },
  {
    id: "rev-2",
    author: "Ritu Mehra",
    title: "Architectural Designer",
    rating: 5,
    service: "The Élora Caviar Scalp Metamorphosis",
    review:
      "After months of travel and heat damage, my hair felt lifeless. The Caviar Ritual was not just a service, it was a restorative meditative sanctuary. The lie-flat wash lounge and herbal infusions alone are worth the visit.",
    date: "October 2026",
    isIllustrativeDemo: true,
  },
  {
    id: "rev-3",
    author: "Tara Singhania",
    title: "Bride & Fine Jewellery Curator",
    rating: 5,
    service: "The Royal Élora Bridal Masterpiece Suite",
    review:
      "Priya and Éléonore created an oasis of calm on my wedding morning. My hair and makeup stayed immaculate for over fourteen hours without feeling heavy. I felt like the most elevated version of myself.",
    date: "November 2026",
    isIllustrativeDemo: true,
  },
  {
    id: "rev-4",
    author: "Vikramaditya Roy",
    title: "Venture Partner",
    rating: 5,
    service: "Gentleman's Architectural Cut & Scalp Detox",
    review:
      "Unmatched precision and absolute respect for time. Marcus understood precisely how to work with my hairline and crown cowlick. The scalp massage and espresso bar make this an essential monthly ritual.",
    date: "October 2026",
    isIllustrativeDemo: true,
  },
];
