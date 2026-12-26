'use strict';
// Author order and publication years stay as on the publisher's version of record.
function nameForExport(name){
 const words=name.trim().split(/\s+/),surname=words.splice((name.endsWith('Sonbaş Cobb')||name.endsWith('Simsek Kaya'))?-2:-1);
 return surname.join(' ')+(words.length?', '+words.join(' '):'')
}
function metadata(p){
 const [_,volume,number,first,last]=p.issue.match(/^(\d+)(?:\((\d+)\))?(?:,\s*(\d+)(?:[–-](\d+))?)?$/)||[];
 return {volume,number,first,last}
}
function ris(p){
 const lines=['TY  - '+(p.degree?'THES':'JOUR'),'TI  - '+p.title];
 p.authors.split(', ').forEach(n=>lines.push('AU  - '+nameForExport(n)));
 lines.push('PY  - '+p.date.slice(0,4));
 if(p.degree)lines.push('PB  - '+p.journal,'M3  - '+(p.degree==='phd'?'Doctoral dissertation':'Master’s thesis'),'AN  - '+p.issue,'LA  - Turkish');
 else{
  lines.push('JO  - '+p.journal);
  const {volume,number,first,last}=metadata(p);
  for(const [k,v] of Object.entries({VL:volume,IS:number,SP:first,EP:last,DO:p.doi}))if(v)lines.push(k+'  - '+v);
 }
 return [...lines,'UR  - '+url(p),'ER  - ',''].join('\r\n')
}
function bibtex(p){
 const escapeTex=s=>String(s).replace(/[&%_#$]/g,'\\$&');
 const names=p.authors.split(', ').map(nameForExport),year=p.date.slice(0,4);
 const kind=p.degree?(p.degree==='msc'?'mastersthesis':'phdthesis'):'article';
 const key=normalize(names[0].split(',')[0]).replace(/[^a-z]/g,'')+year+p.id.replaceAll('-','');
 const fields={author:names.join(' and '),title:'{'+p.title+'}',year};
 if(p.degree)Object.assign(fields,{school:p.journal,note:'Thesis No. '+p.issue});
 else{
  const {volume,number,first,last}=metadata(p);
  Object.assign(fields,{journal:p.journal,volume,number,pages:last?first+'--'+last:first,doi:p.doi})
 }
 fields.url=url(p);
 return `@${kind}{${key},\n`+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>`  ${k} = {${escapeTex(v)}}`).join(',\n')+'\n}\n'
}
function citation(p){
 return `${p.authors} (${p.date.slice(0,4)}). ${p.title}. ${p.degree?degreeLabel(p.degree)+' · '+p.journal+' · '+p.issue:p.journal+', '+p.issue}. ${url(p)}`
}
function downloadFile(data,name,type){
 const source=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'})),a=document.createElement('a');
 a.href=source;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(source),5000)
}
function exportPapers(list,format){
 if(!list.length)return;
 const title='Harran-Microelectronics-'+(list.length===1?list[0].id:'publications');
 if(format==='bib') downloadFile(list.map(bibtex).join('\n'),title+'.bib','application/x-bibtex');
 else downloadFile(list.map(ris).join('\r\n'),title+'.ris','application/x-research-info-systems')
}
// Cache only validated, matching DOI metadata. Never insert external markup into the page.
const cacheKey=p=>'hu.microelectronics.crossref.v1.'+p.doi;
const maxAge=7*24*3600*1000;
const syncKey='hu.microelectronics.enableCrossref';
let refreshing=false,refreshNote='',autoSync=false;
function getStored(key){try{return localStorage.getItem(key)}catch{return null}}
function setStored(key,value){try{localStorage.setItem(key,value)}catch{}}
function applyRecord(p,record){
 if(!p.doi||!record||record.DOI?.toLowerCase()!==p.doi.toLowerCase())return false;
 const title=record.title?.[0],journal=record['container-title']?.[0];
 const clean=v=>typeof v==='string'&&v.length>2&&v.length<440&&!/[<>{}\n\r\\]/.test(v);
 const simple=v=>/^\d{1,10}$/.test(String(v));
 const old=metadata(p);
 const v=simple(record.volume)?record.volume:old.volume,n=simple(record.issue)?record.issue:old.number;
 const pages=[record.page,record['article-number']].find(x=>typeof x==='string'&&/^\d{1,10}(?:[-–]\d{1,10})?$/.test(x));
 const pageText=pages?.replace('-','–')||[old.first,old.last].filter(Boolean).join('–');
 if(clean(title)&&normalize(title).replace(/\W/g,'')===normalize(p.title).replace(/\W/g,''))p.title=title;
 if(clean(journal)&&normalize(journal).replace(/\W/g,'')===normalize(p.journal).replace(/\W/g,''))p.journal=journal;
 if(v)p.issue=v+(n?`(${n})`:'')+(pageText?', '+pageText:'');
 p.checked=record.when;
 if(Number.isSafeInteger(record.citations)&&record.citations>=0&&Number.isFinite(record.when)&&record.when<=Date.now()+10000){
  p.citations=record.citations;
  p.citationDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date(record.when))
 }
 return true
}
function loadMetadata(){
 autoSync=getStored(syncKey)==='1';
 for(const p of papers.filter(p=>p.doi)){
  try{
   const record=JSON.parse(getStored(cacheKey(p)));
   if(record?.when&&Date.now()-record.when<maxAge)applyRecord(p,record);
  }catch{}
 }
}
async function crossref(list,force=false){
 if(refreshing)return;
 const queue=list.filter(p=>p.doi&&(force||!p.checked||Date.now()-p.checked>=maxAge));
 if(!queue.length)return;
 refreshing=true;
 let done=0,failed=0;
 function status(){
  refreshNote=refreshing?`Crossref · ${done}/${queue.length}`:
   t(`${done-failed} DOI records checked.`,`${done-failed} DOI kaydı kontrol edildi.`)+(failed?t(` ${failed} unavailable. The saved records are still displayed.`,` ${failed} kayda erişilemedi. Kayıtlı bilgiler gösteriliyor.`):'');
  if(page==='impact')refreshCitations();
  if($('#crossStatus'))$('#crossStatus').textContent=refreshNote;
  if($('#refresh'))$('#refresh').disabled=refreshing||!selection().some(p=>p.doi)
 }
 status();
 try{
  for(const p of queue){
   if(!force&&(!autoSync||page!=='publications'))break;
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
   let stop=false;
   try{
    const r=await fetch('https://api.crossref.org/works/'+encodeURIComponent(p.doi),{signal:controller.signal,referrerPolicy:'no-referrer'});
    if(!r.ok){stop=r.status===429||(r.status>=500&&failed>=2);throw new Error('Crossref unavailable')}
    const d=(await r.json()).message;
    const entry={DOI:d.DOI,citations:d['is-referenced-by-count'],title:d.title,'container-title':d['container-title'],volume:d.volume,issue:d.issue,page:d.page,'article-number':d['article-number'],when:Date.now()};
    if(!applyRecord(p,entry))throw new Error('DOI mismatch');
    setStored(cacheKey(p),JSON.stringify(entry));
   }catch(err){failed++;if((err.name==='TypeError'||err.name==='AbortError')&&failed>=3)stop=true}
   finally{clearTimeout(timer)}
   done++;status();
   if(stop){failed+=queue.length-done;done=queue.length;break}
   if(done<queue.length)await new Promise(resolve=>setTimeout(resolve,1050))
  }
 }finally{
  refreshing=false;
  if(page==='publications')showList();
  status()
 }
}
