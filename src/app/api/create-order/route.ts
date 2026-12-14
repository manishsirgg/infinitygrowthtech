import {NextResponse} from 'next/server';
import {sameOrigin} from '@/lib/admin-auth';
import {currentClient} from '@/lib/portal-auth';
import {isId} from '@/lib/billing';
import {enabled,db,rpc,gateway,rawBody,orderPattern} from '@/lib/razorpay-server';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 if(!enabled())return reply({error:'Online checkout unavailable'},503);
 const user=await currentClient();if(!user)return reply({error:'Sign in required'},401);
 let x;try{x=JSON.parse((await rawBody(request,4096)).toString('utf8'));}catch{return reply({error:'Invalid request'},400);}
 if(!isId(x?.request_id))return reply({error:'Invalid payment request'},400);
 try{
 const r=await rpc('igt_reserve_razorpay',{p_request:x.request_id,p_user:user.id});
 if(r.state==='denied')return reply({error:'Request not found'},404);
 if(r.state==='paid'||r.state==='invalid')return reply({error:'No eligible outstanding amount'},409);
 if(r.state==='pending')return reply({error:'Order setup pending. Contact support before attempting another payment.'},409);
 let orderId=r.order_id;
 if(r.state==='new'){const o=await gateway('orders',{amount:r.amount,currency:'INR',receipt:r.receipt,partial_payment:false});if(!orderPattern.test(o.id)||Number(o.amount)!==r.amount||o.currency!=='INR')throw Error('Order mismatch');orderId=o.id;await db('igt_razorpay_orders?request_id=eq.'+x.request_id+'&order_id=is.null',{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({order_id:orderId})});}
 if(!orderPattern.test(orderId)||!Number.isSafeInteger(r.amount)||r.amount<100)throw Error('Invalid order');
 const o=await gateway('orders/'+orderId);if(o.status==='paid')return reply({error:'Payment already received or awaiting reconciliation. Do not pay again.'},409);
 if(o.id!==orderId||Number(o.amount)!==r.amount||o.currency!=='INR')throw Error('Order mismatch');
 return reply({order_id:orderId,amount:r.amount,currency:'INR',key_id:process.env.RAZORPAY_KEY_ID});
 }catch{return reply({error:'Unable to prepare payment. Contact support before retrying.'},500);}
}
