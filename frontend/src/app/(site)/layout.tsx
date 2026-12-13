import { NoiseOverlay } from "@/components/motion/noise-overlay";
import { SiteHeader } from "@/components/site/site-header";
import { FooterSection } from "@/components/site/sections/footer-section";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-cream focus:px-4 focus:py-3 focus:text-forest">
        Skip to content
      </a>
      <SiteHeader />
      <NoiseOverlay />
      {children}
      <FooterSection />
    </>
  );
}
