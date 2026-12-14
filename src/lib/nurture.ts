import type {Lead} from '@/lib/admin-auth';
export const activeStages=['new','contacted','qualified','proposal'] as const;
export const queueModes=['due','upcoming','unscheduled','new','unassigned'] as const;
export type QueueMode=typeof queueModes[number];
export type NurtureLead=Pick<Lead,'id'|'full_name'|'email'|'phone'|'service_interest'|'status'|'follow_up_at'|'assigned_to'|'created_at'|'updated_at'>;
export const templates=[
 {id:'intro',name:'Enquiry acknowledgement',subject:'Your Infinity Growth Tech enquiry',body:'Hello {{name}},\n\nThank you for reaching out to Infinity Growth Tech about {{service}}. We would be happy to understand your requirements and suggest a suitable approach. Could you share a convenient time for a discussion?\n\nRegards,\nInfinity Growth Tech'},
 {id:'discovery',name:'Business discovery',subject:'Let us understand your project',body:'Hello {{name}},\n\nTo help us recommend the right solution for {{service}}, could you share your business goals, expected timeline and indicative budget? You can also use our project brief at https://www.infinitygrowthtech.com/onboarding.\n\nRegards,\nInfinity Growth Tech'},
 {id:'followup',name:'Gentle follow-up',subject:'Following up on your enquiry',body:'Hello {{name}},\n\nI wanted to follow up on your enquiry about {{service}}. If you are still exploring options, we would be happy to discuss the next steps. If your plans have changed or you prefer not to receive further follow-ups, please let us know.\n\nRegards,\nInfinity Growth Tech'},
 {id:'proposal',name:'Proposal follow-up',subject:'Follow-up on your proposal',body:'Hello {{name}},\n\nIf you have had a chance to review our proposal, we would welcome your questions regarding the scope, deliverables or commercial terms. Please let us know if you would like to discuss any changes.\n\nRegards,\nInfinity Growth Tech'},
 {id:'close',name:'Close the loop',subject:'Checking your project plans',body:'Hello {{name}},\n\nWe are checking whether you would like to continue discussing your project. If now is not the right time, we will close our follow-up for the moment. You are welcome to reach out whenever you are ready.\n\nRegards,\nInfinity Growth Tech'}
] as const;
export function fillTemplate(text:string,lead:NurtureLead){return text.replace(/\{\{(name|service)\}\}/g,(_,key:string)=>key==='name'?lead.full_name:lead.service_interest);}
