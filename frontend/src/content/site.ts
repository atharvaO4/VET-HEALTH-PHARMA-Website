export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const brandContent = {
  name: "Vet Health Pharma Pvt. Ltd.",
  shortName: "VHP",
  tagline: "Your Partner in Animal Health & Nutrition",
  descriptor: "Veterinary Healthcare | Animal Nutrition | Livestock Care | Pet Wellness",
  announcement: {
    text: "Vet Health Pharma Pvt. Ltd. – An integrated platform for veterinary healthcare, animal nutrition and livestock-care solutions.",
    ctaLabel: "Contact Us",
    ctaHref: "/contact",
  },
  contact: {
    email: "vethealthpharma12@gmail.com",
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
    { label: "Our Expertise", href: "/expertise" },
    { label: "Our Markets", href: "/markets" },
    { label: "Partnerships", href: "/partnerships" },
  ] as NavItem[],
  hero: {
    eyebrow: "Your Partner in Animal Health & Nutrition",
    headline: "Healthy Animals. Better Nutrition. Prosperous Farming.",
    lines: ["Healthy Animals.", "Better Nutrition.", "Prosperous Farming."],
    description:
      "Complete veterinary healthcare and nutritional solutions for livestock, poultry and companion animals.",
    primaryCta: { label: "Explore Our Products", href: "/products" },
    secondaryCta: { label: "About Vet Health Pharma", href: "/about" },
    details: [
      { label: "Focus", value: "Veterinary Healthcare & Animal Nutrition" },
      { label: "Location", value: "Baramati, Pune, India" },
    ],
    imageLabels: [
      { label: "Livestock Care", accessibilityLabel: "Illustrative visual for cattle, buffalo, and dairy livestock care" },
      { label: "Poultry Health", accessibilityLabel: "Illustrative visual for poultry health and nutrition" },
      { label: "Pet Wellness", accessibilityLabel: "Illustrative visual for companion animal healthcare and wellness" },
    ],
  },
  introduction: {
    eyebrow: "Who We Are",
    heading: "Advancing Animal Health. Strengthening Nutrition. Empowering Farmers.",
    body: "Vet Health Pharma Pvt. Ltd. is an integrated platform for veterinary healthcare, animal nutrition and livestock-care solutions, serving farmers, veterinarians, pet parents and the animal husbandry industry through accessible retail and wholesale services.",
  },
  products: {
    eyebrow: "Product Portfolio",
    heading: "Featured Products",
    allProductsLabel: "View Full Catalogue",
    allProductsHref: "/products",
    viewDetailsLabel: "View Details",
    hideDetailsLabel: "Hide Details",
    detailPlaceholder: "Approved product information will be added here subject to applicable licences and approvals.",
    products: [
      {
        id: "product-placeholder-01",
        name: "Product Name Pending",
        category: "Livestock Care Solutions",
        description: "Healthcare and nutritional products for cattle, buffaloes, sheep, goats and other farm animals, subject to applicable approvals and availability.",
        imageSrc: "/assets/product-visual-01.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual · pending packaging",
      },
      {
        id: "product-placeholder-02",
        name: "Product Name Pending",
        category: "Poultry Health & Nutrition",
        description: "Veterinary medicines, feed supplements, nutritional additives, probiotics, toxin binders and specialised poultry-care products.",
        imageSrc: "/assets/product-visual-02.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual · pending packaging",
      },
      {
        id: "product-placeholder-03",
        name: "Product Name Pending",
        category: "Pet Healthcare & Wellness",
        description: "A selected range of medicines, nutritional supplements, grooming essentials, healthcare materials and wellness products for companion animals.",
        imageSrc: "/assets/product-visual-03.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual · pending packaging",
      },
    ],
  },
  about: {
    eyebrow: "About Vet Health Pharma Pvt. Ltd.",
    heading: "Advancing Animal Health. Strengthening Nutrition. Empowering Farmers.",
    paragraphs: [
      "Vet Health Pharma Pvt. Ltd. is an emerging and progressive veterinary healthcare and animal nutrition company committed to improving the health, well-being, productivity and quality of life of livestock and companion animals.",
      "We aim to bridge the gap between quality veterinary healthcare products and the people who need them most – farmers, livestock owners, veterinarians, pet parents and animal-care professionals.",
    ],
    ctaLabel: "About Us",
    ctaHref: "/about",
  },
  footer: {
    heading: "Your Partner in Animal Health & Nutrition.",
    email: "vethealthpharma12@gmail.com",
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
    copyright: "© 2026 Vet Health Pharma Pvt. Ltd. All rights reserved.",
  },
} as const;
