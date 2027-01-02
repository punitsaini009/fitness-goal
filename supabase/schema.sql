-- GOAL FITNESS — Supabase-Only Auth, Database & Private Storage Schema
-- Replace all occurrences of <YOUR_OWNER_USER_ID> with your single owner Auth User UUID.

create extension if not exists "pgcrypto";

create table if not exists public.gallery_media (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 500),
  category text not null check (
    category in (
      'Home Training',
      'Fitness Activities',
      'Personal Training',
      'Exercise Demonstrations',
      'Training Environment'
    )
  ),
  media_type text not null check (media_type in ('image', 'video')),
  storage_bucket text not null default 'goal-fitness-media',
  storage_path text,
  secure_url text, -- nullable: expiring signed URLs are NEVER stored permanently
  thumbnail_url text,
  format text,
  bytes bigint,
  width integer,
  height integer,
  duration numeric,
  is_published boolean not null default false,
  uploaded_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_gallery_media_bucket_path
  on public.gallery_media (storage_bucket, storage_path)
  where storage_path is not null;

create index if not exists idx_gallery_media_published_created
  on public.gallery_media (is_published, created_at desc);

create index if not exists idx_gallery_media_published_lookup
  on public.gallery_media (storage_bucket, storage_path, is_published)
  where is_published = true;

create or replace function public.handle_gallery_media_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_gallery_media_updated_at on public.gallery_media;
create trigger set_gallery_media_updated_at
  before update on public.gallery_media
  for each row
  execute function public.handle_gallery_media_updated_at();

alter table public.gallery_media enable row level security;

grant select on public.gallery_media to anon;
grant select, insert, update, delete on public.gallery_media to authenticated;

-- Private Storage bucket (public = false)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'goal-fitness-media',
  'goal-fitness-media',
  false,
  104857600,
  array[
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/heic',
    'image/heif',
    'video/mp4',
    'video/webm',
    'video/quicktime',
    'video/x-m4v'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Storage RLS policies on storage.objects
drop policy if exists "Public can read published goal-fitness-media" on storage.objects;
drop policy if exists "Owner can read all goal-fitness-media" on storage.objects;
drop policy if exists "Owner can upload goal-fitness-media" on storage.objects;
drop policy if exists "Owner can update goal-fitness-media" on storage.objects;
drop policy if exists "Owner can delete goal-fitness-media" on storage.objects;

create policy "Public can read published goal-fitness-media"
  on storage.objects
  for select
  to anon, authenticated
  using (
    bucket_id = 'goal-fitness-media'
    and exists (
      select 1
      from public.gallery_media gm
      where gm.storage_bucket = storage.objects.bucket_id
        and gm.storage_path = storage.objects.name
        and gm.is_published = true
    )
  );

create policy "Owner can read all goal-fitness-media"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'goal-fitness-media'
    and auth.uid() = '<YOUR_OWNER_USER_ID>'::uuid
  );

create policy "Owner can upload goal-fitness-media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'goal-fitness-media'
    and auth.uid() = '<YOUR_OWNER_USER_ID>'::uuid
  );

create policy "Owner can update goal-fitness-media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'goal-fitness-media'
    and auth.uid() = '<YOUR_OWNER_USER_ID>'::uuid
  )
  with check (
    bucket_id = 'goal-fitness-media'
    and auth.uid() = '<YOUR_OWNER_USER_ID>'::uuid
  );

create policy "Owner can delete goal-fitness-media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'goal-fitness-media'
    and auth.uid() = '<YOUR_OWNER_USER_ID>'::uuid
  );
