'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Check,ArrowUpRight} from 'lucide-react';

const plans=[
 {name:'Pro',annual:30000,description:'For growing teams that need connected business operations.',features:['CRM and customer management','Recruitment and HR tools','Helpdesk and workflow automation','Chatbots and campaign management','Reporting, integrations and team permissions']},
 {name:'CRM WhatsApp API & Automation',annual:15000,description:'For businesses focused on customer conversations and follow-ups.',features:['Official WhatsApp API setup options','Customer engagement workflows','Lead follow-up and campaign tools','Account eligibility and messaging compliance']},
 {name:'Business',annual:60000,description:'For established businesses with more complex workflows.',features:['Expanded CRM and automation capabilities','Recruitment and employee operations','Ticketing and chatbot workflows','Campaign management and business analytics','Team collaboration and priority support options']},
 {name:'Enterprise',annual:149000,description:'For organisations requiring tailored business systems.',features:['Enterprise CRM, HR and support solutions','Custom workflows and API integrations','Advanced access and security controls','Dedicated account management options','Tailored capacity and implementation scope']}
] as const;
export function CrmSubscriptionPlans(){
 const [annual,setAnnual]=useState(true);
 return <section id="crm-subscriptions" className="container-shell scroll-mt-28 py-8 md:py-14" aria-labelledby="crm-subscriptions-heading">
 <p className="eyebrow">Infinity Growth Tech · Automate</p>
 <h2 id="crm-subscriptions-heading" className="mt-2 text-2xl font-extrabold md:text-4xl">CRM &amp; Business Automation</h2>
 <p className="muted mt-3 max-w-3xl">Connect sales, customer conversations and business workflows with subscription-based software solutions arranged through Infinity Growth Tech.</p>
 <div className="my-5 inline-flex flex-wrap gap-2 rounded-xl border border-white/10 p-1" role="group" aria-label="Billing period">
 {([false,true] as const).map(v=><button key={String(v)} type="button" aria-pressed={annual===v} className={annual===v?'button-primary':'button-outline'} onClick={()=>setAnnual(v)}>{v?'Annual':'Monthly'}</button>)}
 </div>
 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{plans.map(p=><article key={p.name} className="panel flex min-w-0 flex-col p-5">
 <h3 className="text-xl font-bold">{p.name}</h3><p className="muted mt-2 text-sm">{p.description}</p>
 <p className="mt-4 break-words text-3xl font-black text-[#4ade80]">{annual?'₹'+p.annual.toLocaleString('en-IN'):'Request quote'}</p>
 <p className="muted mt-1 text-xs">{annual?'Indicative annual subscription · GST inclusive':'Monthly subscription · pricing on request'}</p>
 <ul className="my-5 flex-1 space-y-3 border-t border-white/10 pt-4 text-sm">{p.features.map(f=><li key={f} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#4ade80]" aria-hidden="true"/><span>{f}</span></li>)}</ul>
 <Link href={'/contact?subject='+encodeURIComponent('CRM subscription enquiry')+'&package='+encodeURIComponent(p.name+' — '+(annual?'Annual':'Monthly'))} className="button-outline mt-auto">Request plan <ArrowUpRight size={16} aria-hidden="true"/></Link></article>)}</div>
 <p className="muted mt-4 text-xs leading-6">Indicative annual prices are based on partner published pricing and subject to written confirmation. Exact monthly rates, included users, contacts, integrations, support and availability will be confirmed in your proposal. Third-party software terms, Meta eligibility and opt-in policies apply. Messaging, AI usage, implementation and other usage-based charges may be additional. No automatic subscription or payment is initiated here.</p>
 </section>;
}
