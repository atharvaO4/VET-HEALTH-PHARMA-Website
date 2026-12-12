import { FooterSection } from "@/components/site/sections/footer-section";
import { AboutSection } from "@/components/site/sections/about-section";
import { HeroSection } from "@/components/site/sections/hero-section";
import { ProductsSection } from "@/components/site/sections/products-section";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <ProductsSection />
        <AboutSection />
      </main>
      <FooterSection />
    </>
  );
}
