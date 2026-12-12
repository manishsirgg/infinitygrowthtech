import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { absoluteUrl, breadcrumbs, organizationId, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { findLocation, locations, locationOffice } from '@/lib/locations';
import { site } from '@/lib/site';

type Props = { params: Promise<{ city: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return locations.map(location => ({ city: location.slug })); }
export async function generateMetadata({ params }: Props) {
  const location = findLocation((await params).city);
  if (!location) notFound();
  return pageMetadata('/locations/' + location.slug, location.title, location.description);
}
const offerings = [
  ['website-development', 'Website & landing page development', 'Responsive websites with clear business information and enquiry pathways.'],
  ['seo-content', 'SEO & content strategy', 'Technical search optimisation, relevant content and local discovery support.'],
  ['ai-search-visibility', 'AEO & GEO', 'Answer-ready content and monitoring of sampled AI search visibility.'],
  ['social-media-management', 'Social media marketing', 'Platform-specific content planning and management.'],
  ['performance-marketing', 'Paid advertising', 'Campaign planning and measurement with agreed budgets.'],
  ['ai-automation', 'AI & business automation', 'Connect systems and streamline repetitive business workflows.'],
] as const;

export default async function LocationPage({ params }: Props) {
  const location = findLocation((await params).city);
  if (!location) notFound();
  const office = locationOffice(location.city);
  const path = '/locations/' + location.slug;
  const contact = '/contact?subject=Marketing%20%26%20Growth#enquiry';
  const whatsapp = site.whatsapp + '?text=' + encodeURIComponent('Hello Infinity Growth Tech, I would like to discuss digital growth services in ' + location.city + '.');
  return <>
    <JsonLd data={breadcrumbs([{ name: location.city, path }])} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: location.title, description: location.description, url: absoluteUrl(path), provider: { '@id': organizationId }, areaServed: { '@type': 'City', name: location.city, containedInPlace: { '@type': 'AdministrativeArea', name: location.region } } }} />
    <section className="hero-field border-b border-white/10"><div className="container-shell py-12 md:py-20">
      <p className="eyebrow">Infinity Growth Tech · {location.city}</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">{location.title}</h1>
      <p className="muted mt-6 max-w-3xl leading-8">{location.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3"><Link href={contact} className="button-primary">Request a consultation <ArrowUpRight size={18}/></Link><a href={whatsapp} className="button-outline" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <MessageCircle size={18}/></a></div>
    </div></section>
    <section className="container-shell py-10 md:py-16"><p className="eyebrow">Build. Grow. Automate.</p><h2 className="mt-3 text-3xl font-bold">Digital services for {location.city} businesses</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{offerings.map(([slug,title,body])=><article key={slug} className="panel p-5"><h3 className="text-xl font-bold">{title}</h3><p className="muted mt-3 leading-7">{body}</p><Link href={'/services/'+slug} className="mt-4 inline-flex items-center gap-2 text-[#4ade80] font-semibold">Explore service <ArrowUpRight size={16}/></Link></article>)}</div>
      <div className="mt-6 flex flex-wrap gap-3"><Link href="/packages" className="button-outline">Compare packages &amp; pricing</Link><Link href="/work" className="button-outline">Explore our projects</Link></div>
    </section>
    <section className="border-y border-white/10 bg-[#0c1216]"><div className="container-shell py-10 md:py-16"><h2 className="text-3xl font-bold">Practical solutions for your industry</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{location.sectors.map(sector=><article key={sector.title} className="panel p-5"><h3 className="text-xl font-bold">{sector.title}</h3><p className="muted mt-3 leading-7">{sector.body}</p></article>)}</div></div></section>
    <section className="container-shell py-10 md:py-16"><h2 className="text-3xl font-bold">Contact our {location.city} office</h2><div className="panel mt-5 p-6"><MapPin className="text-[#4ade80]" aria-hidden="true"/><address className="mt-3 not-italic leading-7">{office.address}<br/>{office.region}</address><p className="muted mt-3">Please contact us to arrange an appointment before visiting.</p><p className="mt-3"><a href={'tel:'+site.tel} className="text-[#4ade80]">{site.phone}</a> · <a href={'mailto:'+site.email} className="text-[#4ade80]">{site.email}</a></p></div></section>
    <section className="container-shell pb-12 md:pb-20"><h2 className="text-3xl font-bold">Frequently asked questions</h2><div className="mt-5 divide-y divide-white/10">{location.questions.map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="muted mt-3 leading-7">{a}</p></details>)}</div><div className="mt-6 flex flex-wrap gap-3"><Link href={contact} className="button-primary">Discuss your project</Link><Link href="/contact" className="button-outline">All contact options</Link>{locations.filter(item=>item.slug!==location.slug).map(item=><Link key={item.slug} href={'/locations/'+item.slug} className="button-outline">Our {item.city} services</Link>)}</div></section>
  </>;
}
