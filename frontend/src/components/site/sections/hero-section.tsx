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
    eyebrow: "VetHealth Pharma · Livestock & Dairy",
    title: "Advancing Animal Health Through Quality & Innovation.",
    description:
      "Committed to supporting animal healthcare through quality-focused veterinary solutions, responsible practices, and meaningful partnerships.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-cows-grazing-in-a-green-field-4455/1080p.mp4",
    posterSrc: "/assets/cow.jpg",
    primaryCta: { label: "Explore Our Products", href: "/products" },
    secondaryCta: { label: "Discover VetHealth", href: "/about" },
  },
  {
    id: "science",
    eyebrow: "Quality Assurance & R&D",
    title: "Science-Led Formulations, Built on Trust.",
    description:
      "Every product specification, quality checkpoint, and technical document is structured around verified standards and animal well-being.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-scientist-working-with-microscope-in-lab-5377/1080p.mp4",
    posterSrc: "/assets/lab.jpg",
    primaryCta: { label: "Quality Assurance", href: "/expertise/quality-assurance" },
    secondaryCta: { label: "Our Expertise", href: "/expertise" },
  },
  {
    id: "poultry",
    eyebrow: "Poultry & Farm Care",
    title: "Reliable Healthcare for Every Flock & Herd.",
    description:
      "Structured portfolio categories supporting commercial poultry, cattle, small ruminants, and companion animals.",
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-chickens-on-a-farm-3937/1080p.mp4",
    posterSrc: "/assets/poultry.jpg",
    primaryCta: { label: "View Categories", href: "/products" },
    secondaryCta: { label: "Our Markets", href: "/markets" },
  },
  {
    id: "partners",
    eyebrow: "Global & Regional Partnerships",
    title: "Growing Together With Veterinary Partners.",
    description:
      "Distributors, veterinarians, and institutional buyers — building transparent, long-term healthcare relationships.",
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
    label: "Livestock & Dairy",
    sub: "Cattle, buffalo & ruminants",
    href: "/products?category=Livestock+Healthcare",
  },
  {
    icon: ShieldCheck,
    label: "Quality Assurance",
    sub: "Verified documentation",
    href: "/expertise/quality-assurance",
  },
  {
    icon: Factory,
    label: "Operations & R&D",
    sub: "Responsible processes",
    href: "/expertise",
  },
  {
    icon: Users,
    label: "Global Partnerships",
    sub: "Distributors & clinics",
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
