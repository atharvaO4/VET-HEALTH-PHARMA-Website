"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Boxes, LayoutDashboard, LogOut, Mail, Package2, RefreshCw, Trash2 } from "lucide-react";
import { adminSections, type AdminProduct } from "@/content/admin";
import { AdminProductEditor } from "@/components/admin/admin-product-editor";
import { AdminProductTable } from "@/components/admin/admin-product-table";
import styles from "./admin.module.css";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
const TOKEN_STORAGE_KEY = "vethealth_admin_token";

type Section = (typeof adminSections)[number];
const sectionIcons = { Overview: LayoutDashboard, Products: Package2, Categories: Boxes, Enquiries: Mail };

type ApiProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  composition: string;
  target_species: string;
  pack_size: string;
  image_src: string;
};

type ApiEnquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  enquiry_type: string;
  subject: string;
  message: string;
  created_at: string;
};

function mapFromApi(p: ApiProduct): AdminProduct {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    composition: p.composition,
    targetSpecies: p.target_species,
    packSize: p.pack_size,
    imageSrc: p.image_src,
  };
}

export function AdminShell() {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string>("");
  const [authChecked, setAuthChecked] = useState(false);
  const [section, setSection] = useState<Section>("Overview");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [enquiries, setEnquiries] = useState<ApiEnquiry[]>([]);
  const [editing, setEditing] = useState<AdminProduct | null | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async (authToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const [productsRes, enquiriesRes] = await Promise.all([
        fetch(`${API_BASE}/api/v1/products?limit=100`, { cache: "no-store" }),
        fetch(`${API_BASE}/api/v1/enquiries?limit=100`, {
          cache: "no-store",
          headers: { Authorization: `Bearer ${authToken}` },
        }),
      ]);
      if (!productsRes.ok) {
        throw new Error(`Failed to load products (${productsRes.status})`);
      }
      const productsData = await productsRes.json();
      setProducts((productsData.products as ApiProduct[]).map(mapFromApi));
      if (enquiriesRes.ok) {
        const enquiriesData = await enquiriesRes.json();
        setEnquiries((enquiriesData.enquiries as ApiEnquiry[]) ?? []);
      }
    } catch {
      setError("Could not load data from the API. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const savedToken = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (!savedToken) {
      queueMicrotask(() => {
        if (active) setAuthChecked(true);
      });
      return () => {
        active = false;
      };
    }
    fetch(`${API_BASE}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${savedToken}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Unauthorized"))))
      .then((user: { username: string }) => {
        if (!active) return;
        setToken(savedToken);
        setUsername(user.username);
      })
      .catch(() => {
        window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!token) return;
    let active = true;
    Promise.all([
      fetch(`${API_BASE}/api/v1/products?limit=100`, { cache: "no-store" }),
      fetch(`${API_BASE}/api/v1/enquiries?limit=100`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      }),
    ])
      .then(async ([productsRes, enquiriesRes]) => {
        if (!productsRes.ok) throw new Error(`Failed to load products (${productsRes.status})`);
        const productsData = await productsRes.json();
        const enquiriesData = enquiriesRes.ok ? await enquiriesRes.json() : { enquiries: [] };
        if (active) {
          setProducts((productsData.products as ApiProduct[]).map(mapFromApi));
          setEnquiries((enquiriesData.enquiries as ApiEnquiry[]) ?? []);
          setError(null);
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not load data from the API. Make sure the backend server is running.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  function handleLogin(newToken: string, loggedInUser: string) {
    window.sessionStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    setToken(newToken);
    setUsername(loggedInUser);
  }

  async function deleteEnquiry(id: string) {
    if (!token) return;
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/api/v1/enquiries/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) {
        throw new Error(`Failed to delete enquiry (${response.status})`);
      }
      setEnquiries((current) => current.filter((item) => item.id !== id));
    } catch {
      setError("Could not delete enquiry. Please try again.");
    }
  }

  function handleLogout() {
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUsername("");
    setProducts([]);
    setEnquiries([]);
    setEditing(undefined);
    setDeleteTarget(null);
  }

  async function saveProduct(product: AdminProduct) {
    if (!token) return;
    setError(null);
    const isExisting = products.some((item) => item.id === product.id);
    const payload = {
      name: product.name,
      category: product.category,
      description: product.description,
      composition: product.composition,
      target_species: product.targetSpecies,
      pack_size: product.packSize,
      image_src: product.imageSrc || "/assets/product-visual-01.png",
    };

    try {
      const response = await fetch(
        isExisting ? `${API_BASE}/api/v1/products/${product.id}` : `${API_BASE}/api/v1/products`,
        {
          method: isExisting ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) {
        throw new Error(`Failed to save product (${response.status})`);
      }
      const saved = mapFromApi((await response.json()) as ApiProduct);
      setProducts((current) =>
        isExisting ? current.map((item) => (item.id === saved.id ? saved : item)) : [saved, ...current]
      );
      setEditing(undefined);
    } catch {
      setError("Could not save product. Please check your connection and try again.");
    }
  }

  async function confirmDelete(target: AdminProduct) {
    if (!token) return;
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/api/v1/products/${target.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) {
        throw new Error(`Failed to delete product (${response.status})`);
      }
      setProducts((current) => current.filter((product) => product.id !== target.id));
      setDeleteTarget(null);
    } catch {
      setError("Could not delete product. Please try again.");
      setDeleteTarget(null);
    }
  }

  if (!authChecked) {
    return (
      <main className={styles.loginPage}>
        <div className={styles.loading} role="status">Checking session…</div>
      </main>
    );
  }

  if (!token) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <main className={styles.admin}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>VHP <span>Admin</span></Link>
        <nav aria-label="Admin sections">
          {adminSections.map((item) => {
            const Icon = sectionIcons[item];
            return (
              <button
                key={item}
                className={section === item ? styles.activeNav : ""}
                onClick={() => {
                  setSection(item);
                  setEditing(undefined);
                  setError(null);
                }}
              >
                <Icon aria-hidden="true" size={18} />
                {item}
              </button>
            );
          })}
        </nav>
        <p className={styles.sideNote}>Signed in as<br /><strong>{username}</strong></p>
        <button type="button" className={styles.backLink} onClick={handleLogout}>
          <LogOut aria-hidden="true" size={16} />
          Sign out
        </button>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft aria-hidden="true" size={16} />
          Back to public site
        </Link>
      </aside>
      <div className={styles.workspace}>
        <header className={styles.topbar}>
          <span>Vet Health Pharma <span className={styles.separator}>/</span> {editing !== undefined ? "Product editor" : section}</span>
          <span className={styles.demoBadge}>Connected</span>
        </header>
        <div className={styles.content}>
          {error && <p className={styles.error} role="alert">{error}</p>}
          {editing !== undefined ? (
            <AdminProductEditor product={editing} onSave={saveProduct} onCancel={() => setEditing(undefined)} />
          ) : section === "Products" ? (
            <AdminProductTable products={products} onAdd={() => setEditing(null)} onEdit={setEditing} onDelete={setDeleteTarget} />
          ) : section === "Categories" ? (
            <Categories categories={categories} products={products} />
          ) : section === "Enquiries" ? (
            <Enquiries enquiries={enquiries} onDelete={deleteEnquiry} />
          ) : (
            <Overview
              products={products}
              enquiryCount={enquiries.length}
              loading={loading}
              onRefresh={() => loadData(token)}
              onProducts={() => setSection("Products")}
              onEnquiries={() => setSection("Enquiries")}
            />
          )}
        </div>
      </div>
      {deleteTarget && (
        <div className={styles.modalBackdrop}>
          <section className={styles.confirm} role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
            <p className={styles.kicker}>Confirm action</p>
            <h2 id="delete-title">Delete product?</h2>
            <p>Remove “{deleteTarget.name}” from the database? This action cannot be undone.</p>
            <div className={styles.formActions}>
              <button className={styles.dangerButton} onClick={() => confirmDelete(deleteTarget)}>Delete product</button>
              <button className={styles.textButton} onClick={() => setDeleteTarget(null)}>Cancel</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function AdminLogin({ onLogin }: { onLogin: (token: string, username: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setError(body?.detail ?? "Invalid username or password.");
        return;
      }
      const data: { access_token: string; username: string } = await response.json();
      onLogin(data.access_token, data.username);
    } catch {
      setError("Could not reach the authentication server. Make sure the backend is running.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className={styles.loginPage}>
      <form className={styles.loginCard} onSubmit={handleSubmit}>
        <p className={styles.kicker}>Vet Health Pharma</p>
        <h1>Admin sign in</h1>
        <p>Sign in with your administrator credentials to manage products.</p>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <label>
          Username
          <input
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => { setUsername(event.target.value); if (error) setError(""); }}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => { setPassword(event.target.value); if (error) setError(""); }}
            required
          />
        </label>
        <button className={styles.primaryButton} type="submit" disabled={submitting}>
          {submitting ? "Signing in…" : "Sign in"}
        </button>
        <Link href="/">Return to public site</Link>
      </form>
    </main>
  );
}

function Overview({
  products,
  enquiryCount,
  loading,
  onRefresh,
  onProducts,
  onEnquiries,
}: {
  products: AdminProduct[];
  enquiryCount: number;
  loading: boolean;
  onRefresh: () => void;
  onProducts: () => void;
  onEnquiries: () => void;
}) {
  if (loading) return <div className={styles.loading} role="status">Loading overview…</div>;
  return (
    <section aria-labelledby="overview-title">
      <div className={styles.panelHeading}>
        <div>
          <p className={styles.kicker}>Workspace overview</p>
          <h1 id="overview-title">Dashboard</h1>
        </div>
        <button className={styles.outlineButton} onClick={onRefresh}>
          <RefreshCw aria-hidden="true" size={16} />
          Refresh
        </button>
      </div>
      <div className={styles.stats}>
        <button onClick={onProducts}>
          <span>Products</span>
          <strong>{products.length}</strong>
          <small>Active in database</small>
        </button>
        <button onClick={onEnquiries}>
          <span>Enquiries</span>
          <strong>{enquiryCount}</strong>
          <small>Received via contact form</small>
        </button>
        <div>
          <span>Categories</span>
          <strong>{new Set(products.map((product) => product.category)).size}</strong>
          <small>Across active products</small>
        </div>
      </div>
    </section>
  );
}

function Categories({ categories, products }: { categories: string[]; products: AdminProduct[] }) {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeading}>
        <div>
          <p className={styles.kicker}>Catalog taxonomy</p>
          <h1>Categories</h1>
        </div>
      </div>
      {categories.length ? (
        <ul className={styles.categoryList}>
          {categories.map((category) => (
            <li key={category}>
              <strong>{category}</strong>
              <span>{products.filter((product) => product.category === category).length} products</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <h2>No categories</h2>
          <p>Categories will appear here when added to products.</p>
        </div>
      )}
    </section>
  );
}

function Enquiries({ enquiries, onDelete }: { enquiries: ApiEnquiry[]; onDelete: (id: string) => void }) {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeading}>
        <div>
          <p className={styles.kicker}>Incoming messages</p>
          <h1>Enquiries</h1>
        </div>
      </div>
      {enquiries.length ? (
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">From</th>
                <th scope="col">Type / Subject</th>
                <th scope="col">Message</th>
                <th scope="col">Date</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id}>
                  <td>
                    <strong>{enquiry.name}</strong>
                    <span>{enquiry.email}</span>
                    {enquiry.phone && <span>{enquiry.phone}</span>}
                    {enquiry.company && <span>{enquiry.company}</span>}
                  </td>
                  <td>
                    <span className={styles.status}>{enquiry.enquiry_type}</span>
                    {enquiry.subject && <div>{enquiry.subject}</div>}
                  </td>
                  <td>{enquiry.message}</td>
                  <td>{new Date(enquiry.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className={styles.rowActions}>
                      <button
                        aria-label={`Delete enquiry from ${enquiry.name}`}
                        onClick={() => onDelete(enquiry.id)}
                      >
                        <Trash2 aria-hidden="true" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.empty}>
          <Mail aria-hidden="true" size={24} />
          <h2>No enquiries yet</h2>
          <p>Submitted enquiries will appear here.</p>
        </div>
      )}
    </section>
  );
}
