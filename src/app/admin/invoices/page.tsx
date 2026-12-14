import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {invoiceEnabled,invFetch,supplier,paid} from '@/lib/invoice-server';
import {isId} from '@/lib/billing';
import {blankParty,type Invoice} from '@/lib/invoices';
import {totals as proposalTotals,type Proposal} from '@/lib/proposals';
import {InvoiceEditor} from '@/components/invoice-editor';
export const dynamic='force-dynamic';
export const metadata={title:'Private invoice workspace',robots:{index:false,follow:false}};
export default async function Invoices({searchParams}:{searchParams:Promise<{project?:string}>}){
 if(!await currentStaff())redirect('/admin/login');const {project}=await searchParams;
 if(!invoiceEnabled())return <section className="container-shell py-12">Invoice module not activated.</section>;
 const ps=await (await invFetch('igt_projects?select=id,client,title,proposal_id&order=created_at.desc&limit=100')).json() as {id:string;client:string;title:string;proposal_id:string|null}[];
 const p=isId(project)?ps.find(v=>v.id===project):undefined;
 let editor=null;if(!project||project==='standalone'){const records=await (await invFetch('igt_invoices?project_id=is.null&select=*&order=created_at.desc&limit=100')).json() as Invoice[];editor=<InvoiceEditor key="standalone" project={null} records={records} client={blankParty} supplier={await supplier()} paid={0} initialAmount={0}/>;}else if(p){const records=await (await invFetch('igt_invoices?project_id=eq.'+p.id+'&select=*&order=created_at.desc&limit=100')).json() as Invoice[];
 let client={...blankParty,name:p.client},initialAmount=0;
 if(p.proposal_id){const q=((await (await invFetch('igt_proposals?id=eq.'+p.proposal_id+'&select=*&limit=1')).json()) as (Proposal&{brief_id:string|null})[])[0];if(q){client={...client,email:q.email};initialAmount=proposalTotals(q).total;if(q.brief_id){const b=((await (await invFetch('igt_onboarding?id=eq.'+q.brief_id+'&select=phone&limit=1')).json()) as {phone:string}[])[0];if(b)client.phone=b.phone;}}}
 editor=<InvoiceEditor key={p.id} project={p.id} records={records} client={client} supplier={await supplier()} paid={await paid(p.id)} initialAmount={initialAmount}/>;}
 return <section className="container-shell py-12"><Link href="/admin/billing">Back to billing</Link><h1 className="my-6 text-4xl font-bold">Invoices</h1><div className="mb-6 grid gap-3 sm:grid-cols-2"><Link className="panel p-4" href="?project=standalone">Standalone invoices<p className="muted">Consultations, coaching, counselling and one-time services</p></Link>{ps.map(p=><Link className="panel p-4" key={p.id} href={'?project='+p.id}>{p.client}<p className="muted">{p.title}</p></Link>)}</div>{editor||<p>Select a project to manage invoices.</p>}</section>
}
