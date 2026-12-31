"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import type { ExpertisePillar } from "@/content/corporate";
import styles from "@/app/(site)/expertise/expertise.module.css";

export function ExpertiseDetailView({ pillar }: { pillar: ExpertisePillar }) {
  const [active, setActive] = useState(0);

  return (
    <main id="main-content" className={styles.page}>
      {/* Full-Bleed Visual Banner */}
      <section className={styles.banner} aria-labelledby="pillar-heading">
        <div className={styles.bannerMedia} aria-hidden="true">
          <Image
            src={pillar.imageSrc}
            alt={pillar.imageAlt}
            fill
            priority
            sizes="100vw"
            className="vet-photo-crop"
          />
          <div className={styles.bannerScrim} />
        </div>

        <div className={styles.bannerInner}>
          <Breadcrumbs
            items={[
              { label: "Our Expertise", href: "/expertise" },
              { label: pillar.title },
            ]}
          />
          <div className={styles.bannerCopy}>
            <span className={styles.eyebrowLight}>{pillar.eyebrow}</span>
            <h1 id="pillar-heading" className="font-serif">
              {pillar.title}
            </h1>
            <p>{pillar.summary}</p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.btnLight}>
                <span>Discuss With Our Team</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/expertise" className={styles.btnGlass}>
                <span>All Expertise Areas</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        {/* Interactive 2-Column Framework Explorer */}
        <div className={styles.explorerGrid}>
          <div>
            <span className={styles.eyebrow}>Key Focus Areas</span>
            <div className={styles.explorerList} role="tablist" aria-label="Framework areas">
              {pillar.sections.map((section, idx) => {
                const isOn = idx === active;
                return (
                  <button
                    key={section.heading}
                    type="button"
                    role="tab"
                    aria-selected={isOn}
                    className={`${styles.explorerItem} ${isOn ? styles.explorerItemActive : ""}`}
                    onClick={() => setActive(idx)}
                    onMouseEnter={() => setActive(idx)}
                  >
                    <span className={styles.explorerNum}>0{idx + 1}</span>
                    <span className={styles.explorerTitle}>{section.heading}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            {pillar.sections.map((section, idx) => (
              <div
                key={section.heading}
                className={styles.explorerStage}
                role="tabpanel"
                hidden={idx !== active}
              >
                <div className={styles.stagePhoto}>
                  <Image
                    src={pillar.secondaryImageSrc}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 48vw"
                    className="vet-photo-crop"
                  />
                </div>
                <div className={styles.stageBody}>
                  <span className={styles.cardTag}>{pillar.eyebrow} · 0{idx + 1}</span>
                  <h3>{section.heading}</h3>
                  <p>{section.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.notice}>
          <strong>Operating Model Note:</strong> {pillar.operatingNote} {pillar.notice}
        </div>
      </div>
    </main>
  );
}
