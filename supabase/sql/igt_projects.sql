begin;
create table if not exists public.igt_projects (
 id uuid primary key, proposal_id uuid unique references public.igt_proposals(id) on delete restrict,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id) on delete set null,
 client text not null, title text not null, scope text not null default '',
 status text not null default 'planning' check(status in ('planning','active','on-hold','completed','cancelled')),
 start_date text not null default '', due_date text not null default '',
 owner uuid references auth.users(id) on delete set null,
 tasks jsonb not null default '[]'::jsonb check(jsonb_typeof(tasks)='array'),
 notes text not null default '', version integer not null default 1 check(version>0)
);
alter table public.igt_projects enable row level security;
revoke all on public.igt_projects from public,anon,authenticated;
grant select,insert,update on public.igt_projects to service_role;
create index if not exists igt_projects_recent_idx on public.igt_projects(created_at desc,id desc);
commit;
