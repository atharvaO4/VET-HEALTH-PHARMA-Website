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
    default: "Vet Health Pharma Pvt. Ltd. | Your Partner in Animal Health & Nutrition",
    template: "%s | Vet Health Pharma Pvt. Ltd.",
  },
  description:
    "Vet Health Pharma Pvt. Ltd. – An integrated platform for veterinary healthcare, animal nutrition and livestock-care solutions, serving farmers, veterinarians, pet parents and the animal husbandry industry through accessible retail and wholesale services.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vet Health Pharma Pvt. Ltd. | Your Partner in Animal Health & Nutrition",
    description:
      "Complete veterinary healthcare and nutritional solutions for livestock, poultry and companion animals.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Vet Health Pharma Pvt. Ltd.",
    images: [
      {
        url: "/assets/cow.jpg",
        width: 1200,
        height: 630,
        alt: "Vet Health Pharma Pvt. Ltd. — Your Partner in Animal Health & Nutrition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vet Health Pharma Pvt. Ltd.",
    description:
      "Healthy Animals. Better Nutrition. Prosperous Farming.",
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
