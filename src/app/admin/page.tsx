import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import {
  decodeJwtUsername,
  getAdminToken,
  getBackendUrl,
} from "@/lib/adminAuth";
import type { AdminStoreData } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | M5C Logistics",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const token = await getAdminToken();
  const username = decodeJwtUsername(token);
  let initialAuthenticated = false;
  let initialData: AdminStoreData | null = null;

  if (token && username) {
    try {
      const res = await fetch(`${getBackendUrl()}/api/admin/data`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        initialData = (await res.json()) as AdminStoreData;
        initialAuthenticated = true;
      }
    } catch {
      // Backend unreachable; fall back to login screen
    }
  }

  return (
    <AdminDashboard
      initialAuthenticated={initialAuthenticated}
      initialUsername={username}
      initialData={initialData}
    />
  );
}
