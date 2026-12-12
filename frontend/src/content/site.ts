export const brandContent = {
  name: "Vet Health Pharma",
  shortName: "VHP",
  nav: [
    { label: "Products", href: "#products" },
    { label: "Our story", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Veterinary healthcare · A new introduction",
    lines: ["VET", "HEALTH", "PHARMA"],
    descriptions: [
      "We’re shaping a clearer introduction to Vet Health Pharma and the work behind the name.",
      "Product details and company information will appear here as they’re confirmed.",
    ],
    details: [
      { label: "Location", value: "[City, country]" },
      { label: "Origin", value: "[Country / region]" },
    ],
    imageLabels: [
      { label: "PHOTO · 01", accessibilityLabel: "Photo placeholder · 01" },
      { label: "PHOTO · 02", accessibilityLabel: "Photo placeholder · 02" },
      { label: "PHOTO · 03", accessibilityLabel: "Photo placeholder · 03" },
    ],
  },
  products: {
    eyebrow: "Product range",
    heading: "Products",
    allProductsLabel: "All products",
    allProductsHref: "#product-grid",
    viewDetailsLabel: "View details",
    hideDetailsLabel: "Hide details",
    detailPlaceholder: "Approved product information will be added here.",
    products: [
      {
        id: "product-placeholder-01",
        name: "Product name pending",
        category: "Category to be confirmed",
        description: "Product information pending approval.",
        imageSrc: "/assets/product-visual-01.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual",
      },
      {
        id: "product-placeholder-02",
        name: "Product name pending",
        category: "Category to be confirmed",
        description: "Product information pending approval.",
        imageSrc: "/assets/product-visual-02.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual",
      },
      {
        id: "product-placeholder-03",
        name: "Product name pending",
        category: "Category to be confirmed",
        description: "Product information pending approval.",
        imageSrc: "/assets/product-visual-03.png",
        imageAlt: "Illustrative, unbranded packaging visual; not an actual product.",
        imageNote: "Illustrative visual",
      },
    ],
  },
  about: {
    eyebrow: "About the company",
    heading: "An introduction, in the company’s own words.",
    paragraphs: [
      "The story of Vet Health Pharma will be shared here once the approved company profile is ready.",
      "Company background and other details remain intentionally unfilled until confirmed.",
    ],
  },
  footer: {
    heading: "Let’s begin a conversation.",
    email: "hello@example.com",
    links: [
      { label: "Products", href: "#products" },
      { label: "Our story", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Back to top", href: "#hero-title" },
    ],
    copyright: "© 2026 Vet Health Pharma. All rights reserved.",
  },
} as const;
