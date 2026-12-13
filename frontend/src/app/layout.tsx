import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vet Health Pharma",
    template: "%s | Vet Health Pharma",
  },
  description: "A new introduction to Vet Health Pharma. Company and product information will be added as details are confirmed.",
};

export const viewport: Viewport = {
  themeColor: "#ccd5ae",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable} bg-background font-sans`}>
      <body className="min-h-svh bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
