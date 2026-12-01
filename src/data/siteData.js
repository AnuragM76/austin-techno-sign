// Central configuration for Austin Techno Sign
// Edit company details, products, stats, clients, and timeline here.

export const siteConfig = {
  companyName: "Austin Techno Sign",
  logoText: "AUSTIN TECHNO SIGN",
  tagline: "[Tagline]",
  heroHeadline: "[Headline]",
  heroSubheadline: "[One sentence on what the company does]",
  aboutShort:
    "[Company description — 2–3 sentences describing Austin Techno Sign's mission, manufacturing expertise, and commitment to industrial customers.]",
  founded: "[Year]",
  address: "[Address]",
  phone: "[Phone]",
  email: "[Email]",
  whatsappNumber: "[PhoneNumberOnly]",
};

export const heroSlides = [
  {
    badge: "Industrial Machinery",
    title: siteConfig.heroHeadline,
    subtitle: siteConfig.heroSubheadline,
    ctaText: "Explore Tekbond Range",
    ctaHref: "#products",
  },
  {
    badge: "Precision Engineering",
    title: "Reliable Industrial Solutions",
    subtitle:
      "Built for high-output manufacturing, consistent quality, and long-term operational uptime.",
    ctaText: "Talk to Our Engineers",
    ctaHref: "#contact",
  },
  {
    badge: "Global Support",
    title: "End-to-End Service & Training",
    subtitle:
      "Comprehensive installation, operator training, and spare parts support for every machine.",
    ctaText: "Our Story",
    ctaHref: "#about",
  },
];

export const productCategories = [
  {
    id: "tekbond-details",
    title: "Tekbond — Full Product Range",
    products: [
      {
        name: "Tekbond Full Product Range",
        imageLabel: "[Tekbond Main Product Image]",
        description:
          "Complete industrial Tekbond machinery lineup engineered for precision and durability.",
        subProducts: [
          "Tekbond Product 1 – [one-line description]",
          "Tekbond Product 2 – [one-line description]",
          "Tekbond Product 3 – [one-line description]",
        ],
        ctaHref: "#tekbond-details",
        isPrimary: true,
      },
      {
        name: "[Placeholder Product 2]",
        imageLabel: "[Placeholder Product 2 Image]",
        description:
          "[One-line description of Placeholder Product 2 and its industrial application.]",
        subProducts: [],
        ctaHref: "#contact",
        isPrimary: false,
      },
      {
        name: "[Placeholder Product 3]",
        imageLabel: "[Placeholder Product 3 Image]",
        description:
          "[One-line description of Placeholder Product 3 and its industrial application.]",
        subProducts: [],
        ctaHref: "#contact",
        isPrimary: false,
      },
    ],
  },
  {
    id: "additional-machinery",
    title: "Additional Industrial Equipment",
    products: [
      {
        name: "[Placeholder Product 4]",
        imageLabel: "[Placeholder Product 4 Image]",
        description:
          "[One-line description of Placeholder Product 4 and its industrial application.]",
        subProducts: [],
        ctaHref: "#contact",
        isPrimary: false,
      },
    ],
  },
];

export const statsData = [
  { target: 1500, suffix: "+", label: "Installations Worldwide" },
  { target: 25, suffix: "+", label: "Years of Experience" },
  { target: 30, suffix: "+", label: "Countries Served" },
  { target: 85, suffix: "+", label: "Service Engineers" },
];

export const clientsList = [
  "[Client Logo / Name 1]",
  "[Client Logo / Name 2]",
  "[Client Logo / Name 3]",
  "[Client Logo / Name 4]",
  "[Client Logo / Name 5]",
  "[Client Logo / Name 6]",
  "[Client Logo / Name 7]",
  "[Client Logo / Name 8]",
];

export const timelineMilestones = [
  {
    year: "[Year] — Founded",
    text: "Austin Techno Sign established to deliver reliable industrial machinery.",
  },
  {
    year: "[Year + 5] — Tekbond Lineup",
    text: "Launched the flagship Tekbond product range for commercial production.",
  },
  {
    year: "[Year + 10] — Regional Expansion",
    text: "Expanded service network and engineering support across multiple regions.",
  },
];
