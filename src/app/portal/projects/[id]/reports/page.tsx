import Link from 'next/link';
import {redirect,notFound} from 'next/navigation';
import {currentClient,canView} from '@/lib/portal-auth';
import {reportsEnabled,reportFetch} from '@/lib/reports-server';
import type {Report} from '@/lib/reports';
import {ReportView} from '@/components/report-view';
import {uuidPattern} from '@/lib/proposals';
export const dynamic='force-dynamic';
export const metadata={title:'Private performance reports',robots:{index:false,follow:false}};
export default async function Reports({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{report?:string}>}){
 const user=await currentClient();if(!user)redirect('/portal/login');const {id}=await params;
 if(!await canView(user.id,id)||!reportsEnabled())notFound();
 const {report}=await searchParams;
 const base='igt_reports?project_id=eq.'+id+'&state=eq.published';
 const l=await reportFetch(base+'&select=id,title,period_start,period_end&order=period_end.desc,id.desc&limit=100');if(!l.ok)throw Error('Reports unavailable');
 const rows=await l.json() as Pick<Report,'id'|'title'|'period_start'|'period_end'>[];
 let selected:Report|undefined;
 if(report&&uuidPattern.test(report)){const r=await reportFetch(base+'&id=eq.'+report+'&select=id,project_id,title,period_start,period_end,state,summary,work_completed,next_steps,metrics,version&limit=1');if(!r.ok)throw Error('Report unavailable');const found=await r.json();if(!found.length)notFound();selected=found[0];}
 return <section className="container-shell py-12"><Link href={'/portal/projects/'+id} className="text-[#4ade80]">Back to project</Link><h1 className="my-6 text-4xl font-bold">Performance reports</h1><p className="muted mb-5">Reports compiled and published by your account team.</p><div className="mb-6 grid gap-3 md:grid-cols-2">{rows.map(r=><Link key={r.id} className="panel p-4" href={'/portal/projects/'+id+'/reports?report='+r.id}>{r.title}<p className="muted text-sm">{r.period_start} to {r.period_end}</p></Link>)}</div>{selected&&<ReportView report={selected}/>} {!rows.length&&<p>No reports have been published.</p>}</section>
}
