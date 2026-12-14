import 'server-only';
import {getSupabaseConfig} from '@/lib/admin-auth';
type CountSpec={table:string;filters?:Record<string,string>;column?:string};
type Module={name:string;href:string;description:string;group:string;flag?:string;metric:string;count:CountSpec};
export async function agencyDashboard(staffId:string){
 const now=new Date().toISOString(),today=new Date(Date.now()+19800000).toISOString().slice(0,10);
 const active='in.(new,contacted,qualified,proposal)';
 const modules:Module[]=[
 {name:'CRM & leads',href:'/admin',description:'Manage incoming enquiries and staff assignments.',group:'Sales & growth',metric:'Open enquiries',count:{table:'leads',filters:{status:active}}},
 {name:'Lead nurturing',href:'/admin/nurture',description:'Review scheduled follow-ups and prepare outreach.',group:'Sales & growth',metric:'Due follow-ups',count:{table:'leads',filters:{status:active,follow_up_at:'lte.'+now}}},
 {name:'Client onboarding',href:'/admin/onboarding',description:'Review project briefs and business requirements.',group:'Sales & growth',flag:'IGT_ONBOARDING_ENABLED',metric:'Open briefs',count:{table:'igt_onboarding',filters:{status:'neq.closed'}}},
 {name:'Proposals & quotations',href:'/admin/proposals',description:'Prepare commercial scope and quotations.',group:'Sales & growth',flag:'IGT_PROPOSALS_ENABLED',metric:'Issued proposals',count:{table:'igt_proposals',filters:{status:'eq.issued'}}},
 {name:'Projects',href:'/admin/projects',description:'Manage milestones, work items and deadlines.',group:'Delivery & finance',flag:'IGT_PROJECTS_ENABLED',metric:'Active projects',count:{table:'igt_projects',filters:{status:'eq.active'}}},
 {name:'Billing',href:'/admin/billing',description:'Manage payment requests and verified receipts.',group:'Delivery & finance',flag:'IGT_BILLING_ENABLED',metric:'Issued requests (all payment states)',count:{table:'igt_billing_requests',filters:{state:'eq.issued'}}},
 {name:'Client portal',href:'/admin/portal',description:'Publish project updates and manage client access.',group:'Delivery & finance',flag:'IGT_PORTAL_ENABLED',metric:'Active project memberships',count:{table:'igt_portal_members',column:'project_id',filters:{active:'eq.true'}}},
 {name:'Client reports',href:'/admin/reports',description:'Prepare and publish client performance reports.',group:'Delivery & finance',flag:'IGT_REPORTS_ENABLED',metric:'Draft reports',count:{table:'igt_reports',filters:{state:'eq.draft'}}},
 {name:'Content management',href:'/admin/insights',description:'Manage articles, videos and podcasts.',group:'Publishing',flag:'IGT_CMS_ENABLED',metric:'Database drafts',count:{table:'igt_insights',column:'slug',filters:{status:'eq.draft'}}}
 ];
 const cfg=getSupabaseConfig();
 async function count(spec:CountSpec):Promise<number|null>{
 if(!cfg)return null;
 try{const url=new URL('/rest/v1/'+spec.table,cfg.base);
 url.searchParams.set('select',spec.column||'id');
 for(const [k,v] of Object.entries(spec.filters||{}))url.searchParams.set(k,v);
 const r=await fetch(url,{method:'HEAD',headers:{apikey:cfg.secret,Prefer:'count=exact'},cache:'no-store',signal:AbortSignal.timeout(6000)});
 if(!r.ok)return null;const raw=r.headers.get('content-range')?.split('/')[1];if(!raw||!/^\d+$/.test(raw))return null;const n=Number(raw);return Number.isSafeInteger(n)&&n>=0?n:null;
 }catch{return null;}
 }
 const cards=await Promise.all(modules.map(async m=>{const enabled=!m.flag||process.env[m.flag]==='true';const value=enabled?await count(m.count):null;return {...m,value,state:!enabled?'disabled':value===null?'unavailable':'reachable'};}));
 const [mine,unassigned,newToday,overdueProjects]=await Promise.all([
 count({table:'leads',filters:{status:active,assigned_to:'eq.'+staffId,follow_up_at:'lte.'+now}}),
 count({table:'leads',filters:{status:active,assigned_to:'is.null'}}),
 count({table:'leads',filters:{created_at:'gte.'+new Date(today+'T00:00:00+05:30').toISOString()}}),
 process.env.IGT_PROJECTS_ENABLED==='true'?count({table:'igt_projects',filters:{status:'in.(planning,active,on-hold)',and:'(due_date.neq.,due_date.lt.'+today+')'}}):Promise.resolve(null)
 ]);
 return {cards,mine,unassigned,newToday,overdueProjects,projectsEnabled:process.env.IGT_PROJECTS_ENABLED==='true',asOf:now};
}
