import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getHomepageProductContent } from "@/lib/home-content";
import styles from "./products-section.module.css";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image_src: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/products`, { cache: "no-store" });
    if (!response.ok) return [];
    const data = await response.json();
    return data.products.slice(0, 3);
  } catch {
    return [];
  }
}

export async function ProductsSection() {
  const content = getHomepageProductContent();
  const apiProducts = await fetchProducts();

  const items =
    apiProducts.length > 0
      ? apiProducts.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          description: p.description,
          imageSrc: p.image_src,
          imageAlt: p.name,
          imageNote: "Illustrative visual · pending packaging",
        }))
      : content.products.slice(0, 3);

  return (
    <section className={styles.section} id="products" aria-labelledby="products-title">
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{content.eyebrow}</p>
            <h2 className={styles.title} id="products-title">
              {content.heading}
            </h2>
            <p className={styles.headerDesc}>
              Explore our veterinary healthcare portfolio. Product specifications, composition, and packaging reflect approved documentation only.
            </p>
          </div>
          <Link className={styles.allProducts} href={content.allProductsHref}>
            <span>{content.allProductsLabel}</span>
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>

        <div className={styles.grid} id="product-grid">
          {items.map((product, idx) => (
            <article key={product.id} className={styles.card}>
              <Link href={`/products/${product.id}`} className={styles.imageFrame}>
                <Image
                  className={styles.image}
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className={styles.indexBadge}>0{idx + 1}</span>
                <span className={styles.imageNote}>{product.imageNote}</span>
              </Link>

              <div className={styles.cardBody}>
                <span className={styles.category}>{product.category}</span>
                <h3>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>

                <div className={styles.cardFooter}>
                  <Link href={`/products/${product.id}`} className={styles.viewLink}>
                    <span>View Product</span>
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
