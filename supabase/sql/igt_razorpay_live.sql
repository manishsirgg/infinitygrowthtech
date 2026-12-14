begin;
create table if not exists public.igt_razorpay_orders (
 request_id uuid primary key references public.igt_billing_requests(id) on delete restrict,
 receipt text not null unique, order_id text unique, amount_paise bigint not null check(amount_paise between 100 and 100000000),
 currency text not null default 'INR' check(currency='INR'),
 payment_id text unique, verified_at timestamptz, created_at timestamptz not null default now(),
 check((payment_id is null)=(verified_at is null))
);
alter table public.igt_razorpay_orders enable row level security;
revoke all on public.igt_razorpay_orders from public,anon,authenticated;
grant select,insert,update on public.igt_razorpay_orders to service_role;
-- Serialize reservation with manual receipts and cancellation using the existing request row lock.
create or replace function public.igt_reserve_razorpay(p_request uuid,p_user uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare b public.igt_billing_requests%rowtype; o public.igt_razorpay_orders%rowtype; due bigint;
begin
 select * into b from public.igt_billing_requests where id=p_request for update;
 if not found or b.state<>'issued' or not b.client_visible or not exists(select 1 from public.igt_portal_members where project_id=b.project_id and user_id=p_user and active) then return jsonb_build_object('state','denied'); end if;
 select * into o from public.igt_razorpay_orders where request_id=p_request;
 if found then return jsonb_build_object('state',case when o.payment_id is not null then 'paid' when o.order_id is null then 'pending' else 'existing' end,'order_id',o.order_id,'amount',o.amount_paise); end if;
 select b.amount_paise-coalesce(sum(amount_paise),0) into due from public.igt_billing_receipts where request_id=p_request;
 if due<100 or due>100000000 then return jsonb_build_object('state','invalid'); end if;
 insert into public.igt_razorpay_orders(request_id,receipt,amount_paise) values(p_request,'igt_'||replace(p_request::text,'-',''),due) returning * into o;
 return jsonb_build_object('state','new','receipt',o.receipt,'amount',due);
end $$;
create or replace function public.igt_razorpay_guard_receipt() returns trigger language plpgsql security invoker set search_path='' as $$
declare o public.igt_razorpay_orders%rowtype;
begin
 perform 1 from public.igt_billing_requests where id=new.request_id for update;
 select * into o from public.igt_razorpay_orders where request_id=new.request_id;
 if found and (o.payment_id is null or new.method='razorpay') then
 if o.payment_id is null or new.method<>'razorpay' or new.reference<>o.payment_id or new.amount_paise<>o.amount_paise then raise exception 'Razorpay reservation prevents manual receipt'; end if;
 end if;
 return new;
end $$;
create or replace function public.igt_razorpay_guard_request() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if (new.state<>old.state or new.client_visible<>old.client_visible) and exists(select 1 from public.igt_razorpay_orders where request_id=old.id and payment_id is null) then raise exception 'Razorpay order pending; reconcile first'; end if;
 return new;
end $$;
drop trigger if exists igt_razorpay_guard_receipt on public.igt_billing_receipts;
create trigger igt_razorpay_guard_receipt before insert on public.igt_billing_receipts for each row execute function public.igt_razorpay_guard_receipt();
drop trigger if exists igt_razorpay_guard_request on public.igt_billing_requests;
create trigger igt_razorpay_guard_request before update on public.igt_billing_requests for each row execute function public.igt_razorpay_guard_request();
create or replace function public.igt_reconcile_razorpay(p_order text,p_payment text,p_amount bigint,p_received date)
returns boolean language plpgsql security invoker set search_path='' as $$
declare o public.igt_razorpay_orders%rowtype; req uuid;
begin
 select request_id into req from public.igt_razorpay_orders where order_id=p_order;
 if not found then return false; end if;
 perform 1 from public.igt_billing_requests where id=req for update;
 select * into o from public.igt_razorpay_orders where request_id=req for update;
 if o.amount_paise<>p_amount then return false; end if;
 if o.payment_id is not null then return o.payment_id=p_payment; end if;
 update public.igt_razorpay_orders set payment_id=p_payment,verified_at=now() where request_id=req;
 insert into public.igt_billing_receipts(id,request_id,amount_paise,reference,method,received_on) values(gen_random_uuid(),req,p_amount,p_payment,'razorpay',p_received);
 return true;
end $$;
revoke all on function public.igt_reserve_razorpay(uuid,uuid),public.igt_reconcile_razorpay(text,text,bigint,date),public.igt_razorpay_guard_receipt(),public.igt_razorpay_guard_request() from public,anon,authenticated;
grant execute on function public.igt_reserve_razorpay(uuid,uuid),public.igt_reconcile_razorpay(text,text,bigint,date),public.igt_razorpay_guard_receipt(),public.igt_razorpay_guard_request() to service_role;
commit;
