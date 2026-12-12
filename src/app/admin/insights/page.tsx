import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentStaff } from '@/lib/admin-auth';
import { readCms,starterInsights } from '@/lib/insights-cms';
import { serviceCatalog } from '@/lib/content';
import { InsightsEditor } from '@/components/insights-editor';
export const metadata={title:'Private content management',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function AdminInsights(){if(!await currentStaff())redirect('/admin/login');let rows;try{rows=await readCms();}catch{return <section className="container-shell py-16"><h1 className="text-3xl font-bold">Content management unavailable</h1><p className="mt-4">Run the CMS SQL setup and verify database configuration.</p><Link href="/admin">Back to CRM</Link></section>;}const all=new Map(starterInsights.map(a=>[a.slug,a]));for(const row of rows)all.set(row.slug,row);return <section className="container-shell py-12"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Content management</h1><InsightsEditor initial={[...all.values()]} services={serviceCatalog.map(s=>({slug:s.slug,title:s.title}))}/></section>}
