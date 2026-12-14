export const proposalStatuses=['draft','issued','accepted','declined','expired'] as const;
export type Line={description:string;quantity:number;unitPaise:number};
export type Proposal={id:string;created_at?:string;brief_id:string|null;client:string;email:string;title:string;scope:string;lines:Line[];discountPaise:number;taxBps:number;valid_until:string;terms:string;status:string};
export function totals(p:Pick<Proposal,'lines'|'discountPaise'|'taxBps'>){
 const subtotal=p.lines.reduce((sum,l)=>sum+l.quantity*l.unitPaise,0);
 const net=Math.max(0,subtotal-p.discountPaise);
 const tax=Math.round(net*p.taxBps/10000);
 return {subtotal,net,tax,total:net+tax};
}
export const money=(paise:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(paise/100);
export const uuidPattern=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export function validateProposal(x:unknown):x is Proposal{
 if(!x||typeof x!=='object')return false;
 const p=x as Proposal;
 const str=(v:unknown,max:number,min=0)=>typeof v==='string'&&v.trim().length>=min&&v.length<=max;
 const integer=(v:unknown,min:number,max:number)=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=min&&v<=max;
 return str(p.id,36)&&uuidPattern.test(p.id)&&(p.brief_id===null||(str(p.brief_id,36)&&uuidPattern.test(p.brief_id)))&&str(p.client,180,1)&&str(p.email,240)&&str(p.title,200,1)&&str(p.scope,10000)&&str(p.terms,6000)&&str(p.valid_until,10)&&/^\d{4}-\d{2}-\d{2}$/.test(p.valid_until)&&Number.isFinite(Date.parse(p.valid_until))&&new Date(p.valid_until).toISOString().slice(0,10)===p.valid_until&&proposalStatuses.some(v=>v===p.status)&&Array.isArray(p.lines)&&p.lines.length>=1&&p.lines.length<=40&&p.lines.every(l=>l&&str(l.description,500,1)&&integer(l.quantity,1,10000)&&integer(l.unitPaise,0,100000000))&&integer(p.discountPaise,0,1000000000000)&&integer(p.taxBps,0,10000)&&p.discountPaise<=totals(p).subtotal;
}
