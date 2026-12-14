begin;
create table if not exists public.igt_billing_requests (
 id uuid primary key, project_id uuid not null references public.igt_projects(id) on delete restrict,
 title text not null, amount_paise bigint not null check(amount_paise between 1 and 100000000000),
 due_date date not null, state text not null default 'draft' check(state in ('draft','issued','cancelled')),
 invoice_reference text not null default '', description text not null default '',
 client_visible boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id) on delete set null,
 check(not client_visible or state='issued')
);
create table if not exists public.igt_billing_receipts (
 id uuid primary key, request_id uuid not null references public.igt_billing_requests(id) on delete restrict,
 amount_paise bigint not null check(amount_paise between 1 and 100000000000),
 reference text not null unique, method text not null check(method in ('bank-transfer','upi','cash','razorpay','other')),
 received_on date not null, created_at timestamptz not null default now(),
 recorded_by uuid references auth.users(id) on delete set null
);
create index if not exists igt_billing_requests_project_idx on public.igt_billing_requests(project_id,created_at desc);
create index if not exists igt_billing_receipts_request_idx on public.igt_billing_receipts(request_id);
-- Serialize receipt insertion and request edits; no overpayments or cancellation after receipt.
create or replace function public.igt_billing_guard_receipt() returns trigger language plpgsql security invoker set search_path='' as $$
declare req public.igt_billing_requests%rowtype; paid bigint;
begin
 select * into req from public.igt_billing_requests where id=new.request_id for update;
 if not found or req.state<>'issued' then raise exception 'Request not issued'; end if;
 select coalesce(sum(amount_paise),0) into paid from public.igt_billing_receipts where request_id=new.request_id;
 if paid+new.amount_paise>req.amount_paise then raise exception 'Payment exceeds outstanding amount'; end if;
 return new;
end $$;
create or replace function public.igt_billing_guard_request() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.project_id<>new.project_id then raise exception 'Project cannot change'; end if;
 if old.state='cancelled' then raise exception 'Cancelled request is locked'; end if;
 if old.state='issued' and (new.amount_paise<>old.amount_paise or new.state='draft') then raise exception 'Issued amount is locked'; end if;
 if new.state='cancelled' and exists(select 1 from public.igt_billing_receipts where request_id=old.id) then raise exception 'Request has receipts'; end if;
 return new;
end $$;
revoke all on function public.igt_billing_guard_receipt(),public.igt_billing_guard_request() from public,anon,authenticated;
grant execute on function public.igt_billing_guard_receipt(),public.igt_billing_guard_request() to service_role;
drop trigger if exists igt_billing_guard_receipt on public.igt_billing_receipts;
create trigger igt_billing_guard_receipt before insert on public.igt_billing_receipts for each row execute function public.igt_billing_guard_receipt();
drop trigger if exists igt_billing_guard_request on public.igt_billing_requests;
create trigger igt_billing_guard_request before update on public.igt_billing_requests for each row execute function public.igt_billing_guard_request();
alter table public.igt_billing_requests enable row level security;
alter table public.igt_billing_receipts enable row level security;
revoke all on public.igt_billing_requests,public.igt_billing_receipts from public,anon,authenticated;
grant select,insert,update on public.igt_billing_requests to service_role;
grant select,insert on public.igt_billing_receipts to service_role;
commit;
