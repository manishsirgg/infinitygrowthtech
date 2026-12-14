import {NextResponse} from 'next/server';
import {db,matches,rawBody,settle,orderPattern,paymentPattern} from '@/lib/razorpay-server';
export const runtime='nodejs';
export async function POST(request:Request){
 const secret=process.env.RAZORPAY_WEBHOOK_SECRET;if(!secret)return NextResponse.json({error:'Not configured'},{status:503});
 let raw;try{raw=await rawBody(request,262144);}catch{return NextResponse.json({error:'Invalid body'},{status:400});}
 if(!matches(raw,request.headers.get('x-razorpay-signature')||'',secret))return NextResponse.json({error:'Invalid signature'},{status:400});
 try{
 const event=JSON.parse(raw.toString('utf8'));if(event.event!=='payment.captured')return NextResponse.json({ignored:true});
 const p=event.payload?.payment?.entity;if(typeof p?.order_id!=='string'||!orderPattern.test(p.order_id)||typeof p.id!=='string'||!paymentPattern.test(p.id))return NextResponse.json({error:'Invalid payment'},{status:400});
 const rows=await (await db('igt_razorpay_orders?order_id=eq.'+p.order_id+'&select=order_id&limit=1')).json();
 if(!rows.length)return NextResponse.json({ignored:true});
 if(!await settle(p.order_id,p.id))return NextResponse.json({error:'Reconciliation pending'},{status:503});
 return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:'Reconciliation pending'},{status:503});}
}
