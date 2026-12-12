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
