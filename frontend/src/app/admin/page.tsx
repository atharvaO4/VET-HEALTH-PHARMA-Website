import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Admin preview",
  description: "UI-only administration preview for the Vet Health Pharma website.",
};

export default function AdminPage() {
  return <AdminShell />;
}
