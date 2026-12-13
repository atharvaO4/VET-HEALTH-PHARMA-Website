import { brandContent } from "@/content/site";

export const publicProducts = brandContent.products.products.map((product) => ({
  ...product,
  composition: "Composition details pending approval.",
  targetSpecies: "Target species pending confirmation.",
  packSize: "Pack size pending confirmation.",
  category: "Category to be confirmed",
}));

export const publicPageCopy = {
  about: {
    eyebrow: "About Vet Health Pharma",
    title: "A story still being written.",
    paragraphs: [
      "The approved company profile is being prepared. This space will introduce Vet Health Pharma in the company’s own words once those details are confirmed.",
      "Until then, we’re keeping the introduction simple and leaving company history, locations, credentials, and other specifics unfilled.",
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Start a conversation.",
    description: "Use this demonstration form to preview the enquiry experience. Messages are not sent or stored yet.",
  },
} as const;
