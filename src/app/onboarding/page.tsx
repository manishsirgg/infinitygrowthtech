import Link from 'next/link';
import {pageMetadata} from '@/lib/seo';
import {OnboardingForm} from '@/components/onboarding-form';
export const metadata=pageMetadata('/onboarding','Start Your Project — Business Discovery','Share your business objectives and project requirements with Infinity Growth Tech.');
export const dynamic='force-dynamic';
export default function OnboardingPage(){return <section className="container-shell py-12 md:py-20"><p className="eyebrow">Build. Grow. Automate.</p><h1 className="mt-4 text-4xl font-black md:text-6xl">Start your project</h1><p className="muted my-6 max-w-3xl leading-8">Tell us about your business, goals and requirements. We will review your brief before recommending a scope and quotation.</p>{process.env.IGT_ONBOARDING_ENABLED==='true'?<OnboardingForm/>:<div className="panel max-w-2xl p-6"><p>Online project briefs are not yet available. Our team can discuss your requirements directly.</p><Link href="/contact" className="button-primary mt-4">Contact our team</Link></div>}</section>}
