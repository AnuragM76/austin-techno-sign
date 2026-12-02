// Central configuration for SPT Printers and Adhesives

export const siteConfig = {
  companyName: "SPT Printers and Adhesives",
  logoText: "SPT PRINTERS & ADHESIVES",
  tagline: "",
  founded: "2006",
  gst: "27AMJPB4211F1ZL",
  heroHeadline: "Industrial Large-Format Printers & Tekbond Adhesives",
  heroSubheadline:
    "Serving signage, construction, and manufacturing businesses since 2006 with high-speed solvent printers, Saint-Gobain Tekbond sealants, and industrial adhesives.",
  aboutShort:
    "Established in 2006 in Pune, SPT Printers and Adhesives is a trusted supplier of commercial large-format solvent printers, Saint-Gobain Tekbond sealants and adhesives, printing inks, and custom bags.",
  address:
    "Siddhivinayak Angan Society, Near Navale Bridge, Mumbai Pune Bypass Road, Narhe Gaon, Katraj, Pune, Maharashtra 411041",
  phone: "+91 9172649589",
  email: "sptprintersandadhesives@gmail.com",
  whatsappNumber: "919172649589",
};

export const heroSlides = [
  {
    badge: "Since 2006 • Pune",
    title: siteConfig.heroHeadline,
    subtitle: siteConfig.heroSubheadline,
    ctaText: "Explore Products",
    ctaHref: "/products",
  },
  {
    badge: "Large Format Printers",
    title: "High-Speed Commercial Solvent Printers",
    subtitle:
      "3.2m to 5.0m industrial printers engineered for flex, vinyl, backlit film, canvas, and high-volume signage.",
    ctaText: "View Printers",
    ctaHref: "/products?category=Large+Format+Printers",
  },
  {
    badge: "Tekbond Sealants & Adhesives",
    title: "Saint-Gobain Tekbond Industrial Range",
    subtitle:
      "Silicone sealants, PU25/PU40 polyurethane sealants, expanding PU foam, hot melt adhesives, and spray paints.",
    ctaText: "Request a Quote",
    ctaHref: "#contact",
  },
];

// High-level categories displayed on the Home page
export const homeCategories = [
  {
    id: "large-format-printers",
    title: "Large Format Printers",
    categoryKey: "Large Format Printers",
    image: "/products/printers/t8-pro-plus-320-li-m.webp",
    description:
      "Commercial 2.1m to 5.0m solvent printers (T8, T4, S8, S12 series) for flex, vinyl, canvas, and outdoor signage.",
    count: "7 Models",
  },
  {
    id: "silicone-sealants",
    title: "Silicone Sealants & Adhesives",
    categoryKey: "Silicone Sealants Adhesives",
    image: "/products/adhesives/pu-foam.webp",
    description:
      "Saint-Gobain Tekbond acetic, neutral-cure, weatherproof, acrylic, mirror-fix, and PU expanding foam sealants.",
    count: "8 Products",
  },
  {
    id: "polyurethane-sealants",
    title: "Polyurethane Sealants",
    categoryKey: "Polyurethane Sealant",
    image: "/products/adhesives/pu-foam.webp",
    description:
      "High-strength PU25 and PU40 sausage-pack polyurethane adhesives for construction, stone, metal, and glass.",
    count: "2 Products",
  },
  {
    id: "inks-and-consumables",
    title: "Printing Inks & Consumables",
    categoryKey: "Printing Ink",
    image: "/products/printers/hp-pro-320.webp",
    description:
      "CMYK solvent inks compatible with Konica 512i 30PL print heads for flex, vinyl, backlit, and canvas.",
    count: "2 Products",
  },
  {
    id: "industrial-sprays-tapes",
    title: "Sprays, Hot Melt & Tapes",
    categoryKey: "Spray Paint",
    image: "/products/adhesives/pu-foam.webp",
    description:
      "Tekbond Super Color spray paint, 6-in-1 rust penetrant, EVA hot melt granules, MS hybrid sealant, and foam tapes.",
    count: "5 Products",
  },
  {
    id: "custom-bags",
    title: "Bags & Laptop Backpacks",
    categoryKey: "Bags",
    image: null,
    description:
      "Customizable college bags, laptop backpacks, travel bags, gym bags, luggage bags, and school bags.",
    count: "6 Products",
  },
];

