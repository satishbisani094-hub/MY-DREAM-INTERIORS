import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200',
    shortDescription: 'L-shaped, U-shaped, Parallel, and Island key design configurations engineered with premium German hardware and luxury acrylic/membrane finishes.',
    longDescription: 'Our Modular Kitchen designs optimize spatial flow (the classic golden triangle) while utilizing high-quality, water-resistant Baltic birch plywood or premium state-of-the-art HDHMR boards. Outfitted with soft-closing drawers, luxury pull-out tall units, custom oil-pullouts, and premium finishes in glossy acrylic, matte polymer, or flawless PU-coating.',
    iconName: 'ChefHat',
    details: [
      'Gold triangle workspace layout for efficient prep-cook-wash cycle',
      'High-grade water-resistant HDHMR and boiling-proof marine plywood structure',
      'Hafele, Hettich, and Blum premium soft-close hardware warranty',
      'Advanced storage solutions: pull-out larders, premium carousels, and bi-fold lift-ups',
      'Stunning quartz, solid-surface, or premium granite countertop installations'
    ]
  },
  {
    id: 'wardrobe',
    title: 'Wardrobe Design',
    image: '/wardrobe_design.png',
    shortDescription: 'Custom sliding wardrobes, hinge-fitted closets, and bespoke modern walk-in master wardrobes with integrated warm LED profile lighting.',
    longDescription: 'Maximizing vertical storage with premium quality sliding and swing-door wardrobes. Impeccable internal layout tailoring including dedicated shoe storage, dual-height hanger bars, secure soft-close jewelry drawers, integrated digital locker systems, and warm concealed motion-sensor profile LED details.',
    iconName: 'Shirt',
    details: [
      'Precision designed sliding rail wardrobe systems with dampeners',
      'Bespoke walk-in wardrobe designs with sleek profile-glass front panels',
      'Customized internal storage maps customized for his and her requirements',
      'Concealed warm-tint motion-detect LED strip lights',
      'Flawless exterior finishes: veneer, laminate, tinted mirrors, lacquered glass'
    ]
  },
  {
    id: 'false-ceiling',
    title: 'False Ceiling Design',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200',
    shortDescription: 'Gypsum board structures, wooden drop ceilings, peripheral warm cove lighting layouts, and beautiful luxury ambient lighting designs.',
    longDescription: 'We craft beautiful overhead art using top-quality Saint-Gobain Gyproc plasterboard or high-end wooden panel inserts. Fully designed and planned with acoustic optimization, precise cutouts for premium magnetic track-lights, elegant shadow gaps, and hidden high-efficiency LED strip channels that form sophisticated ambient glows.',
    iconName: 'Layers',
    details: [
      'Saint-Gobain Gyproc boards featuring reinforced premium GI metal framing',
      'Acoustic insulation options for high-fidelity media rooms',
      'Exquisite peripheral cove lighting with warm white LED strips',
      'Custom luxury multi-layered designs, dropped ceilings, and wooden lattice inserts',
      'Seamless flat plaster finishes with flawless wall coverage joints'
    ]
  },
  {
    id: 'furniture-works',
    title: 'Bespoke Furniture Works',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200',
    shortDescription: 'Custom designer sofas, luxury dining tables, vanity dressers, custom TV entertainment units, and accent chairs built to perfection.',
    longDescription: 'Bespoke furniture tailored entirely to your space constraints and aesthetic preferences. Crafted out of seasoned teak wood, premium plywoods, with upholstery spanning premium stain-resistant fabrics, luxury velvet, and pure full-grain leather finishes. Designed for outstanding comfort and timeless style.',
    iconName: 'Armchair',
    details: [
      'Handcrafted seasoned solid teakwood and robust hardwood frame architectures',
      'High-resiliency premium density foams (32 to 40 density) for optimal long-term comfort',
      'Stain-resistant fabric materials, easy-clean fabrics, and leather choices',
      'Custom modular floating and grounded TV units with concealed wire management',
      'Exquisite dining systems matching marble, wood, and metal elements'
    ]
  },
  {
    id: 'plumbing-works',
    title: 'Bespoke Plumbing Works',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200',
    shortDescription: 'Luxury bathroom fittings, concealed diverter setups, top-tier water pressure testing, and elegant modern utility drainage structures.',
    longDescription: 'Expert plumbing laying foundation to gorgeous bathrooms and trouble-free kitchens. Specializing in high-end concealed toilet flushing systems (Geberit), installation of luxurious multi-stage thermostatic shower diverters (Kohler/Jaquar), hot-cold water loops, and leak-proof drainage grids using premium UPVC/CPVC piping.',
    iconName: 'Droplets',
    details: [
      'Advanced concealed piping mapping using high-quality Ashirvad / Astral CPVC',
      'Thermostatic multi-jet shower systems and customized wall-hung commodes',
      'Rigorous multi-point testing with heavy hydraulic pumps for leak detection',
      'Premium vanity fittings, smart touch-sensor mirrors, and designer basin configurations',
      'Integrated water softening loops and RO purifier line layouts'
    ]
  },
  {
    id: 'painting-services',
    title: 'Luxury Painting Services',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200',
    shortDescription: 'Multi-coat wall premium putty prepping, designer texture walls, luxury royal silk emulsion, and ultra-durable low-VOC finishes.',
    longDescription: 'Elevating plain walls into velvety surfaces with Asian Paints Royale or Berger premium lines. Our painting process involves precise moisture testing, multiple layers of fine wall acrylic putty sanding, premium acrylic primer coats, and flawless roller/spray finishes for texture walls (metallic stucco, limestone lime, subtle sand wash).',
    iconName: 'Paintbrush',
    details: [
      'Detailed modern moisture analysis using digital concrete moisture gauges',
      'Ultra-smooth double coat putty sanding and premium primers for longevity',
      'Royale Silk, Matte Luxury, or non-toxic zero-VOC Eco-coat paint options',
      'Stunning customized accent wall finishes: metallic, concrete, velvet, marble stucco',
      'Strict cleanup procedures using heavy-duty plastic protection sheets'
    ]
  },
  {
    id: 'home-renovation',
    title: 'Home Renovation Works',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
    shortDescription: 'Complete wall demolitions, electrical rewire overhauls, high-gloss Italian marble polishing, and whole-house tiling upgrades.',
    longDescription: 'Turnkey renovation of old properties into breath-taking modern marvels. We undertake structural modifications with structural engineer endorsements, electrical safety revamping with multi-core FRLS wiring, replacement of broken flooring with exquisite large-format vitrified tiles or Italian marble, and balcony styling.',
    iconName: 'Hammer',
    details: [
      'Structural changes: cautious wall demolitions, custom beam reinforcing',
      'Complete safety electric wiring overhaul with Finolex RR Kabel FRLS lines',
      'Stunning flooring transformations: Italian Marble layups or luxury customized tiling',
      'Balcony overhauls: artificial glass grass, composite decking, and chic glass railings',
      'Complete space optimization maximizing ventilation and modern natural light'
    ]
  },
  {
    id: 'complete-solutions',
    title: 'Complete Home Interior Solutions',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200',
    shortDescription: 'End-to-end luxury turnkey interiors for 2BHK, 3BHK, 4BHK flats, premium villas, and independent residential duplex spaces in Hyderabad.',
    longDescription: 'An effortless journey from design blueprinting to handing over your dream keys. This fully inclusive turnkey package combines detailed architectural layouts, 3D high-fidelity spatial renders, custom design approvals, execution management, material sourcing, structural styling, decorative wallpapers, customized lighting, and curated decor styling.',
    iconName: 'Home',
    details: [
      'Personalized dedicated designers for drafting 2D layouts and gorgeous 3D elevations',
      'Rigorous material inspections and detailed physical sample validation before ordering',
      'Daily visual site updates and strict milestone timeline reporting dashboards',
      'Hassle-free material sourcing directly from authorized international manufacturers',
      'Complete home deep cleaning and professional staging prior to project handover'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Royal Oak Master Living Space',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=800',
    description: 'An elegant living space displaying raw oak paneling, magnificent custom brass trim walls, and luxurious velvet seating arrangements.',
    tags: ['Luxury Wood', 'Italian Flooring', 'Minimalist Cove', 'Brass Trim']
  },
  {
    id: 'proj-2',
    title: 'High-Gloss Emerald Premium Kitchen',
    category: 'Modular Kitchen',
    image: '/emerald_kitchen.png',
    description: 'A striking emerald green modular kitchen customized with quartz counters and advanced Blum lifter cabinets.',
    tags: ['Quartz Counter', 'Blum Soft-Close', 'Glass Shutters']
  },
  {
    id: 'proj-3',
    title: 'Classic Walnut Walk-In Wardrobe',
    category: 'Wardrobe',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800',
    description: 'A dark walnut master bedroom wardrobe system fitted with tinted glass sliding doors and motion LED strips.',
    tags: ['Glass wardrobe', 'Sensor LED', 'Touch Drawers']
  },
  {
    id: 'proj-4',
    title: 'Illuminated Dual-Tone Ceiling Masterpiece',
    category: 'False Ceiling',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=800',
    description: 'A multi-tier peripheral false ceiling with custom integrated wooden louvers and magnetic track luminaires.',
    tags: ['Gyproc Board', 'Track Lighting', 'MDF Panels']
  },
  {
    id: 'proj-5',
    title: 'Nordic Serenity Master Bedroom',
    category: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800',
    description: 'Serene master bedroom featuring warm linen wall cladding, custom low-slung platform teak bed, and clean floating dressers.',
    tags: ['Platform Bed', 'Wall Panel', 'Warm Accents']
  },
  {
    id: 'proj-6',
    title: 'Gilded Golden Sands Mansion',
    category: 'Luxury Interiors',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800',
    description: 'Full-scale design for a luxury independent duplex villa in Jubilee Hills featuring gorgeous gold fixtures, velvet walls, and custom stone fireplaces.',
    tags: ['Duplex Villa', 'Gold Fixtures', 'Custom Fireplace']
  },
  {
    id: 'proj-7',
    title: 'Geometric Mirror Living Lounge',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?q=80&w=800',
    description: 'An expansive high-ceiling living layout emphasizing clean geometry, custom framed accent mirrors, and ambient drop lights.',
    tags: ['Mirror Accents', 'High Ceiling', 'Custom Drapery']
  },
  {
    id: 'proj-8',
    title: 'Minimalist Alabaster Modular Kitchen',
    category: 'Modular Kitchen',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800',
    description: 'Flawless alabaster white matte kitchen with push-to-open seamless gola profile doors and massive central cooking island.',
    tags: ['Matte Finish', 'Gola Profile', 'Kitchen Island']
  },
  {
    id: 'proj-9',
    title: 'Crimson Accent Cozy Bedroom',
    category: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=800',
    description: 'A gorgeous cozy bedroom displaying warm crimson backboard leather panels paired with polished oak side drawers.',
    tags: ['Leather Cladding', 'Oak furniture', 'Chic Sconces']
  },
  {
    id: 'proj-10',
    title: 'Reflective Glass & Mirror Sliding Wardrobe',
    category: 'Wardrobe',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800',
    description: 'Chic space-saving mirrored wardrobe panels styled with black aluminum profile handles for a gorgeous modern Hyderabad apartment.',
    tags: ['Mirrored Frame', 'Space-saving', 'Minimalist Wardrobe']
  },
  {
    id: 'proj-11',
    title: 'Floating Wood Accent False Ceiling',
    category: 'False Ceiling',
    image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?q=80&w=800',
    description: 'An elegant peripheral dining room ceiling with modular natural pinewood rafters, spot LEDs, and sleek metallic track lighting.',
    tags: ['Wood Rafters', 'Spotlighting', 'Modern Elegant']
  },
  {
    id: 'proj-12',
    title: 'The Platinum Grandeur Penthouse Suite',
    category: 'Luxury Interiors',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800',
    description: 'Full layout interiors for a highly premium penthouse in Gachibowli, featuring bespoke metal room partitions and imported luxury Italian fittings.',
    tags: ['Gachibowli Flat', 'Italian Marble', 'Custom Partitions']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Suresh Kumar',
    location: 'Gachibowli, Hyderabad',
    rating: 5,
    comment: 'My Dream Interiors completely transformed our 3BHK flat in Gachibowli. Their execution of the modular kitchen and custom living room TV unit is outstanding. The gold finishing details match perfectly with our theme. Highly recommend their professional site execution team!',
    image: 'SK'
  },
  {
    id: 't-2',
    name: 'Priyanka Reddy',
    location: 'Jubilee Hills, Hyderabad',
    rating: 5,
    comment: 'We hired them for a complete luxury home renovation in Jubilee Hills. The false ceiling, beautiful lighting design, and customized sliding wardrobe works were completed exactly on time. Their materials catalog is exceptionally vast and of super premium quality.',
    image: 'PR'
  },
  {
    id: 't-3',
    name: 'Anand Rao',
    location: 'Balanagar, Hyderabad',
    rating: 5,
    comment: 'Expert designers indeed! I was worried about spatial limitations in my kitchen, but they engineered an amazing L-shaped modular kitchen layout that provides triple the storage space we previously had! Affordable budget, transparent invoicing, and brilliant customer service.',
    image: 'AR'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Expert Designers',
    description: 'With over 12+ years of combined architectural design experience, we curate beautiful tailored layouts utilizing meticulous spatial ergonomic calculations and realistic 3D renderings before execution.',
    icon: 'PenTool'
  },
  {
    title: 'Quality Materials',
    description: 'We strictly employ top-tier boiling-water-proof plywood, high-grade anti-termite HDHMR boards, and genuine German soft-close hydraulic locks from Blum, Hettich, and Hafele with strong long-term warranties.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Affordable Pricing',
    description: 'Transparent pricing sheets with fine structural line-item billing. No surprise overheads, no hidden fees, and completely modular budget alternatives tailored perfectly to accommodate your financial blueprints.',
    icon: 'BadgePercent'
  },
  {
    title: 'Timely Delivery',
    description: 'Our strict 45-day guaranteed project delivery framework keeps your handover precisely on schedule. We utilize strict modern gantt charts and deploy experienced local field engineers to monitor progress daily.',
    icon: 'CalendarDays'
  },
  {
    title: 'Custom Designs',
    description: 'We believe zero design layouts should ever be flat templates. Every cabinet depth, closet height, drawer configuration, spotlight alignment, and wallpaper selection is built around your individual routine.',
    icon: 'Compass'
  },
  {
    title: 'Customer Satisfaction',
    description: 'Over 450+ houses successfully designed and delivered across Hyderabad with a stellar 4.9/5 client review rating. We stay by your side even post-delivery with a comprehensive 10-year service maintenance warranty.',
    icon: 'HeartHandshake'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    description: 'Schedule a free meeting with our design principal. We analyze your carpet area layout, listen to your visual board preferences, and prepare initial budget models.'
  },
  {
    step: '02',
    title: 'Design Planning',
    description: 'Our team drafts exhaustive 2D furniture layouts and interactive, high-fidelity 3D spatial renders. We explore material texture samples together until you are 100% satisfied.'
  },
  {
    step: '03',
    title: 'Execution',
    description: 'Our local specialized carpentry, electrical, plumbing, and painting teams execute structural transformations with daily photo updates and rigorous quality control checks.'
  },
  {
    step: '04',
    title: 'Project Delivery',
    description: 'We conduct full systematic tests, professional deep sanitization, pristine detail polishing, and perform the grand reveal of your bespoke, turn-key luxury dream home!'
  }
];

export const FAQS = [
  {
    question: 'How much time does it take to complete the complete home interior work?',
    answer: 'For standard 2BHK/3BHK residential projects in Hyderabad, the timeline is generally between 35 to 45 business days from layout design sign-off to handover.'
  },
  {
    question: 'What materials do you use for modular kitchen cabinets?',
    answer: 'We exclusively use Boiling Water Proof (BWP) Marine Grade Plywood or top-tier high-density water-resistant HDHMR boards paired with luxury finishes like scratch-resistant acrylic, sleek laminates, or premium PU paints.'
  },
  {
    question: 'Do you offer warranty on your interior services and materials?',
    answer: 'Yes! We stand behind our exceptional quality with a comprehensive 10-year warranty on modular plywood components, structural hinges, and custom factory cabinetry.'
  },
  {
    question: 'Can we visit your completed projects, ongoing sites, or factory in Hyderabad?',
    answer: 'Absolutely! We frequently schedule site walks for active consultations. We can arrange visits to our ongoing luxury apartment installations or our modular fabrication facility.'
  }
];
