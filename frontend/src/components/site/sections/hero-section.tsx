import { ArrowDownRight } from "lucide-react";
import { brandContent } from "@/content/site";
import { Float } from "@/components/motion/float";
import { Reveal } from "@/components/motion/reveal";
import { StaggerText } from "@/components/motion/stagger-text";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{brandContent.hero.eyebrow}</p>
        <div className={styles.mainRow}>
          <h1 className={`${styles.title} font-serif`} id="hero-title">
            {brandContent.hero.lines.map((line) => (
              <span className={styles.titleLine} key={line}><StaggerText text={line} /></span>
            ))}
          </h1>
          <div className={styles.photoColumn} role="group" aria-label="Hero image placeholders">
            {brandContent.hero.imageLabels.map((image, index) => (
              <Float className={`${styles.photoFloat} ${styles[`photo${index + 1}`]}`} key={image.accessibilityLabel}>
                <div className={`${styles.photo} ${styles[`photoTone${index + 1}`]}`} role="img" aria-label={image.accessibilityLabel}>
                  <span>{image.label}</span>
                </div>
              </Float>
            ))}
          </div>
        </div>
        <div className={styles.heroBottom}>
          <div className={styles.descriptions}>
            {brandContent.hero.descriptions.map((description) => (
              <Reveal key={description}>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
          <div className={styles.details}>
            {brandContent.hero.details.map((detail) => (
              <div className={styles.detail} key={detail.label}>
                <span className={`${styles.detailLabel} font-mono`}>{detail.label}</span>
                <span>{detail.value}</span>
              </div>
            ))}
          </div>
          <a className={styles.scrollLink} href="#contact" aria-label="Scroll to contact">
            <ArrowDownRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
