import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {reportsEnabled,reportFetch} from '@/lib/reports-server';
import {uuidPattern} from '@/lib/proposals';
import {ReportEditor} from '@/components/report-editor';
import type {Report} from '@/lib/reports';
export const dynamic='force-dynamic';
export const metadata={title:'Private client reporting workspace',robots:{index:false,follow:false}};
export default async function ReportsPage({searchParams}:{searchParams:Promise<{project?:string;page?:string}>}){
 if(!await currentStaff())redirect('/admin/login');const params=await searchParams;
 const n=Number(params.page||1),page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 let projects:{id:string;title:string;client:string}[]=[],records:Report[]=[],error='',selected=false;
 if(!reportsEnabled())error='Reporting is not activated. Apply setup SQL and enable IGT_REPORTS_ENABLED.';
 else try{const p=await reportFetch('igt_projects?select=id,title,client&order=created_at.desc,id.desc&limit=26&offset='+((page-1)*25));if(!p.ok)throw Error();projects=await p.json();
 if(params.project&&uuidPattern.test(params.project)){const check=await reportFetch('igt_projects?id=eq.'+params.project+'&select=id&limit=1');if(!check.ok||!(await check.json()).length)throw Error();selected=true;const r=await reportFetch('igt_reports?project_id=eq.'+params.project+'&select=id,project_id,title,period_start,period_end,state,summary,work_completed,next_steps,metrics,version&order=period_end.desc,id.desc&limit=100');if(!r.ok)throw Error();records=await r.json();}
 }catch{error='Unable to load reporting workspace.';}
 return <section className="container-shell py-12 report-workspace"><div className="report-controls"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Client reports &amp; analytics</h1></div>{error?<p role="alert">{error}</p>:<>{!selected&&<div className="panel mb-6 p-6"><h2 className="text-xl font-bold">{projects.length?'Select a project':page===1?'No projects yet':'No projects on this page'}</h2><p className="muted mt-3">{projects.length?'Choose a project below to open its workspace.':'Create a project in Project Management before using this workspace, or return to the first page.'}</p><div className="mt-4 flex flex-wrap gap-3"><Link href="/admin/projects" className="button-primary">Open project management</Link>{page>1&&<Link href="?page=1" className="button-outline">First page</Link>}</div></div>}<div className="report-controls grid gap-3 md:grid-cols-3">{projects.slice(0,25).map(p=><Link key={p.id} className="panel p-4" href={'/admin/reports?project='+p.id+'&page='+page}>{p.title}<p className="muted text-sm">{p.client}</p></Link>)}</div><nav className="report-controls my-5 flex gap-4 text-[#4ade80]">{page>1&&<Link href={'/admin/reports?page='+(page-1)}>Previous</Link>}{projects.length>25&&page<10000&&<Link href={'/admin/reports?page='+(page+1)}>Next</Link>}</nav>{selected&&params.project&&<><p className="report-controls muted mb-4">Latest 100 reports for selected project.</p><ReportEditor key={params.project} project={params.project} records={records}/></>}</>}</section>
}
