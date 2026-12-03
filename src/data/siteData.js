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
    image: "/products/printers/t8-pro-plus-320-li-m.webp",
  },
  {
    badge: "Large Format Printers",
    title: "High-Speed Commercial Solvent Printers",
    subtitle:
      "3.2m to 5.0m industrial printers engineered for flex, vinyl, backlit film, canvas, and high-volume signage.",
    ctaText: "View Printers",
    ctaHref: "/products?category=Large+Format+Printers",
    image: "/products/printers/s12-ult-530.webp",
  },
  {
    badge: "Tekbond Sealants & Adhesives",
    title: "Saint-Gobain Tekbond Industrial Range",
    subtitle:
      "Silicone sealants, PU25/PU40 polyurethane sealants, expanding PU foam, hot melt adhesives, and spray paints.",
    ctaText: "Request a Quote",
    ctaHref: "#contact",
    image: "/products/gallery/img_3084.webp",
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
    image: "/products/inks/ink1.webp",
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
    image: "/products/bags/laptopbag.webp",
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
      "SPT 3300 mm large-format solvent printer with 8 print heads (KM512i-30PL / KM1024i-13PL / KM1024i-30PL), negative pressure ink system, BYHX board, touch screen & bracket, and segmented intelligent infrared heating system.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Wide-Format Roll-to-Roll Solvent Printer (3300mm class)"],
          ["Head Model", "KM512i-30PL / KM1024i-13PL / KM1024i-30PL"],
          ["Printhead Quantity", "8 Printheads"],
          ["Print Width", "3300 mm (3.3 meters)"],
          ["Peak Output", "Up to 600 m²/h (KM-HS1000) / 280 m²/h (KM512i-30PL)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM-HS1000 (1 Pass)", "360 × 360 dpi — Up to 600 m²/h | 480 × 360 dpi — Up to 480 m²/h"],
          ["KM-HS1000 (2 Pass)", "360 × 720 dpi — Up to 280 m²/h | 480 × 720 dpi — Up to 240 m²/h"],
          ["KM512i-30PL (2 Pass)", "360 × 360 dpi — Up to 280 m²/h | 480 × 360 dpi — Up to 240 m²/h"],
          ["KM512i-30PL (3 Pass)", "360 × 540 dpi — Up to 180 m²/h | 480 × 540 dpi — Up to 140 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "13PL / 30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Infrared-heater fan with segmented intelligent infrared heating"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Machine Max Power", "14,895W (Printing: 1,150W, Front & Rear Heater: 3,750W, IR Heater: 10,000W)"],
          ["Mechanical Build", "Touch screen & bracket & Segmented intelligent infrared heating system"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "4950 × 940 × 1600 mm (L×W×H)"],
          ["Package Size", "5600 × 760 × 1260 mm (L×W×H)"],
          ["Net Weight", "1200 kg"],
          ["Gross Weight", "1300 kg"],
        ],
      },
    ],
  },
  {
    id: "t8-pro-512i",
    category: "Large Format Printers",
    name: "T8 PRO 512i Printer",
    price: "₹ 11,50,000/Piece",
    image: "/products/printers/t8-pro-320512i.webp",
    description:
      "SPT 3300 mm large-format solvent printer with 8 KM512i-30PL print heads, up to 280 m²/h print speed, negative pressure ink system, BYHX board, infrared-heater fan drying, and touch screen control.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Wide-Format Roll-to-Roll Solvent Printer (3300mm class)"],
          ["Head Model", "KM512i-30PL"],
          ["Printhead Quantity", "8 Printheads"],
          ["Print Width", "3300 mm (3.3 meters)"],
          ["Peak Output", "Up to 280 m²/h (2pass 360×360dpi)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM512i-30PL (2 Pass)", "360 × 360 dpi — Up to 280 m²/h | 480 × 360 dpi — Up to 280 m²/h"],
          ["KM512i-30PL (3 Pass)", "360 × 540 dpi — Up to 180 m²/h | 480 × 540 dpi — Up to 140 m²/h"],
          ["KM512i-30PL (4 Pass)", "480 × 720 dpi — Up to 110 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Infrared-heater fan"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Machine Max Power", "9,095W (Printing: 1,145W, Front & Rear Heater: 3,750W, IR Heater: 4,200W)"],
          ["Configuration", "Touch screen"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "4750 × 940 × 1400 mm (L×W×H)"],
          ["Package Size", "5400 × 750 × 1130 mm (L×W×H)"],
          ["Net Weight", "1035 kg"],
          ["Gross Weight", "1135 kg"],
        ],
      },
    ],
  },
  {
    id: "s8-pro-530",
    category: "Large Format Printers",
    name: "S8 PRO 530 Printer",
    price: "₹ 28,00,000/Piece",
    image: "/products/printers/s8-pro-530m.webp",
    description:
      "SPT 5296 mm (5.3m) heavy-duty commercial solvent printer with 8 print heads, negative pressure ink system, BYHX board, 6300mm unbroken whole THK linear guide rail, and segmented intelligent infrared heating.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Wide-Format Roll-to-Roll Solvent Printer (5300mm class)"],
          ["Head Model", "KM512i-30PL / KM1024i-13PL / KM1024i-30PL"],
          ["Printhead Quantity", "8 Printheads"],
          ["Print Width", "5296 mm (5.3 meters)"],
          ["Peak Output", "Up to 600 m²/h (KM-HS1000) / 280 m²/h (KM512i-30PL)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM-HS1000 (1 Pass)", "360 × 360 dpi — Up to 600 m²/h | 480 × 360 dpi — Up to 480 m²/h"],
          ["KM-HS1000 (2 Pass)", "360 × 720 dpi — Up to 280 m²/h | 480 × 720 dpi — Up to 240 m²/h"],
          ["KM512i-30PL (2 Pass)", "360 × 360 dpi — Up to 280 m²/h | 480 × 360 dpi — Up to 240 m²/h"],
          ["KM512i-30PL (3 Pass)", "360 × 540 dpi — Up to 180 m²/h | 480 × 540 dpi — Up to 140 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "13PL / 30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Infrared-heater fan with segmented intelligent infrared heating"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Machine Max Power", "19,200W (Printing: 1,700W, Front & Rear Heater: 5,500W, IR Heater: 12,000W)"],
          ["Configuration", "Touch screen & bracket, Segmented intelligent IR heating, 1 pc 6300mm THK linear guide rail"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "7530 × 1050 × 1835 mm (L×W×H)"],
          ["Package Size", "7850 × 1200 × 2100 mm (L×W×H)"],
          ["Net Weight", "2200 kg"],
          ["Gross Weight", "2900 kg"],
        ],
      },
    ],
  },
  {
    id: "t4-512i",
    category: "Large Format Printers",
    name: "T4 512i Printer",
    price: "₹ 10,50,000/Piece",
    image: "/products/printers/t4-512i.webp",
    description:
      "SPT 3300 mm solvent printer equipped with 4 KM512i-30PL print heads, negative pressure ink system for continuous printing without nozzle missing, double row fan drying, and BYHX board.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Wide-Format Roll-to-Roll Solvent Printer (3300mm class)"],
          ["Head Model", "KM512i-30PL"],
          ["Printhead Quantity", "4 Printheads"],
          ["Print Width", "3300 mm (3.3 meters)"],
          ["Peak Output", "Up to 140 m²/h (2pass 360×360dpi)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM512i-30PL (2 Pass)", "360 × 360 dpi — Up to 140 m²/h | 480 × 360 dpi — Up to 120 m²/h"],
          ["KM512i-30PL (3 Pass)", "360 × 540 dpi — Up to 90 m²/h | 480 × 540 dpi — Up to 70 m²/h"],
          ["KM512i-30PL (4 Pass)", "480 × 720 dpi — Up to 55 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Double row fan"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Printing System Power", "4,000W"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "4450 × 940 × 1300 mm (L×W×H)"],
          ["Package Size", "5050 × 750 × 1130 mm (L×W×H)"],
          ["Net Weight", "800 kg"],
          ["Gross Weight", "900 kg"],
        ],
      },
    ],
  },
  {
    id: "t8-pro-1024i",
    category: "Large Format Printers",
    name: "T8 PRO 1024i Printer",
    price: "₹ 14,50,000/Piece",
    image: "/products/printers/t8-pro-3201024i.webp",
    description:
      "SPT 3300 mm high-speed solvent printer with 8 KM1024i (13PL/30PL) print heads, negative pressure ink system, BYHX board, touch screen, and segmented intelligent infrared heating system.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Wide-Format Roll-to-Roll Solvent Printer (3300mm class)"],
          ["Head Model", "KM1024i-13PL / KM1024i-30PL"],
          ["Printhead Quantity", "8 Printheads"],
          ["Print Width", "3300 mm (3.3 meters)"],
          ["Peak Output", "Up to 600 m²/h (KM-HS1000 1pass)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM-HS1000 (1 Pass)", "360 × 360 dpi — Up to 600 m²/h | 480 × 360 dpi — Up to 480 m²/h"],
          ["KM-HS1000 (2 Pass)", "360 × 720 dpi — Up to 280 m²/h | 480 × 720 dpi — Up to 240 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "13PL / 30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Infrared-heater fan with segmented intelligent infrared heating"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Machine Max Power", "13,295W (Printing: 1,150W, Front & Rear Heater: 3,750W, IR Heater: 8,400W)"],
          ["Configuration", "Touch screen & Segmented intelligent infrared heating system"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "4750 × 940 × 1400 mm (L×W×H)"],
          ["Package Size", "5400 × 750 × 1130 mm (L×W×H)"],
          ["Net Weight", "1100 kg"],
          ["Gross Weight", "1200 kg"],
        ],
      },
    ],
  },
  {
    id: "s12-ult-530",
    category: "Large Format Printers",
    name: "S12 ULT 530 Printer",
    price: "₹ 35,00,000/Piece",
    image: "/products/printers/s12-ult-530.webp",
    description:
      "SPT 5296 mm (5.3m) ultra-high-speed industrial solvent printer with 12 KM1024i print heads, maglev drive, 2 pcs 7000mm unbroken whole THK linear guide rails, negative pressure ink system, and BYHX board.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Ultra-High-Speed Wide-Format Solvent Printer (5300mm class)"],
          ["Head Model", "KM1024i-13PL / KM1024i-30PL"],
          ["Printhead Quantity", "12 Printheads"],
          ["Print Width", "5296 mm (5.3 meters)"],
          ["Peak Output", "Up to 900 m²/h (KM-HS1000 1pass)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM-HS1000 (1 Pass)", "360 × 360 dpi — Up to 900 m²/h | 480 × 360 dpi — Up to 720 m²/h"],
          ["KM-HS1000 (2 Pass)", "360 × 720 dpi — Up to 420 m²/h | 480 × 720 dpi — Up to 360 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "13PL / 30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Infrared-heater fan with segmented intelligent infrared heating"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Machine Max Power", "25,200W (Printing: 1,700W, Front & Rear Heater: 5,500W, IR Heater: 18,000W)"],
          ["Configuration", "Touch screen & bracket, maglev, Segmented intelligent IR heating, 2 pcs 7000mm THK linear guide rail"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "7530 × 1050 × 1835 mm (L×W×H)"],
          ["Package Size", "7850 × 1200 × 2100 mm (L×W×H)"],
          ["Net Weight", "2700 kg"],
          ["Gross Weight", "3000 kg"],
        ],
      },
    ],
  },
  {
    id: "t8-512i",
    category: "Large Format Printers",
    name: "T8 512i Printer",
    price: "₹ 10,50,000/Piece",
    image: "/products/printers/t8-320.webp",
    description:
      "SPT 3300 mm solvent printer with 8 KM512i-30PL print heads, up to 280 m²/h print speed, negative pressure ink system, BYHX board, and infrared-heater fan drying.",
    specGroups: [
      {
        title: "Overview & Core Configuration",
        rows: [
          ["Machine Type", "Wide-Format Roll-to-Roll Solvent Printer (3300mm class)"],
          ["Head Model", "KM512i-30PL"],
          ["Printhead Quantity", "8 Printheads"],
          ["Print Width", "3300 mm (3.3 meters)"],
          ["Peak Output", "Up to 280 m²/h (2pass 360×360dpi)"],
          ["Ink System", "Negative pressure ink system"],
          ["Control Board", "BYHX"],
        ],
      },
      {
        title: "Print Speed & Pass Modes",
        rows: [
          ["KM512i-30PL (2 Pass)", "360 × 360 dpi — Up to 280 m²/h | 480 × 360 dpi — Up to 280 m²/h"],
          ["KM512i-30PL (3 Pass)", "360 × 540 dpi — Up to 180 m²/h | 480 × 540 dpi — Up to 140 m²/h"],
          ["KM512i-30PL (4 Pass)", "480 × 720 dpi — Up to 110 m²/h"],
        ],
      },
      {
        title: "Technical Specifications",
        rows: [
          ["Drop Volume", "30PL"],
          ["RIP Software", "Ultra Print / Main Top / Photo Print"],
          ["Drying System", "Infrared-heater fan"],
          ["Electricity Requirement", "220V / 60A / 50Hz"],
          ["Machine Max Power", "9,095W (Printing: 1,145W, Front & Rear Heater: 3,750W, IR Heater: 4,200W)"],
        ],
      },
      {
        title: "Dimensions & Weight",
        rows: [
          ["Machine Body Size", "4450 × 940 × 1300 mm (L×W×H)"],
          ["Package Size", "5050 × 750 × 1130 mm (L×W×H)"],
          ["Net Weight", "875 kg"],
          ["Gross Weight", "975 kg"],
        ],
      },
    ],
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
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Interior Application"],
          ["Colors", "White, Black"],
          ["Pack Size", "280ml Cartridge"],
          ["MRP", "₹ 250"],
          ["Box Qty.", "25 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Crack Filling, Paintable Finish, Frame Finishing"],
          ["Applications", "Crack filling in walls, doors & windows; joints between skirting boards & floor"],
        ],
      },
    ],
  },
  {
    id: "tekbond-acetic-white",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Acetic White Silicone Sealant",
    price: "₹ 100/Piece",
    image: "/products/gallery/img_3090.webp",
    description:
      "Saint-Gobain general-purpose (GP) white acetic silicone sealant in a 260 ml cartridge offering an anti-fungal bond across multiple surfaces.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Interior Application"],
          ["Colors", "Transparent, White, Black"],
          ["Pack Size", "260ml Cartridge"],
          ["MRP", "₹ 350"],
          ["Box Qty.", "25 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Wet Area Sealing, Economical, Resist Mold Growth"],
          ["Applications", "Kitchen corners, storage compartments, modular counter, bathtub, shower cubicle, wash basin, exhaust windows, doors & tiles"],
        ],
      },
    ],
  },
  {
    id: "tekbond-weatherproof-neutral",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Weatherproof Neutral Silicone Sealant",
    price: "₹ 224/Piece",
    image: "/products/gallery/img_3094.webp",
    description:
      "Saint-Gobain 280 ml black high-performance neutral weatherproof silicone sealant for interior and exterior construction joints and weather sealing.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Exterior and Interior Application"],
          ["Colors", "Transparent, White, Black, Light Grey, Dark Grey, Light Brown, Dark Brown"],
          ["Pack Size", "280ml Cartridge / 590ml Sausage"],
          ["MRP", "280ml: ₹450–₹500 | 590ml Sausage: ₹800"],
          ["Box Qty.", "25 Pcs (Cartridge) / 12 Pcs (Sausage)"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Leak Protection, Durable Joints, Weather Shield"],
          ["Applications", "Weatherproofing facade joints & cladding, sealing expansion & construction joints, window/door frames, aluminium, uPVC & glass panels"],
        ],
      },
    ],
  },
  {
    id: "tekbond-pu-foam",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Polyurethane Expanding Foam Sealant",
    price: "₹ 311/Piece",
    image: "/products/gallery/img_3088.webp",
    images: ["/products/gallery/img_3088.webp", "/products/adhesives/pu-foam.webp"],
    description:
      "Saint-Gobain 750 ml dual-valve general-purpose polyurethane expanding foam for sealing gaps in door frames, wall joints, and pipe penetrations on brick, metal, and concrete.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Interior Application"],
          ["Colors", "Beige, Pink (Fire Grade)"],
          ["Grades", "General Purpose, High Performance, High Yield & Fire Retardant"],
          ["Pack Size", "750ml Can"],
          ["MRP", "₹850 (GP) | ₹950 (HP) | ₹1200 (HY) | ₹1450 (Fire Grade)"],
          ["Box Qty.", "12 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Gap Filling, Thermal Insulation, Sound Insulation"],
          ["Applications", "Wood, glass, metal, concrete, stone, ACP, ducts & vents, insulation of wall panels, corrugated sheets, roof tiles, door & window frames"],
        ],
      },
    ],
  },
  {
    id: "tekbond-window-door",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Acrylic Window Door Sealant",
    price: "₹ 108/Piece",
    image: "/products/gallery/img_3086.webp",
    description:
      "280 ml white acrylic sealant providing a weather-proof finish for sealing window and door frames, siding, and trim indoors and outdoors.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Exterior and Interior Application"],
          ["Color", "White"],
          ["Pack Size", "280ml Cartridge"],
          ["MRP", "₹ 400"],
          ["Box Qty.", "25 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Leak Protection, Aesthetic Finish, Dust Barrier"],
          ["Applications", "Door & window, ceiling & wall joints, ducts & vents, siding & trims"],
        ],
      },
    ],
  },
  {
    id: "tekbond-fixmirror",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Transparent Fixmirror Adhesive",
    price: "₹ 354/Piece",
    image: "/products/gallery/img_3082.webp",
    description:
      "280 ml solvent-free, moisture-cure silicone paste adhesive formulated for mounting mirrors onto concrete, walls, and plastic.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Interior Application"],
          ["Color", "Transparent"],
          ["Pack Size", "280ml Cartridge"],
          ["MRP", "₹ 750"],
          ["Box Qty.", "25 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Mirror Safe, Strong Hold, Clean Fixing"],
          ["Applications", "Fixing mirrors on walls & panels without damaging mirror backing; bathrooms & lacquered glass bonding"],
        ],
      },
    ],
  },
  {
    id: "tekbond-nailfix",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Nailfix Construction Adhesive",
    price: "₹ 202/Piece",
    image: "/products/gallery/img_3083.webp",
    description:
      "280 ml high-strength SBR paste adhesive designed to replace nails and bolts on stone, aluminum, wood, masonry, tiles, steel, glass, and concrete.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Interior Application (Not recommended for mirror pasting)"],
          ["Color", "Beige"],
          ["Pack Size", "280ml Cartridge"],
          ["MRP", "₹ 400"],
          ["Box Qty.", "12 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Strong Hold, Clean Fixing"],
          ["Applications", "Metal frames, ACP panels, baseboards, plywood, brick, stone, granite, tile, decorations, DIY & repair work"],
        ],
      },
    ],
  },
  {
    id: "tekbond-neutral-white",
    category: "Silicone Sealants Adhesives",
    name: "Tek Bond Neutral Cure White Silicone Sealant",
    price: "₹ 180/Piece",
    image: "/products/gallery/img_3085.webp",
    description:
      "Saint-Gobain 280 ml white neutral-cure silicone sealant for bathrooms, kitchens, glazing, automotive, HVAC ducting, and general weather sealing.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Interior Application"],
          ["Colors", "Transparent, White, Black"],
          ["Pack Size", "270ml Cartridge"],
          ["MRP", "₹ 400"],
          ["Box Qty.", "25 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Aesthetic Finish, Metal Safe, Waterproof Sealing"],
          ["Applications", "Tiles, ceramics, glazed bricks, sealing gaps in bathrooms, kitchens & windows, stainless steel, aluminium, painted woods"],
        ],
      },
    ],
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
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Construction Application"],
          ["Colors", "White, Grey, Black"],
          ["Pack Size", "600ml Sausage"],
          ["MRP", "₹ 800"],
          ["Box Qty.", "12 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Flexible Sealing, Water Protection, Durable Joints"],
          ["Applications", "Concrete, stone, wood, metal, glass, ACP panel, facade joints, expansion joints"],
        ],
      },
    ],
  },
  {
    id: "tekbond-pu40",
    category: "Polyurethane Sealant",
    name: "Tek Bond PU40 Polyurethane Sealant",
    price: "₹ 402/Piece",
    image: "/products/gallery/img_3095.webp",
    description:
      "Saint-Gobain 600 ml high-strength polyurethane adhesive and sealant for bonding ceramic, porcelain, wood, metal, concrete, glass, and marble.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Industrial and Automotive Application"],
          ["Colors", "White, Black"],
          ["Pack Size", "600ml Sausage"],
          ["MRP", "₹ 800"],
          ["Box Qty.", "12 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Strong Bonding, Vibration Resistance, Flexible Seal"],
          ["Applications", "Wood, metal, glass, windshield pasting, air conditioning, refrigerating chambers, automotive bodyworks, seam sealant, bodywork & trunks"],
        ],
      },
    ],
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
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Range", "General Purpose, Special Colour, Metallic, High Temperature"],
          ["Pack Size", "400ml"],
          ["MRP", "₹ 350 (General Purpose) | ₹ 425 (Special / Metallic / High Temp)"],
          ["Box Qty.", "12 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Smooth Coating, Fresh Finish, Quick Drying, Heat Resistance (High Temp)"],
          ["Applications", "Multi-surface metal, wood, furniture, automotive, and decorative finishing"],
        ],
      },
    ],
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
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Residential and Commercial Application"],
          ["Color", "Transparent"],
          ["Pack Size", "100ml / 450ml"],
          ["MRP", "₹ 185 (100ml) | ₹ 550 (450ml)"],
          ["Box Qty.", "48 Pcs (100ml) | 12 Pcs (450ml)"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Rust Release, Lubricates Rusted Parts, Easy Maintenance"],
          ["Applications", "Ferrous metal surfaces, nuts & hinges, industrial applications"],
        ],
      },
    ],
  },
  {
    id: "tekbond-ms-hybrid",
    category: "Adhesive Sealant",
    name: "Tek Bond MS Hybrid Adhesive Sealant",
    price: "₹ 360/Piece",
    image: "/products/gallery/img_3084.webp",
    description:
      "Saint-Gobain MS polymer hybrid sealant for high-strength interior, exterior, and automotive bonding across metal, concrete, masonry, glass, stone, and mirrors.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Application Type", "Bonding and Sealing Application"],
          ["Colors", "White, Black"],
          ["Pack Size", "280ml Cartridge / 600ml Sausage"],
          ["MRP", "₹ 750 (Cartridge) | ₹ 950 (Sausage)"],
          ["Box Qty.", "12 Pcs"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Multi-Surface Bonding, Strong Hold, Flexible Bond"],
          ["Applications", "Interior & exterior building bonding, bus/truck/trailer skin bonding, composites, metals, wood, FRP, glass, concrete, masonry & brick stone"],
        ],
      },
    ],
  },
  {
    id: "tekbond-foam-tape",
    category: "Double Sided Tape",
    name: "Tek Bond Double Sided Foam Tape",
    price: "₹ 100/Roll",
    image: "/products/gallery/img_3096.webp",
    description:
      "12 mm (0.5 inch) x 10 m PE double-sided foam mounting tape offering strong adhesion for construction and industrial assembly.",
    specGroups: [
      {
        title: "Overview & Packaging",
        rows: [
          ["Colors", "Transparent, Grey (Acrylic Foam Tape)"],
          ["Pack Sizes", "12mm×1.1mm×7.5m, 18mm×1mm×10m, 8mm×2mm×5m, 12mm×1mm×10m, 10mm×2mm×5m, 8mm×1mm×10m, 12mm×2mm×5m"],
        ],
      },
      {
        title: "Key Features & Applications",
        rows: [
          ["Key Features", "Quick Bonding, Clean Finish"],
          ["Applications", "Wood, metal & glass surfaces; bonding emblem, name plate, plastic panels to metal frame, ACP"],
        ],
      },
    ],
  },

  // Printing Ink & New Items
  {
    id: "solvent-ink",
    category: "Printing Ink",
    name: "Solvent Ink",
    price: "₹ 650/Litre",
    image: "/products/inks/ink1.webp",
    images: ["/products/inks/ink1.webp", "/products/inks/ink2.webp"],
    description:
      "CMYK solvent ink compatible with Konica 512i 30 PL print heads for printing on canvas, backlit film, one-way vision, flex, and vinyl.",
  },
  {
    id: "flex-solvent-ink",
    category: "Printing Ink",
    name: "Flex Solvent Ink",
    price: "₹ 650/Litre",
    image: "/products/inks/ink1.webp",
    images: ["/products/inks/ink1.webp", "/products/inks/ink2.webp"],
    description:
      "High-density flex solvent ink formulated for outdoor banners and large-format signage.",
  },

  // Bags & Laptop Bag
  {
    id: "college-bag",
    category: "Bags",
    name: "College Bag",
    price: "₹ 350/Piece",
    image: "/products/bags/collegebag.webp",
    images: ["/products/bags/collegebag.webp", "/products/bags/collegebag1.webp"],
    description:
      "Customizable durable backpack with dedicated laptop compartment and organized storage for books, stationery, and daily student essentials.",
  },
  {
    id: "traveller-bags",
    category: "Bags",
    name: "Traveller Bags",
    price: "₹ 350/Piece",
    image: "/products/bags/travellerbag.webp",
    description:
      "35 L water-resistant men's travel backpack with spacious, organized compartments for clothing and essentials on short trips or business travel.",
  },
  {
    id: "gym-bag",
    category: "Bags",
    name: "Gym Bag",
    price: "₹ 250/Piece",
    image: "/products/bags/gymbag.webp",
    images: ["/products/bags/gymbag.webp", "/products/bags/gymbag1.webp"],
    description:
      "Unisex barrel-style gym bag made from durable materials to hold workout clothes, shoes, towels, and water bottles.",
  },
  {
    id: "luggage-bags",
    category: "Bags",
    name: "Luggage Bags",
    price: "₹ 350/Piece",
    image: "/products/bags/gymbag1.webp",
    description:
      "Soft-body trolley luggage bag offering secure, organized storage for business trips, vacations, and long-distance travel.",
  },
  {
    id: "kids-school-bag",
    category: "Bags",
    name: "Kids School Bag",
    price: "₹ 300/Piece",
    image: "/products/bags/schoolbagboy.webp",
    images: ["/products/bags/schoolbagboy.webp", "/products/bags/schoolbaggirl.webp"],
    description:
      "Water-resistant school bag with 3 to 5 pockets, water bottle holder, multiple color options, and custom logo/name printing or embroidery.",
  },
  {
    id: "laptop-backpack",
    category: "Bags",
    name: "Laptop Backpack",
    price: "₹ 350/Piece",
    image: "/products/bags/laptopbag.webp",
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
