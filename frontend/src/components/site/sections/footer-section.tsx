import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFooterContent } from "@/lib/home-content";
import { Reveal } from "@/components/motion/reveal";
import styles from "./footer-section.module.css";

export function FooterSection() {
  const content = getFooterContent();
  const firstLinkGroup = content.links.slice(0, 2);
  const secondLinkGroup = content.links.slice(2);

  return (
    <footer className={styles.footer} id="contact" aria-labelledby="footer-title">
      <div className={styles.topGrid}>
        <Reveal className={styles.enquiry}>
          <p className={styles.eyebrow}>For enquiries</p>
          <h2 id="footer-title" className="font-serif">{content.heading}</h2>
          <Link className={styles.emailLink} href={`mailto:${content.email}`}>
            <span>{content.email}</span><ArrowUpRight aria-hidden="true" />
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
        <span>{content.copyright}</span>
        <Link href="#hero-title">Back to top</Link>
        <span className={styles.signature}>VHP · [Location]</span>
      </div>
    </footer>
  );
}
