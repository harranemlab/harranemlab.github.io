'use strict';
function findPage(){
 const term=param('q').trim().slice(0,120),matching=s=>termMatch(s,term);
 const q=encodeURIComponent(term),works=term?papers.filter(p=>smartMatch(p,[term])):[];
 const institutes=term?nationalRecords.filter(a=>matching([a.title,...a.topic,...institutionFor(a.u).name,institutionFor(a.u).city,a.partners,a.doi,...a.people.map(p=>member(p).name)].join(' '))):[];
 const abroad=term?linksAbroad.filter(([key,name,city,country,work,coauthor])=>{
  const p=study(work);
  return matching([name,city,city==='Mosul'?'Musul':'',country,...affiliationCountries[country],coauthor,p.title,p.doi,...p.members.map(id=>member(id).name)].join(' '))
 }):[];
 const persons=term?people.filter(m=>matching([m.name,m.en,m.tr,m.orcid,m===groupLeader?'Group leader Grup yürütücüsü Grup lideri':''].join(' '))||works.some(p=>p.members.includes(m.id))||institutes.some(p=>p.people.includes(m.id))||abroad.some(a=>study(a[4]).members.includes(m.id))):[];
 const grant=term?projects.filter(a=>matching([...a.title,...a.text,a.grant,...a.members.map(id=>member(id).name)].join(' '))):[];
 const pages=term?libraryGroups.flatMap(x=>x[1]).filter(k=>k!=='find'&&matching(menus[k].slice(0,2).join(' '))):[];
 const topics=term?topicRecords.filter(r=>matching(r.corpus)).map(topicResult):[];
 if(term)for(const r of undergraduateTopics.filter(item=>matching(item.corpus))){
  topics.push(browse(undergraduateRoute(r.m),t('Undergraduate','Lisans')+' · '+esc(t(...r.title)))+' <small> · '+display(r.m)+'</small>')
 }
 const results=[
  ...(term?allSearchResources(matching):[]),
  ['challenges',term?groupChallenges.filter(c=>matching([...c.title,...c.question,...c.test,...c.areas.flatMap(id=>field(id).name)].join(' '))).map(c=>browse('challenges/'+c.id,t(...c.title))):[]],
  ['clusters',term?themes.filter(row=>matching([...row[2],...row[5],...row[6],...row[3].map(id=>member(id).name)].join(' '))).map(r=>themeLink(r)):[]],
  ['questions',term?researchQuestions.filter(r=>matching([member(r[0]).name,...r.slice(2).flat()].join(' '))).map(([key,ref,name])=>browse('questions/'+key,t(...name))):[]],
  ['students',topics],
  ['members',persons.map(m=>personLink(m,display(m)+(m===groupLeader?' · '+leaderRole():'')))],
  ['national',institutes.map(a=>browse('national/'+a.u,t(...institutionFor(a.u).name)+' · '+t(...a.topic)))],
  ['world',abroad.map(a=>browse('world/'+a[0],a[1]+' · '+countryName(a[3])))],
  ['projects',grant.map(a=>browse('projects/'+a.id,t(...a.title)))],
  ['publications',works.map(p=>recordLink(p))],
  ['explore',pages.map(k=>browse(k,titleFor(k)))]
 ];
 const found=results.some(a=>a[1].length);
 return `<div class="wrap inner searchEverything"><form id="siteSearch"><label for="domainQ">${t('Search publications, researchers, topics, partnerships, datasets and software','Yayınlarda, araştırmacılarda, tez konularında, ortaklıklarda, verilerde ve yazılımlarda arayın')}</label><div><input required type="search" name="q" value="${esc(term)}" id="domainQ" maxlength="120" placeholder="${t('Title, DOI link or topic','Başlık, DOI bağlantısı veya konu')}"><button class="btn primary">${t('Search','Ara')}</button></div></form>
 <div class="tools">${['S₁₁','PV','MPPT',t('Low power','Düşük güç'),t('Inverse problem','Ters problem'),t('Fractional order','Kesir mertebeli'),'MSCA','CSV'].map(v=>browse('find?q='+encodeURIComponent(v),v)).join('')}</div>
 ${term?`<h2>${esc(term)}</h2>${found?'':intro(t('No matches. Try a shorter term, surname or identifier.','Sonuç bulunamadı. Daha kısa bir terim, soyadı veya yayın numarası deneyin.'))}`:''}
 ${groupedSearch(results,term,q)}
 <div class="tools">${browse('methods'+(term?'?q='+q:''),titleFor('methods'))}${browse('glossary'+(term?'?q='+q:''),titleFor('glossary'))}${fixedPage('explorer')}</div></div>`
}

