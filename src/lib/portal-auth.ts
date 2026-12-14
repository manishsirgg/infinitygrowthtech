import 'server-only';
import {cookies} from 'next/headers';
import {getSupabaseConfig} from '@/lib/admin-auth';
import {uuidPattern} from '@/lib/proposals';
export const CLIENT_COOKIE='igt_client_access';
export const portalEnabled=()=>process.env.IGT_PORTAL_ENABLED==='true';
export async function portalFetch(path:string,init:RequestInit={}){
 const cfg=getSupabaseConfig();if(!cfg||!portalEnabled())throw Error('Portal unavailable');
 return fetch(cfg.base+'/rest/v1/'+path,{...init,headers:{apikey:cfg.secret,'Content-Type':'application/json',...init.headers},cache:'no-store',signal:AbortSignal.timeout(10000)});
}
export async function verifyClient(token:string){
 const cfg=getSupabaseConfig();if(!cfg||!token||!portalEnabled())return null;
 try{
 const r=await fetch(cfg.base+'/auth/v1/user',{headers:{apikey:cfg.publicKey,Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)return null;const u=await r.json() as {id?:string;email?:string;email_confirmed_at?:string};
 if(!u.id||!uuidPattern.test(u.id)||!u.email_confirmed_at)return null;
 const m=await portalFetch('igt_portal_members?user_id=eq.'+u.id+'&active=eq.true&select=project_id&limit=1');
 if(!m.ok||!(await m.json()).length)return null;return {id:u.id,email:u.email||''};
 }catch{return null;}
}
export async function currentClient(){return verifyClient((await cookies()).get(CLIENT_COOKIE)?.value||'');}
export async function canView(user:string,project:string){
 if(!uuidPattern.test(user)||!uuidPattern.test(project))return false;
 const r=await portalFetch('igt_portal_members?user_id=eq.'+user+'&project_id=eq.'+project+'&active=eq.true&select=project_id&limit=1');
 return r.ok&&(await r.json()).length===1;
}
