import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff,getSupabaseConfig} from '@/lib/admin-auth';
import {ProposalEditor} from '@/components/proposal-editor';
import {uuidPattern,type Proposal} from '@/lib/proposals';
export const metadata={title:'Private proposals and quotations',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function ProposalsPage({searchParams}:{searchParams:Promise<{brief?:string;page?:string}>}){
 if(!await currentStaff())redirect('/admin/login');
 const cfg=getSupabaseConfig();const params=await searchParams;const n=Number(params.page||1);const page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 let records:Proposal[]=[],seed:Partial<Proposal>|undefined,error='';
 if(!cfg||process.env.IGT_PROPOSALS_ENABLED!=='true')error='Proposal storage not activated. Apply the setup SQL and enable IGT_PROPOSALS_ENABLED.';
 else try{
 const headers={apikey:cfg.secret};
 const r=await fetch(cfg.base+'/rest/v1/igt_proposals?select=id,created_at,brief_id,client,email,title,scope,lines,discountPaise,taxBps,valid_until,terms,status&order=created_at.desc,id.desc&limit=26&offset='+((page-1)*25),{headers,cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error();records=await r.json();
 if(params.brief&&uuidPattern.test(params.brief)){
 const b=await fetch(cfg.base+'/rest/v1/igt_onboarding?id=eq.'+params.brief+'&select=id,business,email,goals,service&limit=1',{headers,cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!b.ok)throw Error();const rows=await b.json();if(!rows.length)throw Error();const v=rows[0];seed={brief_id:v.id,client:v.business,email:v.email,title:'Proposal — '+v.service,scope:'Client objectives (review and confirm scope):\n'+v.goals};
 }
 }catch{error='Unable to load proposals or linked brief.';}
 return <section className="container-shell py-12 proposal-workspace"><div className="proposal-controls"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Proposals &amp; quotations</h1></div>{error?<p role="alert">{error}</p>:<><ProposalEditor records={records.slice(0,25)} seed={seed}/><nav className="proposal-controls mt-6 flex gap-4 text-[#4ade80]">{page>1&&<Link href={'/admin/proposals?page='+(page-1)}>Previous</Link>}{records.length>25&&page<10000&&<Link href={'/admin/proposals?page='+(page+1)}>Next</Link>}</nav></>}</section>
}
