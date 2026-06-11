-- ============================================================================
-- Données de référence et jeu de démonstration
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Les 9 provinces du Gabon
-- ----------------------------------------------------------------------------
insert into public.provinces (id, nom, chef_lieu) values
  ('10000000-0000-0000-0000-000000000001', 'Estuaire', 'Libreville'),
  ('10000000-0000-0000-0000-000000000002', 'Haut-Ogooué', 'Franceville'),
  ('10000000-0000-0000-0000-000000000003', 'Moyen-Ogooué', 'Lambaréné'),
  ('10000000-0000-0000-0000-000000000004', 'Ngounié', 'Mouila'),
  ('10000000-0000-0000-0000-000000000005', 'Nyanga', 'Tchibanga'),
  ('10000000-0000-0000-0000-000000000006', 'Ogooué-Ivindo', 'Makokou'),
  ('10000000-0000-0000-0000-000000000007', 'Ogooué-Lolo', 'Koulamoutou'),
  ('10000000-0000-0000-0000-000000000008', 'Ogooué-Maritime', 'Port-Gentil'),
  ('10000000-0000-0000-0000-000000000009', 'Woleu-Ntem', 'Oyem');

-- ----------------------------------------------------------------------------
-- 2. Villes (chefs-lieux + quelques villes notables)
-- ----------------------------------------------------------------------------
insert into public.villes (id, province_id, nom) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Libreville'),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Owendo'),
  ('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000002', 'Franceville'),
  ('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000003', 'Lambaréné'),
  ('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000004', 'Mouila'),
  ('20000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000005', 'Tchibanga'),
  ('20000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000006', 'Makokou'),
  ('20000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000007', 'Koulamoutou'),
  ('20000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000008', 'Port-Gentil'),
  ('20000000-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000009', 'Oyem');

-- ----------------------------------------------------------------------------
-- 3. Présentation du Ministère
-- ----------------------------------------------------------------------------
insert into public.ministere_info (titre, contenu) values (
  'Ministère de l''Enseignement Supérieur et de la Recherche Scientifique',
  'Le Ministère de l''Enseignement Supérieur et de la Recherche Scientifique a pour mission '
  || 'la définition, la mise en œuvre et le suivi de la politique du Gouvernement en matière '
  || 'd''enseignement supérieur, de recherche scientifique et d''innovation technologique sur '
  || 'l''ensemble du territoire de la République Gabonaise. Ce portail recense les '
  || 'établissements d''enseignement supérieur publics et privés répartis dans les 9 provinces '
  || 'du pays et permet la gestion des inscriptions des étudiants.'
);

-- ----------------------------------------------------------------------------
-- 4. Année académique active
-- ----------------------------------------------------------------------------
insert into public.annees_academiques (id, libelle, date_debut, date_fin, est_active) values
  ('40000000-0000-0000-0000-000000000001', '2025-2026', '2025-10-01', '2026-07-31', true);

-- ----------------------------------------------------------------------------
-- 5. Établissements (démonstration)
-- ----------------------------------------------------------------------------
insert into public.etablissements (id, ville_id, nom, sigle, type, description) values
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001',
   'Université Omar Bongo', 'UOB', 'Université',
   'Première université du Gabon, l''UOB regroupe plusieurs facultés (Lettres, Droit, '
   || 'Sciences, Économie) et accueille la majorité des étudiants du pays.'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001',
   'Université des Sciences de la Santé', 'USS', 'Université',
   'Établissement dédié à la formation des professionnels de santé : médecine, '
   || 'pharmacie, soins infirmiers et techniques médicales.'),
  ('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001',
   'École Normale Supérieure', 'ENS', 'Grande École',
   'Forme les enseignants du secondaire dans les différentes disciplines académiques.'),
  ('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000001',
   'Institut National des Sciences de Gestion', 'INSG', 'Institut',
   'Spécialisé dans les filières de gestion, comptabilité, finance et commerce international.'),
  ('30000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000001',
   'Institut Supérieur de Technologie', 'IST', 'Institut',
   'Forme des techniciens supérieurs et ingénieurs dans les filières industrielles et numériques.'),
  ('30000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000003',
   'Université des Sciences et Techniques de Masuku', 'USTM', 'Université',
   'Pôle universitaire scientifique et technique basé à Franceville.');

-- ----------------------------------------------------------------------------
-- 6. Filière de démonstration (UOB - Licence Informatique)
-- ----------------------------------------------------------------------------
insert into public.filieres (id, etablissement_id, nom, code, niveau, description) values
  ('50000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001',
   'Informatique', 'INFO', 'Licence',
   'Formation en développement logiciel, réseaux et systèmes d''information.');

insert into public.classes (id, filiere_id, annee_academique_id, nom, niveau, capacite) values
  ('60000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Informatique L1', 'L1', 60),
  ('60000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Informatique L2', 'L2', 50),
  ('60000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Informatique L3', 'L3', 40);

