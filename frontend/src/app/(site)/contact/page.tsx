import { ContactForm } from "@/components/site/contact-form";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact VetHealth Pharma Pvt Ltd in Baramati, Pune for product, distributor, and general enquiries.",
  path: "/contact",
  image: "/assets/facility.jpg",
});

export default function ContactPage() {
  return <ContactForm />;
}
