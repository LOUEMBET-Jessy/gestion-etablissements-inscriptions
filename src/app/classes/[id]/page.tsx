import Link from "next/link";
import { notFound } from "next/navigation";
import { GraduationCap, User } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getClasseDetail } from "@/lib/data/public";

export default async function ClassePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { classe, affectations } = await getClasseDetail(id);

  if (!classe) notFound();

  const filiere = classe.filieres;
  const etablissement = filiere?.etablissements;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/">Accueil</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                {etablissement && (
                  <>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href={`/etablissements/${etablissement.id}`}>
                          {etablissement.sigle ?? etablissement.nom}
                        </Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </>
                )}
                {filiere && (
                  <>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href={`/filieres/${filiere.id}`}>{filiere.nom}</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </>
                )}
                <BreadcrumbItem>
                  <BreadcrumbPage>{classe.nom}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="size-7" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-bold tracking-tight">{classe.nom}</h1>
                  {classe.niveau && <Badge variant="secondary">{classe.niveau}</Badge>}
                  {classe.annees_academiques && (
                    <Badge variant={classe.annees_academiques.est_active ? "success" : "outline"}>
                      {classe.annees_academiques.libelle}
                    </Badge>
                  )}
                </div>
                {filiere && (
                  <p className="mt-2 text-muted-foreground">
                    {filiere.nom}
                    {etablissement ? ` · ${etablissement.nom}` : ""}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold">Matières & enseignants</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {affectations.length} matière{affectations.length > 1 ? "s" : ""} enseignée
            {affectations.length > 1 ? "s" : ""} dans cette classe pour l&apos;année en cours.
          </p>

          {affectations.length === 0 ? (
            <p className="mt-6 text-muted-foreground">
              Aucune affectation enseignant/matière n&apos;a encore été renseignée pour cette
              classe.
            </p>
          ) : (
            <Card className="mt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Matière</TableHead>
                    <TableHead>Enseignant</TableHead>
                    <TableHead className="text-right">Vol. horaire</TableHead>
                    <TableHead className="text-right">Crédits</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {affectations.map((affectation) => (
                    <TableRow key={affectation.id}>
                      <TableCell className="font-medium">
                        {affectation.matieres?.nom}
                        {affectation.matieres?.code && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            {affectation.matieres.code}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {affectation.enseignants ? (
                          <span className="inline-flex items-center gap-1.5">
                            <User className="size-3.5 text-muted-foreground" />
                            {affectation.enseignants.prenoms} {affectation.enseignants.nom}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">Non assigné</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {affectation.matieres?.volume_horaire
                          ? `${affectation.matieres.volume_horaire} h`
                          : "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        {affectation.matieres?.credits ?? "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
