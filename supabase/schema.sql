-- Dossiê Oculto (Spyfall Multiplayer) — Esquema Supabase Storage para sincronização de artes 2:3
-- O multiplayer em tempo real funciona via Supabase Realtime (Presence + Broadcast).

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'card-art',
  'card-art',
  true,
  5242880,
  array['image/webp', 'image/png', 'image/jpeg']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Políticas de Storage para leitura pública e upload/upsert das cartas 2:3
-- (Upsert no Supabase Storage exige SELECT + INSERT + UPDATE)
drop policy if exists "card_art_public_read" on storage.objects;
create policy "card_art_public_read"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'card-art');

drop policy if exists "card_art_public_insert" on storage.objects;
create policy "card_art_public_insert"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'card-art');

drop policy if exists "card_art_public_update" on storage.objects;
create policy "card_art_public_update"
on storage.objects
for update
to anon, authenticated
using (bucket_id = 'card-art')
with check (bucket_id = 'card-art');
