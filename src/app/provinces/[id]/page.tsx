import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, MapPin } from "lucide-react";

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
import { getProvinceDetail } from "@/lib/data/public";

export default async function ProvincePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { province, villes } = await getProvinceDetail(id);

  if (!province) notFound();

  const totalEtablissements = villes.reduce((acc, v) => acc + (v.etablissements?.length ?? 0), 0);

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
                <BreadcrumbItem>
                  <BreadcrumbPage>{province.nom}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="size-7" />
              </span>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Province du {province.nom}</h1>
                <p className="text-muted-foreground">
                  Chef-lieu : {province.chef_lieu} · {totalEtablissements} établissement
                  {totalEtablissements > 1 ? "s" : ""} d&apos;enseignement supérieur
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {villes.length === 0 && (
            <p className="text-muted-foreground">Aucune ville référencée pour cette province.</p>
          )}

          <div className="space-y-10">
            {villes.map((ville) => (
              <div key={ville.id}>
                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  {ville.nom}
                  <Badge variant="secondary">
                    {ville.etablissements?.length ?? 0} établissement
                    {(ville.etablissements?.length ?? 0) > 1 ? "s" : ""}
                  </Badge>
                </h2>

                {(ville.etablissements?.length ?? 0) === 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Aucun établissement référencé dans cette ville pour le moment.
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {ville.etablissements!.map((etab) => (
                      <Link key={etab.id} href={`/etablissements/${etab.id}`}>
                        <Card className="group h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Building2 className="size-5" />
                              </span>
                              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                            </div>
                            <CardTitle className="mt-3 text-lg">{etab.nom}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap items-center gap-2">
                              {etab.sigle && <Badge>{etab.sigle}</Badge>}
                              {etab.type && <Badge variant="outline">{etab.type}</Badge>}
                            </div>
                            {etab.description && (
                              <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                                {etab.description}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
