import type { PortfolioProject } from '@/lib/content';

export function ProjectLogo({ project, className = '' }: { project: PortfolioProject; className?: string }) {
  return <div className={`flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-white/10 ${project.logoBackground === 'dark' ? 'bg-black' : 'bg-[#fafafa]'} ${className}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={project.logo} alt={project.name + ' logo'} loading="lazy" decoding="async" width={640} height={400} className="h-full w-full object-contain p-5 sm:p-7" />
  </div>;
}
