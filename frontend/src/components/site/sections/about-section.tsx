import { Reveal } from "@/components/motion/reveal";
import { getHomepageAboutContent } from "@/lib/home-content";
import styles from "./about-section.module.css";

export function AboutSection() {
  const content = getHomepageAboutContent();

  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className={styles.inner}>
        <Reveal className={styles.headingBlock}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h2 className={`${styles.title} font-serif`} id="about-title">
            {content.heading}
          </h2>
        </Reveal>
        <div className={styles.copyGrid}>
          {content.paragraphs.map((paragraph) => (
            <Reveal key={paragraph}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
