import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/site/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Vet Health Pharma. Preview the enquiry form; messages are not sent or stored yet.",
};

export default function ContactPage() {
  return <Suspense fallback={<main id="main-content" aria-busy="true">Preparing the enquiry form…</main>}><ContactForm /></Suspense>;
}
