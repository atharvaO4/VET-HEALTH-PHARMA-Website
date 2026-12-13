import type { Metadata } from "next";
import { ProductCatalog } from "@/components/site/product-catalog";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse the Vet Health Pharma product range. Product information will be added as details are confirmed.",
};

export default function ProductsPage() {
  return <ProductCatalog />;
}
