import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {billingEnabled,billingFetch} from '@/lib/billing-server';
import {isId,type Bill} from '@/lib/billing';
import {BillingEditor} from '@/components/billing-editor';
export const dynamic='force-dynamic';
export const metadata={title:'Private billing workspace',robots:{index:false,follow:false}};
export default async function BillingPage({searchParams}:{searchParams:Promise<{project?:string;page?:string}>}){
 if(!await currentStaff())redirect('/admin/login');const params=await searchParams;
 const n=Number(params.page||1),page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 let projects:{id:string;title:string;client:string}[]=[],records:Bill[]=[],error='',selected=false;
 if(!billingEnabled())error='Billing not activated. Apply SQL and enable IGT_BILLING_ENABLED.';
 else try{const p=await billingFetch('igt_projects?select=id,title,client&order=created_at.desc,id.desc&limit=26&offset='+((page-1)*25));if(!p.ok)throw Error();projects=await p.json();
 if(isId(params.project)){const check=await billingFetch('igt_projects?id=eq.'+params.project+'&select=id&limit=1');if(!check.ok||!(await check.json()).length)throw Error();selected=true;const r=await billingFetch('igt_billing_requests?project_id=eq.'+params.project+'&select=id,project_id,title,amount_paise,due_date,state,invoice_reference,description,client_visible,igt_billing_receipts(id,request_id,amount_paise,reference,method,received_on)&order=created_at.desc&limit=100');if(!r.ok)throw Error();records=await r.json();}
 }catch{error='Unable to load billing data.';}
 return <section className="container-shell py-12"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Billing &amp; payment requests</h1><Link className="button-outline mb-5" href={isId(params.project)?"/admin/invoices?project="+params.project:"/admin/invoices"}>Invoices</Link>{error?<p role="alert">{error}</p>:<>{!selected&&<div className="panel mb-6 p-6"><h2 className="text-xl font-bold">{projects.length?'Select a project':page===1?'No projects yet':'No projects on this page'}</h2><p className="muted mt-3">{projects.length?'Choose a project below to open its workspace.':'Create a project in Project Management before using this workspace, or return to the first page.'}</p><div className="mt-4 flex flex-wrap gap-3"><Link href="/admin/projects" className="button-primary">Open project management</Link>{page>1&&<Link href="?page=1" className="button-outline">First page</Link>}</div></div>}<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{projects.slice(0,25).map(p=><Link key={p.id} className="panel p-4" href={'/admin/billing?project='+p.id+'&page='+page}>{p.title}<p className="muted text-sm">{p.client}</p></Link>)}</div><nav className="my-5 flex gap-4 text-[#4ade80]">{page>1&&<Link href={'/admin/billing?page='+(page-1)}>Previous</Link>}{projects.length>25&&page<10000&&<Link href={'/admin/billing?page='+(page+1)}>Next</Link>}</nav>{selected&&params.project&&<><p className="muted mb-4">Showing up to 100 latest requests for the selected project.</p><BillingEditor key={params.project} project={params.project} records={records}/></>}</>}</section>
}
