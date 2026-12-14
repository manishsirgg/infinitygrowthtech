import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff,getSupabaseConfig} from '@/lib/admin-auth';
import {OnboardingReview} from '@/components/onboarding-review';
import type {Brief} from '@/lib/onboarding';
export const metadata={title:'Private project briefs',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function AdminOnboarding({searchParams}:{searchParams:Promise<{page?:string}>}){
 if(!await currentStaff())redirect('/admin/login');
 const cfg=getSupabaseConfig();let records:Brief[]=[];let error='';
 const n=Number((await searchParams).page||1);const page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 if(!cfg||process.env.IGT_ONBOARDING_ENABLED!=='true')error='Onboarding not activated. Run the setup SQL, set IGT_ONBOARDING_ENABLED=true and redeploy.';
 else try{const r=await fetch(cfg.base+'/rest/v1/igt_onboarding?select=id,created_at,name,email,phone,business,industry,website,service,goals,budget,timeline,answers,status,notes&order=created_at.desc,id.desc&limit=26&offset='+((page-1)*25),{headers:{apikey:cfg.secret},cache:'no-store',signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error();records=await r.json();}catch{error='Project briefs unavailable.';}
 return <section className="container-shell py-12"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Client onboarding</h1>{error?<p role="alert">{error}</p>:<><OnboardingReview records={records.slice(0,25)}/><nav className="mt-6 flex gap-5 text-[#4ade80]">{page>1&&<Link href={'/admin/onboarding?page='+(page-1)}>Previous</Link>}{records.length>25&&page<10000&&<Link href={'/admin/onboarding?page='+(page+1)}>Next</Link>}</nav></>}</section>
}
