export type MediaFields = {
 seo_title?: string; seo_description?: string; image_url?: string; image_alt?: string;
 youtube_id?: string; content_type?: string; guest_name?: string; visible_after?: string|null;
};
export const categories = ['Digital Marketing','Search & AI visibility','Web development','AI & automation','Social Media Marketing','Paid Advertising','Branding & Design','Content & Video Marketing','E-commerce & Marketplaces','Industry Insights','Case Studies','Podcasts & Interviews'];
export const contentTypes = ['article','video','podcast','case-study'];
export function safeImage(value: string): boolean {
 if(!value)return true;
 try {const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.endsWith('.supabase.co')&&u.pathname.startsWith('/storage/v1/object/public/igt-insight-media/');}catch{return false;}
}
