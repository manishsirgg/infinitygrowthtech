'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Check,ArrowUpRight} from 'lucide-react';

export const crmPlans=[
 {name:'Pro',monthly:2499,annual:30000,description:'For growing teams that need connected business operations.',features:['Advanced CRM features','Advanced ATS recruitment management','Advanced HRMS features','Advanced helpdesk']},
 {name:'CRM WhatsApp API & Automation',monthly:1500,annual:15000,description:'For businesses focused on customer conversations and follow-ups.',features:['Official WhatsApp API setup options','Customer engagement workflows','Lead follow-up and campaign tools','Account eligibility and messaging compliance']},
 {name:'Business',monthly:4999,annual:60000,description:'For established businesses with more complex workflows.',features:['Everything in Pro','Complete business platform access','Advanced CRM automation']},
 {name:'Enterprise',monthly:14999,annual:149000,description:'For organisations requiring tailored business systems.',features:['Everything in Business','Unlimited platform access','Unlimited users','Unlimited contacts']}
] as const;
export function CrmSubscriptionPlans(){
 const [annual,setAnnual]=useState(false);
 return <section id="crm-subscriptions" className="mt-5 min-w-0 scroll-mt-28" aria-labelledby="crm-subscriptions-heading">
 <h2 id="crm-subscriptions-heading" className="text-xl font-bold">CRM &amp; WhatsApp API subscriptions</h2>
 <p className="muted mt-3 max-w-3xl">Connect sales, customer conversations and business workflows with subscription-based software solutions arranged through Infinity Growth Tech.</p>
 <div className="my-5 inline-flex flex-wrap gap-2 rounded-xl border border-white/10 p-1" role="group" aria-label="Billing period">
 {([false,true] as const).map(v=><button key={String(v)} type="button" aria-pressed={annual===v} className={annual===v?'button-primary':'button-outline'} onClick={()=>setAnnual(v)}>{v?'Annual':'Monthly'}</button>)}
 </div>
 <div className="grid gap-4 sm:grid-cols-2">{crmPlans.map(p=><article key={p.name} className="panel flex min-w-0 flex-col p-5">
 <h3 className="text-xl font-bold">{p.name}</h3><p className="muted mt-2 text-sm">{p.description}</p>
 <p className="mt-4 break-words text-3xl font-black text-[#4ade80]">{'₹'+(annual?p.annual:p.monthly).toLocaleString('en-IN')}<span className="ml-1 text-sm font-medium text-[#b4c5c9]">/{annual?'yr':'mo'}</span></p>
 <p className="muted mt-1 text-xs">{annual?'Indicative annual subscription · incl. 18% GST':'Monthly subscription · incl. 18% GST'}</p>
 <ul className="my-5 flex-1 space-y-3 border-t border-white/10 pt-4 text-sm">{p.features.map(f=><li key={f} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#4ade80]" aria-hidden="true"/><span>{f}</span></li>)}</ul>
 <Link href={'/contact?subject='+encodeURIComponent('CRM subscription enquiry')+'&package='+encodeURIComponent(p.name+' — '+(annual?'Annual':'Monthly'))} className="button-outline mt-auto">Request plan <ArrowUpRight size={16} aria-hidden="true"/></Link></article>)}</div>
 <p className="muted mt-4 text-xs leading-6">Monthly rates reflect the supplied partner pricing; annual rates are indicative and subject to confirmation. Included users, contacts, integrations, support and availability will be confirmed in your proposal. Third-party software terms, Meta eligibility and opt-in policies apply. Messaging, AI usage, implementation and other usage-based charges may be additional. No automatic subscription or payment is initiated here.</p>
 <div className="panel mt-5 p-5"><h3 className="text-lg font-bold">Optional implementation &amp; managed support</h3><p className="muted mt-2 text-sm leading-6">Software subscription fees are separate from professional onboarding, data migration, configuration, integrations, training and ongoing support. Request a tailored quote based on your requirements.</p><Link href="/contact?subject=CRM%20Implementation%20and%20Support" className="button-outline mt-4">Discuss setup &amp; support <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
 </section>;
}
