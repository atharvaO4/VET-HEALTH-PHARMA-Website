import { brandContent } from "@/content/site";

export const publicProducts = brandContent.products.products.map((product) => ({
  ...product,
  composition: "Approved ingredients and strengths pending product documentation.",
  indications: "Approved uses pending product documentation.",
  targetSpecies: "Target species pending confirmation.",
  dosage: "Approved dosage instructions pending product documentation.",
  administration: "Method of administration pending product documentation.",
  packSize: "Available pack sizes pending confirmation.",
  storage: "Approved storage conditions pending product documentation.",
  precautions: "Warnings and restrictions pending product documentation.",
}));

export const publicPageCopy = {
  about: {
    eyebrow: "About Vet Health Pharma Pvt. Ltd.",
    title: "Advancing Animal Health. Strengthening Nutrition. Empowering Farmers.",
    lead: "Vet Health Pharma Pvt. Ltd. is an emerging and progressive veterinary healthcare and animal nutrition company committed to improving the health, well-being, productivity and quality of life of livestock and companion animals.",
    paragraphs: [
      "We aim to bridge the gap between quality veterinary healthcare products and the people who need them most – farmers, livestock owners, veterinarians, pet parents and animal-care professionals.",
      "With a comprehensive approach to animal healthcare, we bring together veterinary medicines, vaccines, nutritional supplements, feed concentrates, feed additives, healthcare materials, pet care products and essential animal husbandry solutions under one accessible platform.",
      "Our business model integrates retail, wholesale, distribution, product development and future manufacturing opportunities, enabling us to serve individual customers as well as institutional and bulk requirements.",
    ],
  },
  contact: {
    eyebrow: "Contact Us",
    title: "Your Partner in Animal Health & Nutrition.",
    description:
      "Reach out for enquiries, orders, product information support, retail or wholesale partnerships, and institutional bulk requirements.",
  },
} as const;
