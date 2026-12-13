begin;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('igt-insight-media','igt-insight-media',true,2097152,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
commit;
-- Public reads are intentional. Do not upload confidential draft assets.
-- Writes use the existing server-only secret; no anonymous upload policy.
