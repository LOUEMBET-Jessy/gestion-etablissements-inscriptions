import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardList,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  School,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentProfile, getDashboardStats } from "@/lib/data/dashboard";
import { ROLE_LABELS } from "@/lib/dashboard-nav";
import type { StatutInscription, StatutParcours } from "@/lib/database.types";

function StatCard({
  label,
  value,
  icon: Icon,
  href,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  href?: string;
}) {
  const content = (
    <Card className="transition-colors hover:border-primary/40">
      <CardContent className="flex items-center gap-4 px-6 py-5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <div>
          <p className="text-2xl font-semibold leading-tight">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );

  if (!href) return content;

  return (
    <Link href={href} className="block">
      {content}
    </Link>
  );
}

const STATUT_PARCOURS_LABELS: Record<StatutParcours, string> = {
  en_cours: "En cours",
  valide: "Validé",
  redouble: "Redoublement",
  abandonne: "Abandonné",
  diplome: "Diplômé",
};

const STATUT_PARCOURS_VARIANTS: Record<StatutParcours, "default" | "secondary" | "success" | "destructive" | "accent"> = {
  en_cours: "default",
  valide: "success",
  redouble: "accent",
  abandonne: "destructive",
  diplome: "success",
};

const STATUT_INSCRIPTION_LABELS: Record<StatutInscription, string> = {
  en_attente: "En attente",
  validee: "Validée",
  rejetee: "Rejetée",
};

const STATUT_INSCRIPTION_VARIANTS: Record<StatutInscription, "default" | "secondary" | "success" | "destructive" | "accent"> = {
  en_attente: "accent",
  validee: "success",
  rejetee: "destructive",
};

export default async function DashboardPage() {
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect("/connexion");
  }

  const stats = await getDashboardStats(profile);
  const fullName = [profile.prenoms, profile.nom].filter(Boolean).join(" ");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Bonjour{profile.prenoms ? `, ${profile.prenoms}` : fullName ? `, ${fullName}` : ""}
        </h1>
        <p className="text-muted-foreground">
          {ROLE_LABELS[profile.role]}
          {profile.etablissements ? ` · ${profile.etablissements.nom}` : ""}
        </p>
      </div>

      {stats?.role === "super_admin" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Provinces" value={stats.provinces} icon={MapPin} href="/dashboard/provinces" />
          <StatCard label="Villes" value={stats.villes} icon={Building2} href="/dashboard/provinces" />
          <StatCard label="Établissements" value={stats.etablissements} icon={School} href="/dashboard/etablissements" />
          <StatCard label="Étudiants" value={stats.etudiants} icon={GraduationCap} />
          <StatCard label="Enseignants" value={stats.enseignants} icon={Users} />
        </div>
      )}

      {stats?.role === "admin_etablissement" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Filières" value={stats.filieres} icon={Layers} href="/dashboard/filieres" />
          <StatCard label="Classes" value={stats.classes} icon={School} href="/dashboard/classes" />
          <StatCard label="Matières" value={stats.matieres} icon={BookOpen} href="/dashboard/matieres" />
          <StatCard label="Étudiants" value={stats.etudiants} icon={GraduationCap} href="/dashboard/etudiants" />
          <StatCard label="Enseignants" value={stats.enseignants} icon={Users} href="/dashboard/enseignants" />
          <StatCard
            label="Inscriptions en attente"
            value={stats.inscriptionsEnAttente}
            icon={ClipboardList}
            href="/dashboard/etudiants"
          />
        </div>
      )}

      {stats?.role === "enseignant" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard label="Classes assignées" value={stats.nbClasses} icon={School} href="/dashboard/mes-classes" />
            <StatCard label="Documents de cours publiés" value={stats.nbCours} icon={FileText} href="/dashboard/mes-cours" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mes affectations</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              {stats.affectations.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Aucune affectation pour le moment. Contactez l&apos;administration de votre établissement.
                </p>
              ) : (
                <ul className="divide-y">
                  {stats.affectations.map((a) => (
                    <li key={a.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <p className="font-medium">{a.matieres?.nom ?? "Matière"}</p>
                        <p className="text-muted-foreground">{a.classes?.nom ?? "Classe"}</p>
                      </div>
                      <Link
                        href="/dashboard/mes-cours"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        Gérer les cours
                        <ArrowRight className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {stats?.role === "etudiant" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard label="Documents de cours disponibles" value={stats.nbCours} icon={FileText} href="/dashboard/cours" />
            <StatCard label="Inscriptions" value={stats.inscriptions.length} icon={ClipboardList} href="/dashboard/parcours" />
            <StatCard label="Étapes du parcours" value={stats.parcours.length} icon={Layers} href="/dashboard/parcours" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mon parcours actuel</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              {!stats.parcoursActif ? (
                <p className="text-sm text-muted-foreground">
                  Aucun parcours enregistré pour le moment.
                </p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{stats.parcoursActif.classes?.nom ?? "Classe"}</p>
                    <p className="text-sm text-muted-foreground">
                      {stats.parcoursActif.filieres?.nom ?? "Filière"}
                      {stats.parcoursActif.annees_academiques?.libelle
                        ? ` · ${stats.parcoursActif.annees_academiques.libelle}`
                        : ""}
                    </p>
                  </div>
                  <Badge variant={STATUT_PARCOURS_VARIANTS[stats.parcoursActif.statut]}>
                    {STATUT_PARCOURS_LABELS[stats.parcoursActif.statut]}
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mes inscriptions</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              {stats.inscriptions.length === 0 ? (
                <p className="text-sm text-muted-foreground">Aucune inscription enregistrée.</p>
              ) : (
                <ul className="divide-y">
                  {stats.inscriptions.map((i) => (
                    <li key={i.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <p className="font-medium">{i.classes?.nom ?? "Classe"}</p>
                        <p className="text-muted-foreground">
                          {i.annees_academiques?.libelle ?? ""}
                        </p>
                      </div>
                      <Badge variant={STATUT_INSCRIPTION_VARIANTS[i.statut]}>
                        {STATUT_INSCRIPTION_LABELS[i.statut]}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
