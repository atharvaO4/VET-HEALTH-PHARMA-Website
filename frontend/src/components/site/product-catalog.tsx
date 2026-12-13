"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import styles from "./product-catalog.module.css";

export interface Product {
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

interface ProductsResponse {
  products: Product[];
  total: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export function ProductCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE}/api/v1/products`);
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data: ProductsResponse = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const categories = useMemo(
    () => ["All categories", ...new Set(products.map((product) => product.category))],
    [products]
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesQuery = `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesQuery && (category === "All categories" || product.category === category);
      }),
    [category, query, products]
  );

  if (loading) {
    return (
      <main id="main-content" className={styles.page}>
        <div className={styles.loading}>Loading products...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content" className={styles.page}>
        <div className={styles.error} role="alert">
          <h2>Unable to load products</h2>
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </main>
    );
  }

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
            {categories.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      {filteredProducts.length > 0 ? (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <Link className={styles.card} key={product.id} href={`/products/${product.id}`}>
              <span className={styles.image}>
                <Image src={product.image_src} alt={product.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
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