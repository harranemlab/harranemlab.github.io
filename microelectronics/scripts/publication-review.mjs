// Read-only editorial queue. Only public profile identifiers are used for lookups.
import {setTimeout as pause} from 'node:timers/promises';

import {doiKey,openURL,topics} from './review-tools.js';
const key = s => String(s || '').toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[^a-z0-9]/g,'');
const bare = m => m.name.replace(/^(?:Prof\. )?(?:Dr\. )?/,'');
const clean = s => String(s || '').replace(/<[^>]*>/g,' ').replace(/[^\p{L}\p{N} ,.:;°+%/?()-]/gu,' ').replace(/\s+/g,' ').trim().slice(0,220);
const rows = 12;
const link = (url,label) => '['+label+'](<'+url.replaceAll('(','%28').replaceAll(')','%29')+'>)';
export const doiLink = doi=>link('https://doi.org/'+encodeURIComponent(doi).replace('%2F','/'),clean(doi));
function openLink(work){
 const url=openURL(work);return url?link(url,'OpenAlex OA · '+clean(new URL(url).hostname)):'';
}

// Do not follow links supplied by metadata. A blocked provider is skipped for the rest of the run.
export function provider(host,agent,delay=1100){
 let blocked='',failures=0;
 return async path=>{
  if(blocked)return {code:'deferred after '+blocked};
  try{
   const res=await fetch('https://'+host+path,{headers:{'User-Agent':agent,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(9500)});
   if(!res.ok){
    await res.body?.cancel();
    if([401,403,429].includes(res.status))blocked=String(res.status);
    if(res.status>=500&&++failures>=3)blocked='repeated server errors';
    return {code:res.status}
   }
   const data=await res.json();failures=0;
   return {data};
  }catch{
   if(++failures>=3)blocked='repeated network errors';
   return {code:'network or invalid response'}
  }finally{await pause(delay)}
 }
}
const authorMatch=(m,names)=>names.some(n=>key(n)===key(bare(m)));
const crossAuthors=work=>(work.author||[]).map(a=>[a.given,a.family||a.name].filter(Boolean).join(' '));
const qs=(filters)=>'?'+new URLSearchParams(filters);
const select='DOI,title,author,type,published,container-title';
const oaSelect='doi,title,open_access,best_oa_location,authorships,publication_year';
export async function discover({people,known,crossref,openalex,review}){
 const queue=new Map(),catalogueOA=new Map();
 const offer=(m,src,p)=>{
  const cr=src==='Crossref';
  const doi=doiKey(cr?p.DOI:p.doi);
  if(!doi)return;
  if(known.has(doi)){
   if(!cr&&openLink(p))catalogueOA.set(doi,openLink(p));
   return
  }
  if(!m)return;
  if(!m.orcid&&!authorMatch(m,cr?crossAuthors(p):(p.authorships||[]).flatMap(a=>[a.raw_author_name,a.author?.display_name])))return;
  const item=queue.get(doi)||{doi,members:new Set(),sources:new Set()};
  item.members.add(bare(m)+(m.orcid?'':' (name only)'));
  item.sources.add(src);
  if(cr)item.cr=p;else item.oa=p;
  queue.set(doi,item);
 };
 async function byCrossref(){
  for(const m of people){
   const f=m.orcid?{filter:'type:journal-article,orcid:'+m.orcid}:{filter:'type:journal-article','query.author':bare(m)};
   const {item,code}=await crossref(qs({...f,sort:'published',order:'desc',rows,select}));
   if(!Array.isArray(item?.items)){review.push('Crossref search '+bare(m)+' / '+(code||'invalid results'));continue}
   for(const p of item.items)offer(m,'Crossref',p);
  }
 }
 async function alex(path,what){
  const {data,code}=await openalex(path);
  if(Array.isArray(data?.results))return data.results;
  review.push('OpenAlex '+what+' / '+(code||'invalid results'));return []
 }
 async function byOpenAlex(){
  for(const m of people){
   let filter='authorships.author.orcid:'+m.orcid;
   if(!m.orcid){
    const authors=await alex('/authors'+qs({search:bare(m),per_page:rows,select:'id,display_name'}),bare(m));
    const ids=authors.filter(a=>authorMatch(m,[a.display_name])).map(a=>a.id?.split('/').pop()).filter(id=>/^A\d+$/.test(id));
    if(!ids.length){review.push('Check profile manually for '+bare(m)+' / no exact OpenAlex author ID');continue}
    filter='authorships.author.id:'+ids.join('|');
   }
   const works=await alex('/works'+qs({filter:'type:article,'+filter,sort:'publication_date:desc',per_page:rows,select:oaSelect}),bare(m));
   for(const p of works)offer(m,'OpenAlex',p);
  }
 }
 await Promise.all([byCrossref(),byOpenAlex()]);
 // Crossref list hits are registered DOIs. Confirm exact matches for OpenAlex-only hits.
 async function confirm(){
  const missing=[...queue.values()].filter(r=>!r.cr);
  while(missing.length){
   const batch=missing.splice(0,12);
   const {item,code}=await crossref(qs({filter:batch.map(r=>'doi:'+r.doi).join(','),rows:batch.length,select}));
   if(!Array.isArray(item?.items)){review.push('Crossref candidate DOI check / '+(code||'invalid results'));continue}
   for(const p of item.items){
    const match=batch.find(r=>r.doi===doiKey(p.DOI));
    if(match)match.cr=p;
   }
  }
 }
 async function checkAccess(){
   const ids=[...known,...[...queue.values()].filter(r=>!r.oa).map(r=>r.doi)].filter(doi=>!catalogueOA.has(doi)&&/^[a-z0-9./_()-]+$/i.test(doi));
   while(ids.length){
    const batch=ids.splice(0,25);
    const works=await alex('/works'+qs({filter:'doi:'+batch.join('|'),per_page:batch.length,select:'doi,open_access,best_oa_location'}),'open access lookup');
    for(const work of works){
     const doi=doiKey(work.doi);if(!batch.includes(doi))continue;
     if(known.has(doi))offer(null,'OpenAlex',work);
     else queue.get(doi).oa=work;
    }
   }
 }
 await Promise.all([confirm(),checkAccess()]);
 const lines=['### Publication review · Yayın incelemesi',
  'Crossref + OpenAlex · '+people.length+' profiles · same search limit per source ('+rows+'). Name-only matches require identity checks. Confirm the author, affiliation, journal, topics and access rights before inclusion. Nothing is published by this audit.',
  'DOI | Source | Possible group authors | Title | Suggested areas | Access',
  '---|---|---|---|---|---'];
 for(const row of [...queue.values()].sort((a,b)=>a.doi.localeCompare(b.doi))){
  const {doi,cr,oa}=row;
  if(!cr||cr.type!=='journal-article'||!cr.title?.[0]){
   review.push('Unconfirmed journal DOI '+doi+' / '+[...row.members].join(', '));continue
  }
  const title=cr.title[0];
  if(oa?.title&&key(title)!==key(oa.title))review.push('Compare Crossref and OpenAlex titles for '+doi);
  lines.push([doiLink(doi),[...row.sources].sort().join(' + '),[...row.members].sort().map(clean).join(', '),clean(title),topics(title).join(', ')||'review',oa&&openLink(oa)||'—'].join(' | '));
 }
 lines.push('','### Open access leads for existing records · Mevcut kayıtların açık erişim adayları',
  'Verify the target and licence before reuse. Missing metadata gives no information about access.',
  ...[...catalogueOA].sort().map(([doi,link])=>'- '+doiLink(doi)+' · '+link),'');
 return lines
}
