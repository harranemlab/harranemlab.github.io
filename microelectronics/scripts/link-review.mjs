// Keep the source page and full query in manual review links. Never replace an
// inaccessible institutional source silently with a group page or paper.
import {doiLink} from './publication-review.mjs';

export function linkGuide({origin,people,papers,coauthors,projects,linksAbroad}){
 const contexts=new Map(),articles=new Map();
 const record=(raw,doi)=>{
  if(!raw||!doi)return;
  const url=new URL(raw);url.hash='';articles.set(url.href,doi);
 };
 const byId=id=>papers.find(p=>p.id===id)?.doi;
 for(const row of coauthors)record(row.src,row.doi);
 for(const p of projects)record(p.url,byId(p.paper));
 for(const row of linksAbroad)record(row[6],byId(row[4]));

 function remember(href,page){
  if(!page.startsWith(origin))return;
  // Initial catalogue scans may only know the root URL. Prefer a later
  // occurrence on a specific page, particularly the contributor's profile.
  const current=contexts.get(href);
  if(!current||current===origin||page.startsWith(origin+'people/'))contexts.set(href,page);
 }
 function alternative(href){
  const url=new URL(href),doi=articles.get(href);
  if(doi)return 'Related DOI · '+doiLink(doi);
  const m=people.find(m=>
   url.hostname==='orcid.org'&&url.pathname.slice(1)===m.orcid||
   url.hostname==='scholar.google.com'&&url.searchParams.get('user')===m.scholar||
   url.hostname==='www.researchgate.net'&&url.pathname==='/profile/'+m.rg||
   url.hostname==='havis.harran.edu.tr'&&url.pathname.split('/').at(-1)===m.id||
   url.hostname==='www.harran.edu.tr'&&url.pathname.startsWith('/personel/'+m.id+'%40'));
  if(m)return '[Group profile]('+origin+'people/'+m.id+'/)'+' · [CV]('+origin+'files/'+m.id+'.pdf)';
  const page=contexts.get(href);
  return page?'[Source page]('+page+')':'Check original source';
 }
 function format(href,reason){
  // The URL has been through URL parsing. Use angle brackets for nested parentheses.
  const url=new URL(href);
  const label=url.hostname.replace(/[^a-z0-9.\-]/gi,'');
  return '- '+reason+' · ['+label+'](<'+url.href.replaceAll('|','%7C')+'>) · '+alternative(href);
 }
 return {remember,alternative,format};
}
