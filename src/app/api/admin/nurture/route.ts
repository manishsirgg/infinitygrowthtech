import {NextResponse} from 'next/server';
import {currentStaff,getSupabaseConfig,sameOrigin} from '@/lib/admin-auth';
import {uuidPattern} from '@/lib/proposals';
import {activeStages} from '@/lib/nurture';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function PATCH(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 const cfg=getSupabaseConfig();if(!cfg)return reply({error:'CRM unavailable'},503);
 try{
 const raw=await request.text();if(raw.length>4096)return reply({error:'Invalid request'},400);
 const x=JSON.parse(raw);
 if(!x||typeof x.id!=='string'||!uuidPattern.test(x.id)||typeof x.updated_at!=='string'||!Number.isFinite(Date.parse(x.updated_at)))return reply({error:'Invalid lead reference'},400);
 const due=x.follow_up_at;
 if(due!==null&&(typeof due!=='string'||!Number.isFinite(Date.parse(due))||new Date(due).toISOString()!==due))return reply({error:'Invalid follow-up date'},400);
 if(x.action!=='schedule'&&x.action!=='stop')return reply({error:'Invalid action'},400);
 if(x.action==='schedule'&&due!==null&&Date.parse(due)<=Date.now())return reply({error:'Choose a future follow-up'},400);
 const url=new URL('/rest/v1/leads',cfg.base);
 url.searchParams.set('id','eq.'+x.id);url.searchParams.set('updated_at','eq.'+x.updated_at);url.searchParams.set('status','in.('+activeStages.join(',')+')');
 const patch={follow_up_at:x.action==='stop'?null:due, ...(x.action==='stop'?{status:'lost'}:{}),last_updated_by:staff.id,updated_at:new Date().toISOString()};
 const r=await fetch(url,{method:'PATCH',headers:{apikey:cfg.secret,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(patch),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)return reply({error:'Unable to update lead'},502);
 const rows=await r.json();if(!Array.isArray(rows)||rows.length!==1)return reply({error:'Lead changed or is closed. Reload before proceeding.'},409);
 return reply({ok:true});
 }catch{return reply({error:'Unable to update follow-up'},503);}
}
