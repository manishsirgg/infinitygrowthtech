import 'server-only';
import {getSupabaseConfig} from '@/lib/admin-auth';
export const billingEnabled=()=>process.env.IGT_BILLING_ENABLED==='true';
export async function billingFetch(path:string,init:RequestInit={}){
 const cfg=getSupabaseConfig();if(!cfg||!billingEnabled())throw Error('Billing unavailable');
 return fetch(cfg.base+'/rest/v1/'+path,{...init,headers:{apikey:cfg.secret,'Content-Type':'application/json',...init.headers},cache:'no-store',signal:AbortSignal.timeout(10000)});
}
