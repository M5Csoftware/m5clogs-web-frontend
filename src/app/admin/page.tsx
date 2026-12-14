import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getAdminSession } from "@/lib/adminAuth";
import { readAdminStore } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | M5C Logs.in",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const initialData = session.authenticated ? readAdminStore() : null;

  return (
    <AdminDashboard
      initialAuthenticated={session.authenticated}
      initialUsername={session.username}
      initialData={initialData}
    />
  );
}
