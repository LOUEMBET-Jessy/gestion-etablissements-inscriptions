-- ============================================================================
-- Fonctions utilitaires + Row Level Security
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Fonctions utilitaires (security definer => bypass RLS, search_path verrouillé)
-- ----------------------------------------------------------------------------
create or replace function public.current_role()
returns public.app_role
language sql stable security definer set search_path = '' as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.current_etablissement_id()
returns uuid
language sql stable security definer set search_path = '' as $$
  select etablissement_id from public.profiles where id = auth.uid();
$$;

create or replace function public.is_super_admin()
returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'super_admin'
  );
$$;

create or replace function public.is_admin_of(p_etablissement_id uuid)
returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_super_admin() or exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin_etablissement' and etablissement_id = p_etablissement_id
  );
$$;

create or replace function public.filiere_etablissement_id(p_filiere_id uuid)
returns uuid
language sql stable security definer set search_path = '' as $$
  select etablissement_id from public.filieres where id = p_filiere_id;
$$;

create or replace function public.classe_etablissement_id(p_classe_id uuid)
returns uuid
language sql stable security definer set search_path = '' as $$
  select f.etablissement_id
  from public.classes c
  join public.filieres f on f.id = c.filiere_id
  where c.id = p_classe_id;
$$;

create or replace function public.affectation_etablissement_id(p_affectation_id uuid)
returns uuid
language sql stable security definer set search_path = '' as $$
  select public.classe_etablissement_id(classe_id)
  from public.affectations where id = p_affectation_id;
$$;

create or replace function public.is_enseignant_of_affectation(p_affectation_id uuid)
returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.affectations where id = p_affectation_id and enseignant_id = auth.uid()
  );
$$;

create or replace function public.is_etudiant_in_affectation(p_affectation_id uuid)
returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.affectations a
    join public.parcours p
      on p.classe_id = a.classe_id and p.annee_academique_id = a.annee_academique_id
    where a.id = p_affectation_id and p.etudiant_id = auth.uid()
  );
$$;

-- Empêche un utilisateur non-admin de modifier son propre rôle / établissement
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_super_admin() and public.current_role() <> 'admin_etablissement' then
    new.role = old.role;
    new.etablissement_id = old.etablissement_id;
  end if;
  return new;
end;
$$;

create trigger protect_profile_fields_trigger
  before update on public.profiles
  for each row execute procedure public.protect_profile_fields();

-- ----------------------------------------------------------------------------
-- Activation RLS
-- ----------------------------------------------------------------------------
alter table public.provinces enable row level security;
alter table public.villes enable row level security;
alter table public.etablissements enable row level security;
alter table public.annees_academiques enable row level security;
alter table public.filieres enable row level security;
alter table public.classes enable row level security;
alter table public.profiles enable row level security;
alter table public.etudiants enable row level security;
alter table public.enseignants enable row level security;
alter table public.parcours enable row level security;
alter table public.inscriptions enable row level security;
alter table public.matieres enable row level security;
alter table public.affectations enable row level security;
alter table public.cours_documents enable row level security;
alter table public.ministere_info enable row level security;

-- ----------------------------------------------------------------------------
-- Provinces / Villes : lecture publique, écriture super_admin
-- ----------------------------------------------------------------------------
create policy "provinces_select" on public.provinces for select using (true);
create policy "provinces_insert" on public.provinces for insert with check (public.is_super_admin());
create policy "provinces_update" on public.provinces for update using (public.is_super_admin()) with check (public.is_super_admin());
create policy "provinces_delete" on public.provinces for delete using (public.is_super_admin());

create policy "villes_select" on public.villes for select using (true);
create policy "villes_insert" on public.villes for insert with check (public.is_super_admin());
create policy "villes_update" on public.villes for update using (public.is_super_admin()) with check (public.is_super_admin());
create policy "villes_delete" on public.villes for delete using (public.is_super_admin());

-- ----------------------------------------------------------------------------
-- Établissements : lecture publique, création/suppression super_admin,
-- mise à jour par super_admin ou admin de l'établissement
-- ----------------------------------------------------------------------------
create policy "etablissements_select" on public.etablissements for select using (true);
create policy "etablissements_insert" on public.etablissements for insert with check (public.is_super_admin());
create policy "etablissements_update" on public.etablissements for update using (public.is_admin_of(id)) with check (public.is_admin_of(id));
create policy "etablissements_delete" on public.etablissements for delete using (public.is_super_admin());

