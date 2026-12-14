import {NextResponse} from 'next/server';
import {getSupabaseConfig,sameOrigin} from '@/lib/admin-auth';
import {CLIENT_COOKIE,portalEnabled,verifyClient} from '@/lib/portal-auth';
const reply=(error:string,status:number)=>NextResponse.json({error},{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply('Forbidden',403);
 const cfg=getSupabaseConfig();if(!cfg||!portalEnabled())return reply('Portal unavailable',503);
 try{const raw=await request.text();if(raw.length>4096)return reply('Invalid request',400);const x=JSON.parse(raw);
 if(typeof x.email!=='string'||x.email.length>240||typeof x.password!=='string'||!x.password||x.password.length>1024)return reply('Invalid credentials',400);
 const r=await fetch(cfg.base+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:cfg.publicKey,'Content-Type':'application/json'},body:JSON.stringify({email:x.email.trim(),password:x.password}),cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)return reply('Sign-in failed. Check credentials or contact your project manager.',401);
 const session=await r.json();if(typeof session.access_token!=='string'||!await verifyClient(session.access_token))return reply('Sign-in failed. Check credentials or contact your project manager.',401);
 const response=NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});
 response.cookies.set(CLIENT_COOKIE,session.access_token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:Math.min(3600,Math.max(1,Number(session.expires_in)||3600))});return response;
 }catch{return reply('Sign-in unavailable',503);}
}
