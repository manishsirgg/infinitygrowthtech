import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, GraduationCap, Dumbbell, Users, ShoppingCart, Hotel, Microscope, ScanLine, Landmark } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { enterpriseProducts } from '@/lib/enterprise-products';

export const metadata: Metadata = pageMetadata('/enterprise-software', 'Enterprise ERP & Business Management Software', 'Explore school and college ERP, gym management, HRMS and payroll, e-commerce, hotel, pathology, radiology and microfinance software from Infinity Growth Tech. Request a product demonstration and tailored quotation.');
const icons = [GraduationCap, GraduationCap, Dumbbell, Users, ShoppingCart, Hotel, Microscope, ScanLine, Landmark];

export default function EnterpriseSoftwarePage() {
  return <main className="container-shell py-10 sm:py-14 md:py-20">
    <header className="hero-field rounded-2xl border border-white/10 p-5 sm:p-8 md:p-14">
      <p className="eyebrow">Infinity Growth Tech · Enterprise solutions</p>
      <h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl md:text-6xl">Business software that brings <span className="gradient-text">complex operations together.</span></h1>
      <p className="muted mt-6 max-w-3xl text-base leading-7 md:text-lg md:leading-8">Explore purpose-built management platforms for education, fitness, workforce operations, commerce, hospitality, healthcare and financial services. We help you assess the right solution, plan implementation and understand the scope before you commit.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="/contact?subject=Enterprise%20Software%20Demo" className="button-primary">Request a product demo <ArrowUpRight size={17}/></Link><Link href="/contact?subject=Enterprise%20Software%20Consultation" className="button-outline">Discuss your requirements <ArrowRight size={17}/></Link></div>
      <p className="mt-5 text-xs leading-6 text-[#aebfc3]">Pricing is currently provided on request. Final features, integrations, licensing, hosting, implementation and support are confirmed in a written proposal.</p>
    </header>
    <section className="mt-12 md:mt-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="eyebrow">Product portfolio</p><h2 className="mt-3 text-2xl font-extrabold md:text-4xl">Explore our enterprise software</h2></div><p className="muted max-w-xl text-sm leading-6">Select a platform to review its intended use, key modules and implementation considerations.</p></div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {enterpriseProducts.map((product, index) => { const Icon = icons[index]; return <article key={product.slug} className="panel flex min-w-0 flex-col p-5 sm:p-6"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl border border-[#4ade80]/25 bg-[#4ade80]/10"><Icon className="text-[#4ade80]" size={24}/></span><span className="eyebrow">0{index + 1}</span></div><p className="eyebrow mt-5">{product.category}</p><h3 className="mt-2 text-xl font-bold">{product.name}</h3><p className="mt-2 text-sm font-semibold text-[#c6d6d9]">{product.tagline}</p><p className="muted mt-4 flex-1 text-sm leading-7">{product.summary}</p><Link href={'/enterprise-software/'+product.slug} className="mt-6 inline-flex items-center gap-2 font-semibold text-[#4ade80] hover:text-[#a6fac1]">Explore product <ArrowUpRight size={16}/></Link></article>; })}
      </div>
    </section>
    <section className="mt-12 grid gap-5 md:grid-cols-3">
      {[['Assess','We understand your organisation, current process, users and technical environment.'],['Configure','We confirm modules, integrations, migration requirements and implementation scope.'],['Implement','We coordinate onboarding, data preparation, training and go-live planning.']].map(([title,description],i)=><article className="border-t border-[#40515a] pt-5" key={title}><p className="eyebrow">0{i+1}</p><h2 className="mt-3 text-xl font-bold">{title}</h2><p className="muted mt-3 text-sm leading-7">{description}</p></article>)}
    </section>
    <section className="panel mt-12 p-6 md:p-10"><p className="eyebrow">Need help choosing?</p><h2 className="mt-3 text-2xl font-bold md:text-3xl">Let’s find the right platform for your organisation.</h2><p className="muted mt-4 max-w-2xl leading-7">Tell us about your team, locations, existing systems and must-have workflows. We’ll arrange the next step and prepare a scope-led proposal.</p><Link href="/contact?subject=Enterprise%20Software%20Consultation" className="button-primary mt-6">Talk to our team <ArrowUpRight size={17}/></Link></section>
  </main>;
}
