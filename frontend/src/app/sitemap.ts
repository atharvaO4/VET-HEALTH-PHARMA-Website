import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000";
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

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/products" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/products" ? 0.9 : 0.7,
  }));
}
