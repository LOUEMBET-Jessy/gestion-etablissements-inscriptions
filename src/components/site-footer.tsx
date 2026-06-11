import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="size-5" />
            </span>
            <span className="text-sm font-semibold">Portail des Inscriptions</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Plateforme officielle de gestion des inscriptions des établissements
            d&apos;enseignement supérieur de la République Gabonaise.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Navigation</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/etablissements" className="hover:text-foreground">
                Établissements
              </Link>
            </li>
            <li>
              <Link href="/#ministere" className="hover:text-foreground">
                Le Ministère
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Accès</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/connexion" className="hover:text-foreground">
                Connexion
              </Link>
            </li>
            <li>
              <Link href="/inscription" className="hover:text-foreground">
                Créer un compte
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Ministère de l&apos;Enseignement Supérieur et de la
        Recherche Scientifique — République Gabonaise
      </div>
    </footer>
  );
}
