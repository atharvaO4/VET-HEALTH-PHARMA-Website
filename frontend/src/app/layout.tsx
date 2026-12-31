import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VETHEALTH PHARMA | Animal Health, Thoughtfully Advanced",
    template: "%s | VETHEALTH PHARMA",
  },
  description:
    "VETHEALTH PHARMA is a veterinary pharmaceutical company focused on supporting animal healthcare through quality-focused, responsible practices and meaningful partnerships.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VETHEALTH PHARMA | Animal Health, Thoughtfully Advanced",
    description:
      "Committed to supporting animal healthcare through quality-focused veterinary solutions, responsible practices and meaningful partnerships.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "VETHEALTH PHARMA",
    images: [
      {
        url: "/assets/cow.jpg",
        width: 1200,
        height: 630,
        alt: "VETHEALTH PHARMA — Veterinary Healthcare Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VETHEALTH PHARMA",
    description:
      "Advancing animal health through quality-focused veterinary solutions and meaningful partnerships.",
    images: ["/assets/cow.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#35462C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable} bg-background font-sans`}
    >
      <body className="min-h-svh bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
