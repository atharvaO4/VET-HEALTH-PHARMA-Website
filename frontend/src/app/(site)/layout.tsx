import { NoiseOverlay } from "@/components/motion/noise-overlay";
import { SiteHeader } from "@/components/site/site-header";
import { FooterSection } from "@/components/site/sections/footer-section";
import { brandContent } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VetHealth Pharma Pvt Ltd",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/vethealth-primary-logo.png`,
  email: brandContent.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop No. 5, Atria Business Centre, Survey No. 38/2, Near Hotel Neelam Palace, Phaltan Road, Kasba",
    addressLocality: "Baramati",
    addressRegion: "Maharashtra",
    postalCode: "413102",
    addressCountry: "IN",
  },
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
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
