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
 const roster=people.slice().sort(byFamilyName);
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
 const evidence=works.map(p=>({p,resources:groupEquipment.filter(r=>r[4]===p.id)}));
 const tabOptions=[['works',t('Publications','Yayınlar'),works.length],['evidence',t('Methods & resources','Yöntem ve kaynaklar'),evidence.length],['portfolio',t('Projects','Projeler'),portfolio.length],['topics',t('Thesis topics','Tez konuları'),topics.length],['ideas',t('Joint proposals','Ortak çalışma önerileri'),related.length]];
 const selected=tabOptions.some(a=>a[0]===param('show'))?param('show'):'works';
 const params=new URLSearchParams(focus?{area:focus.id}:who?{person:who.id}:record?{record:record.id}:{});
 const rows={
  evidence:()=>evidence.map(({p,resources})=>`<article>
   ${methodBadge(p)}<h3>${recordLink(p)}</h3><p>${authorLine(p)}</p>
   <div class="rgTrail">${p.topics.map(id=>`<a href="#explorer?area=${id}&amp;show=evidence" data-network="r-${id}">${ico(field(id).icon,16)}${t(...shortAreas[id])}</a>`).join('')}</div>
   ${resources.length?`<h4>${t('Documented resources','Yayında belirtilen kaynaklar')}</h4>
   ${resources.map(([key,name,spec])=>`<p>${nav('inventory/'+key,esc(t(...name)),'textlink')} · ${esc(t(...spec))}</p>`).join('')}`:''}
   <div class="tools">${browse('reproduction/'+p.id,t('Check the evidence','Bulguları incele'))}${browse('studio/'+p.topics[0],t('Related teaching lab','İlgili eğitim deneyi'))}
    ${browse('pathways/'+p.topics[0],t('Develop a question','Bir soru geliştir'))}</div></article>`).join(''),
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
 ${browse('matrix'+(who?'?first='+who.id:''),titleFor('matrix'))}
 ${selected==='topics'?browse('compare',titleFor('compare')):''}</div>
 ${selected==='evidence'?`<p class="rgEvidenceInfo">${t('Follow a paper to its method, documented equipment and related exercises. Equipment access requires confirmation.','Bir çalışmanın yöntemini, yayında belirtilen araçları ve ilgili alıştırmaları inceleyin. Araçlara erişim için gruptan bilgi alın.')}</p>`:''}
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
  const contributors=people.filter(m=>m.topics.some(id=>c.areas.includes(id))).sort(byFamilyName);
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
  ['patents',t('Patents and applications','Patentler ve başvurular'),[]],
  ['awards',t('Awards and invited talks','Ödüller ve davetli konuşmalar'),recognitions.map(r=>`<article class="natItem"><div class="kicker">${r.year}</div><h3>${esc(t(...r.title))}</h3><p>${lineUp(r.people)}</p>${outlet(r.source,t('Source','Kaynak'))}</article>`)]
 ];
 const selected=sections.find(([key])=>key===part);
 return `<div class="wrap inner">
 ${intro(t('Explore selected conference papers, seminars hosted by the university and the research paths of our graduates. Each item links to a record.','Seçili konferans bildirilerini, üniversitenin düzenlediği seminerleri ve mezunların çalışmalarını kaynaklarıyla inceleyin.'))}
 <div class="switchRow">${nav('activities',t('All','Tümü'),'pillChoice',!selected)}${sections.map(([k,name])=>nav('activities/'+k,name,'pillChoice',part===k)).join('')}</div>
 ${(selected?[selected]:sections).map(([,name,rows])=>`<section>${subhead(name)}${rows.length?`<div class="natCards">${rows.join('')}</div>`:intro(t('No verified entries are available in this category yet.','Bu kategoride henüz doğrulanmış kayıt yok.'))}</section>`).join('')}
 <div class="tools">${topicLinks(['stories','seminars','review'])+browse('news/calendar',t('Academic calendar','Akademik takvim'))}</div></div>`
}

