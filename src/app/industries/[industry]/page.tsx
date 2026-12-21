import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { industries, findIndustry } from '@/lib/industries';
import { findService } from '@/lib/content';
import { pageMetadata, breadcrumbs, absoluteUrl, organizationId } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { site } from '@/lib/site';

type Props = { params: Promise<{ industry: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return industries.map(i=>({industry:i.slug})); }
export async function generateMetadata({params}: Props) {
  const i = findIndustry((await params).industry);
  if (!i) notFound();
  return pageMetadata('/industries/'+i.slug,i.title,i.description);
}
export default async function IndustryPage({params}: Props) {
  const i = findIndustry((await params).industry);
  if (!i) notFound();
  const path = '/industries/'+i.slug;
  const enquiry = '/contact?subject=Marketing%20%26%20Growth&package='+encodeURIComponent(i.name+' consultation')+'#enquiry';
  return <>
    <JsonLd data={breadcrumbs([{name:'Industries',path:'/industries'},{name:i.name,path}])}/>
    <JsonLd data={{'@context':'https://schema.org','@type':'Service',name:i.title,description:i.description,url:absoluteUrl(path),provider:{'@id':organizationId},areaServed:{'@type':'Country',name:'India'}}}/>
    <section className="hero-field border-b border-white/10"><div className="container-shell py-12 md:py-20"><Link href="/industries" className="text-sm text-[#4ade80]">All industries</Link><p className="eyebrow mt-5">Build. Grow. Automate.</p><h1 className="mt-3 max-w-4xl text-4xl font-black md:text-6xl">{i.title}</h1><p className="muted mt-5 max-w-3xl text-lg leading-8">{i.description}</p><div className="mt-6 flex flex-wrap gap-3"><Link href={enquiry} className="button-primary">Discuss your business <ArrowUpRight size={18}/></Link><a href={site.whatsapp+'?text='+encodeURIComponent('Hello Infinity Growth Tech, I need digital growth services for '+i.name+'.')} className="button-outline" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div></div></section>
    <section className="container-shell py-10 md:py-16"><h2 className="text-3xl font-bold">What your digital strategy needs to solve</h2><p className="muted mt-4 max-w-3xl leading-8">{i.challenge}</p><div className="mt-6 grid gap-4 md:grid-cols-3">{i.solutions.map((s,n)=><article key={s} className="panel p-6"><p className="eyebrow">0{n+1}</p><h3 className="mt-3 text-xl font-bold">{s}</h3></article>)}</div></section>
    <section className="border-y border-white/10 bg-[#0c1216]"><div className="container-shell py-10 md:py-16"><h2 className="text-3xl font-bold">Recommended services</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{i.services.map(slug=>{const s=findService(slug);return s?<article key={slug} className="panel p-5"><h3 className="text-xl font-bold">{s.title}</h3><p className="muted mt-3 leading-7">{s.summary}</p><Link href={'/services/'+slug} className="mt-4 inline-block text-[#4ade80] font-semibold">Explore service</Link></article>:null})}</div><Link href="/packages#industry-growth" className="button-outline mt-6">Compare growth packages</Link></div></section>
    <section className="container-shell py-10 md:py-16"><div className="hero-field mb-10 rounded-2xl border border-[#4ade80]/20 p-5 md:p-8"><p className="eyebrow">Business operations &amp; technology</p><h2 className="mt-3 text-2xl font-bold">Need more than marketing?</h2><p className="muted mt-3 max-w-3xl leading-7">We also offer dedicated business management platforms, including education ERP, HRMS, e-commerce, hospitality and healthcare operations software. We can assess whether a listed solution fits your workflows.</p><Link href="/enterprise-software" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#4ade80]">Explore enterprise software <ArrowUpRight size={16}/></Link></div><h2 className="text-3xl font-bold">How we work with your business</h2><p className="muted mt-4 leading-7">We review your current digital presence, business goals and operational constraints before agreeing a scope, budget and measurement plan. We can support businesses remotely across India, with consultations in Indore and Noida by arrangement.</p><div className="mt-4 flex flex-wrap gap-4 text-[#4ade80]"><Link href="/locations/indore">Indore services</Link><Link href="/locations/noida">Noida services</Link><Link href="/work">Explore our portfolio</Link></div><h2 className="mt-10 text-3xl font-bold">Frequently asked questions</h2>{[[i.question,i.answer],['How much does a project cost?','Our published packages provide standard scope and pricing references. Custom requirements, advertising spend and third-party costs are agreed separately.'],['Can you guarantee results?','No. We agree deliverables and measurement objectives, but search rankings, AI citations and commercial results depend on many factors.']].map(([q,a])=><details key={q} className="border-b border-white/10 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="muted mt-3 leading-7">{a}</p></details>)}<Link href={enquiry} className="button-primary mt-6">Request a consultation <ArrowUpRight size={16}/></Link></section>
  </>;
}
