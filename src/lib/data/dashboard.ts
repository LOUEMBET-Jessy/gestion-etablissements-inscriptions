import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/database.types";

export async function getCurrentProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, etablissements(id, nom, sigle)")
    .eq("id", user.id)
    .single();

  return profile;
}

type Profile = Tables<"profiles">;

export async function getDashboardStats(profile: Profile) {
  const supabase = await createClient();

  switch (profile.role) {
    case "super_admin": {
      const [provinces, villes, etablissements, etudiants, enseignants] = await Promise.all([
        supabase.from("provinces").select("id", { count: "exact", head: true }),
        supabase.from("villes").select("id", { count: "exact", head: true }),
        supabase.from("etablissements").select("id", { count: "exact", head: true }),
        supabase.from("etudiants").select("id", { count: "exact", head: true }),
        supabase.from("enseignants").select("id", { count: "exact", head: true }),
      ]);

      return {
        role: "super_admin" as const,
        provinces: provinces.count ?? 0,
        villes: villes.count ?? 0,
        etablissements: etablissements.count ?? 0,
        etudiants: etudiants.count ?? 0,
        enseignants: enseignants.count ?? 0,
      };
    }

    case "admin_etablissement": {
      const etablissementId = profile.etablissement_id;
      if (!etablissementId) {
        return { role: "admin_etablissement" as const, filieres: 0, classes: 0, etudiants: 0, enseignants: 0, matieres: 0, inscriptionsEnAttente: 0 };
      }

      const [filieres, etudiants, enseignants] = await Promise.all([
        supabase.from("filieres").select("id", { count: "exact", head: true }).eq("etablissement_id", etablissementId),
        supabase.from("etudiants").select("id", { count: "exact", head: true }).eq("etablissement_id", etablissementId),
        supabase.from("enseignants").select("id", { count: "exact", head: true }).eq("etablissement_id", etablissementId),
      ]);

      const { data: filiereIds } = await supabase
        .from("filieres")
        .select("id")
        .eq("etablissement_id", etablissementId);
      const ids = (filiereIds ?? []).map((f) => f.id);

      let classesCount = 0;
      let matieresCount = 0;
      let inscriptionsEnAttente = 0;

      if (ids.length > 0) {
        const [classes, matieres] = await Promise.all([
          supabase.from("classes").select("id", { count: "exact", head: true }).in("filiere_id", ids),
          supabase.from("matieres").select("id", { count: "exact", head: true }).in("filiere_id", ids),
        ]);
        classesCount = classes.count ?? 0;
        matieresCount = matieres.count ?? 0;

        const { data: classeIds } = await supabase.from("classes").select("id").in("filiere_id", ids);
        const cIds = (classeIds ?? []).map((c) => c.id);
        if (cIds.length > 0) {
          const inscriptions = await supabase
            .from("inscriptions")
            .select("id", { count: "exact", head: true })
            .in("classe_id", cIds)
            .eq("statut", "en_attente");
          inscriptionsEnAttente = inscriptions.count ?? 0;
        }
      }

      return {
        role: "admin_etablissement" as const,
        filieres: filieres.count ?? 0,
        classes: classesCount,
        etudiants: etudiants.count ?? 0,
        enseignants: enseignants.count ?? 0,
        matieres: matieresCount,
        inscriptionsEnAttente,
      };
    }

    case "enseignant": {
      const { data: affectations } = await supabase
        .from("affectations")
        .select("id, classe_id, matieres(nom), classes(nom)")
        .eq("enseignant_id", profile.id);

      const affectationIds = (affectations ?? []).map((a) => a.id);
      let coursCount = 0;
      if (affectationIds.length > 0) {
        const cours = await supabase
          .from("cours_documents")
          .select("id", { count: "exact", head: true })
          .in("affectation_id", affectationIds);
        coursCount = cours.count ?? 0;
      }

      const classesUniques = new Set((affectations ?? []).map((a) => a.classe_id));

      return {
        role: "enseignant" as const,
        affectations: affectations ?? [],
        nbClasses: classesUniques.size,
        nbCours: coursCount,
      };
    }

    case "etudiant": {
      const { data: parcours } = await supabase
        .from("parcours")
        .select(
          "*, classes(id, nom, niveau), filieres(id, nom), annees_academiques(libelle, est_active)"
        )
        .eq("etudiant_id", profile.id)
        .order("created_at", { ascending: false });

      const { data: inscriptions } = await supabase
        .from("inscriptions")
        .select("*, classes(nom), annees_academiques(libelle)")
        .eq("etudiant_id", profile.id)
        .order("created_at", { ascending: false });

      const parcoursActif = (parcours ?? []).find((p) => p.annees_academiques?.est_active) ?? parcours?.[0] ?? null;

      let nbCours = 0;
      if (parcoursActif?.classe_id) {
        const { data: affectations } = await supabase
          .from("affectations")
          .select("id")
          .eq("classe_id", parcoursActif.classe_id);
        const ids = (affectations ?? []).map((a) => a.id);
        if (ids.length > 0) {
          const cours = await supabase
            .from("cours_documents")
            .select("id", { count: "exact", head: true })
            .in("affectation_id", ids);
          nbCours = cours.count ?? 0;
        }
      }

      return {
        role: "etudiant" as const,
        parcours: parcours ?? [],
        parcoursActif,
        inscriptions: inscriptions ?? [],
        nbCours,
      };
    }
  }
}
