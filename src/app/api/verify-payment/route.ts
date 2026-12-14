import {NextResponse} from 'next/server';
import {sameOrigin} from '@/lib/admin-auth';
import {currentClient,canView} from '@/lib/portal-auth';
import {db,matches,rawBody,settle,orderPattern,paymentPattern} from '@/lib/razorpay-server';
export const runtime='nodejs';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const user=await currentClient();if(!user)return reply({error:'Sign in required'},401);
 let x;try{x=JSON.parse((await rawBody(request,4096)).toString('utf8'));}catch{return reply({error:'Invalid request'},400);}
 const order=x?.razorpay_order_id,payment=x?.razorpay_payment_id,sig=x?.razorpay_signature;
 if(typeof order!=='string'||!orderPattern.test(order)||typeof payment!=='string'||!paymentPattern.test(payment)||typeof sig!=='string')return reply({error:'Missing or invalid fields'},400);
 try{
 const rows=await (await db('igt_razorpay_orders?order_id=eq.'+order+'&select=order_id,igt_billing_requests(project_id)&limit=1')).json() as {order_id:string;igt_billing_requests:{project_id:string}}[];
 const saved=rows[0];if(!saved||!await canView(user.id,saved.igt_billing_requests.project_id))return reply({error:'Order not found'},404);
 if(!matches(saved.order_id+'|'+payment,sig,process.env.RAZORPAY_KEY_SECRET||''))return reply({error:'Invalid signature'},400);
 if(!await settle(saved.order_id,payment))return reply({error:'Payment not yet reconciled. Do not pay again; retry verification or contact support.'},409);
 return reply({success:true});
 }catch{return reply({error:'Verification pending. Do not pay again; contact support.'},500);}
}
