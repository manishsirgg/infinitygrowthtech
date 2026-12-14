import {uuidPattern} from '@/lib/proposals';
export type Receipt={id:string;request_id:string;amount_paise:number;reference:string;method:string;received_on:string};
export type Bill={id:string;project_id:string;title:string;amount_paise:number;due_date:string;state:string;invoice_reference:string;description:string;client_visible:boolean;igt_billing_receipts?:Receipt[]};
export const methods=['bank-transfer','upi','cash','razorpay','other'] as const;
export const states=['draft','issued','cancelled'] as const;
export const isId=(v:unknown):v is string=>typeof v==='string'&&uuidPattern.test(v);
export const isAmount=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>0&&v<=100000000000;
export const isDate=(v:unknown):v is string=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const str=(v:unknown,max:number,min=0)=>typeof v==='string'&&v.length<=max&&v.trim().length>=min;
export function validBill(x:unknown):x is Bill{if(!x||typeof x!=='object')return false;const b=x as Bill;return isId(b.id)&&isId(b.project_id)&&str(b.title,200,1)&&isAmount(b.amount_paise)&&isDate(b.due_date)&&states.some(v=>v===b.state)&&str(b.invoice_reference,100)&&str(b.description,3000)&&typeof b.client_visible==='boolean'&&(!b.client_visible||b.state==='issued');}
export function validReceipt(x:unknown):x is Receipt{if(!x||typeof x!=='object')return false;const r=x as Receipt;return isId(r.id)&&isId(r.request_id)&&isAmount(r.amount_paise)&&str(r.reference,150,1)&&methods.some(v=>v===r.method)&&isDate(r.received_on);}
export const balance=(b:Bill)=>{const paid=(b.igt_billing_receipts||[]).reduce((n,r)=>n+r.amount_paise,0);return {paid,due:b.state==='issued'?Math.max(0,b.amount_paise-paid):0};};
