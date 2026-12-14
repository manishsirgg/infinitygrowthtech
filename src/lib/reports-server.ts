import 'server-only';
import {getSupabaseConfig} from '@/lib/admin-auth';
export const reportsEnabled=()=>process.env.IGT_REPORTS_ENABLED==='true';
export async function reportFetch(path:string,init:RequestInit={}){
 const cfg=getSupabaseConfig();if(!cfg||!reportsEnabled())throw Error('Reports unavailable');
 return fetch(cfg.base+'/rest/v1/'+path,{...init,headers:{apikey:cfg.secret,'Content-Type':'application/json',...init.headers},cache:'no-store',signal:AbortSignal.timeout(10000)});
}
