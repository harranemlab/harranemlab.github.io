// Run with Node 22+ from a repository checkout. --offline skips all requests.
// Review only. No repository writes or automated publication of new records.
import {readFileSync, existsSync, appendFileSync} from 'node:fs';
import {renderer} from './tests/render.mjs';
import {discover,provider} from './scripts/publication-review.mjs';
import {linkGuide} from './scripts/link-review.mjs';
import {setTimeout as pause} from 'node:timers/promises';
import {auditInteractive} from './tests/interactive.mjs';
import {auditMobile} from './tests/mobile-audit.mjs';
import {auditPortal} from './tests/portal.mjs';
const here = new URL('.',import.meta.url);
const origin = 'https://harranemlab.github.io/microelectronics/';
const offline = process.argv.includes('--offline');
const read = file => readFileSync(new URL(file,here),'utf8');
const catalog = read('catalog.js');
const array = key => JSON.parse(catalog.split('const '+key+' = ')[1].split('\n];')[0]+']');
const people=array('people'), papers=array('papers'), news=array('news');
const siteApp=read('app.js');
const app=siteApp+'\n'+['instruments','scenes','desk','editor','studio', 'academy', 'reproduction', 'campus', 'pathways','study','evidence','experiments','outreach','scholarship','team','search','connections','science','workbench','analysis','quality','toolbox'].map(x=>read('modules/'+x+'.js')).join('\n');
const coauthors=JSON.parse(read('data/national.json'));
const extraDOIs=new Set(coauthors.filter(r=>r.doi).map(r=>r.doi.toLowerCase()));
const slugs=new Set('instruments scenes desk editor studio academy reproduction campus pathways analysis learning toolbox quality workbench planner matrix home research members publications projects facilities news join contact explore lab impact mentors world open industry timeline students ideas partners bench report roadmap national highlights gallery finder data seminars apply find ecosystem funding stories inventory cases updates questions expertise visits archive clusters technical software feeds briefs international portfolio explorer compare methods glossary faq activities science challenges review'.split(' '));
const inspectedData=JSON.parse(read('data/manifest.json'));
const stations=new Set('power fractional biomedical audio cells antenna sensor pv'.split(' '));
const external=new Set(), dois=new Set(), problems=[], review=[], citations=[], linkAlerts=[];
const {get}=renderer();
const guidance=linkGuide({origin,people,papers,coauthors,projects:get('projects'),linksAbroad:get('linksAbroad')});
const safe=text=>String(text).replace(/[^\p{Letter}\p{Number}.,:()_ +%\/?-]/gu,' ').slice(0,180);
function check(condition, message){if(!condition)problems.push(message)}
const localFiles = new Set();
function local(file){
 if(localFiles.has(file))return;
 localFiles.add(file);
 check(existsSync(new URL(file,here)),'Missing file '+file);
}
function inspect(href,base=origin){
 const url=new URL(href.replaceAll('&amp;','&'),base);
 if(url.protocol==='mailto:')return;
 if(url.href.startsWith(origin)){
  const path=url.pathname.slice('/microelectronics/'.length);
  local(path+(path.endsWith('/')||!path?'index.html':''));
  const [slug,part]=url.hash.slice(1).split('?')[0].split('/');
  if(slug&&slug!=='main')check(slugs.has(slug),'Missing route '+url.hash);
  if((slug==='lab'||slug==='bench')&&part)check(stations.has(part),'Unknown station '+part);
 }else if(url.host==='doi.org'){
  check(dois.has(url.pathname.slice(1).toLowerCase())||extraDOIs.has(url.pathname.slice(1).toLowerCase()),'DOI not in catalogue '+url.href)
 }else{
  url.hash='';external.add(url.href);guidance.remember(url.href,base)
 }
}
for(const p of papers){
 check(p.title&&p.authors&&p.date,'Incomplete record '+p.id);
 if(p.doi){
  const key=p.doi.toLowerCase();
  check(!dois.has(key)&&/^10\.\d{4,9}\/\S+$/.test(key),'Invalid or duplicate DOI '+key);
  dois.add(key)
 }else check(p.degree&&p.url&&people.some(m=>m.id===p.supervisor),'Thesis record '+p.id);
}
for(const a of [people,papers])check(a.length===new Set(a.map(x=>x.id)).size,'Duplicate catalogue ID');
const orcids=new Set();
for(const m of people){
 if(m.orcid){
  const id=m.orcid.replaceAll('-','');
  const sum=[...id.slice(0,15)].reduce((n,v)=>(n+Number(v))*2,0);
  check(/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(m.orcid)&&'0123456789X'[(12-sum%11)%11]===id.at(-1)&&!orcids.has(id),'Invalid or repeated ORCID '+m.id);
  orcids.add(id);
 }
 for(const ref of [m.work,m.source,m.profile].filter(Boolean))inspect(ref);
 local('files/'+m.id+'.pdf');
 check(m.en&&m.tr,'Missing bilingual bio '+m.id);
 check(papers.some(p=>m.work===(p.doi?'https://doi.org/'+p.doi:p.url)),'No linked research '+m.id)
}
for(const n of news)if(n.link)inspect(n.link);
local('files/Harran-Microelectronics.pdf');
local('data/reviewed.json');
for(const name of ['review-tools.js','publication-review.md','publication-review.mjs','link-review.mjs'])local('scripts/'+name);
const knownDOIs=new Set(dois);
for(const r of JSON.parse(read('data/reviewed.json'))){
 const key=typeof r?.doi==='string'?r.doi.toLowerCase():'';
 check(people.some(p=>p.id===r?.owner)&&/^10\.\d{4,9}\/[^\s?#<>"]{2,220}$/.test(key)&&!knownDOIs.has(key)&&
  ['authors','title','year','journal'].every(k=>typeof r[k]==='string'&&r[k].trim()&&r[k].length<2000)&&/^\d{4}$/.test(r.year),'Invalid or repeated reviewed record');
 knownDOIs.add(key)
}
const sitemap=read('sitemap.xml');
const parentMap=read('../sitemap.xml');
const pages=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).filter(u=>u.startsWith(origin));
for(const path of ['',...people.map(m=>'people/'+m.id+'/'),...'members research projects facilities publications lab ideas partners industry students'.split(' ').map(k=>k+'/')]){
 check(pages.includes(origin+path),'Not in sitemap '+path);
}
for(const url of pages)check(parentMap.includes('<loc>'+url+'</loc>'),'Absent from root sitemap '+url);
for(const language of ['tr','en']){
 const pack=JSON.parse(read('data/portfolio-'+language+'.json'));
 check(pack.lang===language&&Object.keys(pack.pages).length===6,'Portfolio language or areas '+language);
 for(const page of Object.values(pack.pages))check(page.deps.includes(page.ref)&&page.deps.every(n=>pack.parts[n]),'Portfolio resources '+language);
 local('files/Portfolio-'+language+'.pdf');

 for(const name of ['','explorer/','methods/','glossary/','compare/','faq/','activities/','science/','challenges/','review/','members/','students/','projects/','students/msc/','students/phd/','national/','highlights/','gallery/','report/','data/','roadmap/','finder/','seminars/','apply/','find/','funding/','ecosystem/','cases/','inventory/','stories/','world/','impact/','timeline/','updates/','questions/','expertise/','visits/','archive/','clusters/','publications/','briefs/','feeds/','technical/','software/','portfolio/','international/']){
  const url=origin+language+'/'+name;
  check(pages.includes(url),'Missing localised URL '+url);
 }
 for (const p of papers) {
  const path=language+'/publications/'+p.id+'/';
  check(pages.includes(origin+path),'Missing publication record '+path);
  local(path+'index.html');
  if(!existsSync(new URL(path+'index.html',here)))continue;
  const html=read(path+'index.html');
  const meta=JSON.parse(html.match(/type="application\/ld\+json">(.+?)<\/script>/)?.[1]||'{}');
  check(meta.url===origin+path&&meta.name===p.title&&meta['@type']===(p.degree?'Thesis':'ScholarlyArticle'),'Invalid structured data '+path);
  const authors=[...html.matchAll(/name="citation_author" content="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&lt;','<'));
  check(authors.join(', ')===p.authors&&meta.author.map(a=>a.name).join(', ')===p.authors,'Author list or order '+path);
  check(meta.datePublished===p.date&&html.includes('name="citation_publication_date" content="'+p.date.replaceAll('-','/')+'"'),'Publication date '+path);
  check(meta.about?.length===p.topics.length&&meta.keywords?.length&&html.includes('name="citation_keywords"'),'Bilingual keywords '+path);
  check(html.includes('name="citation_title"')&&html.includes('name="citation_author"')&&
   (p.degree?html.includes('name="citation_dissertation_institution"'):html.includes('name="citation_doi" content="'+p.doi+'"')),'Academic metadata '+path);
 }
 for (const type of ['publications','projects']){
  const file='feeds/'+type+'-'+language+'.xml';
  local(file);
  const rss=read(file);
  const links=[...rss.matchAll(/<item>.*?<link>([^<]+)<\/link>/g)].map(r=>r[1]);
  check(links.length>0&&links.length===new Set(links).size&&links.every(x=>pages.includes(x)),'Check RSS item URLs '+file);
  if(type==='publications')check(links.length===papers.length,'RSS coverage '+file);
 }
 for(const degree of ['msc','phd']){
  const path=language+'/students/'+degree+'/';
  local(path+'index.html');
  const html=read(path+'index.html');
  for(const person of people){
   const landing=origin+path+person.id+'/';
   if(!pages.includes(landing))pages.push(landing);
   local('files/topics/'+degree+'-'+person.id+'.pdf');
   local('qr/'+language+'-'+degree+'-'+person.id+'.svg');
   local('qr/'+person.id+'.svg');
   const id='id="idea-'+degree+'-'+person.id+'"';
   check(html.split(id).length===2,'Expected one topic per researcher '+path+person.id);
   check(html.includes('data-topic="'+degree+'?person='+person.id+'"'),'No share link '+path+person.id)
  }
 }
 local('files/Research-2026-'+language+'.pdf')
}
for(const file of ['discharge.csv','national.csv','catalogue.csv','research-2026.zip'])local('data/'+file);
for(const r of coauthors){
 check(r.people.length&&r.people.every(id=>people.some(m=>m.id===id))&&r.university.length===2&&r.title&&r.src,'Incomplete authorship record '+r.u);
 if(r.key)check(papers.some(p=>p.id===r.key&&p.doi===r.doi),'Mismatched source '+r.key);
}
check((siteApp.match(/GTM-NWLN6VW2/g)||[]).length===1&&siteApp.includes('\nloadGroupTagManager();\n'),'Single approved Google Tag Manager container');
for(const page of pages){
 const file=page.slice(origin.length)+'index.html';
 local(file);
 if(!existsSync(new URL(file,here)))continue;
 const html=read(file);
 check((html.match(/<script src="[^"]*app\.js\?v=[^"]+"><\/script>/g)||[]).length===1,'Shared site script '+file);
 check(!html.includes('googletagmanager.com')&&!html.includes('google-analytics.com'),'Duplicate/direct analytics script '+file);
 check(/<time datetime="\d{4}-\d\d-\d\d">/.test(html)&&html.includes('id="qualityFoot"'),'Verification date '+file);
 if(file==='members/index.html'||/^(tr|en)\/questions\/index\.html$/.test(file)){
  const marks=html.match(/class="initials monogram">[^<]+<\/div>/g)||[];
  const portraits=[...html.matchAll(/<img\b[^>]+class="memberPortrait"[^>]*src="[^"]*portraits\/([^"]+)\.webp"/g)].map(m=>m[1]);
  check((marks.length===people.length&&!portraits.length)||(!marks.length&&portraits.length===people.length&&people.every(m=>portraits.includes(m.id)&&get('approvedPortraits['+JSON.stringify(m.id)+']')===true)),'Consistent approved portraits or initials '+file);
  check((html.match(/<img\b/gi)||[]).length===portraits.length,'Unexpected image in team or research question cards '+file);
 }
 if(file.startsWith('people/')){
  check(html.includes('class="personalHighlights"')&&html.includes('class="activityLink"'),'Missing profile research or chart '+file);
  const imgs=[...html.matchAll(/<img\b[^>]*src="([^"]+)"/g)];
  check(imgs.every(row=>/^\.\.\/\.\.\/(?:qr|figures|portraits)\//.test(row[1])),'Unexpected profile graphic '+file);
 }
 if(file==='publications/index.html'){
  check((html.match(/class="methodBadge /g)||[]).length===papers.length&&!html.includes('Under review'),'Review publication methods');
  for(const ext of ['ris','bib'])local('data/catalogue.'+ext);
 }
 if(/^(en|tr)\/questions\//.test(file))for(const m of people)check(html.includes('questions/'+m.id+'"'),'Missing research question for '+m.id);
 if(/^(?:en|tr)\/(?:national|world)\/index\.html$/.test(file)){
  const body=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
  check(body.includes('class="natItem"')&&!/<(?:map|image|iframe|canvas|img)\b|class="(?:atlas|map-host|natChart)\b/i.test(body),'Check collaboration list and map removal '+file)
 }
 check(html.includes('rel="canonical" href="'+page+'"'),'Canonical URL '+page);
 check(!html.includes('undefined')&&!html.includes('[object Object]'),'Template residue '+page);
 const data=JSON.parse(html.match(/type="application\/ld\+json">(.+?)<\/script>/)[1]);
 check(data.url===page,'Structured data '+page);
 for(const style of html.matchAll(/<link rel="stylesheet" [^>]*href="([^"]+)"/g))check(style[1].endsWith('?v=20270101a'),'Stale style '+file);
 check(html.includes('app.js?v=20270101a')&&html.includes('research.js?v=20270101a')&&html.includes('catalog.js?v=20270101a'),'Stale runtime '+file);
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
 check(ids.length===new Set(ids).size,'Repeated HTML id '+file);
 for(const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g))inspect(m[1],page);
 if(page===origin+'publications/'){
  check(data.mainEntity.itemListElement.length===papers.length,'Rebuild publication landing page');
  for(const p of papers)check(html.includes(p.doi||p.url),'Missing article or thesis '+p.id)
 }
}
for(const id of stations)check(app.includes("'"+id+"'"),'Missing experiment '+id);
for(const m of app.matchAll(/cell\d{4}\.png/g))local('elpv/'+m[0]);
for(const path of localFiles){
 if(path.endsWith('.pdf')&&existsSync(new URL(path,here)))check(readFileSync(new URL(path,here)).subarray(0,5).toString()==='%PDF-','PDF '+path);
}
for(const f of inspectedData.files){
 check(read('data/'+f.path).trim().split(/\r?\n/).length===f.records+1,'Data count '+f.path);
 check(f.version&&f.license&&f.rights.en&&f.rights.tr,'Missing rights or version '+f.path);
}
check((read('data/catalogue.bib').match(/^@/gm)||[]).length===papers.length,'BibTeX count');
check((read('data/catalogue.ris').match(/^ER  -/gm)||[]).length===papers.length,'RIS count');
const summary=['## Microelectronics research group',auditPortal(),auditInteractive(),pages.length+' pages, '+localFiles.size+' local files, '+people.length+' profiles, '+dois.size+' articles and '+(papers.length-dois.size)+' theses.'];
if(offline)summary.push(await auditMobile());
const allowed=new Set('tubitak.gov.tr www.icatces.org l-e-journal.com d197for5662m48.cloudfront.net harranemlab.github.io www.harran.edu.tr havis.harran.edu.tr w3.harran.edu.tr tezara.org www.researchgate.net scholar.google.com orcid.org dergipark.org.tr www.mdpi.com www.urfadasin.com tubitak.gov.tr ec.europa.eu github.com tracademia.info wajes.isroset.org creativecommons.org www.crossref.org nottingham-repository.worktribe.com research.bangor.ac.uk staff.ntu.edu.iq juser.fz-juelich.de marie-sklodowska-curie-actions.ec.europa.eu erasmus-plus.ec.europa.eu research-and-innovation.ec.europa.eu'.split(' '));
const agent='HarranMicroelectronics/1.0 (+https://harranemlab.github.io/microelectronics/)';
const crossReq=provider('api.crossref.org',agent);
const openalex=provider('api.openalex.org',agent);
async function crossref(path){
 const {data,code}=await crossReq('/works'+path);
 return {item:data?.message,code:code||'invalid response'}
}
async function verifyPapers(){
 const normal=s=>s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[^a-z0-9]/g,'');
 for(const p of papers.filter(p=>p.doi)){
  const {item,code}=await crossref('/'+encodeURIComponent(p.doi));
  if(!item){review.push('Crossref '+p.doi+' / '+code);continue}
  check(item.DOI?.toLowerCase()===p.doi.toLowerCase(),'Mismatched DOI '+p.doi);
  if(normal(item.title?.[0]||'')!==normal(p.title))review.push('Review title or translated title for '+p.doi);
  const n=item['is-referenced-by-count'];
  citations.push([safe(p.doi),Number.isInteger(n)?n:'n/a']);
 }
 return discover({people,known:knownDOIs,crossref,openalex,review})
}
async function status(url,method){
 try{
  const res=await fetch(url,{method,redirect:'manual',headers:{'User-Agent':agent},signal:AbortSignal.timeout(7200)});
  await res.body?.cancel();
  return res.status;
 }catch{return 0}
}
async function verifyLinks(){
 const groups=new Map(),byHost=new Map();
 const alert=(href,reason)=>linkAlerts.push(guidance.format(href,reason));
 const record=(key,field)=>{
  if(!byHost.has(key))byHost.set(key,{ok:0,redirect:0,blocked:0,network:0,broken:0,retried:0,deferred:0});
  byHost.get(key)[field]++
 };
 for(const href of external){
  const u=new URL(href);
  // Crossref works are checked via the structured DOI requests in verifyPapers.
  if(u.host==='api.crossref.org'&&u.pathname.startsWith('/works/')&&dois.has(decodeURIComponent(u.pathname.slice(7)).toLowerCase()))continue;
  if(u.host==='www.googletagmanager.com'&&u.pathname==='/gtm.js')continue;
  if(u.protocol!=='https:'||!allowed.has(u.host)||u.username||u.password){review.push('Check manually '+href);continue}
  if(!groups.has(u.host))groups.set(u.host,[]);
  groups.get(u.host).push(href)
 }
 const list=[...groups.values()];
 let ok=0,redirects=0;
 async function worker(){
  while(list.length){
   const group=list.shift();
   for(const href of group){
    const host=new URL(href).host;
    let code=await status(href,'HEAD');
    if([404,405,410,501].includes(code))code=await status(href,'GET');
    else if(!code||[408,500,502,503,504].includes(code)){
     record(host,'retried');await pause(1300);code=await status(href,'GET');
    }
    if(code>=200&&code<300){ok++;record(host,'ok')}
    else if(code>=300&&code<400){redirects++;record(host,'redirect');alert(href,'Redirect '+code)}
    else if(code===404||code===410){record(host,'broken');problems.push('Broken link '+code+' / '+href);alert(href,'Broken '+code)}
    else{record(host,code>=400&&code<500?'blocked':'network');review.push((code||'Network error')+' / '+href);alert(href,code||'Network error')}
    if(code===429){
     for(const deferred of group.slice(group.indexOf(href)+1)){record(host,'deferred');review.push('Deferred after rate limit / '+deferred);alert(deferred,'Deferred after rate limit')}
     break
    }
    if(group.length>1)await pause(900)
   }
  }
 }
 await Promise.all(Array.from({length:4},worker));
 summary.push('### Link health by host','A retry is attempted once for a timeout or temporary server error. Access refusals and rate limits are reported separately.',
 'Host | OK | Redirect | Other 4xx | Server or network | 404/410 | Retried | Deferred','---|---:|---:|---:|---:|---:|---:|---:',
 ...Array.from(byHost,([host,n])=>[safe(host),n.ok,n.redirect,n.blocked,n.network,n.broken,n.retried,n.deferred].join(' | ')).sort(),'',
 '### Review links and alternatives · Bağlantılar ve alternatifler',
 'Check the original destination before editing. Group profiles, CVs and DOIs provide context when the original is unavailable.',
 ...linkAlerts.sort(),'');
 summary.push('External links · '+ok+' successful responses and '+redirects+' redirects. Final destinations of redirects require manual review.');
}
if(!offline){
 const [publicationSummary]=await Promise.all([verifyPapers(),verifyLinks()]);
 summary.push(...publicationSummary);
 summary.push('### Crossref · '+new Date().toISOString().slice(0,10),'DOI | Citing works','---|---:',...citations.map(row=>row.join(' | ')));
}
summary.push('### Manual review · '+review.length,...review.map(x=>'- '+safe(x)),'### Local errors, broken links and DOI mismatches · '+problems.length,...problems.map(x=>'- '+safe(x)));
console.log(summary.join('\n'));
if(!offline&&process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary.join('\n')+'\n');
if(problems.length)process.exitCode=1;
