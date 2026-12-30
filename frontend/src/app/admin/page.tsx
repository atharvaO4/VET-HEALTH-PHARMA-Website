import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Admin",
  description: "Administration dashboard for the Vet Health Pharma website.",
};

export default function AdminPage() {
  return <AdminShell />;
}
