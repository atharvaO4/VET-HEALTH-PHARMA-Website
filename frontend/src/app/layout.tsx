import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000"),
  title: {
    default: "VETHEALTH PHARMA | Animal Health, Thoughtfully Advanced",
    template: "%s | VETHEALTH PHARMA",
  },
  description:
    "VETHEALTH PHARMA is a veterinary pharmaceutical company focused on supporting animal healthcare through quality-focused, responsible practices and meaningful partnerships.",
  openGraph: {
    title: "VETHEALTH PHARMA | Animal Health, Thoughtfully Advanced",
    description:
      "Committed to supporting animal healthcare through quality-focused veterinary solutions, responsible practices and meaningful partnerships.",
    type: "website",
    locale: "en_US",
    siteName: "VETHEALTH PHARMA",
  },
  twitter: {
    card: "summary_large_image",
    title: "VETHEALTH PHARMA",
    description:
      "Advancing animal health through quality-focused veterinary solutions and meaningful partnerships.",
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
