export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const brandContent = {
  name: "VetHealth Pharma",
  shortName: "VHP",
  announcement: {
    text: "Official product portfolio, distributor enquiries, and corporate documentation are being finalized.",
    ctaLabel: "Contact Us",
    ctaHref: "/contact",
  },
  contact: {
    email: "hello@example.com",
    phone: "[Official Phone Number]",
    address:
      "VetHealth Pharma Pvt Ltd, Shop No. 5, Atria Business Centre, Survey No. 38/2, Near Hotel Neelam Palace, Phaltan Road, Kasba, Baramati, Tal: Baramati, Dist: Pune - 413102",
    hours: "[Business Days & Hours]",
    whatsappHref: "",
    mapNote:
      "Shop No. 5, Atria Business Centre, Survey No. 38/2, Phaltan Road, Kasba, Baramati, Dist: Pune - 413102.",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    {
      label: "Our Expertise",
      href: "/expertise",
      children: [
        {
          label: "Manufacturing & Operations",
          href: "/expertise/manufacturing",
          description: "Operating model, production workflows, packaging, and supply chain.",
        },
        {
          label: "Quality Assurance",
          href: "/expertise/quality-assurance",
          description: "Quality philosophy, testing procedures, traceability, and compliance.",
        },
        {
          label: "Research & Development",
          href: "/expertise/research-development",
          description: "Formulation approach, scientific evaluation, and future priorities.",
        },
      ],
    },
    { label: "Our Markets", href: "/markets" },
    { label: "Partnerships", href: "/partnerships" },
    { label: "Contact Us", href: "/contact" },
  ] as NavItem[],
  hero: {
    eyebrow: "Veterinary Healthcare",
    headline: "Advancing Animal Health Through Quality & Innovation.",
    lines: ["Advancing Animal", "Health Through", "Quality & Innovation."],
    description:
      "Committed to supporting animal healthcare through quality-focused veterinary solutions, responsible practices and meaningful partnerships.",
    primaryCta: { label: "Explore Our Products", href: "/products" },
    secondaryCta: { label: "Discover VetHealth", href: "/about" },
    details: [
      { label: "Focus", value: "Veterinary Healthcare Solutions" },
      { label: "Location", value: "Baramati, Pune, India" },
    ],
    imageLabels: [
      { label: "Livestock Care", accessibilityLabel: "Illustrative visual placeholder for livestock care" },
      { label: "Poultry Health", accessibilityLabel: "Illustrative visual placeholder for poultry health" },
      { label: "Companion Care", accessibilityLabel: "Illustrative visual placeholder for companion animal care" },
    ],
  },
  introduction: {
    eyebrow: "Introduction",
    heading: "A trusted direction in veterinary healthcare.",
    body: "VetHealth Pharma is building a focused, responsible portfolio designed to support veterinarians, distributors, livestock professionals, and animal healthcare partners. Every product specification, operational detail, and regulatory statement published on this platform will reflect verified, approved documentation.",
  },
  products: {
    eyebrow: "Product Portfolio",
    heading: "Featured Products",
    allProductsLabel: "View Full Catalogue",
    allProductsHref: "/products",
    viewDetailsLabel: "View Details",
    hideDetailsLabel: "Hide Details",
    detailPlaceholder: "Approved product information will be added here once confirmed.",
    products: [
      {
        id: "product-placeholder-01",
        name: "Product Name Pending",
        category: "Livestock Healthcare",
        description: "Product overview pending approved documentation.",
        imageSrc: "/assets/product-visual-01.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual · pending packaging",
      },
      {
        id: "product-placeholder-02",
        name: "Product Name Pending",
        category: "Poultry Healthcare",
        description: "Product overview pending approved documentation.",
        imageSrc: "/assets/product-visual-02.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual · pending packaging",
      },
      {
        id: "product-placeholder-03",
        name: "Product Name Pending",
        category: "Companion Animal Healthcare",
        description: "Product overview pending approved documentation.",
        imageSrc: "/assets/product-visual-03.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual · pending packaging",
      },
    ],
  },
  about: {
    eyebrow: "About VetHealth Pharma",
    heading: "Built on quality, integrity, and responsibility to animal well-being.",
    paragraphs: [
      "Our mission is to support veterinarians, distributors, and animal care stakeholders with clear product information, dependable operations, and transparent partnerships.",
      "Approved company history, leadership profiles, and verified milestones will be published here as corporate documentation is finalized.",
    ],
    ctaLabel: "About Us",
    ctaHref: "/about",
  },
  footer: {
    heading: "Let’s build meaningful animal health partnerships.",
    email: "hello@example.com",
    companyLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Our Markets", href: "/markets" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Contact Us", href: "/contact" },
    ],
    expertiseLinks: [
      { label: "Our Expertise", href: "/expertise" },
      { label: "Manufacturing & Operations", href: "/expertise/manufacturing" },
      { label: "Quality Assurance", href: "/expertise/quality-assurance" },
      { label: "Research & Development", href: "/expertise/research-development" },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
    links: [
      { label: "Products", href: "/products" },
      { label: "About Us", href: "/about" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Contact Us", href: "/contact" },
    ],
    social: [
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" },
    ],
    copyright: "© 2026 VetHealth Pharma. All rights reserved.",
  },
} as const;
