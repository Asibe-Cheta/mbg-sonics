-- MBG Sonics distribution intake schema

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  artist_name text not null,
  track_title text not null,
  album_name text,
  genre text not null,
  release_date date not null,
  isrc_code text,
  spotify_link text,
  cover_art_url text not null,
  audio_file_url text not null,
  client_email text not null,
  client_phone text not null,
  notes text,
  status text not null default 'New' check (status in ('New', 'In Progress', 'Sent to Symphonic', 'Complete')),
  created_at timestamptz not null default now()
);

alter table public.submissions enable row level security;

-- All access to submissions happens through the server using the service role
-- key, so no anon/authenticated policies are defined here on purpose.

-- Storage buckets: private, admin-accessible only via service role.
insert into storage.buckets (id, name, public)
values ('cover-art', 'cover-art', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('audio-files', 'audio-files', false)
on conflict (id) do nothing;

-- No storage.objects policies are added for anon/authenticated roles, so the
-- buckets are only readable/writable via the service role key on the server.
