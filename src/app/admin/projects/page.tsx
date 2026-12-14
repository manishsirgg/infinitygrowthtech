import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff,getSupabaseConfig,queryStaffOptions} from '@/lib/admin-auth';
import {ProjectEditor} from '@/components/project-editor';
import type {Project} from '@/lib/projects';
import {uuidPattern} from '@/lib/proposals';
export const metadata={title:'Private project management',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function ProjectsPage({searchParams}:{searchParams:Promise<{proposal?:string;page?:string}>}){
 if(!await currentStaff())redirect('/admin/login');
 const cfg=getSupabaseConfig(),params=await searchParams;
 const n=Number(params.page||1),page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 let records:Project[]=[],staff:string[]=[],seed:Partial<Project>|undefined,error='';
 if(!cfg||process.env.IGT_PROJECTS_ENABLED!=='true')error='Project management not activated. Apply setup SQL and enable IGT_PROJECTS_ENABLED.';
 else try{
 const headers={apikey:cfg.secret};const endpoint=cfg.base+'/rest/v1/igt_projects';
 const fields='id,proposal_id,client,title,scope,status,start_date,due_date,owner,tasks,notes,version';
 const r=await fetch(endpoint+'?select='+fields+'&order=created_at.desc,id.desc&limit=26&offset='+((page-1)*25),{headers,cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error();records=await r.json();staff=(await queryStaffOptions()).filter(s=>s.active).map(s=>s.user_id);
 if(params.proposal&&uuidPattern.test(params.proposal)){
 const existing=await fetch(endpoint+'?proposal_id=eq.'+params.proposal+'&select='+fields+'&limit=1',{headers,cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!existing.ok)throw Error();const linked=await existing.json();
 if(linked.length){records=[linked[0],...records.filter(v=>v.id!==linked[0].id)];}
 else{const p=await fetch(cfg.base+'/rest/v1/igt_proposals?id=eq.'+params.proposal+'&status=eq.accepted&select=id,client,title,scope,lines&limit=1',{headers,cache:'no-store',signal:AbortSignal.timeout(8000)});if(!p.ok)throw Error();const rows=await p.json();if(!rows.length)throw Error();const v=rows[0];seed={proposal_id:v.id,client:v.client,title:v.title,scope:v.scope,tasks:v.lines.map((l:{description:string})=>({id:crypto.randomUUID(),title:l.description.slice(0,300),kind:'deliverable',status:'todo',priority:'normal',owner:null,due:'',notes:l.description}))};}
 }
 }catch{error='Unable to load projects or accepted quotation.';}
 const today=new Date(Date.now()+19800000).toISOString().slice(0,10);
 return <section className="container-shell py-12"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Project management</h1>{error?<p role="alert">{error}</p>:<><ProjectEditor key={(params.proposal||'all')+'-'+page} records={records.slice(0,25)} staff={staff} seed={seed} today={today}/><nav className="mt-6 flex gap-4 text-[#4ade80]">{page>1&&<Link href={'/admin/projects?page='+(page-1)}>Previous</Link>}{records.length>25&&page<10000&&<Link href={'/admin/projects?page='+(page+1)}>Next</Link>}</nav></>}</section>
}
