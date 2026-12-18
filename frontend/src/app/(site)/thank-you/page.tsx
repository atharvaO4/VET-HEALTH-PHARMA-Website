import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import styles from "@/components/site/page-shell.module.css";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Confirmation page for VetHealth Pharma enquiries.",
};

export default function ThankYouPage() {
  return (
    <Suspense fallback={<main className={styles.page}>Loading…</main>}>
      <main id="main-content" className={styles.page}>
        <div className={styles.inner}>
          <section className={styles.heroBand} style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <CheckCircle2 aria-hidden="true" size={44} style={{ color: "var(--color-deep-olive)", marginBottom: "1rem" }} />
            <p className={styles.eyebrow}>Enquiry Confirmation</p>
            <h1 className="font-serif">Thank you for reaching out.</h1>
            <p className={styles.lead}>
              Your enquiry preview passed validation successfully. Note: in this preview environment, messages are not yet transmitted or stored on a backend server.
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
    </Suspense>
  );
}
