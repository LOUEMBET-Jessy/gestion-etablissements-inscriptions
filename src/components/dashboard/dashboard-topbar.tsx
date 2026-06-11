import Link from "next/link";
import { GraduationCap, LogOut, Menu, UserCircle } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { NAV_ITEMS, ROLE_LABELS } from "@/lib/dashboard-nav";
import { logout } from "@/lib/actions/auth";
import type { Tables } from "@/lib/database.types";

type Profile = Tables<"profiles"> & {
  etablissements: { id: string; nom: string; sigle: string | null } | null;
};

export function DashboardTopbar({ profile }: { profile: Profile }) {
  const initials =
    `${profile.prenoms?.[0] ?? ""}${profile.nom?.[0] ?? ""}`.toUpperCase() || "?";
  const fullName = [profile.prenoms, profile.nom].filter(Boolean).join(" ") || profile.email;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/85 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="size-5" />
            <span className="sr-only">Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <GraduationCap className="size-5 text-primary" />
              Portail des Inscriptions
            </SheetTitle>
          </SheetHeader>
          <div className="px-4">
            <SidebarNav items={NAV_ITEMS[profile.role]} />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex-1">
        {profile.etablissements && (
          <p className="text-sm font-medium text-muted-foreground">
            {profile.etablissements.sigle ?? profile.etablissements.nom}
          </p>
        )}
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex h-auto items-center gap-2 px-2 py-1.5">
            <Avatar className="size-8">
              <AvatarImage src={profile.photo_url ?? undefined} alt={fullName ?? ""} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium sm:inline">{fullName}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <p className="font-medium">{fullName}</p>
            <p className="text-xs font-normal text-muted-foreground">
              {ROLE_LABELS[profile.role]}
            </p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/dashboard/profil">
              <UserCircle />
              Mon profil
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <form action={logout}>
            <DropdownMenuItem asChild variant="destructive">
              <button type="submit" className="w-full cursor-pointer">
                <LogOut />
                Déconnexion
              </button>
            </DropdownMenuItem>
          </form>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
