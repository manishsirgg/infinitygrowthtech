import {redirect,notFound} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {invoice,paid,invoiceEnabled} from '@/lib/invoice-server';
import {isId} from '@/lib/billing';
import {InvoicePrint} from '@/components/invoice-print';
export const dynamic='force-dynamic';
export const metadata={title:'Private invoice',robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{id:string}>}){if(!await currentStaff())redirect('/admin/login');const {id}=await params;if(!isId(id)||!invoiceEnabled())notFound();const i=await invoice(id);if(!i)notFound();return <section className="container-shell py-8"><InvoicePrint invoice={i} paid={i.project_id?await paid(i.project_id):0}/></section>}
