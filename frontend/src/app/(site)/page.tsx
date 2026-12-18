import { Suspense } from "react";
import { HeroSection } from "@/components/site/sections/hero-section";
import { ProductsSection } from "@/components/site/sections/products-section";
import {
  CategoriesSection,
  CommitmentSection,
  ExpertiseSpotlightSection,
  MarketsSection,
  WhyVetHealthSection,
} from "@/components/site/sections/home-sections";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <CategoriesSection />
      <CommitmentSection />
      <Suspense
        fallback={
          <section className="px-6 py-16 text-center text-sm text-[var(--color-ink-muted)]">
            Loading featured products…
          </section>
        }
      >
        <ProductsSection />
      </Suspense>
      <ExpertiseSpotlightSection />
      <WhyVetHealthSection />
      <MarketsSection />
    </main>
  );
}
