-- ============================================================================
-- Portail de gestion des inscriptions - Schéma initial
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Enums
-- ----------------------------------------------------------------------------
create type public.app_role as enum ('super_admin', 'admin_etablissement', 'enseignant', 'etudiant');
create type public.sexe as enum ('M', 'F');
create type public.statut_parcours as enum ('en_cours', 'valide', 'redouble', 'abandonne', 'diplome');
create type public.statut_inscription as enum ('en_attente', 'validee', 'rejetee');

-- ----------------------------------------------------------------------------
-- Helper trigger: updated_at
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. Provinces (les 9 provinces du Gabon)
-- ----------------------------------------------------------------------------
create table public.provinces (
  id uuid primary key default gen_random_uuid(),
  nom text not null unique,
  chef_lieu text,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. Villes
-- ----------------------------------------------------------------------------
create table public.villes (
  id uuid primary key default gen_random_uuid(),
  province_id uuid not null references public.provinces(id) on delete cascade,
  nom text not null,
  created_at timestamptz not null default now(),
  unique (province_id, nom)
);
create index villes_province_id_idx on public.villes(province_id);

-- ----------------------------------------------------------------------------
-- 3. Établissements d'enseignement supérieur
-- ----------------------------------------------------------------------------
create table public.etablissements (
  id uuid primary key default gen_random_uuid(),
  ville_id uuid not null references public.villes(id) on delete cascade,
  nom text not null,
  sigle text,
  type text,
  description text,
  logo_url text,
  site_web text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index etablissements_ville_id_idx on public.etablissements(ville_id);
create trigger set_etablissements_updated_at
  before update on public.etablissements
  for each row execute procedure public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Années académiques
-- ----------------------------------------------------------------------------
create table public.annees_academiques (
  id uuid primary key default gen_random_uuid(),
  libelle text not null unique,
  date_debut date,
  date_fin date,
  est_active boolean not null default false,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 5. Filières
-- ----------------------------------------------------------------------------
create table public.filieres (
  id uuid primary key default gen_random_uuid(),
  etablissement_id uuid not null references public.etablissements(id) on delete cascade,
  nom text not null,
  code text,
  niveau text,
  description text,
  created_at timestamptz not null default now()
);
create index filieres_etablissement_id_idx on public.filieres(etablissement_id);

-- ----------------------------------------------------------------------------
-- 6. Classes
-- ----------------------------------------------------------------------------
create table public.classes (
  id uuid primary key default gen_random_uuid(),
  filiere_id uuid not null references public.filieres(id) on delete cascade,
  annee_academique_id uuid not null references public.annees_academiques(id),
  nom text not null,
  niveau text,
  capacite int,
  created_at timestamptz not null default now(),
  unique (filiere_id, annee_academique_id, nom)
);
create index classes_filiere_id_idx on public.classes(filiere_id);
create index classes_annee_id_idx on public.classes(annee_academique_id);

-- ----------------------------------------------------------------------------
-- 7. Profiles (extension de auth.users)
-- ----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'etudiant',
  nom text,
  prenoms text,
  email text,
  telephone text,
  photo_url text,
  etablissement_id uuid references public.etablissements(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index profiles_etablissement_id_idx on public.profiles(etablissement_id);
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- Création automatique du profil à l'inscription d'un utilisateur
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, role, nom, prenoms, etablissement_id)
  values (
    new.id,
    new.email,
    coalesce((new.raw_user_meta_data->>'role')::public.app_role, 'etudiant'),
    new.raw_user_meta_data->>'nom',
    new.raw_user_meta_data->>'prenoms',
    nullif(new.raw_user_meta_data->>'etablissement_id', '')::uuid
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 8. Étudiants
-- ----------------------------------------------------------------------------
create table public.etudiants (
  id uuid primary key references public.profiles(id) on delete cascade,
  matricule text not null unique,
  nom text not null,
  prenoms text not null,
  date_naissance date,
  lieu_naissance text,
  sexe public.sexe,
  photo_url text,
  etablissement_id uuid not null references public.etablissements(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index etudiants_etablissement_id_idx on public.etudiants(etablissement_id);

-- ----------------------------------------------------------------------------
-- 9. Enseignants
-- ----------------------------------------------------------------------------
create table public.enseignants (
  id uuid primary key references public.profiles(id) on delete cascade,
  nom text not null,
  prenoms text not null,
  email text,
  telephone text,
  specialite text,
  photo_url text,
  etablissement_id uuid not null references public.etablissements(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index enseignants_etablissement_id_idx on public.enseignants(etablissement_id);

-- ----------------------------------------------------------------------------
-- 10. Parcours académique (historique du cursus d'un étudiant)
-- ----------------------------------------------------------------------------
create table public.parcours (
  id uuid primary key default gen_random_uuid(),
  etudiant_id uuid not null references public.etudiants(id) on delete cascade,
  etablissement_id uuid not null references public.etablissements(id),
  filiere_id uuid not null references public.filieres(id),
  classe_id uuid not null references public.classes(id),
  annee_academique_id uuid not null references public.annees_academiques(id),
  statut public.statut_parcours not null default 'en_cours',
  created_at timestamptz not null default now(),
  unique (etudiant_id, annee_academique_id)
);
create index parcours_etudiant_id_idx on public.parcours(etudiant_id);
create index parcours_classe_id_idx on public.parcours(classe_id);

-- ----------------------------------------------------------------------------
-- 11. Inscriptions (par année académique)
-- ----------------------------------------------------------------------------
create table public.inscriptions (
  id uuid primary key default gen_random_uuid(),
  etudiant_id uuid not null references public.etudiants(id) on delete cascade,
  classe_id uuid not null references public.classes(id),
  annee_academique_id uuid not null references public.annees_academiques(id),
  date_inscription date not null default current_date,
  statut public.statut_inscription not null default 'en_attente',
  document_url text,
  montant numeric(12,2),
  created_at timestamptz not null default now(),
  unique (etudiant_id, annee_academique_id)
);
create index inscriptions_etudiant_id_idx on public.inscriptions(etudiant_id);
create index inscriptions_classe_id_idx on public.inscriptions(classe_id);

-- ----------------------------------------------------------------------------
-- 12. Matières
-- ----------------------------------------------------------------------------
create table public.matieres (
  id uuid primary key default gen_random_uuid(),
  filiere_id uuid not null references public.filieres(id) on delete cascade,
  nom text not null,
  code text,
  volume_horaire int,
  credits int,
  created_at timestamptz not null default now()
);
create index matieres_filiere_id_idx on public.matieres(filiere_id);

-- ----------------------------------------------------------------------------
-- 13. Affectations (matière <-> classe <-> enseignant <-> année)
-- ----------------------------------------------------------------------------
create table public.affectations (
  id uuid primary key default gen_random_uuid(),
  classe_id uuid not null references public.classes(id) on delete cascade,
  matiere_id uuid not null references public.matieres(id) on delete cascade,
  enseignant_id uuid references public.enseignants(id) on delete set null,
  annee_academique_id uuid not null references public.annees_academiques(id),
  created_at timestamptz not null default now(),
  unique (classe_id, matiere_id, annee_academique_id)
);
create index affectations_classe_id_idx on public.affectations(classe_id);
create index affectations_enseignant_id_idx on public.affectations(enseignant_id);

-- ----------------------------------------------------------------------------
-- 14. Documents de cours
-- ----------------------------------------------------------------------------
create table public.cours_documents (
  id uuid primary key default gen_random_uuid(),
  affectation_id uuid not null references public.affectations(id) on delete cascade,
  titre text not null,
  description text,
  fichier_url text not null,
  type_fichier text,
  taille_fichier bigint,
  date_publication timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null
);
create index cours_documents_affectation_id_idx on public.cours_documents(affectation_id);

-- ----------------------------------------------------------------------------
-- 15. Présentation du Ministère (page d'accueil)
-- ----------------------------------------------------------------------------
create table public.ministere_info (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  contenu text,
  logo_url text,
  updated_at timestamptz not null default now()
);
create trigger set_ministere_info_updated_at
  before update on public.ministere_info
  for each row execute procedure public.set_updated_at();