// Full catalog displayed on /products
export const catalogProducts = [
  // Large Format Printers
  {
    id: "t8-pro-plus",
    category: "Large Format Printers",
    name: "T8 PRO PLUS Printer",
    price: "₹ 12,50,000/Piece",
    image: "/products/printers/t8-pro-plus-320-li-m.webp",
    description:
      "SPT 3200 mm (10.5 ft) solvent printer with 8 print heads, 260 m²/hr speed, 480x720 dpi resolution, 30 pl droplet volume, and 1-year warranty for flex, vinyl, canvas, and mesh.",
    specs: {
      "Print Width": "3200 mm (10.5 ft)",
      "Printheads": "8 Print Heads",
      "Print Speed": "Up to 260 m²/hr",
      "Resolution": "480 x 720 dpi",
      "Drop Volume": "30 PL",
      "Ink Type": "Solvent (CMYK)",
      "Warranty": "1 Year",
    },
  },
  {
    id: "t8-pro-512i",
    category: "Large Format Printers",
    name: "T8 PRO 512i Printer",
    price: "₹ 11,50,000/Piece",
    image: "/products/printers/t8-pro-320512i.webp",
    description:
      "SPT 3300 mm solvent large-format printer with 8 print heads, 260 m²/hr speed, 480x720 dpi resolution, 30 pl droplet volume, and 1-year warranty for banners and signage.",
    specs: {
      "Print Width": "3300 mm",
      "Printheads": "8 x KM512i",
      "Print Speed": "Up to 260 m²/hr",
      "Resolution": "480 x 720 dpi",
      "Drop Volume": "30 PL",
      "Ink Type": "Solvent (CMYK)",
      "Warranty": "1 Year",
    },
  },
  {
    id: "s8-pro-530",
    category: "Large Format Printers",
    name: "S8 PRO 530 Printer",
    price: "₹ 28,00,000/Piece",
    image: "/products/printers/s8-pro-530m.webp",
    description:
      "SPT 5000 mm (16.4 ft) commercial solvent printer with 8 print heads and 280 m²/hr speed for backlit film, vinyl, and one-way vision media.",
    specs: {
      "Print Width": "5000 mm (16.4 ft)",
      "Printheads": "8 Print Heads",
      "Print Speed": "Up to 280 m²/hr",
      "Media": "Backlit Film, Vinyl, One-Way Vision, Flex",
      "Ink Type": "Solvent (CMYK)",
    },
  },
  {
    id: "t4-512i",
    category: "Large Format Printers",
    name: "T4 512i Printer",
    price: "₹ 10,50,000/Piece",
    image: "/products/printers/t4-512i.webp",
    description:
      "HP 2100 mm (6.9 ft) CMYK solvent printer with 4 KM512i-30PL print heads and 5-10 m²/hr speed suitable for acrylic, banners, and promotional graphics.",
    specs: {
      "Print Width": "2100 mm (6.9 ft)",
      "Printheads": "4 x KM512i-30PL",
      "Print Speed": "5 - 10 m²/hr",
      "Ink Type": "Solvent (CMYK)",
    },
  },
  {
    id: "t8-pro-1024i",
    category: "Large Format Printers",
    name: "T8 PRO 1024i Printer",
    price: "₹ 14,50,000/Piece",
    image: "/products/printers/t8-pro-3201024i.webp",
    description:
      "SPT 3200 mm (10.5 ft) solvent printer with 8 print heads, 240 m²/hr speed, and 480x720 dpi resolution for flex banner, fabric, vinyl, canvas, and wallpaper.",
    specs: {
      "Print Width": "3200 mm (10.5 ft)",
      "Printheads": "8 x KM1024i",
      "Print Speed": "Up to 240 m²/hr",
      "Resolution": "480 x 720 dpi",
      "Ink Type": "Solvent (CMYK)",
    },
  },
  {
    id: "s12-ult-530",
    category: "Large Format Printers",
    name: "S12 ULT 530 Printer",
    price: "₹ 35,00,000/Piece",
    image: "/products/printers/s12-ult-530.webp",
    description:
      "SPT 5000 mm (16.4 ft) high-resolution solvent printer with 12 print heads, 1440x1440 dpi max resolution, 260 m²/hr speed, and 1-year warranty.",
    specs: {
      "Print Width": "5000 mm (16.4 ft)",
      "Printheads": "12 Print Heads",
      "Print Speed": "Up to 260 m²/hr",
      "Max Resolution": "1440 x 1440 dpi",
      "Ink Type": "Solvent (CMYK)",
      "Warranty": "1 Year",
    },
  },
  {
    id: "t8-512i",
    category: "Large Format Printers",
    name: "T8 512i Printer",
    price: "₹ 10,50,000/Piece",
    image: "/products/printers/t8-320.webp",
    description:
      "SPT 3200 mm (10.5 ft) solvent printer with 8 print heads, 260 m²/hr speed, 480x720 dpi resolution, 30 pl droplet volume, and 1-year warranty.",
    specs: {
      "Print Width": "3200 mm (10.5 ft)",
      "Printheads": "8 x KM512i",
      "Print Speed": "Up to 260 m²/hr",
      "Resolution": "480 x 720 dpi",
      "Drop Volume": "30 PL",
      "Warranty": "1 Year",
    },
  },

  // Silicone Sealants Adhesives
  {
    id: "tekbond-black-acrylic",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Black Acrylic Sealant",
    price: "₹ 100/Piece",
    image: "/products/gallery/img_3089.webp",
    description:
      "280 ml black acrylic sealant cartridge with anti-fungus properties for filling cracks and crevices on interior and exterior surfaces.",
  },
  {
    id: "tekbond-acetic-white",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Acetic White Silicone Sealant",
    price: "₹ 100/Piece",
    image: "/products/gallery/img_3090.webp",
    description:
      "Saint-Gobain general-purpose (GP) white acetic silicone sealant in a 260 ml cartridge offering an anti-fungal bond across multiple surfaces.",
  },
  {
    id: "tekbond-weatherproof-neutral",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Weatherproof Neutral Silicone Sealant",
    price: "₹ 224/Piece",
    image: "/products/gallery/img_3094.webp",
    description:
      "Saint-Gobain 280 ml black high-performance neutral weatherproof silicone sealant for interior and exterior construction joints and weather sealing.",
  },
  {
    id: "tekbond-pu-foam",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Polyurethane Expanding Foam Sealant",
    price: "₹ 311/Piece",
    image: "/products/gallery/img_3088.webp",
    description:
      "Saint-Gobain 750 ml dual-valve general-purpose polyurethane expanding foam for sealing gaps in door frames, wall joints, and pipe penetrations on brick, metal, and concrete.",
  },
  {
    id: "tekbond-window-door",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Acrylic Window Door Sealant",
    price: "₹ 108/Piece",
    image: "/products/gallery/img_3086.webp",
    description:
      "280 ml white acrylic sealant providing a weather-proof finish for sealing window and door frames, siding, and trim indoors and outdoors.",
  },
  {
    id: "tekbond-fixmirror",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Transparent Fixmirror Adhesive",
    price: "₹ 354/Piece",
    image: "/products/gallery/img_3082.webp",
    description:
      "280 ml solvent-free, moisture-cure silicone paste adhesive formulated for mounting mirrors onto concrete, walls, and plastic.",
  },
  {
    id: "tekbond-nailfix",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Nailfix Construction Adhesive",
    price: "₹ 202/Piece",
    image: "/products/gallery/img_3083.webp",
    description:
      "280 ml high-strength SBR paste adhesive designed to replace nails and bolts on stone, aluminum, wood, masonry, tiles, steel, glass, and concrete.",
  },
  {
    id: "tekbond-neutral-white",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Neutral Cure White Silicone Sealant",
    price: "₹ 180/Piece",
    image: "/products/gallery/img_3085.webp",
    description:
      "Saint-Gobain 280 ml white neutral-cure silicone sealant for bathrooms, kitchens, glazing, automotive, HVAC ducting, and general weather sealing.",
  },

  // Polyurethane Sealant
  {
    id: "tekbond-pu25",
    category: "Polyurethane Sealant",
    name: "Tek Bond PU25 Polyurethane Sealant",
    price: "₹ 402/Piece",
    image: "/products/gallery/img_3087.webp",
    description:
      "Saint-Gobain 600 ml sausage-pack high-performance polyurethane adhesive and gap filler for construction and industrial sealing.",
  },
  {
    id: "tekbond-pu40",
    category: "Polyurethane Sealant",
    name: "Tek Bond PU40 Polyurethane Sealant",
    price: "₹ 402/Piece",
    image: "/products/gallery/img_3095.webp",
    description:
      "Saint-Gobain 600 ml high-strength polyurethane adhesive and sealant for bonding ceramic, porcelain, wood, metal, concrete, glass, and marble.",
  },

  // Sprays, Hot Melt, Tapes & Hybrid
  {
    id: "tekbond-spray-paint",
    category: "Spray Paint",
    name: "Tek Bond Super Color Spray Paint",
    price: "₹ 150/Piece",
    image: "/products/gallery/img_3091.webp",
    description:
      "Saint-Gobain 350 ml quick-drying acrylic aerosol spray paint available in general and special colors for versatile surface finishing.",
  },
  {
    id: "tekbond-hot-melt",
    category: "Hot Melt Adhesive",
    name: "25 Kg Tek Bond Hot Melt Adhesive",
    price: "₹ 324/Kg",
    image: "/products/gallery/img_3092.webp",
    description:
      "Saint-Gobain EVA-based hot melt adhesive granules in a 25 kg pack for edgebanding PVC and ABS in furniture manufacturing and woodworking.",
  },
  {
    id: "tekbond-6in1-lubricant",
    category: "Lubricant Spray",
    name: "Tek Bond 6in1 Rust Penetrant Lubricant Spray",
    price: "₹ 290/Piece",
    image: "/products/gallery/img_3093.webp",
    description:
      "160 ml mineral-oil multi-purpose aerosol spray that prevents rust, displaces moisture, lubricates moving parts, stops squeaks, and frees seized components.",
  },
  {
    id: "tekbond-ms-hybrid",
    category: "Adhesive Sealant",
    name: "Tek Bond MS Hybrid Adhesive Sealant",
    price: "₹ 360/Piece",
    image: "/products/gallery/img_3084.webp",
    description:
      "Saint-Gobain MS polymer hybrid sealant for high-strength interior, exterior, and automotive bonding across metal, concrete, masonry, glass, stone, and mirrors.",
  },
  {
    id: "tekbond-foam-tape",
    category: "Double Sided Tape",
    name: "Tek Bond Double Sided Foam Tape",
    price: "₹ 97/Roll",
    image: "/products/gallery/img_3096.webp",
    description:
      "12 mm (0.5 inch) x 10 m PE double-sided foam mounting tape offering strong adhesion for construction and industrial assembly.",
  },

  // Printing Ink & New Items
  {
    id: "solvent-ink",
    category: "Printing Ink",
    name: "Solvent Ink",
    price: "₹ 650/Litre",
    image: "/products/printers/hp-pro-320.webp",
    description:
      "CMYK solvent ink compatible with Konica 512i 30 PL print heads for printing on canvas, backlit film, one-way vision, flex, and vinyl.",
  },
  {
    id: "flex-solvent-ink",
    category: "New Items",
    name: "Flex Solvent Ink",
    price: "Request Quote",
    image: "/products/printers/hp-pro-plus-320-mh.webp",
    description:
      "High-density flex solvent ink formulated for outdoor banners and large-format signage.",
  },

  // Bags & Laptop Bag
  {
    id: "college-bag",
    category: "Bags",
    name: "College Bag",
    price: "₹ 350/Piece",
    image: null,
    description:
      "Customizable durable backpack with dedicated laptop compartment and organized storage for books, stationery, and daily student essentials.",
  },
  {
    id: "traveller-bags",
    category: "Bags",
    name: "Traveller Bags",
    price: "₹ 350/Piece",
    image: null,
    description:
      "35 L water-resistant men's travel backpack with spacious, organized compartments for clothing and essentials on short trips or business travel.",
  },
  {
    id: "gym-bag",
    category: "Bags",
    name: "Gym Bag",
    price: "₹ 250/Piece",
    image: null,
    description:
      "Unisex barrel-style gym bag made from durable materials to hold workout clothes, shoes, towels, and water bottles.",
  },
  {
    id: "luggage-bags",
    category: "Bags",
    name: "Luggage Bags",
    price: "₹ 350/Piece",
    image: null,
    description:
      "Soft-body trolley luggage bag offering secure, organized storage for business trips, vacations, and long-distance travel.",
  },
  {
    id: "kids-school-bag",
    category: "Bags",
    name: "Kids School Bag",
    price: "₹ 300/Piece",
    image: null,
    description:
      "Water-resistant school bag with 3 to 5 pockets, water bottle holder, multiple color options, and custom logo/name printing or embroidery.",
  },
  {
    id: "laptop-backpack",
    category: "Laptop Bag",
    name: "Laptop Backpack",
    price: "₹ 350/Piece",
    image: null,
    description:
      "Customizable durable laptop backpack featuring logo printing option and a dedicated padded compartment to protect laptops and daily accessories.",
  },
];

export const statsData = [
  { target: 20, suffix: "+", label: "Years Since 2006" },
  { target: 30, suffix: "+", label: "Product Lines" },
  { target: 500, suffix: "+", label: "Industrial Clients" },
  { target: 100, suffix: "%", label: "Genuine Tekbond & SPT" },
];

export const clientsList = [
  "Signage & Flex Printers",
  "Construction Contractors",
  "Furniture & Woodworking",
  "Glass & Aluminum Fabricators",
  "Automotive Workshops",
  "Corporate & Institutional Buyers",
];

export const timelineMilestones = [
  {
    year: "2006 — Founded",
    text: "SPT Printers and Adhesives established in Pune to serve signage and industrial customers.",
  },
  {
    year: "Tekbond Partnership",
    text: "Expanded into Saint-Gobain Tekbond silicone sealants, PU foams, and industrial adhesives.",
  },
  {
    year: "2026 — Full-Scale Catalog",
    text: "Supplying 3.2m–5.0m SPT large-format printers, solvent inks, adhesives, and custom bags across India.",
  },
];
