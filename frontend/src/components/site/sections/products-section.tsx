import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { getHomepageProductContent } from "@/lib/home-content";
import styles from "./products-section.module.css";

export function ProductsSection() {
  const content = getHomepageProductContent();

  return (
    <section className={styles.section} id="products" aria-labelledby="products-title">
      <div className={styles.inner}>
        <div className={styles.header}>
          <Reveal>
            <p className={styles.eyebrow}>{content.eyebrow}</p>
            <h2 className={`${styles.title} font-serif`} id="products-title">
              {content.heading}
            </h2>
          </Reveal>
          <a className={styles.allProducts} href={content.allProductsHref}>
            <span>{content.allProductsLabel}</span>
          </a>
        </div>

        <div className={styles.grid} id="product-grid">
          {content.products.map((product) => (
            <Reveal key={product.id}>
              <article className={styles.card}>
                <details className={styles.disclosure}>
                  <summary className={styles.cardTrigger}>
                    <span className={styles.imageFrame}>
                      <Image
                        className={styles.image}
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                      />
                      <span className={styles.imageNote}>{product.imageNote}</span>
                      <span className={styles.overlay}>
                        <span className={styles.detailAction}>
                          <span className={styles.viewLabel}>{content.viewDetailsLabel}</span>
                          <span className={styles.hideLabel}>{content.hideDetailsLabel}</span>
                        </span>
                      </span>
                    </span>
                  </summary>
                  <div className={styles.detailPanel}>
                    <p>{content.detailPlaceholder}</p>
                  </div>
                </details>
                <div className={styles.cardBody}>
                  <p className={styles.category}>{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className={styles.description}>{product.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
