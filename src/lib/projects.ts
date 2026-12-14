import {uuidPattern} from '@/lib/proposals';
export const projectStatuses=['planning','active','on-hold','completed','cancelled'] as const;
export const taskStatuses=['todo','in-progress','review','blocked','done'] as const;
export const priorities=['low','normal','high','urgent'] as const;
export type Task={id:string;title:string;kind:string;status:string;priority:string;owner:string|null;due:string;notes:string};
export type Project={id:string;proposal_id:string|null;client:string;title:string;scope:string;status:string;start_date:string;due_date:string;owner:string|null;tasks:Task[];notes:string;version:number};
export const progress=(tasks:Task[])=>tasks.length?Math.round(100*tasks.filter(t=>t.status==='done').length/tasks.length):0;
export const overdue=(t:Task,today:string)=>!!t.due&&t.due<today&&t.status!=='done';
export function validateProject(x:unknown):x is Project{
 if(!x||typeof x!=='object')return false;const p=x as Project;
 const str=(v:unknown,max:number,min=0)=>typeof v==='string'&&v.length<=max&&v.trim().length>=min;
 const id=(v:unknown):v is string=>typeof v==='string'&&uuidPattern.test(v);
 const date=(v:unknown):v is string=>typeof v==='string'&&(v===''||(/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v));
 return id(p.id)&&(p.proposal_id===null||id(p.proposal_id))&&str(p.client,180,1)&&str(p.title,200,1)&&str(p.scope,10000)&&str(p.notes,6000)&&projectStatuses.some(v=>v===p.status)&&date(p.start_date)&&date(p.due_date)&&(!p.start_date||!p.due_date||p.start_date<=p.due_date)&&(p.owner===null||id(p.owner))&&Number.isSafeInteger(p.version)&&p.version>=0&&p.version<2147483647&&Array.isArray(p.tasks)&&p.tasks.length<=100&&p.tasks.every(t=>t&&id(t.id)&&str(t.title,300,1)&&['task','milestone','deliverable'].includes(t.kind)&&taskStatuses.some(v=>v===t.status)&&priorities.some(v=>v===t.priority)&&(t.owner===null||id(t.owner))&&date(t.due)&&str(t.notes,2000))&&new Set(p.tasks.map(t=>t.id)).size===p.tasks.length&&(p.status!=='completed'||p.tasks.every(t=>t.status==='done'));
}
