begin;
create table if not exists public.igt_reports (
 id uuid primary key, project_id uuid not null references public.igt_projects(id) on delete restrict,
 title text not null, period_start date not null, period_end date not null,
 state text not null default 'draft' check(state in ('draft','published')),
 summary text not null default '', work_completed text not null default '', next_steps text not null default '',
 metrics jsonb not null default '[]'::jsonb check(jsonb_typeof(metrics)='array'),
 version integer not null default 1 check(version>0),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id) on delete set null,
 check(period_end>=period_start)
);
create index if not exists igt_reports_project_idx on public.igt_reports(project_id,period_end desc,id desc);
alter table public.igt_reports enable row level security;
revoke all on public.igt_reports from public,anon,authenticated;
grant select,insert,update on public.igt_reports to service_role;
commit;
