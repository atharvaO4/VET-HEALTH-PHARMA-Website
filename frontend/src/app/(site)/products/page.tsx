import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalog } from "@/components/site/product-catalog";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse VetHealth Pharma veterinary healthcare categories, search products, and request the product catalogue.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<main className="p-12 text-center">Loading products…</main>}>
      <ProductCatalog />
    </Suspense>
  );
}
