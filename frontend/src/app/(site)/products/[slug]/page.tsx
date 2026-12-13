import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import styles from "./product-detail.module.css";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  composition: string;
  target_species: string;
  pack_size: string;
  image_src: string;
  is_active: boolean;
}

type ProductPageProps = { params: Promise<{ slug: string }> };

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

async function fetchProduct(slug: string): Promise<Product | null> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/products/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) {
      return null;
    }
    return response.json();
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const response = await fetch(`${API_BASE}/api/v1/products`, { next: { revalidate: 60 } });
    if (!response.ok) return [];
    const data = await response.json();
    return data.products.map((product: Product) => ({ slug: product.id }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  return { title: product?.name ?? "Product details", description: "Product information pending approval." };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();

  return (
    <main id="main-content" className={styles.page}>
      <Link className={styles.back} href="/products"><ArrowLeft aria-hidden="true" size={17} /> All products</Link>
      <div className={styles.layout}>
        <div className={styles.imageFrame}>
          <Image src={product.image_src} alt={product.name} fill priority sizes="(max-width: 760px) 100vw, 55vw" />
          <span>Illustrative visual · not an actual product</span>
        </div>
        <section className={styles.info} aria-labelledby="product-title">
          <p className={styles.eyebrow}>{product.category}</p>
          <h1 id="product-title" className="font-serif">{product.name}</h1>
          <p className={styles.description}>{product.description}</p>
          <dl className={styles.facts}>
            <div><dt>Composition</dt><dd>{product.composition}</dd></div>
            <div><dt>Target species</dt><dd>{product.target_species}</dd></div>
            <div><dt>Pack size</dt><dd>{product.pack_size}</dd></div>
            <div><dt>Category</dt><dd>{product.category}</dd></div>
          </dl>
          <Link className={styles.enquire} href={`/contact?product=${encodeURIComponent(product.name)}`}>Enquire about this product <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <p className={styles.disclaimer}>Product information is pending approval. No treatment, dosage, or health claims are provided.</p>
        </section>
      </div>
    </main>
  );
}