import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import {
  IndustriesShowcase,
  VisionMissionToggle,
} from "@/components/site/about-interactive";
import { companyVisionMission } from "@/content/corporate";
import { publicPageCopy } from "@/content/public-pages";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VetHealth Pharma’s vision, mission, and commitment to responsible animal healthcare.",
};

const trustPillars = [
  { icon: HeartHandshake, label: "Care", sub: "Animal well-being at the centre" },
  { icon: ShieldCheck, label: "Quality", sub: "Responsible, documented approach" },
  { icon: Sparkles, label: "Trust", sub: "Transparent partner relationships" },
  { icon: Compass, label: "Growth", sub: "Long-term veterinary collaborations" },
];

export default function AboutPage() {
  const content = publicPageCopy.about;

  return (
    <main id="main-content" className={styles.page}>
      {/* 1. Full-Bleed Background Video Hero */}
      <section className={styles.videoHero} aria-labelledby="about-title">
        <div className={styles.videoMedia} aria-hidden="true">
          <video
            className={styles.videoEl}
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/cow.jpg"
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-cows-grazing-in-a-green-field-4455/1080p.mp4"
              type="video/mp4"
            />
          </video>
          <div className={styles.videoScrim} />
        </div>

        <div className={styles.heroInner}>
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className={styles.heroCopy}>
            <span className={styles.eyebrowLight}>{content.eyebrow}</span>
            <h1 id="about-title" className="font-serif">
              {content.title}
            </h1>
            <p className={styles.leadLight}>{content.lead}</p>
            <div className={styles.ctaRow}>
              <Link href="/products" className={styles.btnLight}>
                <span>Explore Our Products</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/contact" className={styles.btnGlass}>
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        {/* 2. Minimal 4-Pillar Strip */}
        <section className={styles.trustStrip} aria-label="Guiding principles">
          {trustPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className={styles.trustItem}>
                <span className={styles.trustIcon} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* 3. Company Profile (Interactive Vision / Mission + Visuals) */}
        <section className={styles.section} aria-label="Company profile">
          <VisionMissionToggle paragraphs={content.paragraphs} />
        </section>

        {/* 4. Industries & Customers (Interactive Showcase Stage) */}
        <section className={styles.section} aria-labelledby="markets-served-title">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>Industries &amp; Customers</span>
            <h2 id="markets-served-title" className="font-serif">
              Who we aim to serve
            </h2>
          </div>
          <IndustriesShowcase />
        </section>

        {/* 5. Concise Footer Notes */}
        <section className={styles.notesBand} aria-label="Additional corporate notes">
          <div>
            <strong>Leadership &amp; Management</strong>
            <p>{companyVisionMission.leadershipNote}</p>
          </div>
          <div>
            <strong>Company Milestones</strong>
            <p>{companyVisionMission.milestonesNote}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
