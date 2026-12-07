import React from "react";
import { isAdminAuthenticated } from "@/lib/auth";
import { getBookings, getSiteContent } from "@/lib/storage";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Portal",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLogin />;
  }

  const [content, bookings] = await Promise.all([
    getSiteContent(),
    getBookings(),
  ]);

  return (
    <AdminDashboard initialContent={content} initialBookings={bookings} />
  );
}
