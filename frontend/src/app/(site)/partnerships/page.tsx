import { Suspense } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PartnershipForm } from "@/components/site/partnership-form";
import { partnershipBenefits } from "@/content/corporate";
import { buildPageMetadata } from "@/lib/seo";
import styles from "./partnerships.module.css";

export const metadata = buildPageMetadata({
  title: "Partnerships",
  description:
    "Distributor opportunities, institutional partnerships, and pharmaceutical collaboration enquiries with VetHealth Pharma.",
  path: "/partnerships",
  image: "/assets/partnership.jpg",
});

export default function PartnershipsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.banner} aria-labelledby="partnerships-heading">
        <div className={styles.bannerMedia} aria-hidden="true">
          <Image
            src="/assets/partnership.jpg"
            alt="Business partners collaborating (illustrative visual)"
            fill
            priority
            sizes="100vw"
            className="vet-photo-crop"
          />
          <div className={styles.bannerScrim} />
        </div>

        <div className={styles.bannerInner}>
          <Breadcrumbs items={[{ label: "Partnerships" }]} />
          <div className={styles.bannerCopy}>
            <span className={styles.eyebrowLight}>Business Partnerships</span>
            <h1 id="partnerships-heading" className="font-serif">
              Grow Together in Animal Healthcare
            </h1>
            <p>
              VetHealth Pharma welcomes distribution enquiries, institutional supply discussions, and responsible pharmaceutical collaborations.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <div className={styles.infoCard}>
              <span className={styles.pillTag}>Opportunities</span>
              <h2>Become a Distributor</h2>
              <p>
                Share your business type, operating territory, and category interest to begin a commercial conversation with our team.
              </p>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.pillTag}>Collaborations</span>
              <h2>Institutional &amp; Pharma Partnerships</h2>
              <p>
                We welcome compliant supply, veterinary clinic, institutional, and strategic collaboration enquiries.
              </p>
            </div>

            <div className={styles.darkCard}>
              <span className={styles.pillTagDark}>Partnership Support</span>
              <h2>How We Support Partners</h2>
              <ul className={styles.benefitList}>
                {partnershipBenefits.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Suspense fallback={<div className={styles.infoCard}>Loading form…</div>}>
            <PartnershipForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
