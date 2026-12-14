begin;
create table if not exists public.igt_invoice_settings(id integer primary key check(id=1), details jsonb not null);
create table if not exists public.igt_invoice_sequences(fy text primary key,last_number integer not null check(last_number>0));
create table if not exists public.igt_invoices(
 id uuid primary key, project_id uuid not null references public.igt_projects(id) on delete restrict,
 kind text not null check(kind in ('proforma','tax')), state text not null default 'draft' check(state in ('draft','issued')),
 number text unique, issue_date date, document jsonb not null, version integer not null default 1,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 check((state='issued')=(number is not null and issue_date is not null))
);
create unique index if not exists igt_invoice_one_tax_per_project on public.igt_invoices(project_id) where kind='tax' and state='issued';
create or replace function public.igt_invoice_lock() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.state='issued' or new.project_id<>old.project_id or new.kind<>old.kind then raise exception 'Invoice locked'; end if;
 return new;
end $$;
drop trigger if exists igt_invoice_lock on public.igt_invoices;
create trigger igt_invoice_lock before update on public.igt_invoices for each row execute function public.igt_invoice_lock();
create or replace function public.igt_issue_invoice(p_id uuid,p_version integer,p_document jsonb)
returns text language plpgsql security invoker set search_path='' as $$
declare inv public.igt_invoices%rowtype; d date:=(now() at time zone 'Asia/Kolkata')::date; y integer; fy text; seq integer; prefix text; num text;
begin
 select * into inv from public.igt_invoices where id=p_id for update;
 if not found or inv.state<>'draft' or inv.version<>p_version then raise exception 'Draft changed'; end if;
 y:=extract(year from d)::integer-case when extract(month from d)<4 then 1 else 0 end;
 fy:=right(y::text,2)||right((y+1)::text,2);
 prefix:=case when inv.kind='tax' then 'IGT' else 'PF' end;
 insert into public.igt_invoice_sequences(fy,last_number) values(prefix||fy,1)
 on conflict(fy) do update set last_number=public.igt_invoice_sequences.last_number+1 returning last_number into seq;
 if seq>999999 then raise exception 'Sequence exhausted'; end if;
 num:=prefix||'/'||fy||'/'||lpad(seq::text,6,'0');
 update public.igt_invoices set state='issued',number=num,issue_date=d,document=p_document,version=version+1,updated_at=now() where id=p_id;
 return num;
end $$;
alter table public.igt_invoice_settings enable row level security;
alter table public.igt_invoice_sequences enable row level security;
alter table public.igt_invoices enable row level security;
revoke all on public.igt_invoice_settings,public.igt_invoice_sequences,public.igt_invoices from public,anon,authenticated;
grant select,insert,update on public.igt_invoice_settings,public.igt_invoice_sequences,public.igt_invoices to service_role;
revoke all on function public.igt_issue_invoice(uuid,integer,jsonb),public.igt_invoice_lock() from public,anon,authenticated;
grant execute on function public.igt_issue_invoice(uuid,integer,jsonb),public.igt_invoice_lock() to service_role;
commit;
