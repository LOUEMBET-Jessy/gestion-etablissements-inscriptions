import type { LucideIcon } from "lucide-react";
import {
  BookMarked,
  Building2,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Layers,
  MapPinned,
  Notebook,
  School,
  UserCog,
  Users,
} from "lucide-react";

import type { AppRole } from "@/lib/database.types";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: Record<AppRole, NavItem[]> = {
  super_admin: [
    { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/dashboard/provinces", label: "Provinces & villes", icon: MapPinned },
    { href: "/dashboard/etablissements", label: "Établissements", icon: Building2 },
    { href: "/dashboard/annees", label: "Années académiques", icon: ClipboardList },
  ],
  admin_etablissement: [
    { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/dashboard/filieres", label: "Filières", icon: Layers },
    { href: "/dashboard/classes", label: "Classes", icon: School },
    { href: "/dashboard/matieres", label: "Matières", icon: BookMarked },
    { href: "/dashboard/affectations", label: "Affectations", icon: ClipboardList },
    { href: "/dashboard/enseignants", label: "Enseignants", icon: UserCog },
    { href: "/dashboard/etudiants", label: "Étudiants", icon: Users },
  ],
  enseignant: [
    { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/dashboard/mes-classes", label: "Mes classes", icon: GraduationCap },
    { href: "/dashboard/mes-cours", label: "Mes cours", icon: Notebook },
  ],
  etudiant: [
    { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/dashboard/parcours", label: "Mon parcours", icon: FileText },
    { href: "/dashboard/cours", label: "Mes cours", icon: Notebook },
    { href: "/dashboard/profil", label: "Mon profil", icon: UserCog },
  ],
};

export const ROLE_LABELS: Record<AppRole, string> = {
  super_admin: "Super administrateur",
  admin_etablissement: "Administration d'établissement",
  enseignant: "Enseignant",
  etudiant: "Étudiant",
};
