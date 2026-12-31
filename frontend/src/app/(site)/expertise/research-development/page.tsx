import { ExpertiseDetailView } from "@/components/site/expertise-detail";
import { expertisePillars } from "@/content/corporate";
import { buildPageMetadata } from "@/lib/seo";

const pillar = expertisePillars.find((item) => item.slug === "research-development")!;

export const metadata = buildPageMetadata({
  title: pillar.title,
  description: pillar.summary,
  path: pillar.href,
  image: pillar.imageSrc,
});

export default function ResearchDevelopmentPage() {
  return <ExpertiseDetailView pillar={pillar} />;
}
