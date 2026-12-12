import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const origin = 'https://www.infinitygrowthtech.com';
const key = 'b57e0f2a93dc4ce6a18f754fb5ad21c8';
const stateFile = '.indexnow-state/pages.json';
const digest = value => createHash('sha256').update(value).digest('hex');
const allowed = value => {
  try {
    const u = new URL(value);
    return u.origin === origin && !u.search && !u.hash &&
      !/^\/(?:api|admin|_next)(?:\/|$)/i.test(u.pathname) &&
      (u.pathname === '/' || /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?$/.test(u.pathname));
  } catch { return false; }
};
async function get(url) {
  const response = await fetch(url, {redirect:'error', signal:AbortSignal.timeout(25000), headers:{'User-Agent':'InfinityGrowthTech-IndexNow/1.0','Cache-Control':'no-cache'}});
  if (!response.ok) throw new Error(url + ': HTTP ' + response.status);
  return response.text();
}
if ((await get(origin+'/'+key+'.txt')).trim() !== key) throw new Error('Production key not verified');
const xml = await get(origin+'/sitemap.xml');
if (!/<urlset(?:\s|>)/.test(xml) || !/<\/urlset>/.test(xml)) throw new Error('Invalid sitemap');
const urls = [...new Set([...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m=>m[1].replace(/&amp;/g,'&')))].filter(allowed);
if (!urls.includes(origin+'/') || urls.length < 5 || urls.length > 10000) throw new Error('Unexpected sitemap URL list; refusing submission');
let previous = {};
try { previous = JSON.parse(await readFile(stateFile,'utf8')); } catch(e) { if(e.code !== 'ENOENT') throw e; }
if (!previous || Array.isArray(previous) || typeof previous !== 'object') throw new Error('Invalid prior state');
const next = {};
// Hash visible server-rendered HTML, excluding framework scripts and build-specific links.
for (let i=0;i<urls.length;i+=5) {
  await Promise.all(urls.slice(i,i+5).map(async url => {
    const html = await get(url);
    if (!/<html[\s>]/i.test(html) || !/<body[\s>]/i.test(html)) throw new Error('Non-HTML page: '+url);
    const normalized = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link\b[^>]*\/?>/gi,'').replace(/<!--[\s\S]*?-->/g,'').replace(/\s+/g,' ').trim();
    next[url] = digest(normalized);
  }));
}
const changed = urls.filter(url=>previous[url]!==next[url]);
const removed = [];
for (const url of Object.keys(previous).filter(url=>allowed(url)&&!(url in next))) {
  const r = await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(25000)});
  if ([404,410,301,302,307,308].includes(r.status)) removed.push(url);
  else if(r.status===200) next[url]=previous[url]; // retain until deletion or redirect confirmed
  else throw new Error('Cannot confirm removed URL: '+url+' HTTP '+r.status);
}
const urlList = [...new Set([...changed,...removed])];
if (urlList.length) {
  const response = await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:new URL(origin).host,key,keyLocation:origin+'/'+key+'.txt',urlList}),signal:AbortSignal.timeout(30000)});
  console.log('IndexNow HTTP',response.status,'URLs',urlList.length,'changed/new',changed.length,'removed/redirected',removed.length);
  if (![200,202].includes(response.status)) throw new Error('IndexNow rejected submission: '+(await response.text()).slice(0,500));
  console.log(urlList.join('\n'));
} else console.log('No changed public URLs; submission skipped.');
await mkdir('.indexnow-state',{recursive:true});
await writeFile(stateFile,JSON.stringify(next,null,2)+'\n');
