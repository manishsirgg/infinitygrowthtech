import {NextResponse} from 'next/server';
import {currentStaff,getSupabaseConfig,sameOrigin} from '@/lib/admin-auth';
import {onboardingStatuses} from '@/lib/onboarding';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function PATCH(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 const cfg=getSupabaseConfig();if(!cfg||process.env.IGT_ONBOARDING_ENABLED!=='true')return reply({error:'Unavailable'},503);
 try{const raw=await request.text();if(raw.length>6000)return reply({error:'Too large'},413);const x=JSON.parse(raw);
 if(!x||typeof x.id!=='string'||! /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x.id)||!onboardingStatuses.some(v=>v===x.status)||typeof x.notes!=='string'||x.notes.length>4000)return reply({error:'Invalid update'},400);
 const r=await fetch(cfg.base+'/rest/v1/igt_onboarding?id=eq.'+encodeURIComponent(x.id),{method:'PATCH',headers:{apikey:cfg.secret,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({status:x.status,notes:x.notes,updated_by:staff.id,updated_at:new Date().toISOString()}),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)return reply({error:'Update failed'},502);const rows=await r.json();if(!Array.isArray(rows)||rows.length!==1)return reply({error:'Not found'},404);return reply({ok:true});
 }catch{return reply({error:'Update unavailable'},503);}
}