function allSearchResources(matching){
 const hit=(...args)=>matching(args.flat(Infinity).filter(v=>v!=null).join(' '));
 const files=[
 ['discharge.csv',['Sensor discharge · CSV','Sensör deşarjı · CSV'],'data set soil moisture voltage measurement solar supercapacitor toprak nemi gerilim ölçüm'],
 ['national.csv',['Co-authorship · CSV','Ortak yazarlık · CSV'],'dataset Türkiye institutions national üniversite ortak yayın'],
 ['catalogue.csv',['Bibliography · CSV','Yayın kataloğu · CSV'],'dataset publication DOI makale tez citation bibliyografya'],
 ['catalogue.bib',['Bibliography · BibTeX','Kaynakça · BibTeX'],'bibliography citation kaynakça'],
 ['catalogue.ris',['Bibliography · RIS / EndNote','Kaynakça · RIS / EndNote'],'bibliography citation kaynakça']
 ];
 const releases=[
 ['research-2026.zip',['Reproduce the discharge curve','Deşarj grafiğini yeniden üretme'],'discharge sensor voltage csv soil moisture ölçüm tekrarlanabilirlik reproduce.mjs'],
 ['models-v1.zip',['Electronic circuit and sensing models','Elektronik devre ve algılama modelleri'],'filter RC capacitor süzgeç kondansatör model S11 antenna PV MPPT CMOS energy check.cjs']
 ];
 return [
 ['international',partnerRoutes.filter(r=>hit(r.name,r.labels,r.goal,r.need,r.offer,r.team.map(id=>member(id).name))).map(r=>browse('international/'+r.id,t(...r.name)))],
 ['technical',casebook.filter(r=>hit(r.slice(3),engineeringInputs[r[1]],shortAreas[r[0]],indexedTopics[r[1]],member(r[2]).name)).map(r=>browse('technical/'+r[0]+'?pilot='+r[1],t(...r[4])))],
 ['briefs',partnershipBriefs.filter(r=>hit(r.title,r.name,r.question,r.offer,r.need,r.steps,r.id,r.id==='eu'?'Horizon EU AB': 'TÜBİTAK inverse problem S11 resonator','PDF partner proje')).map(r=>browse('briefs/'+r.id,t(...r.title)))],
 ['inventory',groupEquipment.filter(r=>hit(r.slice(1,4),indexedTopics[r[4]])).map(r=>browse('inventory/'+r[0],t(...r[1])))],
 ['data',files.filter(r=>hit(...r)).map(r=>downloadLink('data/'+r[0],t(...r[1])))],
 ['software',releases.filter(r=>hit(...r,'software Node.js javascript')).map(r=>downloadLink('data/'+r[0],t(...r[1])+' · ZIP'))]
 ]
}

function groupedSearch(results,term,q){
 const found=results.filter(r=>r[1].length);
 if(!term||!found.length)return '';
 const selected=found.some(r=>r[0]===part)?part:'';
 const segments=[['',t('All','Tümü'),found.reduce((n,r)=>n+r[1].length,0)],...found.map(r=>[r[0],titleFor(r[0]),r[1].length])];
 return `<div class="switchRow searchFacets">${segments.map(([k,title,n])=>nav('find'+(k?'/'+k:'')+'?q='+q,esc(title)+' <b>'+n+'</b>','pillChoice',k===selected)).join('')}</div>`+
 found.filter(([k])=>!selected||k===selected).map(([id,hits])=>`<section class="resultGroup"><h3>${titleFor(id)} · ${hits.length}</h3>${hits.map(s=>`<div>${s}</div>`).join('')}${id==='publications'?browse('publications?q='+q,t('Filter and export these publications','Bu yayınları süz ve dışa aktar')):''}</section>`).join('')
}
