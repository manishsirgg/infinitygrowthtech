begin;
create table if not exists public.igt_razorpay_test_orders (
 order_id text primary key, receipt text not null unique,
 request_id uuid references public.igt_billing_requests(id) on delete restrict,
 actor_id uuid not null references auth.users(id) on delete restrict,
 actor_kind text not null check(actor_kind in ('staff','client')),
 amount_paise bigint not null check(amount_paise between 100 and 100000000),
 currency text not null check(currency='INR'),
 payment_id text unique, verified_at timestamptz,
 created_at timestamptz not null default now(),
 check((payment_id is null)=(verified_at is null))
);
alter table public.igt_razorpay_test_orders enable row level security;
revoke all on public.igt_razorpay_test_orders from public,anon,authenticated;
grant select,insert,update on public.igt_razorpay_test_orders to service_role;
commit;
