import 'server-only';
import Razorpay from 'razorpay';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {currentStaff,getSupabaseConfig} from '@/lib/admin-auth';
import {currentClient,canView} from '@/lib/portal-auth';
import {billingFetch} from '@/lib/billing-server';
export const enabled=()=>process.env.IGT_RAZORPAY_TEST_ENABLED==='true'&&!!process.env.RAZORPAY_KEY_ID?.startsWith('rzp_test_')&&!!process.env.RAZORPAY_KEY_SECRET&&process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID===process.env.RAZORPAY_KEY_ID;
export function gateway(){if(!enabled())throw Error('Test checkout disabled');return new Razorpay({key_id:process.env.RAZORPAY_KEY_ID!,key_secret:process.env.RAZORPAY_KEY_SECRET!});}
export async function actor(staffOnly:boolean){if(staffOnly){const u=await currentStaff();return u?{id:u.id,kind:'staff'}:null;}const u=await currentClient();return u?{id:u.id,kind:'client'}:null;}
export async function testStore(path:string,init:RequestInit={}){const cfg=getSupabaseConfig();if(!cfg||!enabled())throw Error('Test storage unavailable');return fetch(cfg.base+'/rest/v1/igt_razorpay_test_orders'+path,{...init,headers:{apikey:cfg.secret,'Content-Type':'application/json',...init.headers},cache:'no-store',signal:AbortSignal.timeout(10000)});}
export async function payable(id:string,user:string){const r=await billingFetch('igt_billing_requests?id=eq.'+id+'&state=eq.issued&client_visible=eq.true&select=id,project_id,amount_paise,igt_billing_receipts(amount_paise)&limit=1');if(!r.ok)throw Error('Billing unavailable');const rows=await r.json() as {project_id:string;amount_paise:number;igt_billing_receipts:{amount_paise:number}[]}[];const b=rows[0];if(!b||!await canView(user,b.project_id))return null;return b.amount_paise-b.igt_billing_receipts.reduce((n,p)=>n+p.amount_paise,0);}
export function signatureMatches(order:string,payment:string,signature:string){if(!/^[a-f0-9]{64}$/i.test(signature)||!enabled())return false;const expected=createHmac('sha256',process.env.RAZORPAY_KEY_SECRET!).update(order+'|'+payment).digest();return timingSafeEqual(expected,Buffer.from(signature,'hex'));}
export const orderPattern=/^order_[a-zA-Z0-9]{1,80}$/;
export const paymentPattern=/^pay_[a-zA-Z0-9]{1,80}$/;
export async function smallBody(request:Request):Promise<Record<string,unknown>>{const reader=request.body?.getReader();if(!reader)throw Error('Missing body');let size=0,raw='';const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();throw Error('Too large');}raw+=decoder.decode(value,{stream:true});}const x:unknown=JSON.parse(raw+decoder.decode());if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Invalid body');return x as Record<string,unknown>;}
