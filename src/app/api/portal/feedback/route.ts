import {NextResponse} from 'next/server';
import {sameOrigin} from '@/lib/admin-auth';
import {currentClient,canView,portalFetch} from '@/lib/portal-auth';
import {uuidPattern} from '@/lib/proposals';
import {decisions,type PortalProject} from '@/lib/portal';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const user=await currentClient();if(!user)return reply({error:'Sign in again'},401);
 try{const raw=await request.text();if(raw.length>6000)return reply({error:'Too large'},413);const x=JSON.parse(raw);
 if(typeof x.project_id!=='string'||!uuidPattern.test(x.project_id)||!decisions.some(v=>v===x.decision)||typeof x.message!=='string'||x.message.length>3000)return reply({error:'Invalid feedback'},400);
 if(!await canView(user.id,x.project_id))return reply({error:'Not found'},404);
 const r=await portalFetch('igt_portal_projects?project_id=eq.'+x.project_id+'&select=milestones,status&limit=1');if(!r.ok)return reply({error:'Unavailable'},503);
 const rows=await r.json() as Pick<PortalProject,'milestones'|'status'>[];const p=rows[0];if(!p)return reply({error:'Not found'},404);
 const mid=x.milestone_id;
 if(mid!==null&&(typeof mid!=='string'||!uuidPattern.test(mid)||!p.milestones.some(m=>m.id===mid)))return reply({error:'Invalid milestone'},400);
 if(x.decision!=='feedback'&&(!mid||!p.milestones.some(m=>m.id===mid&&m.review&&m.status==='ready-for-review')))return reply({error:'This milestone is not open for review'},409);
 if(x.decision!=='approved'&&!x.message.trim())return reply({error:'Please provide feedback'},400);
 const saved=await portalFetch('igt_portal_feedback',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({project_id:x.project_id,user_id:user.id,milestone_id:mid,decision:x.decision,message:x.message.trim()})});
 return saved.ok?reply({ok:true},201):reply({error:'Unable to save feedback'},502);
 }catch{return reply({error:'Unable to submit feedback'},503);}
}
