import {NextResponse} from 'next/server';
import {currentStaff,sameOrigin} from '@/lib/admin-auth';
import {reportFetch,reportsEnabled} from '@/lib/reports-server';
import {validReport} from '@/lib/reports';
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);
 const staff=await currentStaff();if(!staff)return reply({error:'Unauthorized'},401);
 if(!reportsEnabled())return reply({error:'Reporting not activated'},503);
 try{
 const reader=request.body?.getReader();if(!reader)return reply({error:'Missing request'},400);
 let size=0,raw='';const decoder=new TextDecoder();
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>400000){await reader.cancel();return reply({error:'Too large'},413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 const x:unknown=JSON.parse(raw);if(!validReport(x))return reply({error:'Invalid report fields or metrics'},400);
 const {id,project_id,title,period_start,period_end,state,summary,work_completed,next_steps,metrics,version}=x;
 const row={title,period_start,period_end,state,summary,work_completed,next_steps,metrics:metrics.map(m=>({id:m.id,channel:m.channel,name:m.name,value:m.value,previous:m.previous,unit:m.unit,source:m.source})),version:version+1,updated_at:new Date().toISOString(),updated_by:staff.id};
 const result=await reportFetch(version===0?'igt_reports':'igt_reports?id=eq.'+id+'&project_id=eq.'+project_id+'&version=eq.'+version,{method:version===0?'POST':'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify(version===0?{...row,id,project_id}:row)});
 if(!result.ok)return reply({error:'Save failed. Check database configuration.'},502);
 const rows=await result.json();if(!Array.isArray(rows)||rows.length!==1)return reply({error:'Report changed. Reload before saving.'},409);
 return reply({ok:true,version:version+1});
 }catch{return reply({error:'Reporting unavailable'},503);}
}
