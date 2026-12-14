import {NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {sameOrigin} from '@/lib/admin-auth';
import {isId} from '@/lib/billing';
import {enabled,actor,payable,gateway,testStore,smallBody,orderPattern} from '@/lib/razorpay-server';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 if(!enabled())return reply({error:'Test checkout not configured'},503);
 let x;try{x=await smallBody(request);}catch{return reply({error:'Invalid request'},400);}
 const staffOnly=x.staff_test===true;const user=await actor(staffOnly);if(!user)return reply({error:'Sign in required'},401);
 try{
 const id=staffOnly?null:x.request_id;
 if(!staffOnly&&!isId(id))return reply({error:'Invalid payment request'},400);
 const amount=staffOnly?x.amount:await payable(id as string,user.id);
 if(amount===null)return reply({error:'Payment request not found'},404);
 if(typeof amount!=='number'||!Number.isSafeInteger(amount)||amount<100||amount>100000000||x.currency!==undefined&&x.currency!=='INR')return reply({error:'Invalid amount or currency. Minimum INR 1.'},400);
 const receipt='igt_t_'+randomUUID().replace(/-/g,'');
 const order=await gateway().orders.create({amount,currency:'INR',receipt,partial_payment:false});
 if(!orderPattern.test(order.id)||Number(order.amount)!==amount||order.currency!=='INR')throw Error('Unexpected gateway order');
 const saved=await testStore('',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({order_id:order.id,receipt,request_id:id,actor_id:user.id,actor_kind:user.kind,amount_paise:amount,currency:'INR'})});
 if(!saved.ok)throw Error('Order storage failed');
 return reply({order_id:order.id,amount,currency:'INR',key_id:process.env.RAZORPAY_KEY_ID,test_mode:true});
 }catch{return reply({error:'Could not create test payment order. Contact support.'},500);}
}
