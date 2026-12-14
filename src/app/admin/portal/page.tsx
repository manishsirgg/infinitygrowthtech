import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {portalEnabled,portalFetch} from '@/lib/portal-auth';
import {uuidPattern} from '@/lib/proposals';
import {PortalAdmin} from '@/components/portal-admin';
import type {PortalProject,PortalMember,Feedback} from '@/lib/portal';
export const dynamic='force-dynamic';
export const metadata={title:'Client portal administration',robots:{index:false,follow:false}};
export default async function AdminPortal({searchParams}:{searchParams:Promise<{project?:string;page?:string}>}){
 if(!await currentStaff())redirect('/admin/login');const params=await searchParams;
 const n=Number(params.page||1),page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 let records:{id:string;title:string;client:string}[]=[],initial:PortalProject|undefined,members:PortalMember[]=[],feedback:Feedback[]=[],error='';
 if(!portalEnabled())error='Client portal not activated. Apply the setup SQL and enable IGT_PORTAL_ENABLED.';
 else try{
 const r=await portalFetch('igt_projects?select=id,title,client&order=created_at.desc,id.desc&limit=26&offset='+((page-1)*25));if(!r.ok)throw Error();records=await r.json();
 if(params.project&&uuidPattern.test(params.project)){
 const id=params.project;const [p,m,f]=await Promise.all([portalFetch('igt_portal_projects?project_id=eq.'+id+'&select=project_id,title,summary,progress,status,milestones&limit=1'),portalFetch('igt_portal_members?project_id=eq.'+id+'&select=project_id,user_id,active&limit=100'),portalFetch('igt_portal_feedback?project_id=eq.'+id+'&select=id,project_id,user_id,milestone_id,decision,message,created_at&order=created_at.desc&limit=100')]);if(!p.ok||!m.ok||!f.ok)throw Error();const rows=await p.json();members=await m.json();feedback=await f.json();
 if(rows.length)initial=rows[0];else{const q=await portalFetch('igt_projects?id=eq.'+id+'&select=id,title&limit=1');if(!q.ok)throw Error();const items=await q.json();if(!items.length)throw Error();initial={project_id:id,title:items[0].title,summary:'',status:'planning',progress:0,milestones:[]};}
 }
 }catch{error='Unable to load client portal administration.';}
 return <section className="container-shell py-12"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Client portal administration</h1>{error?<p role="alert">{error}</p>:<>{!initial&&<div className="panel mb-6 p-6"><h2 className="text-xl font-bold">{records.length?'Select a project':page===1?'No projects yet':'No projects on this page'}</h2><p className="muted mt-3">{records.length?'Choose a project below to open its workspace.':'Create a project in Project Management before using this workspace, or return to the first page.'}</p><div className="mt-4 flex flex-wrap gap-3"><Link href="/admin/projects" className="button-primary">Open project management</Link>{page>1&&<Link href="?page=1" className="button-outline">First page</Link>}</div></div>}<div className="grid gap-3 md:grid-cols-3">{records.slice(0,25).map(p=><Link key={p.id} href={'/admin/portal?project='+p.id+'&page='+page} className="panel p-4"><p className="font-bold">{p.title}</p><p className="muted text-sm">{p.client}</p></Link>)}</div><nav className="my-5 flex gap-4 text-[#4ade80]">{page>1&&<Link href={'/admin/portal?page='+(page-1)}>Previous</Link>}{records.length>25&&page<10000&&<Link href={'/admin/portal?page='+(page+1)}>Next</Link>}</nav>{initial&&<PortalAdmin key={initial.project_id} initial={initial} members={members} feedback={feedback}/>}</>}</section>
}
