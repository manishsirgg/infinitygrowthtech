begin;
alter table public.igt_insights
 add column if not exists seo_title text not null default '',
 add column if not exists seo_description text not null default '',
 add column if not exists image_url text not null default '',
 add column if not exists image_alt text not null default '',
 add column if not exists youtube_id text not null default '',
 add column if not exists content_type text not null default 'article',
 add column if not exists guest_name text not null default '',
 add column if not exists visible_after timestamptz;
commit;
