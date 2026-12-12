import { FooterSection } from "@/components/site/sections/footer-section";
import { HeroSection } from "@/components/site/sections/hero-section";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
      </main>
      <FooterSection />
    </>
  );
}
