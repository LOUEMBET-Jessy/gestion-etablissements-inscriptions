import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  GraduationCap,
  Landmark,
  MapPin,
  Search,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getMinistereInfo, getProvincesWithCounts } from "@/lib/data/public";

export default async function Home() {
  const [provinces, ministere] = await Promise.all([
    getProvincesWithCounts(),
    getMinistereInfo(),
  ]);

  const totalEtablissements = provinces.reduce((acc, p) => acc + p.nbEtablissements, 0);
  const totalVilles = provinces.reduce((acc, p) => acc + p.nbVilles, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b bg-linear-to-b from-primary/5 via-background to-background">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                <Landmark className="size-3.5 text-primary" />
                République Gabonaise · Ministère de l&apos;Enseignement Supérieur
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Portail des inscriptions dans les{" "}
                <span className="text-primary">grandes écoles</span> du Gabon
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-balance">
                Découvrez les universités, instituts et grandes écoles répartis dans les 9
                provinces du pays : filières, classes, matières, enseignants et inscriptions,
                réunis sur une seule plateforme.
              </p>

              <form action="/etablissements" className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    name="q"
                    placeholder="Rechercher un établissement (UOB, USS, IST…)"
                    className="h-12 pl-9 text-base"
                  />
                </div>
                <Button type="submit" size="lg" className="h-12">
                  Rechercher
                  <ArrowRight className="size-4" />
                </Button>
              </form>

              <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
                <Stat icon={MapPin} value="9" label="Provinces" />
                <Stat icon={Building2} value={`${totalEtablissements}+`} label="Établissements" />
                <Stat icon={GraduationCap} value={`${totalVilles}`} label="Villes universitaires" />
              </div>
            </div>
          </div>
        </section>

        {/* Provinces grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explorez par province
            </h2>
            <p className="mt-3 text-muted-foreground">
              Le Gabon compte 9 provinces. Sélectionnez-en une pour découvrir les établissements
              d&apos;enseignement supérieur qui s&apos;y trouvent.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {provinces.map((province) => (
              <Link key={province.id} href={`/provinces/${province.id}`}>
                <Card className="group h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <MapPin className="size-5" />
                      </span>
                      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                    </div>
                    <CardTitle className="mt-3 text-xl">{province.nom}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Chef-lieu : {province.chef_lieu}</span>
                    <span className="font-medium text-foreground">
                      {province.nbEtablissements} établissement
                      {province.nbEtablissements > 1 ? "s" : ""}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Ministère */}
        <section id="ministere" className="border-t bg-muted/30">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
            <div className="lg:col-span-2">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Landmark className="size-6" />
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                {ministere?.titre ?? "Ministère de l'Enseignement Supérieur"}
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/etablissements">
                    <Building2 className="size-4" />
                    Voir les établissements
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/inscription">
                    <Users className="size-4" />
                    Créer un compte étudiant
                  </Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-3">
              <p className="text-base leading-relaxed text-muted-foreground">
                {ministere?.contenu}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FeatureCard
                  icon={Building2}
                  title="Établissements"
                  description="Universités, instituts et grandes écoles publics et privés."
                />
                <FeatureCard
                  icon={BookOpen}
                  title="Filières & classes"
                  description="Programmes, matières et supports de cours par classe."
                />
                <FeatureCard
                  icon={Users}
                  title="Suivi des étudiants"
                  description="Parcours académique, inscriptions et dossiers numériques."
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border bg-background/60 px-2 py-4 shadow-sm backdrop-blur">
      <Icon className="size-5 text-primary" />
      <span className="text-2xl font-bold">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border bg-background p-4 shadow-sm">
      <Icon className="size-5 text-primary" />
      <h3 className="mt-3 text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
