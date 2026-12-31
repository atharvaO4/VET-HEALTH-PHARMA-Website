"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, FileDown, Search } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { animalCategories, catalogueInfo } from "@/content/corporate";
import { publicProducts } from "@/content/public-pages";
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

const fallbackProducts: Product[] = publicProducts.map((item) => ({
  id: item.id,
  name: item.name,
  category: item.category,
  description: item.description,
  composition: item.composition,
  target_species: item.targetSpecies,
  pack_size: item.packSize,
  image_src: item.imageSrc,
  is_active: true,
}));

function CategoryParamSync({ onCategory }: { onCategory: (value: string) => void }) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "All categories";
  useEffect(() => {
    onCategory(category);
  }, [category, onCategory]);
  return null;
}

export function ProductCatalog({ initialProducts }: { initialProducts?: Product[] }) {
  const router = useRouter();
  const initialList = initialProducts && initialProducts.length > 0 ? initialProducts : fallbackProducts;
  const [category, setCategoryState] = useState("All categories");
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState("All species");
  const [productType, setProductType] = useState("All types");
  const [products, setProducts] = useState<Product[]>(initialList);
  const [usingFallback, setUsingFallback] = useState(!initialProducts || initialProducts.length === 0);
  const [loading, setLoading] = useState(false);

  function setCategory(nextCategory: string) {
    setCategoryState(nextCategory);
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    if (nextCategory === "All categories") {
      params.delete("category");
    } else {
      params.set("category", nextCategory);
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }

  useEffect(() => {
    let active = true;
    async function fetchProducts() {
      try {
        const response = await fetch(`${API_BASE}/api/v1/products`);
        if (!response.ok) {
          throw new Error("API unavailable");
        }
        const data: ProductsResponse = await response.json();
        if (!active) return;
        if (data.products.length > 0) {
          setProducts(data.products);
          setUsingFallback(false);
        }
      } catch {
        // Keep pre-rendered initial products when API is unavailable.
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => [
      "All categories",
      ...new Set([
        ...animalCategories.map((item) => item.name),
        ...products.map((product) => product.category),
      ]),
    ],
    [products]
  );

  const speciesOptions = useMemo(
    () => ["All species", ...new Set(products.map((product) => product.target_species).filter(Boolean))],
    [products]
  );

  const typeOptions = useMemo(
    () => ["All types", ...new Set(products.map((product) => product.pack_size).filter(Boolean))],
    [products]
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesQuery = `${product.name} ${product.category} ${product.description} ${product.target_species}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesCategory = category === "All categories" || product.category === category;
        const matchesSpecies = species === "All species" || product.target_species === species;
        const matchesType = productType === "All types" || product.pack_size === productType;
        return matchesQuery && matchesCategory && matchesSpecies && matchesType;
      }),
    [category, productType, products, query, species]
  );

  return (
    <main id="main-content" className={styles.page}>
      <Suspense fallback={null}>
        <CategoryParamSync onCategory={setCategoryState} />
      </Suspense>
      {/* Full-Bleed Visual Banner */}
      <section className={styles.banner} aria-labelledby="products-heading">
        <div className={styles.bannerMedia} aria-hidden="true">
          <Image
            src="/assets/lab.jpg"
            alt="Veterinary pharmaceutical laboratory (illustrative visual)"
            fill
            priority
            sizes="100vw"
            className="vet-photo-crop"
          />
          <div className={styles.bannerScrim} />
        </div>

        <div className={styles.bannerInner}>
          <Breadcrumbs items={[{ label: "Products" }]} />
          <div className={styles.bannerCopy}>
            <span className={styles.eyebrowLight}>Product Portfolio</span>
            <h1 id="products-heading" className="font-serif">
              Veterinary Healthcare Solutions
            </h1>
            <p>
              Discover veterinary healthcare categories and formulations. Medical details, composition, dosage, and packaging visuals reflect approved documentation only.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        {/* Category Pills + Search & Filter Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.categoryNav} role="tablist" aria-label="Product categories">
            {categories.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={category === option}
                className={`${styles.chip} ${category === option ? styles.chipActive : ""}`}
                onClick={() => setCategory(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className={styles.controls}>
            <label className={styles.search}>
              <Search aria-hidden="true" size={16} />
              <span className="sr-only">Search products</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by product name, category, or species..."
              />
            </label>
            <label className={styles.selectBox}>
              <span className="sr-only">Filter by species</span>
              <select value={species} onChange={(event) => setSpecies(event.target.value)}>
                {speciesOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className={styles.selectBox}>
              <span className="sr-only">Filter by pack or product type</span>
              <select value={productType} onChange={(event) => setProductType(event.target.value)}>
                {typeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {usingFallback && !loading && (
          <div className={styles.previewNotice} role="status">
            Showing preview placeholder entries because the live product API is currently unavailable.
          </div>
        )}

        {/* Compact 4-Column Product Grid */}
        {loading ? (
          <div className={styles.loading}>Loading products…</div>
        ) : filteredProducts.length > 0 ? (
          <div className={styles.grid}>
            {filteredProducts.map((product) => (
              <Link className={styles.card} key={product.id} href={`/products/${product.id}`}>
                <span className={styles.image}>
                  <Image
                    src={product.image_src}
                    alt={product.name}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  />
                  <span className={styles.imageNote}>Illustrative</span>
                </span>
                <div className={styles.cardBody}>
                  <div className={styles.metaRow}>
                    <span className={styles.categoryName}>{product.category}</span>
                    <span className={styles.typeBadge}>{product.target_species}</span>
                  </div>
                  <h2 className={styles.name}>{product.name}</h2>
                  <p className={styles.description}>{product.description}</p>
                  <span className={styles.linkText}>
                    View Details <ArrowUpRight aria-hidden="true" size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.empty} role="status">
            <h2>No matching products found</h2>
            <p>Try clearing your search or choosing another category filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All categories");
                setSpecies("All species");
                setProductType("All types");
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Compact Catalogue Request Strip */}
        <section className={styles.catalogueBox} aria-labelledby="catalogue-title">
          <div>
            <span className={styles.eyebrowLight}>Downloadable Resource</span>
            <h2 id="catalogue-title" className="font-serif">
              {catalogueInfo.title}
            </h2>
            <p className={styles.catalogueNote}>{catalogueInfo.note}</p>
            <div className={styles.catalogueMeta}>
              <span><strong>Version:</strong> {catalogueInfo.version}</span>
              <span><strong>Date:</strong> {catalogueInfo.publicationDate}</span>
            </div>
          </div>
          <Link
            href="/contact?type=Product+Enquiry&subject=Product+Catalogue+Request"
            className={styles.catalogueBtn}
          >
            <FileDown aria-hidden="true" size={17} />
            <span>Request Catalogue PDF</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
