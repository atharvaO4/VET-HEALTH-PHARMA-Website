import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { publicProducts } from "@/content/public-pages";
import styles from "./product-detail.module.css";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publicProducts.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = publicProducts.find((item) => item.id === slug);
  return { title: product?.name ?? "Product details", description: "Product information pending approval." };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = publicProducts.find((item) => item.id === slug);
  if (!product) notFound();

  return (
    <main id="main-content" className={styles.page}>
      <Link className={styles.back} href="/products"><ArrowLeft aria-hidden="true" size={17} /> All products</Link>
      <div className={styles.layout}>
        <div className={styles.imageFrame}>
          <Image src={product.imageSrc} alt={product.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 55vw" />
          <span>Illustrative visual · not an actual product</span>
        </div>
        <section className={styles.info} aria-labelledby="product-title">
          <p className={styles.eyebrow}>{product.category}</p>
          <h1 id="product-title" className="font-serif">{product.name}</h1>
          <p className={styles.description}>{product.description}</p>
          <dl className={styles.facts}>
            <div><dt>Composition</dt><dd>{product.composition}</dd></div>
            <div><dt>Target species</dt><dd>{product.targetSpecies}</dd></div>
            <div><dt>Pack size</dt><dd>{product.packSize}</dd></div>
            <div><dt>Category</dt><dd>{product.category}</dd></div>
          </dl>
          <Link className={styles.enquire} href={`/contact?product=${encodeURIComponent(product.name)}`}>Enquire about this product <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <p className={styles.disclaimer}>Product information is pending approval. No treatment, dosage, or health claims are provided.</p>
        </section>
      </div>
    </main>
  );
}
