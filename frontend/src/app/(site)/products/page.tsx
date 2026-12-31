import { ProductCatalog, type Product } from "@/components/site/product-catalog";
import { buildPageMetadata } from "@/lib/seo";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export const metadata = buildPageMetadata({
  title: "Products",
  description:
    "Browse VetHealth Pharma veterinary healthcare categories, search products, and request the product catalogue.",
  path: "/products",
  image: "/assets/cow.jpg",
});

async function fetchInitialProducts(): Promise<Product[] | undefined> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/products`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const data = await response.json();
    return Array.isArray(data.products) && data.products.length > 0
      ? (data.products as Product[])
      : undefined;
  } catch {
    return undefined;
  }
}

export default async function ProductsPage() {
  const initialProducts = await fetchInitialProducts();
  return <ProductCatalog initialProducts={initialProducts} />;
}
