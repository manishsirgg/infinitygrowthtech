import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers3, Target, Workflow } from 'lucide-react';
import { pageMetadata, absoluteUrl, breadcrumbs, organizationId } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { enterpriseProducts, findEnterpriseProduct } from '@/lib/enterprise-products';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return enterpriseProducts.map(product => ({ slug: product.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findEnterpriseProduct((await params).slug);
  if (!product) return { title: 'Product not found' };
  return pageMetadata('/enterprise-software/'+product.slug, product.name, product.summary);
}
export default async function EnterpriseProductPage({ params }: Props) {
  const product = findEnterpriseProduct((await params).slug);
  if (!product) notFound();
  const path = '/enterprise-software/'+product.slug;
  return <div className="container-shell py-8 sm:py-12 md:py-20">
    <JsonLd data={breadcrumbs([{name:'Enterprise Software',path:'/enterprise-software'},{name:product.name,path}])}/>
    <JsonLd data={{'@context':'https://schema.org','@type':'SoftwareApplication',name:product.name,description:product.summary,url:absoluteUrl(path),applicationCategory:'BusinessApplication',operatingSystem:'Web-based',provider:{'@id':organizationId},offers:{'@type':'Offer','price':'0','priceCurrency':'INR','description':'Pricing available on request; this is not a free offer.'}}}/>
    <Link href="/enterprise-software" className="inline-flex items-center gap-2 text-sm text-[#b7c6cb] hover:text-[#4ade80]"><ArrowLeft size={16}/> All enterprise software</Link>
    <header className="hero-field mt-8 rounded-2xl border border-white/10 p-5 sm:p-8 md:p-14"><p className="eyebrow">{product.category} / Infinity Growth Tech</p><h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl md:text-6xl">{product.name}</h1><p className="mt-4 max-w-3xl text-lg font-semibold text-[#c7d8dc]">{product.tagline}</p><p className="muted mt-6 max-w-3xl leading-8">{product.summary}</p><div className="mt-7 flex flex-wrap gap-3"><Link href={'/contact?subject='+encodeURIComponent(product.name+' Demo')} className="button-primary">Request a demo <ArrowUpRight size={17}/></Link><Link href={'/contact?subject='+encodeURIComponent(product.name+' Quote')} className="button-outline">Get a quotation <ArrowUpRight size={16}/></Link></div><p className="mt-5 text-xs text-[#aebfc3]">Pricing available on request. Configuration, integrations, licensing and delivery timelines are confirmed after requirement assessment.</p></header>
    <section className="grid gap-8 py-10 md:grid-cols-2 md:py-14"><div><div className="flex items-center gap-3"><Target className="text-[#4ade80]" size={23}/><p className="eyebrow">Designed for</p></div><p className="muted mt-4 leading-8">{product.audience}</p><div className="mt-8 flex items-center gap-3"><Workflow className="text-[#4ade80]" size={23}/><p className="eyebrow">What it helps organise</p></div><ul className="mt-4 space-y-3">{product.benefits.map(item=><li key={item} className="flex items-start gap-3 text-sm leading-7 text-[#cbd8dc]"><CheckCircle2 className="mt-1 shrink-0 text-[#4ade80]" size={17}/>{item}</li>)}</ul></div><div className="panel p-5 md:p-7"><div className="flex items-center gap-3"><Layers3 className="text-[#4ade80]" size={23}/><h2 className="text-xl font-bold">Key modules</h2></div><ul className="mt-5 space-y-3">{product.modules.map(item=><li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#d5e0e2]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ade80]"/>{item}</li>)}</ul></div></section>
    <section className="panel p-5 md:p-9"><p className="eyebrow">Capabilities</p><h2 className="mt-3 text-2xl font-bold">A practical view of the workflow</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{product.capabilities.map((item,i)=><div key={item} className="border-t border-white/10 pt-4"><p className="eyebrow">0{i+1}</p><p className="mt-2 text-sm leading-7 text-[#d3dfe2]">{item}</p></div>)}</div></section>
    <section className="py-10 md:py-14"><p className="eyebrow">Frequently asked questions</p><h2 className="mt-3 text-2xl font-bold">Before you choose</h2><div className="mt-5 max-w-4xl divide-y divide-white/10">{product.questions.map(item=><details key={item.question} className="py-4"><summary className="cursor-pointer py-2 font-bold">{item.question}</summary><p className="muted mt-3 text-sm leading-7">{item.answer}</p></details>)}</div></section>
    <section className="panel p-5 md:p-9"><h2 className="text-2xl font-bold">Let’s discuss your requirements.</h2><p className="muted mt-3 max-w-2xl leading-7">A product specialist can help assess your workflows, deployment requirements, integrations and implementation scope.</p><div className="mt-6 flex flex-wrap gap-3"><Link href={'/contact?subject='+encodeURIComponent(product.name+' Demo')} className="button-primary">Book a product demo <ArrowUpRight size={17}/></Link><Link href="/enterprise-software" className="button-outline">View all products</Link></div></section>
  </div>;
}
