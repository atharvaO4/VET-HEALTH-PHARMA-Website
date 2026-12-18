import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Factory, FlaskConical, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { expertisePillars } from "@/content/corporate";
import styles from "./expertise.module.css";

export const metadata: Metadata = {
  title: "Our Expertise",
  description:
    "Overview of VetHealth Pharma’s approach to manufacturing, operations, quality assurance, and R&D.",
};

const pillarIcons = [Factory, ShieldCheck, FlaskConical];

export default function ExpertisePage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.banner} aria-labelledby="expertise-heading">
        <div className={styles.bannerMedia} aria-hidden="true">
          <Image
            src="/assets/facility.jpg"
            alt="Pharmaceutical operations facility (illustrative visual)"
            fill
            priority
            sizes="100vw"
            className="vet-photo-crop"
          />
          <div className={styles.bannerScrim} />
        </div>

        <div className={styles.bannerInner}>
          <Breadcrumbs items={[{ label: "Our Expertise" }]} />
          <div className={styles.bannerCopy}>
            <span className={styles.eyebrowLight}>Our Expertise</span>
            <h1 id="expertise-heading" className="font-serif">
              Operations, Quality Assurance &amp; R&amp;D
            </h1>
            <p>
              Transparent overviews of how VetHealth Pharma structures operational standards, quality processes, and research priorities — without claiming unverified facilities or certifications.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        <div className={styles.pillarGrid}>
          {expertisePillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] ?? ShieldCheck;
            return (
              <Link key={pillar.slug} href={pillar.href} className={styles.pillarCard}>
                <div className={styles.pillarMedia}>
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    className="vet-photo-crop"
                  />
                  <span className={styles.pillarNum}>0{idx + 1}</span>
                </div>
                <span className={styles.pillarBadge} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <div className={styles.pillarBody}>
                  <span className={styles.cardTag}>{pillar.eyebrow}</span>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.summary}</p>
                  <div className={styles.pillarTags}>
                    {pillar.sections.slice(0, 3).map((sec) => (
                      <span key={sec.heading}>{sec.heading}</span>
                    ))}
                  </div>
                  <span className={styles.linkText}>
                    Explore {pillar.eyebrow} <ArrowUpRight aria-hidden="true" size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.notice}>
          <strong>Transparency Note:</strong> Operational imagery is illustrative. Partner details and certification documents will be published only after formal verification and approval.
        </div>
      </div>
    </main>
  );
}
