import type { ReactNode } from 'react';
// Render a limited Markdown subset as React nodes, never raw HTML.
function inline(s:string):ReactNode[]{
 return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^\s)]+\))/g).map((part,i)=>{
 if(part.startsWith('**')&&part.endsWith('**'))return <strong key={i}>{part.slice(2,-2)}</strong>;
 const m=part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
 if(m){try{const u=new URL(m[2]);if(u.protocol==='https:'&&!u.username&&!u.password)return <a key={i} className="text-[#4ade80] underline" href={u.href} rel="noopener noreferrer">{m[1]}</a>;}catch{}}
 return part;
 });
}
export function InsightBody({body}:{body:string}){
 const blocks=body.split(/\n\s*\n/);
 return <div className="muted mt-4 space-y-4 leading-8">{blocks.map((b,i)=>{
 const lines=b.split('\n');
 if(lines.every(l=>/^[-*] /.test(l)))return <ul key={i} className="list-disc pl-6">{lines.map((l,j)=><li key={j}>{inline(l.slice(2))}</li>)}</ul>;
 if(lines.every(l=>/^\d+\. /.test(l)))return <ol key={i} className="list-decimal pl-6">{lines.map((l,j)=><li key={j}>{inline(l.replace(/^\d+\. /,''))}</li>)}</ol>;
 if(b.startsWith('### ')&&lines.length===1)return <h3 key={i} className="text-xl font-bold text-white">{inline(b.slice(4))}</h3>;
 return <p key={i} className="whitespace-pre-wrap">{inline(b)}</p>;
 })}</div>;
}
