import { NextResponse } from 'next/server';
import { getSupabaseConfig,sameOrigin } from '@/lib/admin-auth';
import { questionnaires } from '@/lib/onboarding';
export const runtime='nodejs';
const reply=(message:string,status:number)=>NextResponse.json({message},{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply('Invalid origin.',403);
 if(process.env.IGT_ONBOARDING_ENABLED!=='true')return reply('Online briefs are not activated. Please contact us directly.',503);
 const cfg=getSupabaseConfig(),secret=process.env.TURNSTILE_SECRET_KEY;
 if(!cfg||!secret)return reply('Online briefs are temporarily unavailable.',503);
 try{
 const reader=request.body?.getReader();if(!reader)return reply('Missing request.',400);
 let bytes=0,raw='';const decoder=new TextDecoder();
 while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>24000){await reader.cancel();return reply('Brief too large.',413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 const x=JSON.parse(raw);
 if(!x||typeof x!=='object'||Array.isArray(x))return reply('Invalid brief.',400);
 const field=(k:string,n:number)=>typeof x[k]==='string'&&x[k].length<=n?x[k].trim():null;
 if(field('trap',200))return reply('Thank you for your brief.',200);
 const name=field('name',120),email=field('email',240),phone=field('phone',30),business=field('business',180),industry=field('industry',120),website=field('website',300),service=field('service',30),goals=field('goals',2000),budget=field('budget',120),timeline=field('timeline',120),token=field('token',4096);
 const answers:unknown=x.answers;
 if(!name||name.length<2||!email||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||!business||!goals||goals.length<10||phone===null||industry===null||website===null||budget===null||timeline===null||!questionnaires.some(q=>q.id===service)||!token||x.ack!==true||!Array.isArray(answers)||answers.length!==3||!answers.every(v=>typeof v==='string'&&v.length<=1800))return reply('Check the required fields and verification.',400);
 const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret,response:token}),cache:'no-store',signal:AbortSignal.timeout(8000)});
 const result=await verify.json() as {success?:boolean;hostname?:string};
 const hosts=(process.env.TURNSTILE_ALLOWED_HOSTNAMES||'infinitygrowthtech.com,www.infinitygrowthtech.com').split(',').map(v=>v.trim().toLowerCase());
 if(!verify.ok||!result.success||!result.hostname||!hosts.includes(result.hostname.toLowerCase()))return reply('Verification failed. Please verify again.',400);
 const r=await fetch(cfg.base+'/rest/v1/igt_onboarding',{method:'POST',headers:{apikey:cfg.secret,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name,email:email.toLowerCase(),phone,business,industry,website,service,goals,budget,timeline,answers}),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)return reply('Unable to save your brief. Please contact us directly or retry.',502);
 return reply('Your project brief has been received.',201);
 }catch{return reply('Unable to submit the brief. Please retry or contact us directly.',503);}
}
