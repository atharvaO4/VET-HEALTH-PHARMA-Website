"use client";

import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { AdminProduct } from "@/content/admin";
import styles from "./admin.module.css";

type Props = { products: AdminProduct[]; onAdd: () => void; onEdit: (product: AdminProduct) => void; onDelete: (product: AdminProduct) => void };

export function AdminProductTable({ products, onAdd, onEdit, onDelete }: Props) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <section className={styles.panel} aria-labelledby="catalog-title">
      <div className={styles.panelHeading}><div><p className={styles.kicker}>Catalog management</p><h2 id="catalog-title">Products</h2></div><button className={styles.primaryButton} onClick={onAdd}><Plus aria-hidden="true" size={16} />Add product</button></div>
      <label className={styles.search}><Search aria-hidden="true" size={17} /><span className="sr-only">Search demo products</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or category" /></label>
      {filtered.length ? <div className={styles.tableWrap}><table><thead><tr><th scope="col">Product</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{filtered.map((product) => <tr key={product.id}><td><strong>{product.name}</strong><span>{product.id}</span></td><td>{product.category}</td><td><span className={styles.status}>Placeholder</span></td><td><div className={styles.rowActions}><button aria-label={`Edit ${product.name}`} onClick={() => onEdit(product)}><Pencil aria-hidden="true" size={16} /></button><button aria-label={`Delete ${product.name}`} onClick={() => onDelete(product)}><Trash2 aria-hidden="true" size={16} /></button></div></td></tr>)}</tbody></table></div> : <div className={styles.empty}><h3>No matching demo products</h3><p>Try a different search or add a product placeholder.</p></div>}
    </section>
  );
}
