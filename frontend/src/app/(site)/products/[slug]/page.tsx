import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { publicProducts } from "@/content/public-pages";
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
  indications?: string;
  dosage?: string;
  administration?: string;
  storage?: string;
  precautions?: string;
}

type ProductPageProps = { params: Promise<{ slug: string }> };

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

function getFallbackProduct(slug: string): Product | null {
  const match = publicProducts.find((item) => item.id === slug);
  if (!match) return null;
  return {
    id: match.id,
    name: match.name,
    category: match.category,
    description: match.description,
    composition: match.composition,
    indications: match.indications,
    target_species: match.targetSpecies,
    dosage: match.dosage,
    administration: match.administration,
    pack_size: match.packSize,
    storage: match.storage,
    precautions: match.precautions,
    image_src: match.imageSrc,
    is_active: true,
  };
}

async function fetchProduct(slug: string): Promise<Product | null> {
  const fallback = getFallbackProduct(slug);
  if (fallback) return fallback;

  try {
    const response = await fetch(`${API_BASE}/api/v1/products/${slug}`, {
      cache: "no-store",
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
  const fallbackParams = publicProducts.map((product) => ({ slug: product.id }));
  try {
    const response = await fetch(`${API_BASE}/api/v1/products`, { cache: "no-store" });
    if (!response.ok) return fallbackParams;
    const data = await response.json();
    const apiParams = data.products.map((product: Product) => ({ slug: product.id }));
    return [...fallbackParams, ...apiParams];
  } catch {
    return fallbackParams;
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  return {
    title: product?.name ?? "Product Details",
    description: "Veterinary product overview and official documentation enquiry page.",
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<main id="main-content" className={styles.page}><div className={styles.inner}>Loading product details…</div></main>}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

async function ProductDetailContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();

  const related = publicProducts.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: product.name },
          ]}
        />

        <Link className={styles.back} href="/products">
          <ArrowLeft aria-hidden="true" size={16} /> Back to all products
        </Link>

        <div className={styles.layout}>
          <div className={styles.imageFrame}>
            <Image
              src={product.image_src}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 860px) 100vw, 48vw"
            />
            <span>Illustrative visual · pending approved packaging</span>
          </div>

          <section className={styles.info} aria-labelledby="product-title">
            <p className={styles.eyebrow}>{product.category}</p>
            <h1 id="product-title" className="font-serif">
              {product.name}
            </h1>
            <p className={styles.description}>{product.description}</p>

            <dl className={styles.facts}>
              <div>
                <dt>Composition</dt>
                <dd>{product.composition}</dd>
              </div>
              <div>
                <dt>Indications</dt>
                <dd>{product.indications ?? "Approved uses pending product documentation."}</dd>
              </div>
              <div>
                <dt>Target Species</dt>
                <dd>{product.target_species}</dd>
              </div>
              <div>
                <dt>Dosage</dt>
                <dd>{product.dosage ?? "Approved dosage instructions pending product documentation."}</dd>
              </div>
              <div>
                <dt>Administration</dt>
                <dd>{product.administration ?? "Method of administration pending product documentation."}</dd>
              </div>
              <div>
                <dt>Pack Sizes</dt>
                <dd>{product.pack_size}</dd>
              </div>
              <div>
                <dt>Storage</dt>
                <dd>{product.storage ?? "Approved storage conditions pending product documentation."}</dd>
              </div>
              <div>
                <dt>Precautions</dt>
                <dd>{product.precautions ?? "Warnings and restrictions pending product documentation."}</dd>
              </div>
            </dl>

            <div className={styles.actions}>
              <Link
                className={styles.enquire}
                href={`/contact?type=Product+Enquiry&product=${encodeURIComponent(product.name)}`}
              >
                <span>Enquire About This Product</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link
                className={styles.secondaryBtn}
                href={`/partnerships?category=${encodeURIComponent(product.category)}`}
              >
                <span>Request Distributor Info</span>
              </Link>
              <Link
                className={styles.sheetLink}
                href={`/contact?type=Product+Enquiry&subject=${encodeURIComponent(`Product Information Sheet: ${product.name}`)}`}
              >
                <FileText aria-hidden="true" size={15} />
                <span>Request Product Information Sheet</span>
              </Link>
            </div>

            <p className={styles.disclaimer}>
              <strong>Important:</strong> Product composition, dosage, indications, safety information, and regulatory claims must come solely from approved product documentation. No placeholder medical advice is provided.
            </p>
          </section>
        </div>

        <section className={styles.relatedSection} aria-labelledby="related-title">
          <h2 id="related-title" className="font-serif">
            Related Products
          </h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <Link key={item.id} href={`/products/${item.id}`} className={styles.relatedCard}>
                <div className={styles.relatedImage}>
                  <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <span className={styles.eyebrow}>{item.category}</span>
                <strong>{item.name}</strong>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
