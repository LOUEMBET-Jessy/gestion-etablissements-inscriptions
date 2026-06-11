import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap, Layers } from "lucide-react";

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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getFiliereDetail } from "@/lib/data/public";

export default async function FilierePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { filiere, classes, matieres } = await getFiliereDetail(id);

  if (!filiere) notFound();

  const etablissement = filiere.etablissements;
  const ville = etablissement?.villes;
  const province = ville?.provinces;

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
                {province && (
                  <>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href={`/provinces/${province.id}`}>{province.nom}</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </>
                )}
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
                <BreadcrumbItem>
                  <BreadcrumbPage>{filiere.nom}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="mt-4 flex flex-wrap items-start gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent/40 text-accent-foreground">
                <BookOpen className="size-7" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-bold tracking-tight">{filiere.nom}</h1>
                  {filiere.niveau && <Badge variant="secondary">{filiere.niveau}</Badge>}
                  {filiere.code && <Badge variant="outline">{filiere.code}</Badge>}
                </div>
                {etablissement && (
                  <p className="mt-2 text-muted-foreground">
                    {etablissement.nom}
                    {ville ? ` · ${ville.nom}` : ""}
                  </p>
                )}
                {filiere.description && (
                  <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
                    {filiere.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <Layers className="size-5 text-primary" />
                Classes
              </h2>
              {classes.length === 0 ? (
                <p className="mt-4 text-muted-foreground">Aucune classe référencée.</p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {classes.map((classe) => (
                    <Link key={classe.id} href={`/classes/${classe.id}`}>
                      <Card className="group h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <GraduationCap className="size-5" />
                            </span>
                            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                          </div>
                          <CardTitle className="mt-3 text-lg">{classe.nom}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap items-center gap-2">
                            {classe.niveau && <Badge variant="secondary">{classe.niveau}</Badge>}
                            {classe.annees_academiques && (
                              <Badge
                                variant={
                                  classe.annees_academiques.est_active ? "success" : "outline"
                                }
                              >
                                {classe.annees_academiques.libelle}
                              </Badge>
                            )}
                          </div>
                          {classe.capacite && (
                            <p className="mt-3 text-sm text-muted-foreground">
                              Capacité : {classe.capacite} étudiants
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold">Programme des matières</h2>
              {matieres.length === 0 ? (
                <p className="mt-4 text-muted-foreground">Aucune matière référencée.</p>
              ) : (
                <Card className="mt-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Matière</TableHead>
                        <TableHead className="text-right">Vol. horaire</TableHead>
                        <TableHead className="text-right">Crédits</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {matieres.map((matiere) => (
                        <TableRow key={matiere.id}>
                          <TableCell className="font-medium">
                            {matiere.nom}
                            {matiere.code && (
                              <span className="ml-2 text-xs text-muted-foreground">
                                {matiere.code}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            {matiere.volume_horaire ? `${matiere.volume_horaire} h` : "—"}
                          </TableCell>
                          <TableCell className="text-right">
                            {matiere.credits ?? "—"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Card>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
