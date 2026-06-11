import { redirect } from "next/navigation";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { getCurrentProfile } from "@/lib/data/dashboard";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect("/connexion");
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar role={profile.role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar profile={profile} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
