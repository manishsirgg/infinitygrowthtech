import {NextResponse} from 'next/server';
import {currentStaff,sameOrigin} from '@/lib/admin-auth';
import {billingEnabled,billingFetch} from '@/lib/billing-server';
import {validBill,validReceipt} from '@/lib/billing';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 if(!billingEnabled())return reply({error:'Billing not activated'},503);
 try{const reader=request.body?.getReader();if(!reader)return reply({error:'Missing request'},400);let raw='',size=0;const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>30000){await reader.cancel();return reply({error:'Too large'},413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();const x=JSON.parse(raw);
 if(x?.action==='request'){const b:unknown=x.bill;if(!validBill(b))return reply({error:'Invalid payment request'},400);
 const {id,project_id,title,amount_paise,due_date,state,invoice_reference,description,client_visible}=b;
 const r=await billingFetch('igt_billing_requests?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id,project_id,title,amount_paise,due_date,state,invoice_reference,description,client_visible,updated_by:staff.id,updated_at:new Date().toISOString()})});return r.ok?reply({ok:true}):reply({error:'Request not saved. Check issued amount, cancellation rules and database setup.'},409);}
 if(x?.action==='receipt'){const receipt:unknown=x.receipt;if(!validReceipt(receipt))return reply({error:'Invalid receipt'},400);
 const {id,request_id,amount_paise,reference,method,received_on}=receipt;
 const r=await billingFetch('igt_billing_receipts',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({id,request_id,amount_paise,reference:reference.trim(),method,received_on,recorded_by:staff.id})});return r.ok?reply({ok:true},201):reply({error:'Receipt not saved. Check duplicate reference, outstanding balance and issued status.'},409);}
 return reply({error:'Unknown action'},400);
 }catch{return reply({error:'Billing unavailable'},503);}
}
