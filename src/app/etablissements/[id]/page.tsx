import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Building2, Globe, GraduationCap, MapPin } from "lucide-react";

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
import { getEtablissementDetail } from "@/lib/data/public";

export default async function EtablissementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { etablissement, filieres } = await getEtablissementDetail(id);

  if (!etablissement) notFound();

  const ville = etablissement.villes;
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
                <BreadcrumbItem>
                  <BreadcrumbPage>{etablissement.sigle ?? etablissement.nom}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="mt-4 flex flex-wrap items-start gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Building2 className="size-7" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-bold tracking-tight">{etablissement.nom}</h1>
                  {etablissement.sigle && <Badge>{etablissement.sigle}</Badge>}
                  {etablissement.type && <Badge variant="outline">{etablissement.type}</Badge>}
                </div>
                {ville && (
                  <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="size-4" />
                    {ville.nom}
                    {province ? `, Province du ${province.nom}` : ""}
                  </p>
                )}
                {etablissement.description && (
                  <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
                    {etablissement.description}
                  </p>
                )}
                {etablissement.site_web && (
                  <a
                    href={etablissement.site_web}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <Globe className="size-4" />
                    {etablissement.site_web}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold">Filières</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {filieres.length} filière{filieres.length > 1 ? "s" : ""} proposée
            {filieres.length > 1 ? "s" : ""} par cet établissement.
          </p>

          {filieres.length === 0 ? (
            <p className="mt-6 text-muted-foreground">
              Aucune filière référencée pour le moment.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filieres.map((filiere) => (
                <Link key={filiere.id} href={`/filieres/${filiere.id}`}>
                  <Card className="group h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <span className="flex size-11 items-center justify-center rounded-lg bg-accent/40 text-accent-foreground">
                          <BookOpen className="size-5" />
                        </span>
                        <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                      <CardTitle className="mt-3 text-lg">{filiere.nom}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap items-center gap-2">
                        {filiere.niveau && <Badge variant="secondary">{filiere.niveau}</Badge>}
                        {filiere.code && <Badge variant="outline">{filiere.code}</Badge>}
                      </div>
                      {filiere.description && (
                        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                          {filiere.description}
                        </p>
                      )}
                      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <GraduationCap className="size-3.5" />
                        {filiere.classes?.length ?? 0} classe
                        {(filiere.classes?.length ?? 0) > 1 ? "s" : ""}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
