begin;
alter table public.igt_invoices alter column project_id drop not null;
create or replace function public.igt_invoice_lock() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.state='issued' or new.project_id is distinct from old.project_id or new.kind<>old.kind then raise exception 'Invoice locked'; end if;
 return new;
end $$;
revoke all on function public.igt_invoice_lock() from public,anon,authenticated;
grant execute on function public.igt_invoice_lock() to service_role;
commit;
