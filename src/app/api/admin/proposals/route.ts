import {NextResponse} from 'next/server';
import {currentStaff,getSupabaseConfig,sameOrigin} from '@/lib/admin-auth';
import {validateProposal} from '@/lib/proposals';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 const cfg=getSupabaseConfig();if(!cfg||process.env.IGT_PROPOSALS_ENABLED!=='true')return reply({error:'Proposal storage not activated'},503);
 try{
 const reader=request.body?.getReader();if(!reader)return reply({error:'Missing request'},400);
 let count=0,raw='';const decoder=new TextDecoder();
 while(true){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>100000){await reader.cancel();return reply({error:'Too large'},413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 const x:unknown=JSON.parse(raw);if(!validateProposal(x))return reply({error:'Invalid proposal fields or totals'},400);
 const {id,brief_id,client,email,title,scope,lines,discountPaise,taxBps,valid_until,terms,status}=x;
 const row={id,brief_id,client,email,title,scope,lines:lines.map(l=>({description:l.description,quantity:l.quantity,unitPaise:l.unitPaise})),discountPaise,taxBps,valid_until,terms,status,updated_by:staff.id,updated_at:new Date().toISOString()};
 const r=await fetch(cfg.base+'/rest/v1/igt_proposals?on_conflict=id',{method:'POST',headers:{apikey:cfg.secret,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(row),cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)return reply({error:'Save failed. Verify database setup and linked brief.'},502);
 return reply({ok:true});
 }catch{return reply({error:'Unable to save proposal'},503);}
}
