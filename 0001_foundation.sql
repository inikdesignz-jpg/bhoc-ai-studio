-- BHOC AI Studio, Phase 1 schema for Supabase.
-- Users read their own rows. Videos, jobs and clips are written only by the
-- server (service role), so storage keys and statuses cannot be forged.

create type job_status as enum ('uploading','queued','transcribing','analyzing',
  'selecting','editing','rendering','completed','failed');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

-- Kept apart from profiles so no one can promote themselves.
create table admins (user_id uuid primary key references auth.users on delete cascade);

create table branding (
  user_id uuid primary key references auth.users on delete cascade,
  org_name text, logo_key text, primary_color text, accent_color text,
  opening_title text, closing_message text, watermark boolean not null default false
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  rights_confirmed_at timestamptz,
  created_at timestamptz not null default now()
);

create table videos (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects on delete cascade,
  storage_key text not null unique,
  size_bytes bigint, duration_seconds numeric,
  -- No single language per video: each caption line records its own.
  expires_at timestamptz not null
);

create table jobs (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references videos on delete cascade,
  status job_status not null default 'queued',
  attempts int not null default 0,
  error text,
  locked_at timestamptz,
  created_at timestamptz not null default now()
);
-- Prevents duplicate active jobs for one video.
create unique index one_active_job on jobs (video_id)
  where status not in ('completed','failed');

create table clips (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references videos on delete cascade,
  start_seconds numeric not null, end_seconds numeric not null,
  title text,
  -- Lines as spoken, never auto-translated:
  -- [{"start":0.0,"end":2.5,"lang":"ht"|"fr"|"en","text":"..."}]
  captions jsonb,
  output_key text,
  check (end_seconds > start_seconds)
);

-- Configurable limits. Values are starting points to adjust.
create table settings (key text primary key, value jsonb not null);
insert into settings values
  ('max_upload_bytes','4294967296'), ('max_duration_seconds','7200'),
  ('monthly_minutes_per_user','300'), ('retention_days','7');

create function is_admin() returns boolean
  language sql stable security definer set search_path = public as
  $$ select exists (select 1 from admins where user_id = auth.uid()) $$;

create function handle_new_user() returns trigger
  language plpgsql security definer set search_path = public as
  $$ begin insert into profiles (id) values (new.id); return new; end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

alter table profiles enable row level security;
alter table admins enable row level security;
alter table branding enable row level security;
alter table projects enable row level security;
alter table videos enable row level security;
alter table jobs enable row level security;
alter table clips enable row level security;
alter table settings enable row level security;

create policy own_profile on profiles for all
  using (id = auth.uid()) with check (id = auth.uid());
create policy own_branding on branding for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_projects on projects for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy read_videos on videos for select using (
  exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()));
-- These two inherit the videos policy through the subquery.
create policy read_jobs on jobs for select using (
  is_admin() or exists (select 1 from videos v where v.id = video_id));
create policy read_clips on clips for select using (
  exists (select 1 from videos v where v.id = video_id));
create policy admin_settings on settings for all
  using (is_admin()) with check (is_admin());

-- Worker takes the next job without two workers getting the same one.
create function claim_job() returns setof jobs language sql as $$
  update jobs set status = 'transcribing', locked_at = now(), attempts = attempts + 1
  where id = (select id from jobs where status = 'queued'
              order by created_at for update skip locked limit 1)
  returning *;
$$;
revoke execute on function claim_job() from public, anon, authenticated;
grant execute on function claim_job() to service_role;
