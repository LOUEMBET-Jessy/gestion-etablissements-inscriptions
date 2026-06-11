import { createClient } from "@/lib/supabase/server";

export async function getMinistereInfo() {
  const supabase = await createClient();
  const { data } = await supabase.from("ministere_info").select("*").limit(1).maybeSingle();
  return data;
}

export async function getProvincesWithCounts() {
  const supabase = await createClient();
  const { data: provinces } = await supabase
    .from("provinces")
    .select("*, villes(id, etablissements(id))")
    .order("nom");

  return (provinces ?? []).map((p) => {
    const villes = p.villes ?? [];
    const nbEtablissements = villes.reduce(
      (acc, v) => acc + (v.etablissements?.length ?? 0),
      0
    );
    return {
      id: p.id,
      nom: p.nom,
      chef_lieu: p.chef_lieu,
      nbVilles: villes.length,
      nbEtablissements,
    };
  });
}

export async function getProvinceDetail(id: string) {
  const supabase = await createClient();
  const { data: province } = await supabase.from("provinces").select("*").eq("id", id).single();

  const { data: villes } = await supabase
    .from("villes")
    .select("*, etablissements(id, nom, sigle, type, logo_url, description)")
    .eq("province_id", id)
    .order("nom");

  return { province, villes: villes ?? [] };
}

export async function getEtablissementDetail(id: string) {
  const supabase = await createClient();
  const { data: etablissement } = await supabase
    .from("etablissements")
    .select("*, villes(*, provinces(*))")
    .eq("id", id)
    .single();

  const { data: filieres } = await supabase
    .from("filieres")
    .select("*, classes(id, nom, niveau)")
    .eq("etablissement_id", id)
    .order("nom");

  return { etablissement, filieres: filieres ?? [] };
}

export async function getFiliereDetail(id: string) {
  const supabase = await createClient();
  const { data: filiere } = await supabase
    .from("filieres")
    .select("*, etablissements(id, nom, sigle, ville_id, villes(nom, provinces(id, nom)))")
    .eq("id", id)
    .single();

  const { data: classes } = await supabase
    .from("classes")
    .select("*, annees_academiques(libelle, est_active)")
    .eq("filiere_id", id)
    .order("nom");

  const { data: matieres } = await supabase
    .from("matieres")
    .select("*")
    .eq("filiere_id", id)
    .order("nom");

  return { filiere, classes: classes ?? [], matieres: matieres ?? [] };
}

export async function getClasseDetail(id: string) {
  const supabase = await createClient();
  const { data: classe } = await supabase
    .from("classes")
    .select(
      "*, annees_academiques(libelle, est_active), filieres(id, nom, code, etablissements(id, nom, sigle))"
    )
    .eq("id", id)
    .single();

  const { data: affectations } = await supabase
    .from("affectations")
    .select("*, matieres(id, nom, code, volume_horaire, credits), enseignants(id, nom, prenoms, specialite)")
    .eq("classe_id", id);

  return { classe, affectations: affectations ?? [] };
}

export async function getEtablissementsForSelect() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("etablissements")
    .select("id, nom, sigle")
    .order("nom");

  return data ?? [];
}

export async function searchEtablissements(query?: string) {
  const supabase = await createClient();
  let request = supabase
    .from("etablissements")
    .select("*, villes(nom, provinces(id, nom))")
    .order("nom");

  if (query) {
    request = request.or(`nom.ilike.%${query}%,sigle.ilike.%${query}%`);
  }

  const { data } = await request;
  return data ?? [];
}
