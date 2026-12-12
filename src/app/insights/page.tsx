import Link from 'next/link';
import { publicInsights } from '@/lib/insights-cms';
export const dynamic='force-dynamic';
import { pageMetadata, breadcrumbs } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
export const metadata = pageMetadata('/insights','Knowledge & Insights','Practical guides to digital marketing, websites, SEO, AEO, GEO and AI automation from Infinity Growth Tech.');
export default async function InsightsPage(){const insights=await publicInsights();return <section className="container-shell py-12 md:py-20"><JsonLd data={breadcrumbs([{name:'Insights',path:'/insights'}])}/><p className="eyebrow">Infinity Growth Tech Knowledge Hub</p><h1 className="mt-3 text-4xl font-black md:text-6xl">Knowledge &amp; Insights</h1><p className="muted mt-5 max-w-3xl leading-8">Practical ideas to help businesses build, grow and automate. Explore our original guides and actionable frameworks.</p><div className="mt-8 grid gap-4 md:grid-cols-3">{insights.map(a=><article key={a.slug} className="panel flex flex-col p-6"><p className="eyebrow">{a.category}</p><h2 className="mt-3 text-xl font-bold"><Link href={'/insights/'+a.slug}>{a.title}</Link></h2><p className="muted mt-3 flex-1 leading-7">{a.summary}</p><Link href={'/insights/'+a.slug} className="mt-5 font-semibold text-[#4ade80]">Read guide</Link></article>)}</div></section>}
