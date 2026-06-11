import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { NAV_ITEMS, ROLE_LABELS } from "@/lib/dashboard-nav";
import type { AppRole } from "@/lib/database.types";

export function DashboardSidebar({ role }: { role: AppRole }) {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCap className="size-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">Portail des Inscriptions</span>
            <span className="text-[11px] text-sidebar-foreground/60">{ROLE_LABELS[role]}</span>
          </span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <SidebarNav items={NAV_ITEMS[role]} />
      </div>
    </aside>
  );
}
