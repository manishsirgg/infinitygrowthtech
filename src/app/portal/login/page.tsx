import Link from 'next/link';
import {PortalLogin} from '@/components/portal-client';
import {portalEnabled} from '@/lib/portal-auth';
export const dynamic='force-dynamic';
export const metadata={title:'Client sign in',robots:{index:false,follow:false}};
export default function Login(){return <section className="container-shell py-16"><p className="eyebrow">Infinity Growth Tech</p><h1 className="my-6 text-4xl font-bold">Client portal</h1>{portalEnabled()?<><PortalLogin/><p className="muted mt-5">Access is provided by your project manager. Contact our team for account setup or password assistance.</p></>:<p className="muted">The client portal is not activated yet.</p>}<Link className="mt-4 inline-block text-[#4ade80]" href="/contact">Contact our team</Link></section>}
