import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import {
  IndustriesShowcase,
  VisionMissionToggle,
} from "@/components/site/about-interactive";
import {
  businessAudience,
  companyVisionMission,
  whatWeOffer,
} from "@/content/corporate";
import { publicPageCopy } from "@/content/public-pages";
import { buildPageMetadata } from "@/lib/seo";
import styles from "./about.module.css";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Vet Health Pharma Pvt. Ltd. is an integrated veterinary healthcare and animal nutrition company serving farmers, veterinarians, pet parents, and institutional buyers.",
  path: "/about",
  image: "/assets/facility.jpg",
});

const trustPillars = [
  { icon: HeartHandshake, label: "Animal Health", sub: "Livestock & companion animal care" },
  { icon: ShieldCheck, label: "Animal Nutrition", sub: "Scientific & balanced nutrition" },
  { icon: Sparkles, label: "Retail & Wholesale", sub: "Accessible distribution platform" },
  { icon: Compass, label: "Farmer Support", sub: "Productivity & farm profitability" },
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

        {/* 4. What We Offer */}
        <section className={styles.section} aria-labelledby="what-we-offer-title">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>What We Offer</span>
            <h2 id="what-we-offer-title" className="font-serif">
              Complete Animal Healthcare, All Under One Roof
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
            {whatWeOffer.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: "22px",
                  border: "1px solid var(--color-line)",
                  borderRadius: "18px",
                  background: "#ffffff",
                }}
              >
                <strong style={{ display: "block", marginBottom: "8px", fontSize: "16px", color: "var(--color-dark-green)" }}>
                  {item.title}
                </strong>
                <p style={{ margin: 0, fontSize: "13.5px", lineHeight: 1.65, color: "var(--color-ink-muted)" }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Industries & Customers (Interactive Showcase Stage) */}
        <section className={styles.section} aria-labelledby="markets-served-title">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>Our Business Approach</span>
            <h2 id="markets-served-title" className="font-serif">
              Integrated Retail &amp; Wholesale Platform
            </h2>
            <p style={{ maxWidth: "680px", margin: "10px 0 0", fontSize: "14px", lineHeight: 1.65, color: "var(--color-ink-muted)" }}>
              We believe that animal healthcare should be accessible, dependable and convenient. Through our integrated Retail &amp; Wholesale Platform, we aim to serve:
            </p>
            <ul style={{ margin: "14px 0 0", paddingLeft: "1.2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "6px 24px", fontSize: "13.5px", color: "var(--color-dark-green)" }}>
              {businessAudience.map((audience) => (
                <li key={audience}>{audience}</li>
              ))}
            </ul>
          </div>
          <IndustriesShowcase />
        </section>

        {/* 6. Our Commitment */}
        <section className={styles.section} aria-labelledby="commitment-title">
          <div
            style={{
              padding: "clamp(24px, 3vw, 36px)",
              border: "1px solid var(--color-line)",
              borderRadius: "20px",
              background: "var(--color-light-green)",
            }}
          >
            <span className={styles.eyebrow}>Our Commitment</span>
            <h2 id="commitment-title" className="font-serif" style={{ margin: "0 0 12px" }}>
              Healthy Animals. Sustainable Livelihoods. Stronger Agriculture.
            </h2>
            <p style={{ maxWidth: "820px", margin: "0 0 12px", fontSize: "14.5px", lineHeight: 1.7, color: "var(--color-dark-green)" }}>
              {companyVisionMission.commitment}
            </p>
            <strong style={{ fontSize: "14.5px", color: "var(--color-dark-green)" }}>
              {companyVisionMission.closingTagline}
            </strong>
          </div>
        </section>
      </div>
    </main>
  );
}
