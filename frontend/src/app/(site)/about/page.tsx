import type { Metadata } from "next";
import { publicPageCopy } from "@/content/public-pages";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "An introduction to Vet Health Pharma, with company details to be confirmed.",
};

export default function AboutPage() {
  const content = publicPageCopy.about;
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.content} aria-labelledby="about-title">
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h1 id="about-title" className="font-serif">{content.title}</h1>
        <div className={styles.copy}>
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className={styles.note}>Company profile · Awaiting approved copy</p>
      </section>
    </main>
  );
}
