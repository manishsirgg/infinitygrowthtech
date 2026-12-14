import {NextResponse} from 'next/server';
import {sameOrigin} from '@/lib/admin-auth';
import {canView} from '@/lib/portal-auth';
import {billingFetch} from '@/lib/billing-server';
import {enabled,actor,testStore,gateway,signatureMatches,smallBody,orderPattern,paymentPattern} from '@/lib/razorpay-server';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
type Order={order_id:string;request_id:string|null;actor_id:string;actor_kind:string;amount_paise:number;payment_id:string|null};
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 if(!enabled())return reply({error:'Test checkout not configured'},503);
 let x;try{x=await smallBody(request);}catch{return reply({error:'Invalid request'},400);}
 const user=await actor(x.staff_test===true);if(!user)return reply({error:'Sign in required'},401);
 const {razorpay_order_id:order,razorpay_payment_id:payment,razorpay_signature:signature}=x;
 if(typeof order!=='string'||!orderPattern.test(order)||typeof payment!=='string'||!paymentPattern.test(payment)||typeof signature!=='string'||!/^[a-f0-9]{64}$/i.test(signature))return reply({error:'Missing or invalid verification fields'},400);
 try{
 const result=await testStore('?order_id=eq.'+order+'&actor_id=eq.'+user.id+'&actor_kind=eq.'+user.kind+'&select=order_id,request_id,actor_id,actor_kind,amount_paise,payment_id&limit=1');
 if(!result.ok)throw Error('Order lookup failed');const rows=await result.json() as Order[];const saved=rows[0];if(!saved)return reply({error:'Order not found'},404);
 if(user.kind==='client'){if(!saved.request_id)return reply({error:'Order not found'},404);const b=await billingFetch('igt_billing_requests?id=eq.'+saved.request_id+'&select=project_id&limit=1');if(!b.ok)throw Error('Billing unavailable');const records=await b.json() as {project_id:string}[];if(!records[0]||!await canView(user.id,records[0].project_id))return reply({error:'Order not found'},404);}
 if(!signatureMatches(saved.order_id,payment,signature))return reply({error:'Invalid payment signature'},400);
 const p=await gateway().payments.fetch(payment);
 if(p.id!==payment||p.order_id!==saved.order_id||Number(p.amount)!==saved.amount_paise||p.currency!=='INR')return reply({error:'Payment details do not match order'},400);
 if(p.status!=='captured'||Number(p.amount_refunded||0)!==0)return reply({error:'Payment is not captured or has been refunded. Check Razorpay dashboard.'},409);
 if(saved.payment_id===payment)return reply({success:true,test_mode:true});
 if(saved.payment_id)return reply({error:'Order already verified with another payment'},409);
 const r=await testStore('?order_id=eq.'+saved.order_id+'&payment_id=is.null',{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({payment_id:payment,verified_at:new Date().toISOString()})});
 if(!r.ok)throw Error('Verification storage failed');const updated=await r.json();if(updated.length!==1)return reply({error:'Concurrent verification. Retry verification.'},409);
 return reply({success:true,test_mode:true});
 }catch{return reply({error:'Unable to verify payment. Check gateway before retrying.'},500);}
}
