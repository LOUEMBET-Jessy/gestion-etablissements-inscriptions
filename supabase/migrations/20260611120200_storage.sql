-- ============================================================================
-- Storage : buckets + policies
-- ============================================================================

create or replace function public.etudiant_etablissement_id(p_etudiant_id uuid)
returns uuid
language sql stable security definer set search_path = '' as $$
  select etablissement_id from public.etudiants where id = p_etudiant_id;
$$;

-- ----------------------------------------------------------------------------
-- Buckets
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 5242880, array['image/png','image/jpeg','image/webp']),
  ('cours', 'cours', false, 52428800, array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'image/png',
    'image/jpeg'
  ]),
  ('justificatifs', 'justificatifs', false, 10485760, array['application/pdf','image/png','image/jpeg'])
on conflict (id) do nothing;

-- ----------------------------------------------------------------------------
-- avatars : lecture publique. Écriture: chacun sur sa propre photo
-- (avatars/profiles/<user_id>/...) ou admin sur le logo de son
-- établissement (avatars/etablissements/<etablissement_id>/...)
-- ----------------------------------------------------------------------------
create policy "avatars_select" on storage.objects for select using (bucket_id = 'avatars');

create policy "avatars_insert" on storage.objects for insert with check (
  bucket_id = 'avatars' and (
    ((storage.foldername(name))[1] = 'profiles' and (storage.foldername(name))[2] = auth.uid()::text)
    or ((storage.foldername(name))[1] = 'etablissements' and public.is_admin_of(((storage.foldername(name))[2])::uuid))
  )
);

create policy "avatars_update" on storage.objects for update using (
  bucket_id = 'avatars' and (
    ((storage.foldername(name))[1] = 'profiles' and (storage.foldername(name))[2] = auth.uid()::text)
    or ((storage.foldername(name))[1] = 'etablissements' and public.is_admin_of(((storage.foldername(name))[2])::uuid))
  )
) with check (
  bucket_id = 'avatars' and (
    ((storage.foldername(name))[1] = 'profiles' and (storage.foldername(name))[2] = auth.uid()::text)
    or ((storage.foldername(name))[1] = 'etablissements' and public.is_admin_of(((storage.foldername(name))[2])::uuid))
  )
);

create policy "avatars_delete" on storage.objects for delete using (
  bucket_id = 'avatars' and (
    ((storage.foldername(name))[1] = 'profiles' and (storage.foldername(name))[2] = auth.uid()::text)
    or ((storage.foldername(name))[1] = 'etablissements' and public.is_admin_of(((storage.foldername(name))[2])::uuid))
  )
);

-- ----------------------------------------------------------------------------
-- cours : path = <affectation_id>/<fichier>. Visible par les membres de la
-- classe (étudiants inscrits, enseignant titulaire) et l'admin concerné.
-- ----------------------------------------------------------------------------
create policy "cours_files_select" on storage.objects for select using (
  bucket_id = 'cours' and (
    public.is_admin_of(public.affectation_etablissement_id(((storage.foldername(name))[1])::uuid))
    or public.is_enseignant_of_affectation(((storage.foldername(name))[1])::uuid)
    or public.is_etudiant_in_affectation(((storage.foldername(name))[1])::uuid)
  )
);

create policy "cours_files_insert" on storage.objects for insert with check (
  bucket_id = 'cours' and (
    public.is_admin_of(public.affectation_etablissement_id(((storage.foldername(name))[1])::uuid))
    or public.is_enseignant_of_affectation(((storage.foldername(name))[1])::uuid)
  )
);

create policy "cours_files_update" on storage.objects for update using (
  bucket_id = 'cours' and (
    public.is_admin_of(public.affectation_etablissement_id(((storage.foldername(name))[1])::uuid))
    or public.is_enseignant_of_affectation(((storage.foldername(name))[1])::uuid)
  )
) with check (
  bucket_id = 'cours' and (
    public.is_admin_of(public.affectation_etablissement_id(((storage.foldername(name))[1])::uuid))
    or public.is_enseignant_of_affectation(((storage.foldername(name))[1])::uuid)
  )
);

create policy "cours_files_delete" on storage.objects for delete using (
  bucket_id = 'cours' and (
    public.is_admin_of(public.affectation_etablissement_id(((storage.foldername(name))[1])::uuid))
    or public.is_enseignant_of_affectation(((storage.foldername(name))[1])::uuid)
  )
);

-- ----------------------------------------------------------------------------
-- justificatifs : path = <etudiant_id>/<fichier>. Visible par l'étudiant
-- concerné et l'admin de son établissement.
-- ----------------------------------------------------------------------------
create policy "justificatifs_select" on storage.objects for select using (
  bucket_id = 'justificatifs' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.is_admin_of(public.etudiant_etablissement_id(((storage.foldername(name))[1])::uuid))
  )
);

create policy "justificatifs_insert" on storage.objects for insert with check (
  bucket_id = 'justificatifs' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.is_admin_of(public.etudiant_etablissement_id(((storage.foldername(name))[1])::uuid))
  )
);

create policy "justificatifs_delete" on storage.objects for delete using (
  bucket_id = 'justificatifs' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.is_admin_of(public.etudiant_etablissement_id(((storage.foldername(name))[1])::uuid))
  )
);
