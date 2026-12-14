import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentStaff} from '@/lib/admin-auth';
import {queryNurture} from '@/lib/nurture-server';
import {queueModes,type QueueMode,type NurtureLead} from '@/lib/nurture';
import {NurtureQueue} from '@/components/nurture-queue';
export const dynamic='force-dynamic';
export const metadata={title:'Private lead nurturing workspace',robots:{index:false,follow:false}};
export default async function NurturePage({searchParams}:{searchParams:Promise<{mode?:string;page?:string;owner?:string}>}){
 const staff=await currentStaff();if(!staff)redirect('/admin/login');
 const params=await searchParams;
 const mode:QueueMode=queueModes.find(v=>v===params.mode)||'due';
 const owner=params.owner==='mine'?'mine':params.owner==='unassigned'?'unassigned':'all';
 const n=Number(params.page||1),page=Number.isSafeInteger(n)&&n>0&&n<=10000?n:1;
 const now=new Date().toISOString();
 let records:NurtureLead[]=[],total=0,error=false;
 try{const q=await queryNurture(mode,page,owner==='mine'?staff.id:owner,now);records=q.records;total=q.total;}catch{error=true;}
 const href=(m:string,o:string,p=1)=>'/admin/nurture?mode='+m+'&owner='+o+'&page='+p;
 return <section className="container-shell py-12"><Link href="/admin" className="text-[#4ade80]">Back to CRM</Link><h1 className="my-6 text-4xl font-bold">Lead nurturing &amp; follow-ups</h1><p className="muted mb-5">Prioritize active enquiries across the entire CRM. Draft outreach and schedule the next action. No messages are sent automatically.</p><nav className="flex flex-wrap gap-2" aria-label="Queue type">{([['due','Due / overdue'],['upcoming','Upcoming'],['unscheduled','Unscheduled'],['new','New leads'],['unassigned','Unassigned']] as const).map(([v,label])=><Link key={v} aria-current={mode===v?'page':undefined} className={mode===v?'button-primary':'button-outline'} href={href(v,owner)}>{label}</Link>)}</nav><nav className="my-4 flex flex-wrap gap-3 text-[#4ade80]" aria-label="Lead owner">{([['all','All staff'],['mine','My leads'],['unassigned','Unassigned']] as const).map(([v,label])=><Link key={v} aria-current={owner===v?'page':undefined} className={owner===v?'font-bold underline':''} href={href(mode,v)}>{label}</Link>)}</nav>{error?<p role="alert">CRM queue temporarily unavailable.</p>:<><p className="muted mb-4">{total} matching enquiries · Page {page}</p><NurtureQueue key={mode+owner+page} records={records}/><nav className="mt-6 flex gap-4 text-[#4ade80]">{page>1&&<Link href={href(mode,owner,page-1)}>Previous</Link>}{page*25<total&&page<10000&&<Link href={href(mode,owner,page+1)}>Next</Link>}</nav></>}</section>
}
