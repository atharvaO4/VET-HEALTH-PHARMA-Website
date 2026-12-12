import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brandContent } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import styles from "./footer-section.module.css";

export function FooterSection() {
  const firstLinkGroup = brandContent.footer.links.slice(0, 2);
  const secondLinkGroup = brandContent.footer.links.slice(2);

  return (
    <footer className={styles.footer} id="contact" aria-labelledby="footer-title">
      <div className={styles.topGrid}>
        <Reveal className={styles.enquiry}>
          <p className={styles.eyebrow}>For enquiries</p>
          <h2 id="footer-title" className="font-serif">{brandContent.footer.heading}</h2>
          <Link className={styles.emailLink} href={`mailto:${brandContent.footer.email}`}>
            <span>{brandContent.footer.email}</span><ArrowUpRight aria-hidden="true" />
          </Link>
        </Reveal>
        <div className={styles.linkArea}>
          <div className={styles.linkColumn}>
            <p className={styles.eyebrow}>Explore</p>
            {firstLinkGroup.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </div>
          <div className={styles.linkColumn}>
            <p className={styles.eyebrow}>More</p>
            {secondLinkGroup.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </div>
        </div>
      </div>
      <div className={styles.bottomLine}>
        <span>{brandContent.footer.copyright}</span>
        <Link href="#hero-title">Back to top</Link>
        <span className={styles.signature}>VHP · [Location]</span>
      </div>
    </footer>
  );
}
