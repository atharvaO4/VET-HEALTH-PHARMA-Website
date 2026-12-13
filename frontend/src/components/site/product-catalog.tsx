"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { publicProducts } from "@/content/public-pages";
import styles from "./product-catalog.module.css";

export function ProductCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const categories = ["All categories", ...new Set(publicProducts.map((product) => product.category))];
  const products = useMemo(() => publicProducts.filter((product) => {
    const matchesQuery = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "All categories" || product.category === category);
  }), [category, query]);

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Product range</p>
        <h1 className="font-serif">Products</h1>
        <p>Approved product information will be added as details are confirmed.</p>
      </div>
      <div className={styles.controls}>
        <label className={styles.search}>
          <Search aria-hidden="true" size={18} />
          <span className="sr-only">Search products</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
        </label>
        <label className={styles.category}>
          <span className="sr-only">Filter by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      {products.length > 0 ? (
        <div className={styles.grid}>
          {products.map((product) => (
            <Link className={styles.card} key={product.id} href={`/products/${product.id}`}>
              <span className={styles.image}>
                <Image src={product.imageSrc} alt={product.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                <span className={styles.imageNote}>Illustrative visual · not an actual product</span>
              </span>
              <span className={styles.categoryName}>{product.category}</span>
              <span className={styles.name}>{product.name}</span>
              <span className={styles.description}>{product.description}</span>
              <span className={styles.linkText}>View product details</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.empty} role="status">
          <h2>No matching products</h2>
          <p>Try another search or category.</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("All categories"); }}>Clear filters</button>
        </div>
      )}
    </main>
  );
}
