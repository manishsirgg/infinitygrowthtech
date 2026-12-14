import {isId} from '@/lib/billing';
export type Party={name:string;address:string;gstin:string;state:string;email:string;phone:string};
export type Item={description:string;sac:string;quantity:number;unitPaise:number;discountPaise:number;rateBps:number};
export const brands=['Infinity Growth Tech','EvoLeveX','Vidya Infinity','Brick Infinity','Infinity Global Advisory'] as const;
export type Brand=typeof brands[number];
export type Document={brand?:Brand;supplier:Party;client:Party;place:string;mode:'inclusive'|'exclusive';lines:Item[];notes:string};
export type Invoice={id:string;project_id:string|null;kind:'tax'|'proforma';state:'draft'|'issued';number:string|null;issue_date:string|null;document:Document;version:number};
export const blankParty:Party={name:'',address:'',gstin:'',state:'',email:'',phone:''};
export const defaultSupplier:Party={...blankParty,name:'Infinity Global Advisory',email:'info@infinitygrowthtech.com',phone:'+91 7828199500'};
export const blankItem:Item={description:'',sac:'',quantity:1,unitPaise:0,discountPaise:0,rateBps:1800};
const str=(v:unknown,n:number)=>typeof v==='string'&&v.length<=n;
const int=(v:unknown,min:number,max:number)=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=min&&v<=max;
export const gstPattern=/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
export const statePattern=/^(0[1-9]|[12][0-9]|3[0-8]|97)$/;
export function validParty(x:unknown):x is Party{if(!x||typeof x!=='object')return false;const p=x as Party;return str(p.name,180)&&str(p.address,1000)&&str(p.gstin,15)&&str(p.state,2)&&str(p.email,240)&&str(p.phone,40);}
export function totals(d:Document){
 const lines=d.lines.map(l=>{const gross=l.quantity*l.unitPaise-l.discountPaise;const net=d.mode==='inclusive'?Math.round(gross*10000/(10000+l.rateBps)):gross;const tax=d.mode==='inclusive'?gross-net:Math.round(net*l.rateBps/10000);const intra=d.supplier.state===d.place;const cgst=intra?Math.round(tax/2):0;return {...l,net,tax,cgst,sgst:intra?tax-cgst:0,igst:intra?0:tax,total:net+tax};});
 return lines.reduce((s,l)=>({net:s.net+l.net,cgst:s.cgst+l.cgst,sgst:s.sgst+l.sgst,igst:s.igst+l.igst,total:s.total+l.total,lines}),{net:0,cgst:0,sgst:0,igst:0,total:0,lines});
}
export function validDocument(x:unknown):x is Document{if(!x||typeof x!=='object')return false;const d=x as Document;return (d.brand===undefined||brands.some(b=>b===d.brand))&&validParty(d.supplier)&&validParty(d.client)&&str(d.place,2)&&str(d.notes,3000)&&['inclusive','exclusive'].includes(d.mode)&&Array.isArray(d.lines)&&d.lines.length>=1&&d.lines.length<=30&&d.lines.every(l=>l&&str(l.description,500)&&str(l.sac,8)&&int(l.quantity,1,100)&&int(l.unitPaise,0,100000000)&&int(l.discountPaise,0,l.quantity*l.unitPaise)&&int(l.rateBps,0,2800))&&totals(d).total<=100000000000;}
export function canIssue(d:Document,kind:Invoice['kind']){if(!validDocument(d)||!d.supplier.name.trim()||!d.supplier.address.trim()||!d.client.name.trim()||!d.client.address.trim()||!statePattern.test(d.supplier.state)||!statePattern.test(d.place)||!statePattern.test(d.client.state)||!d.lines.every(l=>l.description.trim()&&l.unitPaise>0)||totals(d).total<=0)return false;
 if(d.client.gstin&&(!gstPattern.test(d.client.gstin)||!d.client.gstin.startsWith(d.client.state)))return false;
 return kind==='proforma'||(gstPattern.test(d.supplier.gstin)&&d.supplier.gstin.startsWith(d.supplier.state)&&d.lines.every(l=>/^\d{4,8}$/.test(l.sac)&&l.rateBps>0));}
export function validInvoice(x:unknown):x is Invoice{if(!x||typeof x!=='object')return false;const i=x as Invoice;return isId(i.id)&&(i.project_id===null||isId(i.project_id))&&['tax','proforma'].includes(i.kind)&&int(i.version,0,100000000)&&validDocument(i.document);}
