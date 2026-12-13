"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Boxes, LayoutDashboard, Mail, Package2, RefreshCw } from "lucide-react";
import { adminProductSeed, adminSections, type AdminProduct } from "@/content/admin";
import { AdminProductEditor } from "@/components/admin/admin-product-editor";
import { AdminProductTable } from "@/components/admin/admin-product-table";
import styles from "./admin.module.css";

type Section = (typeof adminSections)[number];
const sectionIcons = { Overview: LayoutDashboard, Products: Package2, Categories: Boxes, Enquiries: Mail };

export function AdminShell() {
  const [entered, setEntered] = useState(false);
  const [section, setSection] = useState<Section>("Overview");
  const [products, setProducts] = useState(adminProductSeed);
  const [editing, setEditing] = useState<AdminProduct | null | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);
  const [loading, setLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, [loading]);

  if (!entered) return <LoginPreview onEnter={() => setEntered(true)} />;

  const categories = [...new Set(products.map((product) => product.category))];
  function saveProduct(product: AdminProduct) {
    setProducts((current) => current.some((item) => item.id === product.id) ? current.map((item) => item.id === product.id ? product : item) : [product, ...current]);
    setEditing(undefined);
  }

  return (
    <main className={styles.admin}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>VHP <span>Admin preview</span></Link>
        <nav aria-label="Admin sections">{adminSections.map((item) => { const Icon = sectionIcons[item]; return <button key={item} className={section === item ? styles.activeNav : ""} onClick={() => { setSection(item); setEditing(undefined); setShowError(false); }}><Icon aria-hidden="true" size={18} />{item}</button>; })}</nav>
        <p className={styles.sideNote}>UI preview only<br />No real authentication or data connection.</p>
        <Link href="/" className={styles.backLink}><ArrowLeft aria-hidden="true" size={16} />Back to public site</Link>
      </aside>
      <div className={styles.workspace}>
        <header className={styles.topbar}><span>Vet Health Pharma <span className={styles.separator}>/</span> {editing !== undefined ? "Product editor" : section}</span><span className={styles.demoBadge}>Demo mode</span></header>
        <div className={styles.content}>
          {editing !== undefined ? <AdminProductEditor product={editing} onSave={saveProduct} onCancel={() => setEditing(undefined)} /> : section === "Products" ? <AdminProductTable products={products} onAdd={() => setEditing(null)} onEdit={setEditing} onDelete={setDeleteTarget} /> : section === "Categories" ? <Categories categories={categories} products={products} /> : section === "Enquiries" ? <Enquiries /> : <Overview products={products} loading={loading} showError={showError} onRefresh={() => { setShowError(false); setLoading(true); }} onError={() => setShowError(true)} onProducts={() => setSection("Products")} />}
        </div>
      </div>
      {deleteTarget && <div className={styles.modalBackdrop}><section className={styles.confirm} role="alertdialog" aria-modal="true" aria-labelledby="delete-title"><p className={styles.kicker}>Confirm action</p><h2 id="delete-title">Delete demo product?</h2><p>Remove “{deleteTarget.name}” from this temporary preview? This change will not be saved.</p><div className={styles.formActions}><button className={styles.dangerButton} onClick={() => { setProducts((current) => current.filter((product) => product.id !== deleteTarget.id)); setDeleteTarget(null); }}>Delete placeholder</button><button className={styles.textButton} onClick={() => setDeleteTarget(null)}>Cancel</button></div></section></div>}
    </main>
  );
}

function LoginPreview({ onEnter }: { onEnter: () => void }) {
  return <main className={styles.loginPage}><form className={styles.loginCard} onSubmit={(event) => { event.preventDefault(); onEnter(); }}><p className={styles.kicker}>Vet Health Pharma</p><h1>Admin preview</h1><p>This sign-in screen is a visual prototype only. It does not authenticate or protect this page.</p><label>Email address<input type="email" autoComplete="username" required /></label><label>Password<input type="password" autoComplete="current-password" required /></label><button className={styles.primaryButton} type="submit">Enter demo dashboard</button><Link href="/">Return to public site</Link></form></main>;
}

function Overview({ products, loading, showError, onRefresh, onError, onProducts }: { products: AdminProduct[]; loading: boolean; showError: boolean; onRefresh: () => void; onError: () => void; onProducts: () => void }) {
  if (loading) return <div className={styles.loading} role="status">Loading demo overview…</div>;
  return <section aria-labelledby="overview-title"><div className={styles.panelHeading}><div><p className={styles.kicker}>Workspace overview</p><h1 id="overview-title">Dashboard</h1></div><button className={styles.outlineButton} onClick={onRefresh}><RefreshCw aria-hidden="true" size={16} />Refresh preview</button></div>{showError && <p className={styles.error} role="alert">Demo data could not be refreshed. Your local preview entries are unchanged.</p>}<div className={styles.stats}><button onClick={onProducts}><span>Demo product entries</span><strong>{products.length}</strong><small>Placeholder records only</small></button><div><span>Enquiries</span><strong>0</strong><small>Nothing connected</small></div><div><span>Categories</span><strong>{new Set(products.map((product) => product.category)).size}</strong><small>Based on demo entries</small></div></div><section className={styles.notice}><div><h2>Preview workspace</h2><p>This dashboard uses temporary UI state and sample placeholders. It is not connected to authentication, an API, or a database.</p></div><button className={styles.textButton} onClick={onError}>Simulate load error</button></section></section>;
}

function Categories({ categories, products }: { categories: string[]; products: AdminProduct[] }) {
  return <section className={styles.panel}><div className={styles.panelHeading}><div><p className={styles.kicker}>Catalog taxonomy</p><h1>Categories</h1></div></div>{categories.length ? <ul className={styles.categoryList}>{categories.map((category) => <li key={category}><strong>{category}</strong><span>{products.filter((product) => product.category === category).length} demo entries</span></li>)}</ul> : <div className={styles.empty}><h2>No categories</h2><p>Categories will appear here when added to demo products.</p></div>}</section>;
}

function Enquiries() {
  return <section className={styles.panel}><div className={styles.panelHeading}><div><p className={styles.kicker}>Incoming messages</p><h1>Enquiries</h1></div></div><div className={styles.empty}><Mail aria-hidden="true" size={24} /><h2>No enquiries yet</h2><p>This preview is not connected to a contact form or message store.</p></div></section>;
}
