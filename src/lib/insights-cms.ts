import 'server-only';
import { getSupabaseConfig } from '@/lib/admin-auth';
import { insights } from '@/lib/insights';
import type { MediaFields } from '@/lib/insight-media';
import { cache } from 'react';
export type Insight = (typeof insights)[number] & MediaFields & { status: 'draft'|'published'; updated_at?: string; published_at?: string|null };
export const starterInsights: Insight[] = insights.map(a=>({...a,status:'published'}));
// Enable only after the CMS table has been created and verified.
export const cmsEnabled = process.env.IGT_CMS_ENABLED === 'true';
export async function readCms(): Promise<Insight[]> {
 if(!cmsEnabled) throw new Error('CMS not activated');
 const cfg=getSupabaseConfig(); if(!cfg) throw new Error('CMS unavailable');
 const r=await fetch(cfg.base+'/rest/v1/igt_insights?select=slug,title,category,summary,sections,service,status,updated_at,published_at,seo_title,seo_description,image_url,image_alt,youtube_id,content_type,guest_name,visible_after&order=slug.asc&limit=500',{headers:{apikey:cfg.secret},cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw new Error('CMS unavailable');
 return r.json();
}
export const publicInsights=cache(async():Promise<Insight[]>=>{
 if(!cmsEnabled)return starterInsights;
 const rows=await readCms();
 const merged=new Map(starterInsights.map(a=>[a.slug,a]));
 for(const row of rows)merged.set(row.slug,row);
 return [...merged.values()].filter(a=>a.status==='published' && (!a.visible_after || Date.parse(a.visible_after)<=Date.now()));
});
