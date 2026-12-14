export const questionnaires = [
 {id:'website',label:'Website & software development',questions:['What should the website or application achieve?','What pages, features or integrations are required?','Do you have an existing site, domain or brand assets?']},
 {id:'marketing',label:'Digital marketing & paid advertising',questions:['Who is your target customer and target market?','Which campaigns or channels have you tried?','What is your approximate monthly advertising budget?']},
 {id:'social',label:'Social media management',questions:['Which platforms do you use?','What content formats and posting frequency do you need?','Who will approve content and supply brand assets?']},
 {id:'search',label:'SEO, AEO & GEO',questions:['What is your current website and priority market?','Which services or topics should customers discover?','What search or AI visibility challenges are you facing?']},
 {id:'media',label:'Video & podcast production',questions:['What is the purpose, audience and intended platform?','What recording format, location and deliverables do you need?','Do you have scripts, brand assets or a preferred style?']},
 {id:'automation',label:'AI & business automation',questions:['Which repetitive process should be improved?','What systems and tools are currently involved?','What should the new workflow achieve and who will review it?']},
 {id:'other',label:'Business discovery / other services',questions:['What problem are you trying to solve?','What have you tried so far?','What would a successful engagement look like?']}
] as const;
export const onboardingStatuses=['new','reviewing','clarification','proposal-ready','closed'] as const;
export type Brief={id:string;created_at:string;name:string;email:string;phone:string;business:string;industry:string;website:string;service:string;goals:string;budget:string;timeline:string;answers:string[];status:string;notes:string};
