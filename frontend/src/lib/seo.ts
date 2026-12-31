import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000"
).replace(/\/+$/, "");

const DEFAULT_OG_IMAGE = "/assets/cow.jpg";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${title} — Vet Health Pharma Pvt. Ltd.`,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: `${title} | Vet Health Pharma Pvt. Ltd.`,
      description,
      url: normalizedPath,
      type: "website",
      locale: "en_US",
      siteName: "Vet Health Pharma Pvt. Ltd.",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Vet Health Pharma Pvt. Ltd.`,
      description,
      images: [image],
    },
  };
}