-- ----------------------------------------------------------------------------
-- Années académiques : lecture publique, écriture super_admin
-- ----------------------------------------------------------------------------
create policy "annees_select" on public.annees_academiques for select using (true);
create policy "annees_insert" on public.annees_academiques for insert with check (public.is_super_admin());
create policy "annees_update" on public.annees_academiques for update using (public.is_super_admin()) with check (public.is_super_admin());
create policy "annees_delete" on public.annees_academiques for delete using (public.is_super_admin());

-- ----------------------------------------------------------------------------
-- Filières / Classes / Matières / Affectations : lecture publique,
-- écriture par admin de l'établissement concerné (ou super_admin)
-- ----------------------------------------------------------------------------
create policy "filieres_select" on public.filieres for select using (true);
create policy "filieres_insert" on public.filieres for insert with check (public.is_admin_of(etablissement_id));
create policy "filieres_update" on public.filieres for update using (public.is_admin_of(etablissement_id)) with check (public.is_admin_of(etablissement_id));
create policy "filieres_delete" on public.filieres for delete using (public.is_admin_of(etablissement_id));

create policy "classes_select" on public.classes for select using (true);
create policy "classes_insert" on public.classes for insert with check (public.is_admin_of(public.filiere_etablissement_id(filiere_id)));
create policy "classes_update" on public.classes for update using (public.is_admin_of(public.filiere_etablissement_id(filiere_id))) with check (public.is_admin_of(public.filiere_etablissement_id(filiere_id)));
create policy "classes_delete" on public.classes for delete using (public.is_admin_of(public.filiere_etablissement_id(filiere_id)));

create policy "matieres_select" on public.matieres for select using (true);
create policy "matieres_insert" on public.matieres for insert with check (public.is_admin_of(public.filiere_etablissement_id(filiere_id)));
create policy "matieres_update" on public.matieres for update using (public.is_admin_of(public.filiere_etablissement_id(filiere_id))) with check (public.is_admin_of(public.filiere_etablissement_id(filiere_id)));
create policy "matieres_delete" on public.matieres for delete using (public.is_admin_of(public.filiere_etablissement_id(filiere_id)));

create policy "affectations_select" on public.affectations for select using (true);
create policy "affectations_insert" on public.affectations for insert with check (public.is_admin_of(public.classe_etablissement_id(classe_id)));
create policy "affectations_update" on public.affectations for update using (public.is_admin_of(public.classe_etablissement_id(classe_id))) with check (public.is_admin_of(public.classe_etablissement_id(classe_id)));
create policy "affectations_delete" on public.affectations for delete using (public.is_admin_of(public.classe_etablissement_id(classe_id)));

-- ----------------------------------------------------------------------------
-- Ministère info : lecture publique, écriture super_admin
-- ----------------------------------------------------------------------------
create policy "ministere_info_select" on public.ministere_info for select using (true);
create policy "ministere_info_insert" on public.ministere_info for insert with check (public.is_super_admin());
create policy "ministere_info_update" on public.ministere_info for update using (public.is_super_admin()) with check (public.is_super_admin());
create policy "ministere_info_delete" on public.ministere_info for delete using (public.is_super_admin());

-- ----------------------------------------------------------------------------
-- Profiles
-- ----------------------------------------------------------------------------
create policy "profiles_select_own" on public.profiles for select using (id = auth.uid());
create policy "profiles_select_admin" on public.profiles for select using (public.is_admin_of(etablissement_id));
create policy "profiles_update_own" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles_update_admin" on public.profiles for update using (public.is_admin_of(etablissement_id)) with check (public.is_admin_of(etablissement_id));

-- ----------------------------------------------------------------------------
-- Étudiants : visibles par eux-mêmes, l'admin de leur établissement,
-- et les enseignants qui interviennent dans leur classe
-- ----------------------------------------------------------------------------
create policy "etudiants_select_self" on public.etudiants for select using (id = auth.uid());
create policy "etudiants_select_admin" on public.etudiants for select using (public.is_admin_of(etablissement_id));
create policy "etudiants_select_enseignant" on public.etudiants for select using (
  public.current_role() = 'enseignant' and exists (
    select 1 from public.parcours p
    join public.affectations a on a.classe_id = p.classe_id and a.annee_academique_id = p.annee_academique_id
    where p.etudiant_id = etudiants.id and a.enseignant_id = auth.uid()
  )
);
create policy "etudiants_insert_admin" on public.etudiants for insert with check (public.is_admin_of(etablissement_id));
create policy "etudiants_update_admin" on public.etudiants for update using (public.is_admin_of(etablissement_id)) with check (public.is_admin_of(etablissement_id));
create policy "etudiants_delete_admin" on public.etudiants for delete using (public.is_admin_of(etablissement_id));

