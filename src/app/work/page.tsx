import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { ProjectLogo } from '@/components/project-logo';
import { ArrowUpRight } from 'lucide-react';
import { portfolioProjects } from '@/lib/content';

export const metadata: Metadata = pageMetadata('/work', "Website Development Portfolio & Client Projects", "Explore Lexus Biomedics, Vidya Infinity, Brick Infinity and EvoLeveX website and digital product projects.");

export default function WorkPage() {
  return <div className="container-shell py-10 sm:py-8 sm:py-14 md:py-24">
    <p className="eyebrow">Our work</p>
    <h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl md:text-7xl">Products we've <span className="gradient-text">built and developed.</span></h1>
    <p className="muted mt-7 max-w-3xl text-base leading-7 md:text-lg md:leading-8">Explore our client website projects and first-party ventures, presented to demonstrate our design and development capabilities.</p>
    <div className="mt-7 md:mt-14 grid gap-6 md:grid-cols-2">
      {portfolioProjects.map(project => <article key={project.slug} className="panel flex flex-col overflow-hidden">
        <ProjectLogo project={project} />
        <div className="flex flex-1 flex-col p-5 md:p-8">
        <p className="eyebrow">{project.engagement} · {project.type}</p><h2 className="mt-5 text-3xl font-bold">{project.name}</h2>
        <p className="muted mt-4 flex-1 leading-7">{project.summary}</p>
        <Link href={`/work/${project.slug}`} className="mt-9 inline-flex items-center gap-2 font-semibold text-[#4ade80] hover:text-[#a2fac0]">Explore project <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-[#b7c6cb] hover:text-[#4ade80]">Visit website <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </article>)}
    </div>
    <div className="mt-16"><Link href="/contact" className="button-primary">Have a similar project? Let's talk <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
  </div>;
}
