import {NextResponse} from 'next/server';
import {currentStaff,sameOrigin,getSupabaseConfig} from '@/lib/admin-auth';
import {portalFetch,portalEnabled} from '@/lib/portal-auth';
import {validProjection} from '@/lib/portal';
import {uuidPattern} from '@/lib/proposals';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);const cfg=getSupabaseConfig();if(!cfg||!portalEnabled())return reply({error:'Portal inactive'},503);
 try{const reader=request.body?.getReader();if(!reader)return reply({error:'Missing request'},400);let size=0,raw='';const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>600000){await reader.cancel();return reply({error:'Too large'},413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();const x=JSON.parse(raw);
 if(x?.action==='publish'){
 const candidate:unknown=x.project;
 if(!validProjection(candidate))return reply({error:'Invalid client-facing project data'},400);const p=candidate;
 const r=await portalFetch('igt_portal_projects?on_conflict=project_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({project_id:p.project_id,title:p.title,summary:p.summary,progress:p.progress,status:p.status,milestones:p.milestones.map(m=>({id:m.id,title:m.title,description:m.description,due:m.due,status:m.status,review:m.review})),updated_by:staff.id,updated_at:new Date().toISOString()})});return r.ok?reply({ok:true}):reply({error:'Unable to publish projection'},502);
 }
 if(x?.action==='membership'){
 if(typeof x.project_id!=='string'||!uuidPattern.test(x.project_id)||typeof x.user_id!=='string'||!uuidPattern.test(x.user_id)||typeof x.active!=='boolean')return reply({error:'Invalid membership'},400);
 if(x.active){const u=await fetch(cfg.base+'/auth/v1/admin/users/'+x.user_id,{headers:{apikey:cfg.secret},cache:'no-store',signal:AbortSignal.timeout(8000)});if(!u.ok)return reply({error:'Client account does not exist'},400);const account=await u.json();if(account.id!==x.user_id||!account.email_confirmed_at)return reply({error:'Client must have a confirmed account'},400);}
 const r=await portalFetch('igt_portal_members?on_conflict=project_id,user_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({project_id:x.project_id,user_id:x.user_id,active:x.active})});return r.ok?reply({ok:true}):reply({error:'Unable to update access. Publish the project first.'},502);
 }
 return reply({error:'Unknown action'},400);
 }catch{return reply({error:'Unable to update portal'},503);}
}