-- ----------------------------------------------------------------------------
-- Enseignants : annuaire public (lecture), écriture par admin / l'enseignant lui-même
-- ----------------------------------------------------------------------------
create policy "enseignants_select" on public.enseignants for select using (true);
create policy "enseignants_insert_admin" on public.enseignants for insert with check (public.is_admin_of(etablissement_id));
create policy "enseignants_update_admin" on public.enseignants for update using (public.is_admin_of(etablissement_id)) with check (public.is_admin_of(etablissement_id));
create policy "enseignants_update_self" on public.enseignants for update using (id = auth.uid()) with check (id = auth.uid());
create policy "enseignants_delete_admin" on public.enseignants for delete using (public.is_admin_of(etablissement_id));

-- ----------------------------------------------------------------------------
-- Parcours académique
-- ----------------------------------------------------------------------------
create policy "parcours_select_self" on public.parcours for select using (etudiant_id = auth.uid());
create policy "parcours_select_admin" on public.parcours for select using (public.is_admin_of(etablissement_id));
create policy "parcours_select_enseignant" on public.parcours for select using (
  public.current_role() = 'enseignant' and exists (
    select 1 from public.affectations a
    where a.classe_id = parcours.classe_id
      and a.annee_academique_id = parcours.annee_academique_id
      and a.enseignant_id = auth.uid()
  )
);
create policy "parcours_insert_admin" on public.parcours for insert with check (public.is_admin_of(etablissement_id));
create policy "parcours_update_admin" on public.parcours for update using (public.is_admin_of(etablissement_id)) with check (public.is_admin_of(etablissement_id));
create policy "parcours_delete_admin" on public.parcours for delete using (public.is_admin_of(etablissement_id));

-- ----------------------------------------------------------------------------
-- Inscriptions : l'étudiant peut consulter / créer sa propre demande,
-- l'admin de l'établissement valide / gère
-- ----------------------------------------------------------------------------
create policy "inscriptions_select_self" on public.inscriptions for select using (etudiant_id = auth.uid());
create policy "inscriptions_select_admin" on public.inscriptions for select using (public.is_admin_of(public.classe_etablissement_id(classe_id)));
create policy "inscriptions_insert_self" on public.inscriptions for insert with check (etudiant_id = auth.uid());
create policy "inscriptions_insert_admin" on public.inscriptions for insert with check (public.is_admin_of(public.classe_etablissement_id(classe_id)));
create policy "inscriptions_update_admin" on public.inscriptions for update using (public.is_admin_of(public.classe_etablissement_id(classe_id))) with check (public.is_admin_of(public.classe_etablissement_id(classe_id)));
create policy "inscriptions_delete_admin" on public.inscriptions for delete using (public.is_admin_of(public.classe_etablissement_id(classe_id)));

-- ----------------------------------------------------------------------------
-- Documents de cours : visibles par les membres de la classe (étudiants,
-- enseignant titulaire) et l'administration de l'établissement
-- ----------------------------------------------------------------------------
create policy "cours_select" on public.cours_documents for select using (
  public.is_admin_of(public.affectation_etablissement_id(affectation_id))
  or public.is_enseignant_of_affectation(affectation_id)
  or public.is_etudiant_in_affectation(affectation_id)
);
create policy "cours_insert" on public.cours_documents for insert with check (
  public.is_admin_of(public.affectation_etablissement_id(affectation_id))
  or public.is_enseignant_of_affectation(affectation_id)
);
create policy "cours_update" on public.cours_documents for update using (
  public.is_admin_of(public.affectation_etablissement_id(affectation_id))
  or public.is_enseignant_of_affectation(affectation_id)
) with check (
  public.is_admin_of(public.affectation_etablissement_id(affectation_id))
  or public.is_enseignant_of_affectation(affectation_id)
);
create policy "cours_delete" on public.cours_documents for delete using (
  public.is_admin_of(public.affectation_etablissement_id(affectation_id))
  or public.is_enseignant_of_affectation(affectation_id)
);
