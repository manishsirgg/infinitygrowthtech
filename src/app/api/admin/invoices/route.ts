import {NextResponse} from 'next/server';
import {currentStaff,sameOrigin} from '@/lib/admin-auth';
import {invFetch,invoice,supplier} from '@/lib/invoice-server';
import {validParty,validInvoice,canIssue,type Document} from '@/lib/invoices';
import {isId} from '@/lib/billing';
const reply=(x:object,status=200)=>NextResponse.json(x,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!sameOrigin(request))return reply({error:'Forbidden'},403);if(!await currentStaff())return reply({error:'Unauthorized'},401);
 try{
 const reader=request.body?.getReader();if(!reader)return reply({error:'Missing body'},400);let raw='',size=0;const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>60000){await reader.cancel();return reply({error:'Request too large'},413);}raw+=decoder.decode(value,{stream:true});}const x=JSON.parse(raw+decoder.decode());
 if(x?.action==='settings'){if(!validParty(x.details))return reply({error:'Invalid supplier details'},400);await invFetch('igt_invoice_settings?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id:1,details:x.details})});return reply({ok:true});}
 if(x?.action==='save'){
 if(!validInvoice(x.invoice))return reply({error:'Invalid draft'},400);const i=x.invoice;const document={...i.document,supplier:await supplier()};
 if(i.version===0){await invFetch('igt_invoices',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({id:i.id,project_id:i.project_id,kind:i.kind,document})});}
 else{const r=await invFetch('igt_invoices?id=eq.'+i.id+'&state=eq.draft&version=eq.'+i.version,{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({document,version:i.version+1,updated_at:new Date().toISOString()})});if((await r.json()).length!==1)return reply({error:'Draft changed or issued'},409);}
 return reply({ok:true});}
 if(x?.action==='issue'&&isId(x.id)){
 const i=await invoice(x.id);if(!i||i.state!=='draft'||i.version!==x.version)return reply({error:'Draft changed'},409);
 const d:Document={...i.document,supplier:await supplier()};if(!canIssue(d,i.kind))return reply({error:'Complete supplier, client, place of supply and tax fields before issuing'},400);
 const r=await invFetch('rpc/igt_issue_invoice',{method:'POST',body:JSON.stringify({p_id:i.id,p_version:i.version,p_document:d})});return reply({ok:true,number:await r.json()});}
 return reply({error:'Unknown action'},400);
 }catch{return reply({error:'Invoice operation failed. Check configuration, duplicate tax invoice or draft status.'},409);}
}
