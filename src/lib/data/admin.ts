import { createClient } from "@/lib/supabase/server";

export async function getProvincesAdminList() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("provinces")
    .select("*, villes(id, nom, etablissements(id))")
    .order("nom");

  return (data ?? []).map((p) => ({
    id: p.id,
    nom: p.nom,
    chef_lieu: p.chef_lieu,
    villes: (p.villes ?? [])
      .map((v) => ({
        id: v.id,
        nom: v.nom,
        nbEtablissements: v.etablissements?.length ?? 0,
      }))
      .sort((a, b) => a.nom.localeCompare(b.nom)),
  }));
}

export async function getProvinceWithVilles(id: string) {
  const supabase = await createClient();
  const { data: province } = await supabase
    .from("provinces")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  const { data: villes } = await supabase
    .from("villes")
    .select("*, etablissements(id)")
    .eq("province_id", id)
    .order("nom");

  return {
    province,
    villes: (villes ?? []).map((v) => ({
      id: v.id,
      nom: v.nom,
      province_id: v.province_id,
      nbEtablissements: v.etablissements?.length ?? 0,
    })),
  };
}

export async function getVilleWithProvince(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("villes")
    .select("*, provinces(id, nom), etablissements(id)")
    .eq("id", id)
    .maybeSingle();

  return data;
}

export async function getProvincesForSelect() {
  const supabase = await createClient();
  const { data } = await supabase.from("provinces").select("id, nom").order("nom");
  return data ?? [];
}

export async function getVillesGroupedByProvince() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("provinces")
    .select("id, nom, villes(id, nom)")
    .order("nom");

  return (data ?? []).map((p) => ({
    id: p.id,
    nom: p.nom,
    villes: (p.villes ?? []).slice().sort((a, b) => a.nom.localeCompare(b.nom)),
  }));
}

export async function getEtablissementsAdminList() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("etablissements")
    .select("*, villes(id, nom, provinces(id, nom)), filieres(id)")
    .order("nom");

  return (data ?? []).map((e) => ({
    ...e,
    nbFilieres: e.filieres?.length ?? 0,
  }));
}

export async function getEtablissementForEdit(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("etablissements")
    .select("*, filieres(id), etudiants(id), enseignants(id)")
    .eq("id", id)
    .maybeSingle();

  return data;
}

export async function getAnneesAcademiques() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("annees_academiques")
    .select("*, classes(id)")
    .order("libelle", { ascending: false });

  return (data ?? []).map((a) => ({
    ...a,
    nbClasses: a.classes?.length ?? 0,
  }));
}

export async function getAnnee(id: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("annees_academiques").select("*").eq("id", id).maybeSingle();
  return data;
}
