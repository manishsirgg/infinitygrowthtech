import { Facebook, Instagram, Youtube } from 'lucide-react';
import { socialLinks } from '@/lib/site';

const icons = { YouTube: Youtube, Instagram, Facebook } as const;

export function SocialLinks({ className = '' }: { className?: string }) {
  return <nav aria-label="Infinity Growth Tech social media" className={className}>
    {socialLinks.map(({ name, href }) => {
      const Icon = icons[name];
      return <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#254638] px-3 py-2 text-sm font-semibold text-[#c0ccd1] hover:border-[#35f979] hover:text-[#35f979] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#35f979]"><Icon size={18} aria-hidden="true" />{name}</a>;
    })}
  </nav>;
}
