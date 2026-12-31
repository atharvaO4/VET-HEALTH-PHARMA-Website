import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { legalDrafts } from "@/content/corporate";
import { buildPageMetadata } from "@/lib/seo";
import styles from "@/components/site/page-shell.module.css";

const doc = legalDrafts.privacy;

export const metadata = buildPageMetadata({
  title: doc.title,
  description: "Draft Privacy Policy for VetHealth Pharma pending legal review.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <Breadcrumbs items={[{ label: doc.title }]} />
        <section className={styles.heroBand}>
          <p className={styles.eyebrow}>{doc.eyebrow}</p>
          <h1 className="font-serif">{doc.title}</h1>
          <p className={styles.lead}>{doc.updated}</p>
        </section>
        <section className={styles.section}>
          <div className={styles.grid2}>
            {doc.sections.map((sec) => (
              <div key={sec.heading} className={styles.card}>
                <h3>{sec.heading}</h3>
                <p>{sec.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
