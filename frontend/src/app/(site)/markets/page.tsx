import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2, MapPin, Truck } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { MarketsExplorer } from "@/components/site/markets-explorer";
import { buildPageMetadata } from "@/lib/seo";
import styles from "./markets.module.css";

export const metadata = buildPageMetadata({
  title: "Our Markets",
  description:
    "Industries, animal healthcare sectors, and customer segments served by VetHealth Pharma.",
  path: "/markets",
  image: "/assets/vet.jpg",
});

export default function MarketsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.banner} aria-labelledby="markets-heading">
        <div className={styles.bannerMedia} aria-hidden="true">
          <Image
            src="/assets/vet.jpg"
            alt="Veterinary professional supporting animal health (illustrative visual)"
            fill
            priority
            sizes="100vw"
            className="vet-photo-crop"
          />
          <div className={styles.bannerScrim} />
        </div>

        <div className={styles.bannerInner}>
          <Breadcrumbs items={[{ label: "Our Markets" }]} />
          <div className={styles.bannerCopy}>
            <span className={styles.eyebrowLight}>Our Markets</span>
            <h1 id="markets-heading" className="font-serif">
              Industries &amp; Market Presence
            </h1>
            <p>
              Vet Health Pharma Pvt. Ltd. serves individual farmers, dairy farms, poultry and goat/sheep units, pet owners, veterinary doctors, pharmacies, retailers, distributors, and institutional buyers through an integrated retail and wholesale platform.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/partnerships" className={styles.btnLight}>
                <span>Partner With Us</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/products" className={styles.btnGlass}>
                <span>View Product Categories</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Customer Segments</span>
          <h2 className="font-serif">Sectors we serve</h2>
        </div>

        <MarketsExplorer />

        <div className={styles.presenceGrid}>
          <div className={styles.presenceCard}>
            <span className={styles.presenceIcon} aria-hidden="true">
              <MapPin size={18} />
            </span>
            <h3>Domestic Market Presence</h3>
            <p>
              Confirmed operating states and regional coverage details will be added here once officially verified.
            </p>
          </div>
          <div className={styles.presenceCard}>
            <span className={styles.presenceIcon} aria-hidden="true">
              <Globe2 size={18} />
            </span>
            <h3>International Opportunities</h3>
            <p>
              Open to discussing compliant international enquiries and future market opportunities with qualified partners.
            </p>
          </div>
          <div className={styles.presenceCard}>
            <span className={styles.presenceIcon} aria-hidden="true">
              <Truck size={18} />
            </span>
            <h3>Distribution Network</h3>
            <p>
              Authorized distributor regions and network information will be published only after active confirmation.
            </p>
          </div>
        </div>

        <div className={styles.notice}>
          <strong>Accuracy Policy:</strong> No unverified regional presence map or headquarters pin is shown until confirmed territories are approved for publication.
        </div>
      </div>
    </main>
  );
}
