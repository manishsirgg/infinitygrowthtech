import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentClient,portalFetch,portalEnabled} from '@/lib/portal-auth';
import {PortalLogout} from '@/components/portal-client';
import type {PortalProject} from '@/lib/portal';
export const dynamic='force-dynamic';
export const metadata={title:'Private client workspace',robots:{index:false,follow:false}};
export default async function PortalPage(){if(!portalEnabled())redirect('/portal/login');const user=await currentClient();if(!user)redirect('/portal/login');
 let records:PortalProject[]=[],error=false;
 try{const r=await portalFetch('igt_portal_members?user_id=eq.'+user.id+'&active=eq.true&select=project_id,igt_portal_projects(project_id,title,summary,progress,status,updated_at)&limit=100');if(!r.ok)throw Error();const rows=await r.json() as {igt_portal_projects:PortalProject|null}[];records=rows.flatMap(v=>v.igt_portal_projects?[v.igt_portal_projects]:[]);}catch{error=true;}
 return <section className="container-shell py-12"><div className="flex flex-wrap justify-between gap-3"><div><p className="eyebrow">Infinity Growth Tech</p><h1 className="my-4 text-4xl font-bold">Your projects</h1><p className="muted">{user.email}</p></div><PortalLogout/></div><p className="muted my-5">Project information is published by your account team.</p>{error?<p role="alert">Unable to load projects.</p>:<div className="grid gap-4 md:grid-cols-2">{records.map(p=><article key={p.project_id} className="panel p-5"><p className="eyebrow">{p.status}</p><h2 className="mt-2 text-xl font-bold">{p.title}</h2><p className="muted mt-3 whitespace-pre-wrap break-words">{p.summary}</p><progress className="mt-4 w-full accent-[#4ade80]" value={p.progress} max={100}/><p>{p.progress}% reported progress</p><Link href={'/portal/projects/'+p.project_id} className="button-outline mt-4">View project</Link></article>)}{!records.length&&<p>No projects have been shared with this account.</p>}</div>}</section>
}
