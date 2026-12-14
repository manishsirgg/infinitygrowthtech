import 'server-only';
import {billingFetch,billingEnabled} from '@/lib/billing-server';
import {defaultSupplier,type Party,type Invoice} from '@/lib/invoices';
export const invoiceEnabled=()=>billingEnabled()&&process.env.IGT_INVOICES_ENABLED==='true';
export async function invFetch(path:string,init:RequestInit={}){if(!invoiceEnabled())throw Error('Invoice module disabled');const r=await billingFetch(path,init);if(!r.ok)throw Error('Invoice database unavailable');return r;}
export async function supplier(){const r=await invFetch('igt_invoice_settings?id=eq.1&select=details');const a=await r.json() as {details:Party}[];return a[0]?.details||defaultSupplier;}
export async function invoice(id:string){const r=await invFetch('igt_invoices?id=eq.'+id+'&select=*&limit=1');return ((await r.json()) as Invoice[])[0];}
export async function paid(project:string){const r=await invFetch('igt_billing_requests?project_id=eq.'+project+'&select=igt_billing_receipts(amount_paise)&limit=1000');const a=await r.json() as {igt_billing_receipts:{amount_paise:number}[]}[];return a.reduce((s,b)=>s+b.igt_billing_receipts.reduce((t,p)=>t+p.amount_paise,0),0);}
