import {NextResponse} from 'next/server';
import {currentStaff,getSupabaseConfig,sameOrigin,queryStaffOptions} from '@/lib/admin-auth';
import {validateProject} from '@/lib/projects';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 const cfg=getSupabaseConfig();if(!cfg||process.env.IGT_PROJECTS_ENABLED!=='true')return reply({error:'Projects not activated'},503);
 try{
 const reader=request.body?.getReader();if(!reader)return reply({error:'Missing request'},400);let size=0,raw='';const decoder=new TextDecoder();
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>300000){await reader.cancel();return reply({error:'Project too large'},413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 const x:unknown=JSON.parse(raw);if(!validateProject(x))return reply({error:'Invalid project fields. Check dates, tasks and status.'},400);
 const {id,proposal_id,client,title,scope,status,start_date,due_date,owner,tasks,notes,version}=x;
 const allowed=new Set((await queryStaffOptions()).filter(s=>s.active).map(s=>s.user_id));
 if((owner&&!allowed.has(owner))||tasks.some(t=>t.owner&&!allowed.has(t.owner)))return reply({error:'Assignments must use active staff.'},400);
 const headers={apikey:cfg.secret,'Content-Type':'application/json',Prefer:'return=representation'};
 const endpoint=cfg.base+'/rest/v1/igt_projects';
 if(version===0&&proposal_id){
 const r=await fetch(cfg.base+'/rest/v1/igt_proposals?id=eq.'+proposal_id+'&select=id,status&limit=1',{headers,cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)return reply({error:'Unable to verify quotation'},502);
 const records=await r.json();if(records[0]?.status!=='accepted')return reply({error:'Only accepted quotations can be converted.'},409);
 }
 const row={client,title,scope,status,start_date,due_date,owner,tasks:tasks.map(t=>({id:t.id,title:t.title,kind:t.kind,status:t.status,priority:t.priority,owner:t.owner,due:t.due,notes:t.notes})),notes,version:version+1,updated_by:staff.id,updated_at:new Date().toISOString()};
 const r=await fetch(version===0?endpoint:endpoint+'?id=eq.'+id+'&version=eq.'+version,{method:version===0?'POST':'PATCH',headers,body:JSON.stringify(version===0?{...row,id,proposal_id}:row),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(r.status===409)return reply({error:'A project already exists for this quotation or reference.'},409);
 if(!r.ok)return reply({error:'Save failed. Verify database setup.'},502);
 const rows=await r.json();if(!Array.isArray(rows)||rows.length!==1)return reply({error:'Project changed since you opened it. Reload before editing.'},409);
 const saved=rows[0];delete saved.updated_by;return reply({project:saved});
 }catch{return reply({error:'Unable to save project'},503);}
}
