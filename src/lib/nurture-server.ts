import 'server-only';
import {getSupabaseConfig} from '@/lib/admin-auth';
import {queueModes,type QueueMode,type NurtureLead} from '@/lib/nurture';
export async function queryNurture(mode:QueueMode,page:number,owner:string,now:string){
 const cfg=getSupabaseConfig();if(!cfg)throw Error('CRM unavailable');
 if(!queueModes.includes(mode)||!Number.isSafeInteger(page)||page<1||page>10000)throw Error('Invalid query');
 const url=new URL('/rest/v1/leads',cfg.base);
 const q=url.searchParams;
 q.set('select','id,full_name,email,phone,service_interest,status,follow_up_at,assigned_to,created_at,updated_at');
 q.set('status','in.(new,contacted,qualified,proposal)');
 if(mode==='due')q.set('follow_up_at','lte.'+now);
 if(mode==='upcoming')q.set('follow_up_at','gt.'+now);
 if(mode==='unscheduled')q.set('follow_up_at','is.null');
 if(mode==='new')q.set('status','eq.new');
 if(mode==='unassigned'||owner==='unassigned')q.set('assigned_to','is.null');
 else if(owner!=='all')q.set('assigned_to','eq.'+owner);
 q.set('order',mode==='due'||mode==='upcoming'?'follow_up_at.asc,id.asc':'created_at.desc,id.desc');
 q.set('limit','25');q.set('offset',String((page-1)*25));
 const r=await fetch(url,{headers:{apikey:cfg.secret,Prefer:'count=exact'},cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('Queue unavailable');const count=r.headers.get('content-range')?.split('/')[1];const total=Number(count);
 if(count===undefined||!Number.isSafeInteger(total)||total<0)throw Error('Count unavailable');
 return {records:await r.json() as NurtureLead[],total};
}
