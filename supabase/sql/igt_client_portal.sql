begin;
-- A deliberately separate client-facing projection. No direct access to internal project records.
create table if not exists public.igt_portal_projects (
 project_id uuid primary key references public.igt_projects(id) on delete cascade,
 title text not null, summary text not null default '',
 progress integer not null default 0 check(progress between 0 and 100),
 status text not null default 'planning' check(status in ('planning','active','on-hold','completed','cancelled')),
 milestones jsonb not null default '[]'::jsonb check(jsonb_typeof(milestones)='array'),
 updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id) on delete set null
);
create table if not exists public.igt_portal_members (
 project_id uuid references public.igt_portal_projects(project_id) on delete cascade,
 user_id uuid references auth.users(id) on delete cascade,
 active boolean not null default true,
 primary key(project_id,user_id)
);
create index if not exists igt_portal_members_user_idx on public.igt_portal_members(user_id,active);
create table if not exists public.igt_portal_feedback (
 id uuid primary key default gen_random_uuid(),
 project_id uuid not null references public.igt_portal_projects(project_id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 milestone_id uuid,
 decision text not null check(decision in ('feedback','approved','changes-requested')),
 message text not null default '',
 created_at timestamptz not null default now()
);
create index if not exists igt_portal_feedback_project_idx on public.igt_portal_feedback(project_id,created_at desc);
alter table public.igt_portal_projects enable row level security;
alter table public.igt_portal_members enable row level security;
alter table public.igt_portal_feedback enable row level security;
revoke all on public.igt_portal_projects,public.igt_portal_members,public.igt_portal_feedback from public,anon,authenticated;
grant select,insert,update on public.igt_portal_projects,public.igt_portal_members to service_role;
grant select,insert on public.igt_portal_feedback to service_role;
commit;
