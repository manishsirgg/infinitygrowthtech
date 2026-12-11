'use client';

import { useState } from 'react';
import { SocialLinks } from '@/components/social-links';
import { site } from '@/lib/site';
import { Phone, MessageCircle, Mail, Globe, Download, Share2, Copy, MessageSquare, ArrowUpRight } from 'lucide-react';

const cardUrl = site.url + '/card';
const actions = [
  { label: 'WhatsApp', href: site.whatsapp, Icon: MessageCircle },
  { label: 'Call us', href: 'tel:' + site.tel, Icon: Phone },
  { label: 'Send SMS', href: 'sms:' + site.tel, Icon: MessageSquare },
  { label: 'Email us', href: 'mailto:' + site.email, Icon: Mail },
];
const offerings = [
  ['Website & software development', 'Business websites, e-commerce and custom platforms'],
  ['Digital & social media marketing', 'Content, advertising and lead generation'],
  ['SEO, AEO & GEO', 'Search visibility and AI search readiness'],
  ['Branding & content production', 'Creative design, video and brand identity'],
  ['AI & business automation', 'CRM, integrations and intelligent workflows'],
];

export default function CardClient() {
  const [status, setStatus] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(cardUrl); setStatus('Card link copied.'); }
    catch { setStatus(cardUrl); }
  }
  async function share() {
    if (navigator.share) {
      try { await navigator.share({ title: site.name + ' | Digital Visiting Card', url: cardUrl }); }
      catch (error) { if (!(error instanceof Error) || error.name !== 'AbortError') await copy(); }
    } else await copy();
  }
  const button = 'flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#254638] bg-[#10231b] px-3 py-3 text-sm font-semibold text-white hover:border-[#35f979] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35f979]';
  return (
    <div className="mx-auto max-w-[620px] px-4 py-8 sm:py-12">
      <article className="overflow-hidden rounded-3xl border border-[#254638] bg-[#0a1511] shadow-2xl">
        <div className="flex flex-col items-center bg-gradient-to-b from-[#031a10] to-[#0a1511] px-6 pb-6 pt-8 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand-mark.svg" alt="Infinity Growth Tech official logo" width={240} height={240} className="h-56 w-56 rounded-3xl object-contain sm:h-60 sm:w-60" />
          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">Infinity <span className="text-[#35f979]">Growth</span> Tech</h1>
          <p className="mt-2 text-sm text-[#b8c9c0]">{site.positioning}</p>
          <p className="mt-5 text-xl font-semibold text-[#35f979]">{site.tagline}</p>
        </div>
        <div className="px-5 pb-8 sm:px-8">
          <a href="/card/contact.vcf" download="Infinity-Growth-Tech.vcf" className="mb-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#35f979] px-4 py-3 font-bold text-[#04150b] hover:bg-[#80ffad]"><Download size={19} /> Save contact</a>
          <div className="grid grid-cols-2 gap-3">
            {actions.map(({label, href, Icon}) => <a key={label} href={href} className={button} {...(label === 'WhatsApp' ? {target:'_blank', rel:'noopener noreferrer'} : {})}><Icon size={18} aria-hidden="true" />{label}</a>)}
            <a href="/" className={button}><Globe size={18} /> Website</a>
            <button type="button" onClick={share} className={button}><Share2 size={18} /> Share card</button>
          </div>
          <h2 className="mb-3 mt-8 text-xs font-bold uppercase tracking-widest text-[#90b29f]">Follow us</h2>
          <SocialLinks className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3" />
          <h2 className="mb-3 mt-8 text-xs font-bold uppercase tracking-widest text-[#90b29f]">Our services</h2>
          <div>{offerings.map(([name, description]) => <a href="/services" key={name} className="flex items-center justify-between gap-3 border-t border-[#20372b] py-4"><div><strong className="text-white">{name}</strong><p className="mt-1 text-sm text-[#b8c9c0]">{description}</p></div><ArrowUpRight size={17} className="shrink-0 text-[#35f979]" /></a>)}</div>
          <a href="/packages" className={button + ' mt-3'}>Explore service packages <ArrowUpRight size={17} /></a>
          <h2 className="mb-3 mt-8 text-xs font-bold uppercase tracking-widest text-[#90b29f]">Contact details</h2>
          <div className="grid gap-2 break-words text-sm text-[#c7d8ce]"><a href={'tel:' + site.tel}>{site.phone}</a><a href={'mailto:' + site.email}>{site.email}</a><a href={site.url}>infinitygrowthtech.com</a></div>
          <section className="mt-8 rounded-2xl border border-[#254638] bg-[#101f17] p-5 text-center" aria-labelledby="google-review-heading">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center"><svg aria-hidden="true" viewBox="0 0 48 48" width="40" height="40"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.9"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.6l-6.6-5a12.4 12.4 0 0 1-18.5-6.5H5.6v5.2A20 20 0 0 0 24 44"/><path fill="#FBBC05" d="M12.4 27.9a12 12 0 0 1 0-7.8v-5.2H5.6a20 20 0 0 0 0 18.2z"/><path fill="#EA4335" d="M24 11.9c3 0 5.6 1 7.7 3l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.6 14.9l6.8 5.2A12 12 0 0 1 24 11.9"/></svg></div>
            <h2 id="google-review-heading" className="text-xl font-bold text-white">Your feedback matters.</h2>
            <p className="mt-2 text-sm text-[#b8c9c0]">Explore our Google Business Profile and share your experience with Infinity Growth Tech.</p>
            <a href="https://share.google/nwrkltx8eUiZ3TXLf" target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#35f979] px-4 py-3 font-bold text-[#04150b] hover:bg-[#80ffad] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35f979]">Review us on Google <ArrowUpRight size={16} aria-hidden="true" /></a>
          </section>
          <section className="mt-8 rounded-2xl border border-[#254638] bg-[#101f17] p-5 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/card/qr.svg" alt="QR code linking to Infinity Growth Tech digital visiting card" width={180} height={180} className="mx-auto mb-4 h-[180px] w-[180px] rounded-xl bg-white p-2" />
            <h2 className="font-bold text-white">Scan. Connect. Grow.</h2>
            <p className="mt-2 text-sm text-[#b8c9c0]">Share our digital card with your network.</p>
            <div className="mt-4 grid grid-cols-2 gap-2"><a href="/card/qr.svg" download="Infinity-Growth-Tech-QR.svg" className={button}><Download size={16} /> Save QR</a><button type="button" className={button} onClick={copy}><Copy size={16} /> Copy link</button></div>
            <p role="status" className="mt-3 break-all text-sm text-[#35f979]">{status}</p>
          </section>
        </div>
      </article>
      <a href="/" className="mx-auto mt-6 block w-fit text-center text-sm text-[#90b29f] hover:text-[#35f979] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35f979]">Visit our full website</a>
    </div>
  );
}
