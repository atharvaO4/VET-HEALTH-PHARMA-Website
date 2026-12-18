import type { Metadata } from "next";
import { ExpertiseDetailView } from "@/components/site/expertise-detail";
import { expertisePillars } from "@/content/corporate";

const pillar = expertisePillars.find((item) => item.slug === "research-development")!;

export const metadata: Metadata = {
  title: pillar.title,
  description: pillar.summary,
};

export default function ResearchDevelopmentPage() {
  return <ExpertiseDetailView pillar={pillar} />;
}
