"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { animalCategories } from "@/content/corporate";
import styles from "@/components/site/contact-form.module.css";

export function PartnershipForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [category, setCategory] = useState(
    searchParams.get("category") ?? animalCategories[0].name
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      router.push("/thank-you?type=Partnership+Enquiry");
    }, 350);
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      onChange={() => status !== "idle" && setStatus("idle")}
    >
      <h2>Partnership Enquiry Form</h2>

      <div className={styles.row2}>
        <label>
          Full Name *
          <input name="fullName" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          Company Name *
          <input name="companyName" autoComplete="organization" required maxLength={160} />
        </label>
      </div>

      <div className={styles.row2}>
        <label>
          Business Type *
          <select name="businessType" required defaultValue="Distributor">
            <option value="Distributor">Distributor</option>
            <option value="Veterinary Clinic / Hospital">Veterinary Clinic / Hospital</option>
            <option value="Institutional Buyer">Institutional Buyer</option>
            <option value="Pharmaceutical Collaborator">Pharmaceutical Collaborator</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label>
          Interested Product Category *
          <select
            name="productCategory"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          >
            {animalCategories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
            <option value="Full Portfolio">Full Portfolio</option>
          </select>
        </label>
      </div>

      <div className={styles.row2}>
        <label>
          Country *
          <input name="country" autoComplete="country-name" required maxLength={100} />
        </label>
        <label>
          State / City *
          <input name="region" required maxLength={120} />
        </label>
      </div>

      <div className={styles.row2}>
        <label>
          Email Address *
          <input type="email" name="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          Phone Number *
          <input type="tel" name="phone" autoComplete="tel" required maxLength={30} />
        </label>
      </div>

      <label>
        Message *
        <textarea name="message" required minLength={10} maxLength={2000} rows={4} />
      </label>

      {status === "error" && (
        <p className={styles.error} role="alert">
          Please check all required fields and try again.
        </p>
      )}

      <button type="submit" disabled={status === "sending"}>
        <span>{status === "sending" ? "Submitting preview…" : "Submit Enquiry"}</span>
        <ArrowUpRight aria-hidden="true" size={17} />
      </button>
      <p className={styles.privacy}>
        Preview mode: form inputs are validated locally and do not yet transmit or store business information.
      </p>
    </form>
  );
}
