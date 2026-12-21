import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { ArrowUpRight, Code2, Megaphone, Workflow } from 'lucide-react';

export const metadata: Metadata = pageMetadata('/about', "About Our Digital Growth Agency", "Learn how Infinity Growth Tech combines website development, digital marketing, SEO, AEO, GEO and AI automation in Indore and Noida.");

export default function AboutPage() {
  return <div className="container-shell py-10 sm:py-14 md:py-24">
    <p className="eyebrow">About Infinity Growth Tech</p>
    <h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl md:text-7xl">Technology should <span className="gradient-text">solve business problems.</span></h1>
    <p className="muted mt-8 max-w-3xl text-base leading-7 md:text-lg md:leading-8">Infinity Growth Tech is a digital growth, AI and technology solutions agency. We connect software development, digital marketing, brand identity, search visibility and intelligent automation to help businesses build stronger foundations for growth. With offices in Indore and Noida, we work with businesses across India and consider international engagements.</p>
    <section className="mt-8 md:mt-16 grid gap-8 md:grid-cols-[1fr_1fr]">
      <div className="panel p-5 md:p-10"><p className="eyebrow">Our perspective</p><h2 className="mt-5 text-3xl font-bold">A connected approach</h2><p className="muted mt-5 leading-8">A website, an advertising campaign and a customer follow-up process should not work in isolation. We start with the business objective and design solutions around the customer journey and day-to-day operations.</p></div>
      <div className="panel p-5 md:p-10"><p className="eyebrow">Our experience</p><h2 className="mt-5 text-3xl font-bold">Built through real ventures</h2><p className="muted mt-5 leading-8">Our portfolio includes first-party digital projects in education, property and publishing, and client website development such as Lexus Biomedics. We describe the work delivered rather than making unverified performance claims.</p><Link href="/work" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#4ade80]">Explore selected work <ArrowUpRight size={18} aria-hidden="true"/></Link></div>
    </section>
    <section className="py-10 md:py-20"><p className="eyebrow">What we bring together</p><div className="mt-5 md:mt-8 grid gap-5 md:grid-cols-3">
      {[
        {title:'Engineering', description:'Websites, custom software and digital product development.', Icon:Code2},
        {title:'Growth',description:'Social media, content, paid advertising, SEO, AEO/GEO, branding and marketplace growth.',Icon:Megaphone},
        {title:'Operations',description:'CRM, customer engagement, AI assistants and connected business workflows.',Icon:Workflow}
      ].map(({title,description,Icon})=><div className="border-t border-[#40515a] pt-7" key={title}><Icon className="text-[#4ade80]" size={28} aria-hidden="true"/><h3 className="mt-5 text-2xl font-bold">{title}</h3><p className="muted mt-4 leading-7">{description}</p></div>)}
    </div></section>
    <section className="panel mb-10 p-5 md:p-10"><p className="eyebrow">Expanded technology portfolio</p><h2 className="mt-3 text-3xl font-bold">From digital growth to business management systems.</h2><p className="muted mt-4 max-w-3xl leading-7">Alongside our agency services and custom development work, Infinity Growth Tech now offers a catalogue of configurable enterprise software platforms for education, fitness, HR, commerce, hospitality, healthcare and financial services. Each engagement begins with a fit and requirements discussion; licensing, integrations, implementation and support are confirmed in the proposal.</p><Link href="/enterprise-software" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#4ade80]">Explore enterprise software <ArrowUpRight size={17}/></Link></section>\n    <div className="panel p-5 md:p-12"><h2 className="text-3xl font-bold">Have a project in mind?</h2><p className="muted mt-4 max-w-2xl leading-7">Start with a conversation about your goals, existing systems, budget and timeline.</p><Link href="/contact" className="button-primary mt-7">Discuss your project <ArrowUpRight size={18} aria-hidden="true"/></Link></div>
  </div>;
}
