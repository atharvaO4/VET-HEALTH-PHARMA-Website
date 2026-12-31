"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Factory,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import styles from "./hero-section.module.css";

const VIDEO_SLIDES = [
  {
    id: "livestock",
    eyebrow: "Your Partner in Animal Health & Nutrition",
    title: "Healthy Animals. Better Nutrition. Prosperous Farming.",
    description:
      "Complete veterinary healthcare and nutritional solutions for livestock, poultry and companion animals.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-cows-grazing-in-a-green-field-4455/1080p.mp4",
    posterSrc: "/assets/cow.jpg",
    primaryCta: { label: "Explore Our Products", href: "/products" },
    secondaryCta: { label: "About Vet Health Pharma", href: "/about" },
  },
  {
    id: "science",
    eyebrow: "Veterinary Healthcare | Animal Nutrition",
    title: "Advancing Animal Health. Strengthening Nutrition.",
    description:
      "Medicines, vaccines, feed supplements, nutritional concentrates, additives and healthcare materials, subject to applicable approvals and availability.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-scientist-working-with-microscope-in-lab-5377/1080p.mp4",
    posterSrc: "/assets/lab.jpg",
    primaryCta: { label: "Quality Assurance", href: "/expertise/quality-assurance" },
    secondaryCta: { label: "Our Expertise", href: "/expertise" },
  },
  {
    id: "poultry",
    eyebrow: "Livestock Care | Poultry Health & Nutrition",
    title: "Caring for Animals. Supporting Farmers.",
    description:
      "Healthcare and nutritional solutions for cattle, buffaloes, sheep, goats, commercial poultry, dogs, cats and other companion animals.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-chickens-on-a-farm-3937/1080p.mp4",
    posterSrc: "/assets/poultry.jpg",
    primaryCta: { label: "View Categories", href: "/products" },
    secondaryCta: { label: "Our Markets", href: "/markets" },
  },
  {
    id: "partners",
    eyebrow: "Retail & Wholesale Network",
    title: "Complete Animal Healthcare, All Under One Roof.",
    description:
      "An integrated platform serving farmers, veterinarians, pet parents, pharmacies, retailers, distributors and institutional buyers.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-sheep-grazing-in-the-countryside-4459/1080p.mp4",
    posterSrc: "/assets/sheep.jpg",
    primaryCta: { label: "Become a Partner", href: "/partnerships" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
];

const HERO_DOCK = [
  {
    icon: Stethoscope,
    label: "Livestock Care",
    sub: "Cattle, buffaloes, sheep & goats",
    href: "/products?category=Livestock+Care+Solutions",
  },
  {
    icon: ShieldCheck,
    label: "Animal Nutrition",
    sub: "Supplements & concentrates",
    href: "/products?category=Animal+Nutrition+%26+Feed+Supplements",
  },
  {
    icon: Factory,
    label: "Poultry & Pet Care",
    sub: "Poultry & companion wellness",
    href: "/products?category=Poultry+Health+%26+Nutrition",
  },
  {
    icon: Users,
    label: "Retail & Wholesale",
    sub: "Distribution & bulk supply",
    href: "/partnerships",
  },
];

export function HeroSection() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % VIDEO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === active) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [active]);

  const current = VIDEO_SLIDES[active];

  return (
    <section className={styles.hero} id="hero-title" aria-label="VetHealth Pharma introduction">
      {/* Full-screen background video slideshow */}
      <div className={styles.mediaStack} aria-hidden="true">
        {VIDEO_SLIDES.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <div
              key={slide.id}
              className={`${styles.slideLayer} ${isActive ? styles.slideActive : ""}`}
              style={{ backgroundImage: `url(${slide.posterSrc})` }}
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                className={styles.video}
                autoPlay={idx === 0}
                muted
                loop
                playsInline
                preload="metadata"
                poster={slide.posterSrc}
              >
                <source src={slide.videoSrc} type="video/mp4" />
              </video>
            </div>
          );
        })}
        <div className={styles.scrim} />
      </div>

      <div className={styles.inner}>
        <div className={styles.heroMain} key={current.id}>
          <span className={styles.eyebrow}>
            <span className={styles.dotPulse} aria-hidden="true" />
            <span>{current.eyebrow}</span>
          </span>

          <h1 className="font-serif">{current.title}</h1>
          <p className={styles.lead}>{current.description}</p>

          <div className={styles.ctaRow}>
            <Link href={current.primaryCta.href} className={styles.btnPrimary}>
              <span>{current.primaryCta.label}</span>
              <span className={styles.btnBadge} aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
            <Link href={current.secondaryCta.href} className={styles.btnGlass}>
              <span>{current.secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.dockGrid}>
            {HERO_DOCK.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.label} href={item.href} className={styles.dockCard}>
                  <span className={styles.dockIcon} aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span>
                    <strong>{item.label}</strong>
                    <span>{item.sub}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
