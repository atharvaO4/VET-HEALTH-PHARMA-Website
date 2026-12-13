"use client";

import { useState } from "react";
import Image from "next/image";
import type { AdminProduct } from "@/content/admin";
import styles from "./admin.module.css";

type Props = { product: AdminProduct | null; onSave: (product: AdminProduct) => void; onCancel: () => void };

export function AdminProductEditor({ product, onSave, onCancel }: Props) {
  const [preview, setPreview] = useState(product?.imageSrc ?? "");
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? "Category to be confirmed");
  const [description, setDescription] = useState(product?.description ?? "Product information pending approval.");
  const [composition, setComposition] = useState(product?.composition ?? "Composition details pending approval.");
  const [species, setSpecies] = useState(product?.targetSpecies ?? "Target species pending confirmation.");
  const [packSize, setPackSize] = useState(product?.packSize ?? "Pack size pending confirmation.");

  function handleImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({ id: product?.id ?? `demo-${Date.now()}`, name, category, description, composition, targetSpecies: species, packSize, imageSrc: preview });
  }

  return (
    <form className={styles.editor} onSubmit={handleSubmit}>
      <div className={styles.editorHeading}><div><p className={styles.kicker}>Catalog editor · Demo only</p><h2>{product ? "Edit product" : "Add product"}</h2></div><button type="button" className={styles.textButton} onClick={onCancel}>Cancel</button></div>
      <label>Product name<input required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Category<input required maxLength={80} value={category} onChange={(event) => setCategory(event.target.value)} /></label>
      <label>Description<textarea required maxLength={500} value={description} onChange={(event) => setDescription(event.target.value)} rows={3} /></label>
      <div className={styles.formGrid}><label>Composition<input value={composition} onChange={(event) => setComposition(event.target.value)} maxLength={160} /></label><label>Target species<input value={species} onChange={(event) => setSpecies(event.target.value)} maxLength={120} /></label><label>Pack size<input value={packSize} onChange={(event) => setPackSize(event.target.value)} maxLength={120} /></label></div>
      <label>Product image<input type="file" accept="image/*" onChange={handleImage} /></label>
      {preview && <div className={styles.preview}><Image src={preview} alt="Product image preview" fill sizes="(max-width: 700px) 100vw, 320px" unoptimized /></div>}
      <div className={styles.formActions}><button className={styles.primaryButton} type="submit">Save demo product</button><button className={styles.textButton} type="button" onClick={onCancel}>Discard</button></div>
      <p className={styles.helper}>Changes are held in this browser session only and are not saved to a database.</p>
    </form>
  );
}
