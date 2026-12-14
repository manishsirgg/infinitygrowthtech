import {uuidPattern} from '@/lib/proposals';
export type Milestone={id:string;title:string;description:string;due:string;status:string;review:boolean};
export type PortalProject={project_id:string;title:string;summary:string;progress:number;status:string;milestones:Milestone[];updated_at?:string};
export type PortalMember={project_id:string;user_id:string;active:boolean};
export type Feedback={id:string;project_id:string;user_id:string;milestone_id:string|null;decision:string;message:string;created_at:string};
export const portalStatuses=['planning','active','on-hold','completed','cancelled'] as const;
export const milestoneStatuses=['planned','in-progress','ready-for-review','completed'] as const;
export const decisions=['feedback','approved','changes-requested'] as const;
export function validProjection(x:unknown):x is PortalProject{
 if(!x||typeof x!=='object')return false;const p=x as PortalProject;
 const s=(v:unknown,max:number,min=0)=>typeof v==='string'&&v.length<=max&&v.trim().length>=min;
 const id=(v:unknown)=>typeof v==='string'&&uuidPattern.test(v);
 const date=(v:unknown)=>typeof v==='string'&&(v===''||(/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v));
 return id(p.project_id)&&s(p.title,200,1)&&s(p.summary,5000)&&Number.isInteger(p.progress)&&p.progress>=0&&p.progress<=100&&portalStatuses.some(v=>v===p.status)&&Array.isArray(p.milestones)&&p.milestones.length<=40&&p.milestones.every(m=>m&&id(m.id)&&s(m.title,200,1)&&s(m.description,2000)&&date(m.due)&&milestoneStatuses.some(v=>v===m.status)&&typeof m.review==='boolean')&&new Set(p.milestones.map(m=>m.id)).size===p.milestones.length;
}
