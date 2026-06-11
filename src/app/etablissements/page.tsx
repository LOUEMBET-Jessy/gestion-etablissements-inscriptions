import Link from "next/link";
import { ArrowRight, Building2, MapPin, Search } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { searchEtablissements } from "@/lib/data/public";

export default async function EtablissementsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const etablissements = await searchEtablissements(q);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight">
              Établissements d&apos;enseignement supérieur
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Universités, instituts et grandes écoles publics et privés répartis sur
              l&apos;ensemble du territoire gabonais.
            </p>

            <form action="/etablissements" className="mt-6 flex max-w-xl gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  name="q"
                  defaultValue={q ?? ""}
                  placeholder="Nom ou sigle (UOB, USS, IST…)"
                  className="pl-9"
                />
              </div>
              <Button type="submit">Rechercher</Button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {etablissements.length === 0 ? (
            <p className="text-muted-foreground">
              Aucun établissement ne correspond à votre recherche.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {etablissements.map((etab) => (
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
                      {etab.villes && (
                        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                          <MapPin className="size-3.5" />
                          {etab.villes.nom}
                          {etab.villes.provinces ? `, ${etab.villes.provinces.nom}` : ""}
                        </p>
                      )}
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
