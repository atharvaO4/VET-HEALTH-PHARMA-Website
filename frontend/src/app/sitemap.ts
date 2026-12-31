import type { MetadataRoute } from "next";
import { publicProducts } from "@/content/public-pages";
import { SITE_URL } from "@/lib/seo";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/expertise",
    "/expertise/manufacturing",
    "/expertise/quality-assurance",
    "/expertise/research-development",
    "/markets",
    "/partnerships",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];

  const productIds = new Set<string>(publicProducts.map((product) => product.id));
  try {
    const response = await fetch(`${API_BASE}/api/v1/products`, {
      next: { revalidate: 300 },
    });
    if (response.ok) {
      const data = await response.json();
      for (const product of data.products ?? []) {
        if (product?.id) productIds.add(String(product.id));
      }
    }
  } catch {
    // Keep fallback product URLs when the backend API is unreachable at build time.
  }

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/products" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/products" ? 0.9 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = [...productIds].map((id) => ({
    url: `${SITE_URL}/products/${id}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}
