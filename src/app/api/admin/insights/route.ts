import { NextResponse } from 'next/server';
import { currentStaff,getSupabaseConfig,sameOrigin } from '@/lib/admin-auth';
import { cmsEnabled } from '@/lib/insights-cms';
import { safeImage, contentTypes } from '@/lib/insight-media';
import { findService } from '@/lib/content';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 if(!cmsEnabled)return reply({error:'CMS not activated'},503);
 const cfg=getSupabaseConfig();if(!cfg)return reply({error:'Unavailable'},503);
 try{
 const raw=await request.text();if(raw.length>90000)return reply({error:'Article too large'},400);
 const x=JSON.parse(raw);
 const valid=(v:unknown,n:number):v is string=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
 if(!x||!valid(x.slug,100)||! /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.slug)||!valid(x.title,180)||!valid(x.category,100)||!valid(x.summary,500)||!valid(x.service,100)||!findService(x.service)||!['draft','published'].includes(x.status)||!Array.isArray(x.sections)||x.sections.length<1||x.sections.length>30||!x.sections.every((s: {heading?:unknown;body?:unknown})=>s&&valid(s.heading,200)&&valid(s.body,20000)))return reply({error:'Invalid article fields'},400);
 const limits={seo_title:180,seo_description:320,image_url:1000,image_alt:240,youtube_id:11,content_type:30,guest_name:180};
 const media:Record<string,string>={};
 for(const [key,max] of Object.entries(limits)){const v=x[key]??'';if(typeof v!=='string'||v.length>max)return reply({error:'Invalid multimedia field'},400);media[key]=v.trim();}
 media.content_type ||= 'article';
 if(!contentTypes.includes(media.content_type)||!safeImage(media.image_url)||(media.image_url&&!media.image_alt)||(media.youtube_id&&!/^[A-Za-z0-9_-]{11}$/.test(media.youtube_id)))return reply({error:'Invalid media or missing image alt text'},400);
 const visible=x.visible_after??null;
 if(visible!==null&&(typeof visible!=='string'||!Number.isFinite(Date.parse(visible))))return reply({error:'Invalid publication date'},400);
 const url=cfg.base+'/rest/v1/igt_insights';
 const now=new Date().toISOString();
 const row={...media,visible_after:visible===null?null:new Date(visible).toISOString(),slug:x.slug,title:x.title.trim(),category:x.category.trim(),summary:x.summary.trim(),service:x.service,status:x.status,sections:x.sections.map((s:{heading:string;body:string})=>({heading:s.heading.trim(),body:s.body.trim()})),updated_at:now,published_at:x.status==='published'?now:null,updated_by:staff.id};
 const r=await fetch(url+'?on_conflict=slug',{method:'POST',headers:{apikey:cfg.secret,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(row),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)return reply({error:'Save failed. Check CMS database setup.'},502);
 return reply({ok:true});
 }catch{return reply({error:'Unable to save article'},503);}
}
