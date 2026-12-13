"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { publicPageCopy } from "@/content/public-pages";
import styles from "./contact-form.module.css";

type ContactFormProps = { defaultProduct?: string };

export function ContactForm({ defaultProduct = "" }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [product, setProduct] = useState(searchParams.get("product") ?? defaultProduct);
  const content = publicPageCopy.contact;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("success"), 450);
  }

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h1 className="font-serif">{content.title}</h1>
        <p>{content.description}</p>
      </div>
      <form className={styles.form} onSubmit={handleSubmit} onChange={() => status !== "idle" && setStatus("idle")}>
        <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>Product (optional)<input name="product" value={product} onChange={(event) => setProduct(event.target.value)} maxLength={160} /></label>
        <label>Your message<textarea name="message" required minLength={10} maxLength={2000} rows={5} /></label>
        {status === "error" && <p className={styles.error} role="alert">Please check the required fields and try again.</p>}
        {status === "success" && <p className={styles.success} role="status">Demo submitted successfully. No message was sent or stored.</p>}
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending preview…" : "Send enquiry"}<ArrowUpRight aria-hidden="true" size={18} /></button>
        <p className={styles.privacy}>This preview form does not transmit personal information.</p>
      </form>
    </main>
  );
}
