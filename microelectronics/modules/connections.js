'use strict';
// Profile topics describe interests. Only catalogue authorship and project membership count as outputs.
function connectionData(){
 const record=study(param('record'));
 const focus=record?null:field(param('area'));
 const who=record||focus?null:member(param('person'));
 const areas=fields.filter(f=>record?record.topics.includes(f.id):focus?f===focus:!who||who.topics.includes(f.id));
 const members=people.filter(m=>record?record.members.includes(m.id):focus?m.topics.includes(focus.id):!who||m===who);
 const works=papers.filter(p=>record?p===record:focus?p.topics.includes(focus.id):!who||p.members.includes(who.id));
 const portfolio=projects.filter(p=>record?p.paper===record.id:focus?p.area===focus.id:!who||p.members.includes(who.id));
 const topics=topicRecords.filter(r=>record?r.row[1]===record.id:focus?r.meta.area===focus.id:!who||r.m===who);
 const related=groupChallenges.filter(c=>c.areas.some(id=>areas.includes(field(id))));
 return {record,focus,who,areas,members,works,portfolio,topics,related}
}
function connectionDiagram(d){
 const roster=people.slice().sort((a,b)=>a.name.split(' ').at(-1).localeCompare(b.name.split(' ').at(-1),'tr'));
 const areaY=i=>100*(i+.5)/fields.length,personY=i=>100*(i+.5)/roster.length;
 const paths=fields.flatMap((f,i)=>roster.flatMap((m,j)=>{
  if(!m.topics.includes(f.id))return [];
  const hot=d.areas.includes(f)&&d.members.includes(m);
  const y=areaY(i),z=personY(j);
  return [{hot,html:`<path class="${hot?'lit':''}" vector-effect="non-scaling-stroke" d="M0 ${y} C45 ${y},55 ${z},100 ${z}"/>`}]
 })).sort((a,b)=>a.hot-b.hot).map(x=>x.html).join('');
 const node=(key,id,active,selected,content)=>`<a class="rgNode${active?' is-linked':''}" href="#explorer${selected?'':'?'+key+'='+id}" data-network="${id}"${selected?' aria-current="true"':''}>${content}</a>`;
 return `<div class="rgTop"><span>${t('Research areas','Araştırma alanları')}</span><span>${t('Researchers','Araştırmacılar')}</span></div>
 <div class="rgDiagram">
 <div class="rgNodes">${fields.map(f=>node('area',f.id,d.areas.includes(f),d.focus===f,ico(f.icon,20)+t(...shortAreas[f.id]))).join('')}</div>
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>
 <div class="rgNodes">${roster.map(m=>node('person',m.id,d.members.includes(m),d.who===m,esc(bareName(m)))).join('')}</div>
 </div>`
}
function explorerPage(){
 const d=connectionData(),{focus,who,record,works,portfolio,topics,related}=d;
 const title=focus?t(...focus.name):who?display(who):record?record.title:t('All research areas','Tüm araştırma alanları');
 const tabOptions=[['works',t('Publications','Yayınlar'),works.length],['portfolio',t('Projects','Projeler'),portfolio.length],['topics',t('Thesis topics','Tez konuları'),topics.length],['ideas',t('Joint proposals','Ortak çalışma önerileri'),related.length]];
 const selected=tabOptions.some(a=>a[0]===param('show'))?param('show'):'works';
 const params=new URLSearchParams(focus?{area:focus.id}:who?{person:who.id}:record?{record:record.id}:{});
 const rows={
  works:()=>works.map(p=>`<article><span>${p.date.slice(0,4)} · ${p.degree?degreeLabel(p.degree):t('Article','Makale')}</span><h3>${recordLink(p)}</h3><p>${authorLine(p)}</p><div class="tools">${outlet(url(p),p.doi?'DOI':t('Thesis record','Tez kaydı'))}${record?'':`<a class="textlink" data-network="r-${p.id}" href="#explorer?record=${p.id}">${t('Show connections','Bağlantıları göster')}${ico('arrow',16)}</a>`}</div></article>`).join(''),
  portfolio:()=>portfolio.map(p=>`<article><h3>${browse('projects/'+p.id,t(...p.title))}</h3><p>${t(...p.text)}</p>${lineUp(p.members)}</article>`).join(''),
  topics:()=>topics.map(r=>`<article><h3>${topicResult(r)}</h3><p>${t(...r.row[3])}</p></article>`).join(''),
  ideas:()=>related.map(c=>`<article><span>${t('Proposed study','Araştırma önerisi')}</span><h3>${browse('challenges/'+c.id,t(...c.title))}</h3><p>${t(...c.question)}</p></article>`).join('')
 };
 return `<div class="wrap inner rgExplore">
 ${intro(t('Select a field or a researcher to follow their connections. Lines show research interests from the profiles. The records below list the actual authors and project teams.','Bağlantıları incelemek için bir alan veya araştırmacı seçin. Çizgiler profillerdeki ilgi alanlarını gösterir. Aşağıdaki kayıtlarda yayın yazarları ve proje ekipleri yer alır.'))}
 <div class="rgLayout"><section class="rgBoard">${connectionDiagram(d)}
 <div class="tools"><a href="#explorer" data-network="reset" class="textlink">${t('Show all','Tümünü göster')}</a><button type="button" class="textlink" data-network-print>${ico('export',17)}${t('Print / PDF','Yazdır / PDF')}</button><button type="button" class="textlink" data-network-copy>${ico('link',17)}${t('Copy view link','Görünüm bağlantısını kopyala')}</button></div></section>
 <section class="rgResults"><h2 id="rgHeading" tabindex="-1">${esc(title)}</h2>
 <div class="tools">${who?personLink(who,t('Research profile','Araştırmacı profili'),'textlink'):focus?researchLink(focus,t('About this area','Alanı tanı')):record?recordLink(record,t('Publication record','Yayın kaydı'),'textlink'):browse('members',t('The team','Ekip'))}
 ${focus?browse('methods?area='+focus.id,titleFor('methods'))+browse('portfolio?areas='+focus.id,t('PDF portfolio','PDF portföy')):''}
 ${selected==='topics'?browse('compare',titleFor('compare')):''}</div>
 <div class="rgChoices">${tabOptions.map(([k,name,n])=>{params.set('show',k);return `<a class="rgChoice" data-network="tab-${k}" href="#explorer?${esc(params.toString())}" ${selected===k?'aria-current="page"':''}>${name} <b>${n}</b></a>`}).join('')}</div>
 <div class="rgList" tabindex="0" role="region" aria-labelledby="rgHeading">${rows[selected]()||`<p>${t('No catalogue records for this selection. Choose another category or clear the selection.','Bu seçimle eşleşen katalog kaydı yok. Başka bir kategori seçin veya seçimi temizleyin.')}</p>`}</div>
 </section></div></div>`
}
function bindExplorer(){
 const host=$('.rgExplore');
 host.querySelector('[data-network-print]').onclick=()=>window.print();
 host.querySelector('[data-network-copy]').onclick=()=>copy(location.href);
 host.onclick=e=>{
  const a=e.target.closest('a[data-network]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  e.preventDefault();
  const target=a.dataset.network;
  history.pushState(null,'',a.href);
  query=new URLSearchParams(a.hash.split('?')[1]||'');
  host.outerHTML=explorerPage();
  bindExplorer();
  const result=$('#rgHeading'),next=$('.rgExplore [data-network="'+target+'"]');
  if(!next||target.startsWith('r-')||(!target.startsWith('tab-')&&matchMedia('(max-width:940px)').matches))result.focus();
  else next.focus({preventScroll:true});
  $('#toast').textContent=result.textContent+' · '+$('.rgChoice[aria-current]').textContent;
 }
}
function challengesPage(){
 const f=field(param('area')),item=byID(groupChallenges,part);
 const list=item?[item]:groupChallenges.filter(c=>!f||c.areas.includes(f.id));
 return `<div class="wrap inner rgTasks">
 ${intro(t('Each proposal connects two fields. The listed researchers work in those fields. Participation, facilities and funding need separate confirmation.','Her öneri iki araştırma alanını bir araya getiriyor. Adı geçen araştırmacılar bu alanlarda çalışıyor. Katılım, altyapı ve finansman ayrıca doğrulanmalıdır.'))}
 <div class="switchRow">${nav('challenges',t('All proposals','Tüm öneriler'),'pillChoice',!item&&!f)}${fields.map(a=>nav('challenges?area='+a.id,t(...shortAreas[a.id]),'pillChoice',!item&&a===f)).join('')}</div>
 <div class="rgTaskGrid${list.length===1?' rgSingle':''}">${list.map(c=>{
  const contributors=people.filter(m=>m.topics.some(id=>c.areas.includes(id))).sort((a,b)=>a.name.split(' ').at(-1).localeCompare(b.name.split(' ').at(-1),'tr'));
  return `<article><div class="rgPair">${c.areas.map(id=>nav('explorer?area='+id,ico(field(id).icon,19)+t(...shortAreas[id]))).join(' + ')}</div>
  <h2>${nav('challenges/'+c.id,t(...c.title))}</h2><p>${t(...c.question)}</p>
  <details${item?' open':''}><summary>${t('Method, resources and expected output','Yöntem, kaynaklar ve beklenen çıktı')}</summary>
   <dl>${[[t('First test','İlk deney'),c.test],[t('Resources','Gereken kaynaklar'),c.need],[t('Expected output','Beklenen çıktı'),c.result]].map(([k,v])=>`<dt>${k}</dt><dd>${t(...v)}</dd>`).join('')}
   <dt>${t('Related expertise','İlgili uzmanlıklar')}</dt><dd>${lineUp(contributors.map(m=>m.id))}</dd></dl>
   <ul class="workLines">${c.refs.map(k=>compactWork(study(k))).join('')}</ul>
  </details>
  <div class="tools">${browse('apply/joint?challenge='+c.id,t('Discuss this proposal','Öneriyi görüş'))}${browse('portfolio?areas='+c.areas.join(','),t('Both fields · PDF','İki alan · PDF'))}</div></article>`
 }).join('')}</div><div class="tools">${topicLinks(['questions','methods','international','briefs'])}</div></div>`
}

// Public records only. A recognition entry requires independent evidence, a year and named recipients.
const recognitions=[];
function activitiesPage(){
 const sections=[
  ['conference',t('Conference papers','Konferans bildirileri'),nationalRecords.filter(r=>r.kind==='conference').map(nationalCard)],
  ['seminars',t('University seminars','Üniversite seminerleri'),seminarList.map(([d,label,who,source])=>`<article class="natItem"><div class="kicker">${fullDate(d)}</div><h3>${t(...label)}</h3><p>${t(...who)}</p>${outlet(source,t('University source','Üniversite kaydı'))}</article>`)],
  ['alumni',t('Graduate research','Mezunların çalışmaları'),pathwaysAfter.map(([id,later,label])=>{
   const thesis=study(id),m=member(thesis.members[0]);
   return `<article class="natItem"><div class="kicker">${degreeLabel(thesis.degree)} · ${thesis.date.slice(0,4)}</div><h3>${personLink(m)}</h3><p>${t(...label)}</p><div class="tools">${recordLink(thesis,t('Completed thesis','Tamamlanan tez'),'textlink')}${later?recordLink(study(later),t('Later paper','Sonraki makale'),'textlink'):browse('members/phd',t('Doctoral research','Doktora çalışması'))}</div></article>`
  })],
  ['awards',t('Awards and invited talks','Ödüller ve davetli konuşmalar'),recognitions.map(r=>`<article class="natItem"><div class="kicker">${r.year}</div><h3>${esc(t(...r.title))}</h3><p>${lineUp(r.people)}</p>${outlet(r.source,t('Source','Kaynak'))}</article>`)]
 ];
 const selected=sections.find(([key])=>key===part);
 return `<div class="wrap inner">
 ${intro(t('Explore selected conference papers, seminars hosted by the university and the research paths of our graduates. Each item links to a record.','Seçili konferans bildirilerini, üniversitenin düzenlediği seminerleri ve mezunların çalışmalarını kaynaklarıyla inceleyin.'))}
 <div class="switchRow">${nav('activities',t('All','Tümü'),'pillChoice',!selected)}${sections.map(([k,name])=>nav('activities/'+k,name,'pillChoice',part===k)).join('')}</div>
 ${(selected?[selected]:sections).map(([,name,rows])=>`<section>${subhead(name)}${rows.length?`<div class="natCards">${rows.join('')}</div>`:intro(t('No verified entries are available in this category yet.','Bu kategoride henüz doğrulanmış kayıt yok.'))}</section>`).join('')}
 <div class="tools">${topicLinks(['stories','seminars','review'])+browse('news/calendar',t('Academic calendar','Akademik takvim'))}</div></div>`
}