-- ----------------------------------------------------------------------------
-- 7. Matières (Licence Informatique)
-- ----------------------------------------------------------------------------
insert into public.matieres (id, filiere_id, nom, code, volume_horaire, credits) values
  ('70000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 'Algorithmique et Programmation', 'INFO101', 60, 6),
  ('70000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000001', 'Bases de Données', 'INFO102', 45, 5),
  ('70000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000001', 'Réseaux Informatiques', 'INFO103', 45, 5),
  ('70000000-0000-0000-0000-000000000004', '50000000-0000-0000-0000-000000000001', 'Mathématiques pour l''Informatique', 'INFO104', 45, 4),
  ('70000000-0000-0000-0000-000000000005', '50000000-0000-0000-0000-000000000001', 'Anglais Technique', 'INFO105', 30, 2);

-- ----------------------------------------------------------------------------
-- 8. Comptes de démonstration
--    Mot de passe pour tous les comptes : Demo123!
-- ----------------------------------------------------------------------------
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  recovery_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token
) values
  ('00000000-0000-0000-0000-000000000000', '80000000-0000-0000-0000-000000000001', 'authenticated', 'authenticated',
   'superadmin@enseignement-superieur.ga', crypt('Demo123!', gen_salt('bf')), now(), now(), now(),
   '{"provider":"email","providers":["email"]}',
   '{"role":"super_admin","nom":"Ministère","prenoms":"Administration"}',
   now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '80000000-0000-0000-0000-000000000002', 'authenticated', 'authenticated',
   'admin@uob.ga', crypt('Demo123!', gen_salt('bf')), now(), now(), now(),
   '{"provider":"email","providers":["email"]}',
   '{"role":"admin_etablissement","nom":"Ndong","prenoms":"Pierre","etablissement_id":"30000000-0000-0000-0000-000000000001"}',
   now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '80000000-0000-0000-0000-000000000003', 'authenticated', 'authenticated',
   'enseignant@uob.ga', crypt('Demo123!', gen_salt('bf')), now(), now(), now(),
   '{"provider":"email","providers":["email"]}',
   '{"role":"enseignant","nom":"Obame","prenoms":"Jean","etablissement_id":"30000000-0000-0000-0000-000000000001"}',
   now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '80000000-0000-0000-0000-000000000004', 'authenticated', 'authenticated',
   'etudiant@uob.ga', crypt('Demo123!', gen_salt('bf')), now(), now(), now(),
   '{"provider":"email","providers":["email"]}',
   '{"role":"etudiant","nom":"Mba","prenoms":"Alice","etablissement_id":"30000000-0000-0000-0000-000000000001"}',
   now(), now(), '', '', '', '');

insert into auth.identities (
  id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
) values
  (gen_random_uuid(), '80000000-0000-0000-0000-000000000001', '80000000-0000-0000-0000-000000000001',
   format('{"sub":"%s","email":"%s"}', '80000000-0000-0000-0000-000000000001', 'superadmin@enseignement-superieur.ga')::jsonb, 'email', now(), now(), now()),
  (gen_random_uuid(), '80000000-0000-0000-0000-000000000002', '80000000-0000-0000-0000-000000000002',
   format('{"sub":"%s","email":"%s"}', '80000000-0000-0000-0000-000000000002', 'admin@uob.ga')::jsonb, 'email', now(), now(), now()),
  (gen_random_uuid(), '80000000-0000-0000-0000-000000000003', '80000000-0000-0000-0000-000000000003',
   format('{"sub":"%s","email":"%s"}', '80000000-0000-0000-0000-000000000003', 'enseignant@uob.ga')::jsonb, 'email', now(), now(), now()),
  (gen_random_uuid(), '80000000-0000-0000-0000-000000000004', '80000000-0000-0000-0000-000000000004',
   format('{"sub":"%s","email":"%s"}', '80000000-0000-0000-0000-000000000004', 'etudiant@uob.ga')::jsonb, 'email', now(), now(), now());

-- Les profils sont créés automatiquement par le trigger on_auth_user_created.

-- ----------------------------------------------------------------------------
-- 9. Fiches enseignant / étudiant
-- ----------------------------------------------------------------------------
insert into public.enseignants (id, nom, prenoms, email, specialite, etablissement_id) values
  ('80000000-0000-0000-0000-000000000003', 'Obame', 'Jean', 'enseignant@uob.ga', 'Génie Logiciel', '30000000-0000-0000-0000-000000000001');

insert into public.etudiants (id, matricule, nom, prenoms, date_naissance, lieu_naissance, sexe, etablissement_id) values
  ('80000000-0000-0000-0000-000000000004', 'UOB-2025-0001', 'Mba', 'Alice', '2003-04-12', 'Libreville', 'F', '30000000-0000-0000-0000-000000000001');

-- ----------------------------------------------------------------------------
-- 10. Parcours et inscription de l'étudiant démo (Informatique L1, 2025-2026)
-- ----------------------------------------------------------------------------
insert into public.parcours (etudiant_id, etablissement_id, filiere_id, classe_id, annee_academique_id, statut) values
  ('80000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000001',
   '50000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000001',
   '40000000-0000-0000-0000-000000000001', 'en_cours');

insert into public.inscriptions (etudiant_id, classe_id, annee_academique_id, statut, montant) values
  ('80000000-0000-0000-0000-000000000004', '60000000-0000-0000-0000-000000000001',
   '40000000-0000-0000-0000-000000000001', 'validee', 150000);

-- ----------------------------------------------------------------------------
-- 11. Affectation enseignant <-> matière <-> classe
-- ----------------------------------------------------------------------------
insert into public.affectations (id, classe_id, matiere_id, enseignant_id, annee_academique_id) values
  ('90000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000001',
   '70000000-0000-0000-0000-000000000001', '80000000-0000-0000-0000-000000000003',
   '40000000-0000-0000-0000-000000000001');

-- ----------------------------------------------------------------------------
-- 12. Document de cours de démonstration
-- ----------------------------------------------------------------------------
insert into public.cours_documents (affectation_id, titre, description, fichier_url, type_fichier, created_by) values
  ('90000000-0000-0000-0000-000000000001', 'Introduction à l''algorithmique',
   'Support de cours - chapitre 1 : notions de base de l''algorithmique.',
   'cours/90000000-0000-0000-0000-000000000001/introduction-algorithmique.pdf',
   'application/pdf', '80000000-0000-0000-0000-000000000003');
