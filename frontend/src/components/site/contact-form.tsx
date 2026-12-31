"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Clock, Mail, Navigation, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/site/social-icons";
import { publicPageCopy } from "@/content/public-pages";
import { getContactDetails } from "@/lib/home-content";
import styles from "./contact-form.module.css";

type ContactFormProps = { defaultProduct?: string };

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

function ContactParamsSync({
  onSync,
}: {
  onSync: (type: string | null, subject: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const subjectParam = searchParams.get("subject") ?? searchParams.get("product");
  useEffect(() => {
    onSync(typeParam, subjectParam);
  }, [typeParam, subjectParam, onSync]);
  return null;
}

export function ContactForm({ defaultProduct = "" }: ContactFormProps) {
  const router = useRouter();
  const content = publicPageCopy.contact;
  const contact = getContactDetails();

  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [enquiryType, setEnquiryType] = useState("General Enquiry");
  const [subject, setSubject] = useState(defaultProduct);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setErrorMessage("Please check the required fields and try again.");
      setStatus("error");
      return;
    }
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      enquiry_type: enquiryType,
      subject: subject.trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    setStatus("sending");
    setErrorMessage("");
    try {
      const response = await fetch(`${API_BASE}/api/v1/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }
      router.push(`/thank-you?type=${encodeURIComponent(enquiryType)}`);
    } catch {
      setErrorMessage("Could not submit your enquiry right now. Please try again shortly.");
      setStatus("error");
    }
  }

  return (
    <main id="main-content" className={styles.page}>
      <Suspense fallback={null}>
        <ContactParamsSync
          onSync={(nextType, nextSubject) => {
            if (nextType) setEnquiryType(nextType);
            if (nextSubject) setSubject(nextSubject);
          }}
        />
      </Suspense>
      {/* 1. Full-Bleed Visual Banner */}
      <section className={styles.banner} aria-labelledby="contact-heading">
        <div className={styles.bannerMedia} aria-hidden="true">
          <Image
            src="/assets/facility.jpg"
            alt="VetHealth Pharma corporate operations (illustrative visual)"
            fill
            priority
            sizes="100vw"
            className="vet-photo-crop"
          />
          <div className={styles.bannerScrim} />
        </div>

        <div className={styles.bannerInner}>
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <div className={styles.bannerCopy}>
            <span className={styles.eyebrowLight}>{content.eyebrow}</span>
            <h1 id="contact-heading" className="font-serif">
              {content.title}
            </h1>
            <p>{content.description}</p>
          </div>
        </div>
      </section>

      <div className={styles.inner}>
        {/* 2. Quick Contact Strip */}
        <section className={styles.quickStrip} aria-label="Official contact channels">
          <div className={styles.quickCard}>
            <span className={styles.quickIcon} aria-hidden="true">
              <Mail size={18} />
            </span>
            <div>
              <strong>Email Us</strong>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </div>

          <div className={styles.quickCard}>
            <span className={styles.quickIcon} aria-hidden="true">
              <Phone size={18} />
            </span>
            <div>
              <strong>Call Us</strong>
              <span>{contact.phone}</span>
            </div>
          </div>

          <div className={styles.quickCard}>
            <span className={styles.quickIcon} aria-hidden="true">
              <Clock size={18} />
            </span>
            <div>
              <strong>Business Hours</strong>
              <span>{contact.hours}</span>
            </div>
          </div>
        </section>

        {/* 3. Map-Shaped Location Showcase + Enquiry Form */}
        <section className={styles.mainGrid} aria-label="Location map and enquiry form">
          <div className={styles.mapColumn}>
            <div className={styles.mapShapeWrap}>
              <div className={styles.mapShape}>
                <iframe
                  title="VetHealth Pharma Location Map"
                  src="https://maps.google.com/maps?q=Atria+Business+Centre,+Phaltan+Road,+Kasba,+Baramati,+Pune+413102&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className={styles.mapFloatCard}>
                <div>
                  <span className={styles.floatEyebrow}>
                    <Navigation size={11} aria-hidden="true" />
                    <span>Our Location</span>
                  </span>
                  <strong>VetHealth Pharma Pvt Ltd</strong>
                  <p>{contact.address}</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Atria+Business+Centre,+Phaltan+Road,+Kasba,+Baramati,+Pune+413102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapOpenBtn}
                >
                  <span>Directions</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.socialBar}>
              <div>
                <span className={styles.socialEyebrow}>Follow VetHealth Pharma</span>
                <strong>Connect with our team on social channels</strong>
              </div>
              <div className={styles.socialRow}>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VetHealth Pharma on LinkedIn"
                  className={styles.socialIcon}
                >
                  <LinkedInIcon size={17} />
                </a>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VetHealth Pharma on Facebook"
                  className={styles.socialIcon}
                >
                  <FacebookIcon size={17} />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VetHealth Pharma on Instagram"
                  className={styles.socialIcon}
                >
                  <InstagramIcon size={17} />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VetHealth Pharma on YouTube"
                  className={styles.socialIcon}
                >
                  <YouTubeIcon size={17} />
                </a>
              </div>
            </div>
          </div>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            onChange={() => status !== "idle" && setStatus("idle")}
          >
            <div className={styles.formHead}>
              <span className={styles.pillTag}>Enquiry Form</span>
              <h2 className="font-serif">Send us a message</h2>
            </div>

            <div className={styles.row2}>
              <label>
                Name *
                <input name="name" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                Email *
                <input type="email" name="email" autoComplete="email" required maxLength={254} />
              </label>
            </div>

            <div className={styles.row2}>
              <label>
                Phone
                <input type="tel" name="phone" autoComplete="tel" maxLength={30} />
              </label>
              <label>
                Company
                <input name="company" autoComplete="organization" maxLength={140} />
              </label>
            </div>

            <div className={styles.row2}>
              <label>
                Enquiry Type *
                <select
                  name="enquiryType"
                  value={enquiryType}
                  onChange={(event) => setEnquiryType(event.target.value)}
                >
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Product Enquiry">Product Enquiry</option>
                  <option value="Distributor Enquiry">Distributor Enquiry</option>
                </select>
              </label>
              <label>
                Subject *
                <input
                  name="subject"
                  required
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  maxLength={160}
                />
              </label>
            </div>

            <label>
              Message *
              <textarea name="message" required minLength={10} maxLength={2000} rows={5} />
            </label>

            {status === "error" && (
              <p className={styles.error} role="alert">
                {errorMessage || "Please check the required fields and try again."}
              </p>
            )}

            <button type="submit" disabled={status === "sending"}>
              <span>{status === "sending" ? "Submitting…" : "Submit Enquiry"}</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </button>
            <p className={styles.privacy}>
              Your enquiry will be stored securely and shared with our team so we can respond to you.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
