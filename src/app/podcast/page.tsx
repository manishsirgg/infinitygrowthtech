import Link from 'next/link';
import { ArrowUpRight, Mic, Video, Users, CheckCircle2, MessageCircle } from 'lucide-react';
import { pageMetadata, breadcrumbs } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { podcastName, podcastPackages, podcastEnquiry, podcastTerms, podcastRecordingTerms } from '@/lib/podcast';
import { site, socialLinks } from '@/lib/site';

export const metadata = pageMetadata('/podcast', 'Infinity Business Podcast — Become a Guest', 'Apply to join a hosted business podcast by Infinity Growth Tech. Explore paid guest interview, video production and content distribution packages.');

const questions = [
  ['Who can apply?', 'Entrepreneurs, founders, business owners, professionals and industry experts with a useful story or practical insights to share. Participation is subject to editorial review.'],
  ['Is this paid guest participation?', 'Yes. The guest packages cover interview preparation, recording, editing and agreed content distribution. Commercial participation is disclosed where appropriate.'],
  ['Where will recording take place?', 'We can arrange a standard one-to-one interview at a mutually agreed suitable location within the package scope. If a rented studio, paid venue or enhanced on-location setup is requested or required, we quote those costs separately before confirming the recording date.'],
  ['Is studio rental included in the package price?', podcastRecordingTerms],
  ['Will I receive the edited content?', 'Yes. Final edited deliverables are included according to your selected package. Usage rights and publishing arrangements are confirmed in writing.'],
  ['Are views or leads guaranteed?', 'No. We provide the agreed production and distribution deliverables, not a guarantee of views, followers, leads or sales.'],
  ['How do I book?', 'Submit an enquiry with your business, expertise, preferred topic, city and package. We review suitability, confirm pricing and availability, and agree the recording scope before any payment.'],
];

export default function PodcastPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: 'Podcast', path: '/podcast' }])} />
    <section className="hero-field border-b border-white/10">
      <div className="container-shell grid items-center gap-8 py-12 md:py-24 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <p className="eyebrow">Infinity Growth Tech presents</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">{podcastName}<span className="block gradient-text mt-2">Your story. Your expertise. Your voice.</span></h1>
          <p className="muted mt-6 max-w-2xl text-lg leading-8">A business conversation series for entrepreneurs, founders, professionals and industry experts. Share practical insights, tell your business story and create professionally edited content for your digital presence.</p>
          <p className="mt-4 text-sm text-[#b8c9c0]">Paid guest participation. Apply for editorial review and recording availability.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href={podcastEnquiry()} className="button-primary">Apply to be a guest <ArrowUpRight size={18}/></Link><a href="#guest-packages" className="button-outline">Explore guest packages</a></div>
        </div>
        <div className="panel flex flex-col items-center justify-center gap-5 p-8 text-center">
          <Mic size={88} strokeWidth={1.3} className="text-[#4ade80]" aria-hidden="true"/>
          <p className="text-2xl font-bold">Real conversations.<br/>Useful business insights.</p>
          <p className="text-sm text-[#a8b7bc]">Build. Grow. Automate.</p>
        </div>
      </div>
    </section>
    <section className="container-shell py-10 md:py-16">
      <p className="eyebrow">Who should participate?</p><h2 className="mt-3 text-3xl font-bold">Turn your expertise into valuable content.</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{[{Icon:Users,title:'Founders & business owners',body:'Discuss your journey, business challenges and lessons for your industry.'},{Icon:Mic,title:'Professionals & experts',body:'Explain your specialism through an accessible, structured conversation.'},{Icon:Video,title:'Personal brands & leaders',body:'Create interview-led video assets for your professional digital presence.'}].map(({Icon,title,body})=><article key={title} className="panel p-6"><Icon className="text-[#4ade80]" size={28}/><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="muted mt-3 leading-7">{body}</p></article>)}</div>
    </section>
    <section id="guest-packages" className="border-y border-white/10 bg-[#0c1216] scroll-mt-28">
      <div className="container-shell py-10 md:py-16">
        <p className="eyebrow">Paid guest packages</p><h2 className="mt-3 text-3xl font-bold">Choose your content experience.</h2>
        <p className="muted mt-3">Indicative launch rates for the first five eligible paying guests, subject to confirmation. Prices exclude applicable GST.</p>
        <div className="panel mt-4 border-[#4ade80]/30 p-4 sm:p-5"><h3 className="font-bold text-[#4ade80]">Recording arrangements &amp; studio costs</h3><p className="muted mt-2 text-sm leading-6">{podcastRecordingTerms}</p></div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{podcastPackages.map(pkg=><article key={pkg.title} className="panel flex flex-col p-5 sm:p-6"><h3 className="text-xl font-bold">{pkg.title}</h3><p className="muted mt-2 text-sm">{pkg.description}</p><p className="mt-4 text-3xl font-black text-[#4ade80]">{pkg.price}<span className="ml-2 text-sm font-medium text-[#b4c5c9]">/ episode</span></p><p className="mt-1 text-xs text-[#a8b7bc]">Indicative standard rate: {pkg.standardPrice}</p><ul className="mt-5 flex-1 space-y-3 border-t border-white/10 pt-4">{pkg.features.map(feature=><li key={feature} className="flex gap-2 text-sm leading-6"><CheckCircle2 size={17} className="mt-1 shrink-0 text-[#4ade80]"/>{feature}</li>)}</ul><Link href={podcastEnquiry(pkg.title)} className="button-primary mt-6">Enquire about this package <ArrowUpRight size={16}/></Link></article>)}</div>
        <p className="muted mt-5 text-sm leading-6">{podcastTerms}</p>
      </div>
    </section>
    <section className="container-shell py-10 md:py-16">
      <p className="eyebrow">How it works</p><h2 className="mt-3 text-3xl font-bold">From conversation to content.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{['Submit your profile and topic','Agree scope, location and recording date','Record a hosted interview','Edit and distribute agreed content'].map((step,i)=><article key={step} className="panel p-5"><p className="text-[#4ade80] font-bold">0{i+1}</p><h3 className="mt-3 font-semibold">{step}</h3></article>)}</div>
      <div className="mt-8 flex flex-wrap gap-3"><a className="button-outline" href={socialLinks.find(s=>s.name==='YouTube')!.href} target="_blank" rel="noopener noreferrer">Explore our YouTube channel <ArrowUpRight size={16}/></a><a className="button-outline" href={socialLinks.find(s=>s.name==='Instagram')!.href} target="_blank" rel="noopener noreferrer">Follow us on Instagram <ArrowUpRight size={16}/></a></div>
    </section>
    <section className="container-shell pb-12 md:pb-20"><h2 className="text-3xl font-bold">Frequently asked questions</h2><div className="mt-5 divide-y divide-white/10">{questions.map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="muted mt-3 leading-7">{a}</p></details>)}</div>
      <div className="panel mt-8 p-6 md:p-10"><h2 className="text-2xl font-bold">Ready to share your business story?</h2><p className="muted mt-3">Tell us about yourself, your business and the topic you would like to discuss.</p><div className="mt-5 flex flex-wrap gap-3"><Link href={podcastEnquiry()} className="button-primary">Apply to be a guest <ArrowUpRight size={17}/></Link><a href={site.whatsapp+'?text='+encodeURIComponent('Hello Infinity Growth Tech, I am interested in becoming a guest on the Infinity Business Podcast.')} target="_blank" rel="noopener noreferrer" className="button-outline"><MessageCircle size={18}/> Ask on WhatsApp</a></div></div>
    </section>
  </>;
}
