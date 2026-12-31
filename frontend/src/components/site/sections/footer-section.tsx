import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/site/social-icons";
import { getContactDetails, getFooterContent } from "@/lib/home-content";
import styles from "./footer-section.module.css";

export function FooterSection() {
  const content = getFooterContent();
  const contact = getContactDetails();

  return (
    <footer className={styles.footer} id="footer" aria-label="Footer">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        {/* Top editorial CTA band */}
        <div className={styles.ctaBand}>
          <div>
            <span className={styles.ctaEyebrow}>Your Partner in Animal Health &amp; Nutrition</span>
            <h2 className="font-serif">
              Healthy Animals. Better Nutrition. Prosperous Farming.
            </h2>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/partnerships" className={styles.ctaPrimary}>
              <span>Become a Distributor</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/contact" className={styles.ctaSecondary}>
              <span>Start an Enquiry</span>
            </Link>
          </div>
        </div>

        {/* Middle architectural bento grid */}
        <div className={styles.bentoGrid}>
          <div className={styles.brandCard}>
            <Link href="/" className={styles.logoPill} aria-label="VETHEALTH PHARMA home">
              <Image
                src="/assets/vethealth-primary-logo.png"
                alt="VETHEALTH PHARMA"
                width={215}
                height={46}
                className={styles.logoImg}
              />
            </Link>
            <p className={styles.tagline}>
              Vet Health Pharma Pvt. Ltd. – An integrated platform for veterinary healthcare, animal nutrition and livestock-care solutions, serving farmers, veterinarians, pet parents and the animal husbandry industry through accessible retail and wholesale services.
            </p>
            <div className={styles.pillars}>
              <span><ShieldCheck aria-hidden="true" size={13} /> Retail &amp; Wholesale</span>
              <span>Animal Nutrition</span>
            </div>
            <div className={styles.social}>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VetHealth Pharma on LinkedIn"
                className={styles.socialLink}
              >
                <LinkedInIcon size={15} />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VetHealth Pharma on Facebook"
                className={styles.socialLink}
              >
                <FacebookIcon size={15} />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VetHealth Pharma on Instagram"
                className={styles.socialLink}
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VetHealth Pharma on YouTube"
                className={styles.socialLink}
              >
                <YouTubeIcon size={15} />
              </a>
            </div>
          </div>

          <div className={styles.navColumns}>
            <div>
              <h5>Company</h5>
              <ul>
                {content.companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5>Our Expertise</h5>
              <ul>
                {content.expertiseLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
                <li><Link href="/products">Product Catalogue</Link></li>
              </ul>
            </div>
          </div>

          <div className={styles.contactCard}>
            <h5>Direct Contact</h5>
            <ul className={styles.contactList}>
              <li>
                <MapPin aria-hidden="true" size={15} />
                <span>{contact.address}</span>
              </li>
              <li>
                <Phone aria-hidden="true" size={15} />
                <span>{contact.phone}</span>
              </li>
              <li>
                <Mail aria-hidden="true" size={15} />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <Clock aria-hidden="true" size={15} />
                <span>{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <span>{content.copyright}</span>
          <div className={styles.legalLinks}>
            {content.legalLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="#main-content" className={styles.backTop}>
            <span>Back to top</span>
            <ArrowUp aria-hidden="true" size={13} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
