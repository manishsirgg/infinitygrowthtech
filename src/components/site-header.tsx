'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/enterprise-software', label: 'Enterprise Software' },
  { href: '/packages', label: 'Packages & Pricing' },
  { href: '/industries', label: 'Industries' },
  { href: '/work', label: 'Our Work' },
  { href: '/insights', label: 'Insights' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
type NavLink = (typeof links)[number];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.getElementById('mobile-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const active = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
  const navClass = (href: string) =>
    active(href) ? 'text-[#4ade80]' : 'text-[#c0ccd1] hover:text-white';

  const dropdown = (label: string, items: readonly NavLink[]) => (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 whitespace-nowrap py-3 text-sm font-medium text-[#c0ccd1] transition hover:text-white [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown size={14} className="transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="absolute left-0 top-full z-50 min-w-56 rounded-xl border border-white/10 bg-[#10171c] p-2 shadow-2xl shadow-black/40">
        {items.map(item => (
          <Link key={item.href} href={item.href} aria-current={active(item.href) ? 'page' : undefined}
            className={`block rounded-lg px-3 py-2.5 text-sm transition ${active(item.href) ? 'bg-[#4ade80]/10 font-semibold text-[#4ade80]' : 'text-[#d4dde1] hover:bg-white/5 hover:text-white'}`}>
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070a0d]/95 backdrop-blur-xl">
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-5 py-3">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Infinity Growth Tech homepage"
          className="flex shrink-0 items-center gap-2.5">
          <img src="/brand-mark.svg" alt="" width={42} height={42}
            className="h-10 w-10 rounded-lg object-contain" />
          <span className="whitespace-nowrap text-[13px] font-extrabold uppercase leading-tight tracking-[.055em]">
            Infinity <span className="text-[#4ade80]">Growth<br className="hidden" /> Tech</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-6 xl:flex 2xl:gap-8">
          <Link href="/services" aria-current={active('/services') ? 'page' : undefined}
            className={`whitespace-nowrap text-sm font-medium transition ${navClass('/services')}`}>Services</Link>
          {dropdown('Solutions', links.filter(l => ['/enterprise-software', '/packages', '/industries'].includes(l.href)))}
          {dropdown('Explore', links.filter(l => ['/work', '/insights', '/podcast'].includes(l.href)))}
          <Link href="/about" aria-current={active('/about') ? 'page' : undefined}
            className={`whitespace-nowrap text-sm font-medium transition ${navClass('/about')}`}>About</Link>
        </nav>

        <div className="hidden shrink-0 xl:block">
          <Link href="/contact" className="button-outline inline-flex items-center gap-2 whitespace-nowrap text-sm">
            Let's talk <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <button id="mobile-menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 text-white xl:hidden">
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}
        className="border-t border-white/10 bg-[#10171c] xl:hidden">
        <div className="container-shell grid max-h-[70dvh] gap-1 overflow-y-auto py-3">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              aria-current={active(l.href) ? 'page' : undefined}
              className={`flex min-h-12 items-center justify-between rounded-lg px-3 text-sm font-semibold ${active(l.href) ? 'bg-[#4ade80]/10 text-[#4ade80]' : 'text-[#e7eef1] hover:bg-white/5'}`}>
              {l.label}<ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
