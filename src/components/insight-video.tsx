'use client';
import { useState } from 'react';
export function InsightVideo({id}:{id:string}){
 const [play,setPlay]=useState(false);
 if(!/^[A-Za-z0-9_-]{11}$/.test(id))return null;
 return <div className="mt-4">{play?<iframe className="aspect-video w-full rounded" src={'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1'} title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<div><p className="muted text-sm">Playing this video connects to YouTube, which may process device and viewing information.</p><button type="button" className="button-primary mt-3" onClick={()=>setPlay(true)}>Load YouTube player</button></div>}<a className="mt-3 inline-block text-[#4ade80]" href={'https://www.youtube.com/watch?v='+id} target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div>
}
