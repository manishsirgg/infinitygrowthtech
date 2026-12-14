begin;
create table if not exists public.igt_onboarding (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 name text not null, email text not null, phone text not null default '',
 business text not null, industry text not null default '', website text not null default '',
 service text not null check(service in ('website','marketing','social','search','media','automation','other')),
 goals text not null, budget text not null default '', timeline text not null default '',
 answers jsonb not null check(jsonb_typeof(answers)='array' and jsonb_array_length(answers)=3),
 status text not null default 'new' check(status in ('new','reviewing','clarification','proposal-ready','closed')),
 notes text not null default '',
 updated_by uuid references auth.users(id) on delete set null
);
alter table public.igt_onboarding enable row level security;
revoke all on public.igt_onboarding from public, anon, authenticated;
grant select,insert,update on public.igt_onboarding to service_role;
create index if not exists igt_onboarding_created_idx on public.igt_onboarding(created_at desc,id desc);
commit;
