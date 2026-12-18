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
    eyebrow: "About VetHealth Pharma",
    title: "Dedicated to responsible veterinary healthcare.",
    lead: "We are shaping a corporate veterinary pharmaceutical brand grounded in quality, transparency, and practical support for animal healthcare stakeholders.",
    paragraphs: [
      "The approved company profile and background story are being prepared. This page introduces VetHealth Pharma’s structure, values, and commitments without publishing unverified history or claims.",
      "Official founding details, facility information, leadership profiles, and confirmed milestones will be added as approved documentation becomes available.",
    ],
  },
  contact: {
    eyebrow: "Contact Us",
    title: "Start a conversation.",
    description:
      "Reach out for general questions, product documentation requests, or distributor enquiries. Note: this preview form validates inputs locally and does not yet transmit or store submissions.",
  },
} as const;
