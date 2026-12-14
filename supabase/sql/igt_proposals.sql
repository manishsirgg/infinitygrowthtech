begin;
create table if not exists public.igt_proposals (
 id uuid primary key,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 brief_id uuid references public.igt_onboarding(id) on delete set null,
 client text not null, email text not null default '', title text not null,
 scope text not null default '', lines jsonb not null check(jsonb_typeof(lines)='array'),
 "discountPaise" bigint not null check("discountPaise">=0),
 "taxBps" integer not null check("taxBps" between 0 and 10000),
 valid_until date not null, terms text not null default '',
 status text not null default 'draft' check(status in ('draft','issued','accepted','declined','expired')),
 updated_by uuid references auth.users(id) on delete set null
);
alter table public.igt_proposals enable row level security;
revoke all on public.igt_proposals from public,anon,authenticated;
grant select,insert,update on public.igt_proposals to service_role;
create index if not exists igt_proposals_recent_idx on public.igt_proposals(created_at desc,id desc);
create index if not exists igt_proposals_brief_idx on public.igt_proposals(brief_id);
commit;
