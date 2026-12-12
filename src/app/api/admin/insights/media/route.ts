import { NextResponse } from 'next/server';
import { currentStaff,getSupabaseConfig,sameOrigin } from '@/lib/admin-auth';
import { cmsEnabled } from '@/lib/insights-cms';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 if(!await currentStaff())return reply({error:'Unauthorized'},401);
 if(!cmsEnabled)return reply({error:'CMS not activated'},503);
 const cfg=getSupabaseConfig();if(!cfg)return reply({error:'Unavailable'},503);
 const limit=2097152;
 const type=request.headers.get('content-type')||'';
 const ext=({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'} as Record<string,string>)[type];
 if(!ext)return reply({error:'Use JPEG, PNG or WebP'},400);
 const length=Number(request.headers.get('content-length'));
 if(length>limit)return reply({error:'Maximum 2 MB'},413);
 try{
 if(!request.body)return reply({error:'Missing image'},400);
 const reader=request.body.getReader();const chunks:Uint8Array[]=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();return reply({error:'Maximum 2 MB'},413);}chunks.push(value);}
 const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length;}
 const png=[137,80,78,71,13,10,26,10].every((b,i)=>bytes[i]===b);
 const jpg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
 const webp=String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';
 if(!(ext==='png'?png:ext==='jpg'?jpg:webp))return reply({error:'Image signature does not match type'},400);
 const path='igt-insight-media/'+crypto.randomUUID()+'.'+ext;
 const r=await fetch(cfg.base+'/storage/v1/object/'+path,{method:'POST',headers:{apikey:cfg.secret,'Content-Type':type,'x-upsert':'false'},body:bytes,signal:AbortSignal.timeout(15000)});
 if(!r.ok)return reply({error:'Upload failed; check media bucket setup'},502);
 return reply({url:cfg.base+'/storage/v1/object/public/'+path});
 }catch{return reply({error:'Upload unavailable'},503);}
}
