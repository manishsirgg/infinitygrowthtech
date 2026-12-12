begin;
create table if not exists public.igt_insights (
 slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug)<=100),
 title text not null check(length(title) between 1 and 180),
 category text not null check(length(category) between 1 and 100),
 summary text not null check(length(summary) between 1 and 500),
 sections jsonb not null check(jsonb_typeof(sections)='array'),
 service text not null,
 status text not null default 'draft' check(status in ('draft','published')),
 updated_at timestamptz not null default now(),
 published_at timestamptz,
 updated_by uuid references auth.users(id) on delete set null,
 check(status <> 'published' or published_at is not null)
);
alter table public.igt_insights enable row level security;
revoke all on public.igt_insights from public, anon, authenticated;
grant select,insert,update on public.igt_insights to service_role;
commit;
