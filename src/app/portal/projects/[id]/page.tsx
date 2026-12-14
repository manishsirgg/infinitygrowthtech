import Link from 'next/link';
import {reportsEnabled} from '@/lib/reports-server';
import {billingEnabled} from '@/lib/billing-server';
import {redirect,notFound} from 'next/navigation';
import {currentClient,canView,portalFetch} from '@/lib/portal-auth';
import {ProjectFeedback} from '@/components/portal-client';
import type {PortalProject,Feedback} from '@/lib/portal';
export const dynamic='force-dynamic';
export const metadata={title:'Private project details',robots:{index:false,follow:false}};
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){
 const user=await currentClient();if(!user)redirect('/portal/login');const {id}=await params;
 if(!await canView(user.id,id))notFound();
 const r=await portalFetch('igt_portal_projects?project_id=eq.'+id+'&select=project_id,title,summary,progress,status,milestones,updated_at&limit=1');if(!r.ok)throw Error('Project unavailable');const rows=await r.json() as PortalProject[];const p=rows[0];if(!p)notFound();
 const f=await portalFetch('igt_portal_feedback?project_id=eq.'+id+'&user_id=eq.'+user.id+'&select=id,project_id,user_id,milestone_id,decision,message,created_at&order=created_at.desc&limit=30');if(!f.ok)throw Error('Feedback unavailable');const history=await f.json() as Feedback[];
 return <section className="container-shell py-12"><Link href="/portal" className="text-[#4ade80]">All projects</Link><p className="eyebrow mt-6">{p.status}</p><h1 className="my-4 text-4xl font-bold">{p.title}</h1><p className="muted whitespace-pre-wrap break-words">{p.summary}</p><div className="panel my-6 p-5"><p>Reported progress: {p.progress}%</p><progress className="mt-3 w-full accent-[#4ade80]" value={p.progress} max={100}/><p className="muted mt-2 text-sm">Last updated: {p.updated_at?.slice(0,10)||'—'}</p></div><h2 className="text-2xl font-bold">Milestones &amp; deliverables</h2>{p.milestones.map(m=><article className="panel mt-4 p-5" key={m.id}><p className="eyebrow">{m.status}</p><h3 className="my-2 font-bold">{m.title}</h3><p className="muted whitespace-pre-wrap break-words">{m.description}</p>{m.due&&<p className="mt-2 text-sm">Target date: {m.due}</p>}{m.review&&m.status==='ready-for-review'&&<p className="mt-2 text-[#4ade80]">Ready for your review below</p>}</article>)}{billingEnabled()&&<Link href={'/portal/projects/'+id+'/billing'} className="button-outline mt-6">View project billing</Link>}{reportsEnabled()&&<Link href={'/portal/projects/'+id+'/reports'} className="button-outline mt-6">Performance reports</Link>}<ProjectFeedback project={p} history={history}/></section>
}
