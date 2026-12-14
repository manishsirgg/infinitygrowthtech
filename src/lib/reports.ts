import {uuidPattern} from '@/lib/proposals';
export const channels=['Website / GA4','SEO / Search Console','AEO / GEO','Social media','Paid advertising','Lead generation','Project delivery','Other'] as const;
export const units=['count','percent','INR','seconds','score','ratio'] as const;
export type Metric={id:string;channel:string;name:string;value:number;previous:number|null;unit:string;source:string};
export type Report={id:string;project_id:string;title:string;period_start:string;period_end:string;state:'draft'|'published';summary:string;work_completed:string;next_steps:string;metrics:Metric[];version:number};
const isId=(v:unknown):v is string=>typeof v==='string'&&uuidPattern.test(v);
const date=(v:unknown):v is string=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const str=(v:unknown,max:number,min=0)=>typeof v==='string'&&v.length<=max&&v.trim().length>=min;
const value=(v:unknown)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1000000000000;
export function validReport(x:unknown):x is Report{
 if(!x||typeof x!=='object')return false;const r=x as Report;
 return isId(r.id)&&isId(r.project_id)&&str(r.title,200,1)&&date(r.period_start)&&date(r.period_end)&&r.period_end>=r.period_start&&['draft','published'].includes(r.state)&&str(r.summary,6000)&&str(r.work_completed,6000)&&str(r.next_steps,6000)&&Number.isSafeInteger(r.version)&&r.version>=0&&r.version<2147483647&&Array.isArray(r.metrics)&&r.metrics.length<=60&&r.metrics.every(m=>m&&isId(m.id)&&channels.some(v=>v===m.channel)&&str(m.name,150,1)&&units.some(v=>v===m.unit)&&value(m.value)&&(m.previous===null||value(m.previous))&&str(m.source,300,1)&&(m.unit!=='percent'||(m.value<=100&&(m.previous===null||m.previous<=100))))&&new Set(r.metrics.map(m=>m.id)).size===r.metrics.length&&(r.state!=='published'||(r.metrics.length>0&&!!r.summary.trim()));
}
export function formatMetric(value:number,unit:string){const n=new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(value);return unit==='INR'?'₹'+n:unit==='percent'?n+'%':unit==='seconds'?n+' s':n;}
export const metricChange=(m:Metric)=>m.previous===null?null:m.unit==='percent'?{value:m.value-m.previous,suffix:' pp'}:m.previous===0?null:{value:(m.value-m.previous)/m.previous*100,suffix:'%'};
