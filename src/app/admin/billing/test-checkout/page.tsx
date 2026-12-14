import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {enabled} from '@/lib/razorpay-server';
import {RazorpayCheckout} from '@/components/razorpay-checkout';
export const dynamic='force-dynamic';
export const metadata={title:'Private Razorpay test checkout',robots:{index:false,follow:false}};
export default async function TestCheckout(){if(!await currentStaff())redirect('/admin/login');return <section className="container-shell py-12"><Link href="/admin/billing">Back to billing</Link><h1 className="my-6 text-4xl font-bold">Razorpay sandbox</h1><p className="muted">Staff-only ₹1 test transaction. No real funds or client ledger entries.</p>{enabled()?<RazorpayCheckout staffTest/>:<p className="mt-4">Configure matching test keys and enable IGT_RAZORPAY_TEST_ENABLED.</p>}</section>}
