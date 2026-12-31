import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import styles from "@/components/site/page-shell.module.css";

export const metadata = buildPageMetadata({
  title: "Thank You",
  description: "Confirmation page for VetHealth Pharma enquiries.",
  path: "/thank-you",
});

export default function ThankYouPage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <section className={styles.heroBand} style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <CheckCircle2 aria-hidden="true" size={44} style={{ color: "var(--color-deep-olive)", marginBottom: "1rem" }} />
          <p className={styles.eyebrow}>Enquiry Confirmation</p>
          <h1 className="font-serif">Thank you for reaching out.</h1>
          <p className={styles.lead}>
            Thank you for contacting VetHealth Pharma. Our team will review your enquiry and follow up with you.
          </p>
          <div className={styles.ctaRow} style={{ justifyContent: "center" }}>
            <Link href="/" className={styles.btnPrimary}>
              <ArrowLeft aria-hidden="true" size={16} /> Back to Home
            </Link>
            <Link href="/products" className={styles.btnSecondary}>
              <span>Explore Products</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