// Count only catalogue co-authors and recorded project participants. A research
// interest is a separate relationship, never evidence of authorship.
function pairData(a,b){
 const together=p=>p.members.includes(a.id)&&p.members.includes(b.id);
 const shared=a.topics.filter(id=>b.topics.includes(id));
 const ideas=groupChallenges.filter(({areas:[x,y]})=>
  (a.topics.includes(x)&&b.topics.includes(y))||(a.topics.includes(y)&&b.topics.includes(x)));
 return {
  works:papers.filter(p=>p.doi&&together(p)),
  grants:projects.filter(together),
  shared,ideas,
  topics:topicRecords.filter(r=>[a,b].includes(r.m)&&
   (shared.includes(r.meta.area)||ideas.some(c=>c.areas.includes(r.meta.area))))
 };
}
function pairDescription(data){
 const n=data.works.length,m=data.grants.length,k=data.shared.length;
 return t(`${n} joint article${n===1?'':'s'} · ${m} project${m===1?'':'s'} · ${k} shared interest${k===1?'':'s'}`,`${n} ortak makale · ${m} proje · ${k} ortak ilgi alanı`)
}
function matrixDetails(a,b){
 if(!a||!b||a===b)return `<h2>${t('Choose two researchers','İki araştırmacı seçin')}</h2>
  <p>${t('Select a cell or use both name lists. A dash indicates that the catalogue has no entry for this pair.','Bir hücre seçin veya iki listeden birer isim belirleyin. Çizgi, bu ikili için katalogda kayıt bulunmadığını gösterir.')}</p>
  <div class="tools">${topicLinks(['explorer','expertise','challenges'])}</div>`;
 const d=pairData(a,b);
 const sections=[
  [t('Joint articles','Ortak makaleler'),d.works.map(p=>compactWork(p))],
  [t('Recorded projects','Kayıtlı ortak projeler'),d.grants.map(p=>`<li>${browse('projects/'+p.id,t(...p.title))}</li>`)]
 ];
 return `<div class="pairTitle">${personLink(a,bareName(a))}<span> × </span>${personLink(b,bareName(b))}</div>
 <p class="pairMeta">${pairDescription(d)}</p>
 ${sections.map(([name,rows])=>`<h3>${name}</h3>${rows.length?`<ul class="workLines">${rows.join('')}</ul>`:`<p>${t('No matching catalogue entry.','Katalogda eşleşen kayıt yok.')}</p>`}`).join('')}
 <h3>${t('Shared interests','Ortak ilgi alanları')}</h3>
 <div class="tools">${d.shared.map(id=>researchLink(field(id))).join('')||t('No shared field listed.','Ortak alan belirtilmemiş.')}</div>
 <section class="pairProposals"><h3>${t('Ideas to explore','Olası çalışma konuları')}</h3>
 <p>${t('Suggestions based on the two profiles. Supervision and joint work are unconfirmed.','İki profilin ilgi alanlarına göre sunulan önerilerdir. Ortak çalışma ve danışmanlık henüz kesinleşmemiştir.')}</p>
 ${d.ideas.map(c=>`<p>${browse('challenges/'+c.id,t(...c.question))}</p>`).join('')}
 ${d.topics.map(r=>`<p>${topicResult(r)}</p>`).join('')}
 ${!d.topics.length&&!d.ideas.length?`<p>${t('No linked proposal yet.','İlişkili bir öneri henüz yok.')}</p>`:''}
 <div class="tools">${topicLinks(['challenges','planner'])}</div></section>
 <button type="button" class="textlink" data-copy-pair>${ico('link',17)}${t('Copy pair link','İkilinin bağlantısını kopyala')}</button>`
}
function matrixPage(){
 const roster=[...people].sort(byFamilyName);
 const first=member(param('first')),second=param('first')===param('second')?null:member(param('second'));
 const select=(name,label,value,other)=>`<label>${label}<select name="${name}"><option value="">${t('Select a name','İsim seçin')}</option>${roster.map(m=>
  `<option value="${m.id}"${m===value?' selected':''}${m===other?' disabled':''}>${esc(bareName(m))}</option>`).join('')}</select></label>`;
 const states=[['shared',t('Shared interests','Ortak ilgi alanları')],['ideas',t('Potential studies','Olası çalışmalar')],['works',t('Joint articles','Ortak makaleler')],['grants',t('Recorded projects','Kayıtlı projeler')]];
 const choice=states.some(([k])=>k===param('view'))?param('view'):'shared';
 const cell=(a,b,i,j)=>{
  if(a===b)return '<td class="mxSelf"></td>';
  const d=pairData(a,b),n=d[choice].length;
  const title=esc(bareName(a)+' × '+bareName(b)+' · '+pairDescription(d)+' · '+t('Potential studies','Olası çalışmalar')+' '+d.ideas.length);
  const selected=(first===a&&second===b)||(first===b&&second===a);
  return `<td><button type="button" aria-label="${title}" title="${title}" data-a="${a.id}" data-b="${b.id}" data-count="${n}" aria-pressed="${selected}" tabindex="${i===0&&j===1?0:-1}">${n||'–'}</button></td>`
 };
 return `<div class="wrap inner matrixView">
 <p class="intro">${t('Read across a row to compare a researcher with the others. The numbers refer only to this catalogue.','Bir araştırmacının diğer üyelerle bağlantılarını satır boyunca inceleyin. Sayılar yalnızca bu katalogdaki kayıtları kapsar.')}</p>
 <div class="pairControls">${select('first',t('First researcher','Birinci araştırmacı'),first,second)}
 ${select('second',t('Second researcher','İkinci araştırmacı'),second,first)}
 <button type="button" class="textlink" data-pair-reset>${t('Clear selection','Seçimi temizle')}</button></div>
 <div class="pairLayout"><section class="pairBoard">
 <div class="pairModes">${states.map(([k,label])=>`<button type="button" data-pair-view="${k}" aria-pressed="${choice===k}">${label}</button>`).join('')}</div>
 <p class="pairHint">${t('Shared interests come from profiles. Potential studies match two fields to a proposed research question. Articles and projects use documented records.','Ortak ilgi alanları profillerden alınır. Olası çalışmalar, iki alanın bir araştırma sorusuyla eşleşmesidir. Makale ve projeler katalog kayıtlarına dayanır.')}</p>
 <div class="pairScroll"><table class="pairTable" aria-label="${titleFor('matrix')}">
 <thead><tr><th scope="col">${t('Researcher','Araştırmacı')}</th>${roster.map((m,i)=>`<th scope="col" title="${esc(bareName(m))}">${i+1}</th>`).join('')}</tr></thead>
 <tbody>${roster.map((m,i)=>`<tr><th scope="row"><span>${i+1}</span> ${esc(bareName(m))}</th>${roster.map((b,j)=>cell(m,b,i,j)).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="fine">${t('Column numbers match the names on the left. Use the arrow keys to move, then Enter to select.','Sütun numaraları soldaki adlarla eşleşir. Yön tuşlarıyla ilerleyip Enter ile seçim yapabilirsiniz.')}</p>
 <div class="tools">${fixedPage('explorer')}${fixedPage('expertise')}</div></section>
 <section class="pairResult" aria-live="polite" aria-atomic="true">${matrixDetails(first,second)}</section></div></div>`
}
function bindMatrix(){
 const host=$('.matrixView'),first=host.querySelector('[name=first]'),second=host.querySelector('[name=second]');
 const cells=$$('.pairTable button'),modes=$$('.pairModes button');
 const change=(mode,updateResult=true)=>{
  const a=member(first.value),b=member(second.value);
  for(const [select,other] of [[first,b],[second,a]])for(const opt of select.options)opt.disabled=opt.value===other?.id;
  const view=mode||modes.find(x=>x.getAttribute('aria-pressed')==='true').dataset.pairView;
  for(const m of modes)m.setAttribute('aria-pressed',String(m.dataset.pairView===view));
  for(const cell of cells){
   const {a:x,b:y}=cell.dataset;
   cell.setAttribute('aria-pressed',String(!!a&&!!b&&[a.id,b.id].includes(x)&&[a.id,b.id].includes(y)));
   if(mode){
    const n=pairData(member(x),member(y))[mode].length;
    cell.dataset.count=n;cell.textContent=n||'–'
   }
  }
  query=new URLSearchParams({view});
  if(a)query.set('first',a.id);
  if(b)query.set('second',b.id);
  history.replaceState(null,'','#matrix?'+query);
  if(updateResult)host.querySelector('.pairResult').innerHTML=matrixDetails(a,b)
 };
 const focus=cell=>{for(const item of cells)item.tabIndex=item===cell?0:-1;cell.focus()};
 host.onchange=()=>{
  change();
  if(first.value&&second.value&&window.matchMedia('(max-width: 920px)').matches)
   host.querySelector('.pairResult').scrollIntoView({block:'start'})
 };
 host.onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return;
  if(btn.dataset.pairView)return change(btn.dataset.pairView,false);
  if(btn.hasAttribute('data-copy-pair'))return copy(location.href);
  if(btn.hasAttribute('data-pair-reset')){first.value=second.value='';change();return}
  if(btn.dataset.a){
   focus(btn);first.value=btn.dataset.a;second.value=btn.dataset.b;change();
   if(window.matchMedia('(max-width: 920px)').matches)host.querySelector('.pairResult').scrollIntoView({block:'start'})
  }
 };
 host.onkeydown=e=>{
  const step={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key];
  if(!step||!e.target.dataset.a)return;
  e.preventDefault();
  let row=e.target.closest('tr').rowIndex,col=e.target.closest('td').cellIndex;
  const rows=host.querySelector('table').rows;
  do{row+=step[0];col+=step[1]}while(rows[row]?.cells[col]?.classList.contains('mxSelf'));
  const target=rows[row]?.cells[col]?.querySelector('button');
  if(target)focus(target)
 }
}
