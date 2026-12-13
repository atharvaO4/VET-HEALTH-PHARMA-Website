import { publicProducts } from "@/content/public-pages";

export type AdminProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  composition: string;
  targetSpecies: string;
  packSize: string;
  imageSrc: string;
};

export const adminProductSeed: AdminProduct[] = publicProducts.map((product) => ({
  id: product.id,
  name: product.name,
  category: product.category,
  description: product.description,
  composition: product.composition,
  targetSpecies: product.targetSpecies,
  packSize: product.packSize,
  imageSrc: product.imageSrc,
}));

export const adminSections = ["Overview", "Products", "Categories", "Enquiries"] as const;
