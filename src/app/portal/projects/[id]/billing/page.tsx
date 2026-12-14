import Link from 'next/link';
import {enabled} from '@/lib/razorpay-server';
import {RazorpayCheckout} from '@/components/razorpay-checkout';
import {redirect,notFound} from 'next/navigation';
import {currentClient,canView} from '@/lib/portal-auth';
import {billingEnabled,billingFetch} from '@/lib/billing-server';
import {money} from '@/lib/proposals';
export const dynamic='force-dynamic';
export const metadata={title:'Private project billing',robots:{index:false,follow:false}};
type Row={id:string;title:string;amount_paise:number;due_date:string;invoice_reference:string;description:string;igt_billing_receipts:{amount_paise:number;received_on:string}[]};
export default async function Billing({params}:{params:Promise<{id:string}>}){
 const user=await currentClient();if(!user)redirect('/portal/login');const {id}=await params;if(!await canView(user.id,id))notFound();if(!billingEnabled())notFound();
 const r=await billingFetch('igt_billing_requests?project_id=eq.'+id+'&state=eq.issued&client_visible=eq.true&select=id,title,amount_paise,due_date,invoice_reference,description,igt_billing_receipts(amount_paise,received_on)&order=created_at.desc&limit=100');if(!r.ok)throw Error('Billing unavailable');const rows=await r.json() as Row[];
 return <section className="container-shell py-12"><Link className="text-[#4ade80]" href={'/portal/projects/'+id}>Back to project</Link><h1 className="my-6 text-4xl font-bold">Project billing</h1><p className="muted mb-5">Payment requests and recorded receipts. {enabled()?'Pay eligible outstanding requests securely via Razorpay.':'Online checkout is not enabled; contact your project manager for payment arrangements.'}</p>{rows.map(b=>{const paid=b.igt_billing_receipts.reduce((n,p)=>n+p.amount_paise,0);return <article className="panel mb-4 p-5" key={b.id}><h2 className="text-xl font-bold">{b.title}</h2><p className="muted whitespace-pre-wrap break-words">{b.description}</p><p>Due: {b.due_date}</p><p>Requested: {money(b.amount_paise)}</p><p>Received: {money(paid)}</p><p className="font-bold">Outstanding: {money(Math.max(0,b.amount_paise-paid))}</p>{enabled()&&b.amount_paise-paid>=100&&<RazorpayCheckout requestId={b.id}/>} {b.invoice_reference&&<p>Invoice reference: {b.invoice_reference}</p>}{b.igt_billing_receipts.map((p,i)=><p className="muted text-sm" key={i}>{p.received_on}: {money(p.amount_paise)}</p>)}</article>})}{!rows.length&&<p>No payment requests have been shared.</p>}</section>
}
