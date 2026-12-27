'use strict';
function graduatePage(){
 const dedicated=!location.hash&&document.body.dataset.subject&&topicInfo(part,document.body.dataset.subject);
 if(dedicated)return proposalPage(dedicated);
 const level=['msc','phd','ug'].includes(part)?part:'';
 const selected=member(param('person'));
 const term=param('term').trim().slice(0,110),filters=planKeys.filter(k=>Object.hasOwn(choices[k],param(k)));
 const any=term||filters.length||selected;
 const params=new URLSearchParams();
 if(selected)params.set('person',selected.id);
 if(term)params.set('term',term);
 for(const k of filters)params.set(k,param(k));
 const picked=selectedTheses();
 if(picked.length)params.set('topics',picked.map(thesisKey).join(','));
 const records=topicRecords.filter(r=>(!level||level===r.degree)&&(!selected||r.m===selected)&&(!term||termMatch(r.corpus,term))&&filters.every(k=>r.meta[k]===param(k)));
 const navItems={'':['All','Tümü'],ug:['Undergraduate','Lisans'],msc:['Master’s','Yüksek lisans'],phd:['Doctoral','Doktora']};
 const tabsHtml=Object.entries(navItems).map(([k,v])=>nav(degreeRoute(k,params),t(...v),'',k===level)).join('');
 const select=(name,values,label)=>`<label for="filter-${name}">${label}<select name="${name}" id="filter-${name}"><option value="">${t('Any','Tümü')}</option>${Object.entries(values).map(([key,w])=>`<option value="${key}"${param(name)===key?' selected':''}>${t(...w)}</option>`).join('')}</select></label>`;
 const form=`<form id="topicFilters" class="topicFilters">
 <div class="filterStart">
 <label>${t('Search topics','Konularda ara')}<input type="search" name="term" maxlength="110" value="${esc(term)}" placeholder="${t('Try bending or battery sizing','Örn. bükülme, batarya')}"></label>
 <label for="thesis-owner">${t('Researcher','Araştırmacı')}<select id="thesis-owner" name="person"><option value="">${t('All researchers','Tüm araştırmacılar')}</option>${people.map(m=>`<option value="${m.id}"${m===selected?' selected':''}>${display(m)}</option>`).join('')}</select></label>
 ${select('area',choices.area,t(...filterNames.area))}
 <button type="submit" class="btn primary">${ico('search',18)}${t('Find topics','Konu bul')}</button></div>
 <details id="moreFilters"${filters.some(k=>k!=='area')?' open':''}><summary>${t('Methods, skills, resources and research time','Yöntem, beceri, kaynak ve araştırma süresi')}${filters.length?' · '+filters.length:''}</summary>
 <div class="filterGrid">${planKeys.slice(1).map(k=>select(k,choices[k],t(...filterNames[k]))).join('')}<button class="btn primary" type="submit">${t('Apply filters','Filtreleri uygula')}</button></div></details>
 <div class="filterStatus"><strong role="status">${records.length} ${t('graduate topics','lisansüstü konu')}</strong>${any?browse(degreeRoute(level,thesisParams(picked)),t('Clear filters','Filtreleri temizle')):''}${browse('funding',t('Positions & funding','İlanlar ve burslar'))}${browse('faq',t('International students','Uluslararası öğrenciler'))}</div></form>
 <div class="thesisTray"><span role="status" id="thesisCount">${thesisCount(picked.length)}</span>
 <button type="button" id="clearTheses" class="textlink"${picked.length?'':' hidden'}>${t('Clear selection','Seçimi temizle')}</button>
 ${nav(compareRoute(picked),t('Compare topics','Konuları karşılaştır')+ico('arrow',17),'btn primary')}</div>`;
 const groups=['msc','phd'].filter(key=>records.some(r=>r.degree===key)).map(key=>{
  const list=records.filter(r=>r.degree===key);
  return `${subhead(t(...navItems[key])+' · '+list.length)}<div class="thesisList">${list.map(r=>thesisCard(r.row,key)).join('')}</div>`
 }).join('');
 const ug=level==='ug'||(!level&&!any)?`${subhead(t('Undergraduate projects','Lisans projeleri'))}<div class="focuses ideas">${undergraduateIdeas()}</div>`:'';
 return `<div class="wrap inner topicsPage">
 ${intro(t('Explore proposals based on published work. Confirm supervision and admission with the researcher and Graduate School.','Yayınlardan yola çıkan konu önerilerini inceleyin. Danışmanlık ve kabul koşullarını ilgili araştırmacı ve enstitüyle görüşün.'))}
 <div class="tabs">${tabsHtml}</div>
 ${level==='ug'?'':form+(groups||`<p class="empty">${t('No matching topic. Try a different area or clear a filter.','Eşleşen konu yok. Farklı bir alan deneyin veya bir filtreyi kaldırın.')}</p>`)}${ug}
 <div class="tools">${topicLinks(['finder','mentors','join','apply','funding','faq'])}${outlet(admissionPage,t('Graduate School','Lisansüstü Eğitim Enstitüsü'))}</div></div>`
}

function proposalPage(r){
 const {m,degree}=r,other=topicInfo(degree==='msc'?'phd':'msc',m.id);
 return `<div class="wrap inner dedicatedTopic">
 ${thesisCard(r.row,degree,true)}
 <aside>
 <h2>${t('Research proposal','Araştırma önerisi')}</h2>
 <p>${t('The two-page brief includes a suggested schedule and the source study.','İki sayfalık dosyada örnek araştırma takvimi ve dayanak çalışma da yer alır.')}</p>
 ${downloadLink('files/topics/'+degree+'-'+m.id+'.pdf',t('Download PDF','PDF dosyasını indir')+' · TR / EN')}
 ${qrShare(m,degree)}
 <p class="fine">${t('Confirm supervision, admission and funding separately.','Danışmanlık, kabul ve burs koşullarını ayrıca doğrulayın.')}</p>
 <div class="relatedTopics"><h3>${t('More topics','Diğer konular')}</h3><div>${topicResult(other)}</div>
 <div class="tools">${browse('students/'+degree,t('All topics at this level','Bu düzeydeki tüm konular'))}${browse('students',t('Search all topics','Tüm konularda ara'))}${browse('funding',t('Positions and funding','İlanlar ve burslar'))}</div></div>
 </aside></div>`
}

function bindGraduate(){
 const form=$('#topicFilters');if(!form)return;
 const inputs=$$('[data-thesis-pick]'),clear=$('#clearTheses'),chosen=selectedTheses().map(thesisKey);
 const update=()=>{
  const selected=chosen.map(thesisForKey);
  for(const el of inputs){
   el.checked=chosen.includes(el.value);
   el.disabled=!el.checked&&chosen.length===3
  }
  clear.hidden=!chosen.length;
  $('#thesisCount').textContent=thesisCount(chosen.length);
  $('.thesisTray a').href=pageRoot()+'#'+compareRoute(selected);
  if(chosen.length)query.set('topics',chosen.join(','));else query.delete('topics');
  const level=['phd','msc'].includes(part)?part:'';
  const args=thesisParams(selected,true);
  history.replaceState(null,'','#'+degreeRoute(level,args));
  const tabs=$$('.topicsPage .tabs a');
  ['','ug','msc','phd'].forEach((key,i)=>{tabs[i].href=pageRoot()+'#'+degreeRoute(key,args)});
  const reset=$('#topicFilters .filterStatus a[href*="students"]');
  if(reset)reset.href=pageRoot()+'#'+degreeRoute(level,thesisParams(selected));
 };
 for(const el of inputs)el.onchange=()=>{
  if(el.checked){if(!chosen.includes(el.value)&&chosen.length<3)chosen.push(el.value)}
  else if(chosen.includes(el.value))chosen.splice(chosen.indexOf(el.value),1);
  update()
 };
 clear.onclick=()=>{chosen.length=0;update();$('.thesisTray a').focus()};
 const apply=()=>{
  const params=new URLSearchParams();for(const [k,v] of new FormData(form))if(v.trim())params.set(k,v.trim());
  if(chosen.length)params.set('topics',chosen.join(','));
  const link=degreeRoute(['phd','msc'].includes(part)?part:'',params);
  if(location.hash==='#'+link){$('.filterStatus').scrollIntoView({block:'center'});return}
  location.hash=link
 };
 form.onsubmit=e=>{e.preventDefault();apply()};
 $('#thesis-owner').onchange=apply;
}

function thesisCard(row,level,dedicated=false){
 const [id,ref,title,question,method,output]=row,m=member(id),p=study(ref);
 const contact=m.phdSupervisors?.[0]||id;
 const item=topicInfo(level,id),picked=selectedTheses();
 const paired=topicInfo(level==='phd'?'msc':'phd',id);
 const otherStudy=paired&&paired.row[1]!==ref?study(paired.row[1]):null;
 return `<article class="thesisIdea" id="idea-${level}-${id}">
 <div class="thesisTop"><div class="kicker">${level==='phd'?t('PhD proposal','Doktora önerisi'):t('MSc proposal','Yüksek lisans önerisi')}</div>
 ${dedicated?browse('compare?topics='+thesisKey(item),t('Compare this topic','Bu konuyu karşılaştır')):`<label class="thesisPick"><input type="checkbox" data-thesis-pick value="${thesisKey(item)}"${picked.includes(item)?' checked':picked.length===3?' disabled':''}>${t('Compare','Karşılaştır')}<span class="forAT"> · ${degreeTag(level)} · ${esc(t(...title))}</span></label>`}</div>
 ${dedicated?'':`<h3>${t(...title)}</h3>`}
 <p class="byline">${personLink(m)}${m.phdSupervisors?` · ${t('PhD student','Doktora öğrencisi')}<br>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}`:''}</p>
 ${dedicated?`<h2>${t('Research question','Araştırma sorusu')}</h2>`:''}<p>${t(...question)}</p>
 <dl><dt>${t('Method','Yöntem')}</dt><dd>${t(...method)}</dd><dt>${t('Expected output','Beklenen çıktı')}</dt><dd>${t(...output)}</dd></dl>
 <div class="planMeta">${t(...choices.mode[topicInfo(level,id).meta.mode])} · ${t(...choices.period[topicInfo(level,id).meta.period])} ${t('(estimate)','(tahmini)')}</div>
 ${intake(member(contact),level)}${studyPlan(level,id)}
 <details class="cross"><summary>${t('Related publication or thesis','Dayanak yayın veya tez')} · ${p.date.slice(0,4)}</summary><p>${esc(p.title)}</p>${authorLine(p)}<div>${outlet(url(p),p.doi?'DOI':t('Thesis record','Tez kaydı'))}</div>${otherStudy?outlet(url(otherStudy),t('Related reading','İlgili çalışma')):''}<div class="tools">${compose(id+'@harran.edu.tr',t(...title),t('Email the researcher','Araştırmacıya e-posta yaz'))}</div></details>
 ${dedicated?'':topicDownloads(level,m)}
 <div class="tools">${browse('apply/'+level+'?person='+contact+'&topic='+id,t('Prepare an enquiry','Araştırma talebi hazırla'))}<button class="textlink" data-topic="${level}?person=${id}">${ico('link',16)}${t('Copy topic link','Konu bağlantısını kopyala')}</button></div></article>`
}

function studyPlan(d,id){
 const {meta}=topicInfo(d,id);
 return `<details class="planDetails"><summary>${t('Skills, equipment and publication plan','Beceriler, donanım ve yayın planı')}</summary><dl>${planKeys.map(k=>`<dt>${t(...filterNames[k])}</dt><dd>${t(...choices[k][meta[k]])}</dd>`).join('')}</dl>
 <p class="fine">${t('Indicative research time only. Confirm software, equipment and data access before starting. Publication depends on the results.','Süre yalnızca araştırma aşaması için tahmin edilmiştir. Başlamadan önce yazılım, donanım ve veri erişimini doğrulayın. Yayın olanağı sonuçlara bağlıdır.')}</p></details>`
}

function undergraduateIdeas(){
 const levels={ug:['Undergraduate','Lisans']};
 const ideas=projectIdeas.filter(r=>r[1]==='ug');
 return ideas.map(([k,level,title,task,pre,out])=>{
  const st=byID(stations,k),person=member(st.person);
  return `<article><div class="kicker">${t(...levels[level])}</div><h3>${t(...title)}</h3>
  <p>${t(...task)}</p><dl><dt>${t('Background','Ön bilgi')}</dt><dd>${t(...pre)}</dd><dt>${t('Suggested output','Önerilen çıktı')}</dt><dd>${t(...out)}</dd>
  <dt>${t('Related researcher','İlgili araştırmacı')}</dt><dd>${personLink(person)}</dd></dl>
  <div class="tools">${browse('lab/'+k,t('Try the experiment','Uygulamayı dene'))}${outlet(url(study(st.paper)),t('Reading','Kaynak'))}
  ${moreLab(person)}
  ${compose(person.id+'@harran.edu.tr',t('Project idea','Proje fikri')+' — '+t(...title),t('Write to ','Yaz · ')+bareName(person))}
  ${person.id==='kircay'?'':compose(lead,t('Project idea','Proje fikri')+' — '+t(...title),t('Write to the PI','Yürütücüye yaz'))}</div></article>`
 }).join('')
}

function join(){
 const call=byID(news,'graduate-2027-spring'),period=calendar.find(e=>e[0]==='apply');
 const open=call&&period&&today()>=period[1]&&today()<=period[2];
 return `<div class="wrap inner"><div class="tools">${topicLinks(['compare','faq','funding','apply','finder','stories'])}${guide('students')}${guide('mentors')}${guide('industry')}${guide('partners')}${guide('ideas')}${brochure()}</div>${subhead(t('Graduate research','Lisansüstü araştırma'),'cap')}
 ${intro(t('Interested in a master’s or doctoral thesis? Choose a question, look at a related paper and send a brief proposal to the researcher whose work matches your interests.','Yüksek lisans veya doktora tezi için önce bir araştırma sorusu seçin. İlgili bir yayını inceleyin ve kısa önerinizi o alanda çalışan araştırmacıya gönderin.'))}
 <div class="duo panels">${panel(t('Contact a researcher','Araştırmacıya ulaşın'),t('Describe your background, what you want to test and the methods you would like to use. For a collaboration, include the experiment or measurement you have in mind.','Eğitiminizi, sınamak istediğiniz fikri ve kullanmayı düşündüğünüz yöntemleri kısaca anlatın. İş birliği için planladığınız deneyi veya ölçümü de belirtin.'),browse('members',t('Find a researcher','Araştırmacı bul'))+`<a href="mailto:${lead}?subject=${encodeURIComponent(t('Graduate research enquiry','Lisansüstü araştırma talebi'))}">${t('Email the group leader','Grup yürütücüsüne yazın')}</a>`)}
 ${panel(t('Apply through the Graduate School','Enstitü üzerinden başvurun'),open?t('The application window for spring 2027 runs from 20 to 30 December 2026. Check programme quotas and requirements in the official announcement.','2026–2027 bahar yarıyılı için başvurular 20–30 Aralık 2026 tarihlerinde alınıyor. Program kontenjanları ve koşulları için resmî ilanı inceleyin.'):t('Check the official announcements for application dates, required documents and programme quotas.','Başvuru tarihlerini, istenen belgeleri ve program kontenjanlarını enstitünün duyurularından kontrol edin.'),outlet(open?call.link:admissionPage,t('Official announcements','Resmî duyurular'))+browse('news/calendar',t('Calendar','Takvim')))}</div>
 ${subhead(t('Ideas for discussion','Görüşmeye açık araştırma soruları'),'book')}<p>${t('These questions are starting points for a conversation. Supervision and funding depend on the programme and the researcher.','Bu sorular, olası tez konularını görüşmek için birer başlangıç önerisidir. Danışmanlık ve burs olanakları programa ve araştırmacıya göre değişir.')}</p>
 <div class="duo">${fields.map(f=>`<article class="project"><div class="kicker">${t(...f.name)}</div><h3>${t(...f.proposal)}</h3><div class="credits">${lineUp(f.members)}</div>${researchLink(f,t('Explore the research','Araştırmayı incele')+ico('arrow',16))}</article>`).join('')}</div></div>`
}

function newsPage(){
 const id=newsIndex(part);
 const tab=part==='calendar'?'calendar':(part==='archive'||(news[id]&&expired(news[id])))?'archive':'';
 let content;
 if(tab==='calendar'){
  const past=calendar.filter(e=>e[2]<today()).sort((a,b)=>b[1].localeCompare(a[1]));
  content=subhead(t('Academic calendar','Akademik takvim'),'calendar')+(liveEvents().map(eventRow).join('')||intro(t('No upcoming dates have been announced.','Yaklaşan bir etkinlik tarihi açıklanmadı.')))+(past.length?`<details class="cross"><summary>${t('Past events','Geçmiş etkinlikler')} (${past.length})</summary>${past.map(eventRow).join('')}</details>`:'')
 }else{
  const list=news.filter(n=>n.date<=today()&&expired(n)===(tab==='archive'));
  content=list.map(notice).join('')||intro(t('There are no notices in this section.','Bu bölümde duyuru bulunmuyor.'));
 }
 return `<div class="wrap inner"><div class="tools">${topicLinks(['activities','seminars','review'])}</div>${tabs({'':['News and announcements','Haberler ve duyurular'],calendar:['Calendar','Takvim'],archive:['Archive','Arşiv']},'news',tab)}${content}
 <div class="tools">${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}${outlet(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div></div>`
}

function seminars(){
 return `<div class="wrap inner"><div class="tools">${browse('news/calendar',t('Academic calendar','Akademik takvim'))}${topicLinks(['news','partners'])}</div>
 ${intro(t('Harran University seminar announcements and reports relevant to students and collaborators. The listed academic unit is the source of each event.','Öğrenciler ve araştırmacılar için Harran Üniversitesindeki seminerlerden seçilen duyuru ve haberler. Her kayıtta ilgili akademik birimin sayfası yer alır.'))}
 ${seminarList.map(([d,ti,who,ref])=>`<article class="event"><div>${dateBox(d)}</div><div><h3>${t(...ti)}</h3><p>${t(...who)} · ${fullDate(d)}</p><div class="tools">${outlet(ref,t('University record','Üniversite kaydı'))}</div></div></article>`).join('')}</div>`
}

// Keep selections in the fragment, never in the applicant form or a storage key.
// Only public topic IDs are copied when someone shares a comparison.
const thesisKey=r=>r.degree+'-'+r.m.id;
const thesisForKey=key=>topicRecords.find(r=>thesisKey(r)===key);
function selectedTheses(){
 return [...new Set(param('topics').slice(0,350).split(','))].map(thesisForKey).filter(Boolean).slice(0,3)
}
function thesisParams(rows,withFilters=false){
 const params=new URLSearchParams();
 if(rows.length)params.set('topics',rows.map(thesisKey).join(','));
 if(withFilters){
  if(member(param('person')))params.set('person',param('person'));
  if(param('term'))params.set('term',param('term').slice(0,110));
  for(const k of planKeys)if(Object.hasOwn(choices[k],param(k)))params.set(k,param(k))
 }
 return params
}
function compareRoute(rows,share=false){
 const params=thesisParams(rows,!share);
 const degree=page==='students'?part:param('level');
 if(!share&&['msc','phd'].includes(degree))params.set('level',degree);
 return 'compare'+(params.size?'?'+params:'')
}
function thesisCount(n){
 return n===0?t('Select two or three topics','İki veya üç konu seçin'):
 n===3&&page==='students'?t('3 of 3 selected. Remove one to change it.','3 / 3 konu seçildi. Değiştirmek için birini kaldırın.'):
 t(n+' of 3 selected',n+' / 3 konu seçildi')
}
function compareReturn(rows){
 return degreeRoute(['msc','phd'].includes(param('level'))?param('level'):'',thesisParams(rows,true))
}
function comparePage(){
 const rows=selectedTheses();
 const options=(index)=>['msc','phd'].map(key=>{
  const list=topicRecords.filter(r=>r.degree===key).sort((a,b)=>t(...a.row[2]).localeCompare(t(...b.row[2]),lang));
  return `<optgroup label="${degreeTag(key)}">${list.map(r=>`<option value="${thesisKey(r)}"${r===rows[index]?' selected':rows.includes(r)?' disabled':''}>${degreeTag(key)} · ${esc(t(...r.row[2]))}</option>`).join('')}</optgroup>`
 }).join('');
 return `<div class="wrap inner comparePage">
 ${intro(t('Choose two or three proposals to compare their methods, skills and resources. The time estimates cover research only. Confirm supervision, access and admission separately.','Yöntemleri, gereken becerileri ve kaynakları karşılaştırmak için iki veya üç öneri seçin. Tahminler yalnızca araştırma süresini kapsar. Danışmanlık, kaynaklara erişim ve kabul koşullarını ayrıca doğrulayın.'))}
 <form id="compareTopics">
 <div class="compareSelectors">${[0,1,2].map(i=>`<label><span>${t('Topic','Konu')} ${i+1}${i===2?t(' (optional)',' (isteğe bağlı)'):''}</span>
 <select name="topic${i+1}"><option value="">${t('Select a topic','Konu seçin')}</option>${options(i)}</select></label>`).join('')}</div>
 <div class="compareActions"><span role="status" id="compareStatus">${thesisCount(rows.length)}</span>
 <button class="textlink" type="button" id="resetTopics"${rows.length?'':' disabled'}>${t('Clear selection','Seçimi temizle')}</button>
 <button class="btn primary" id="shareTopics" type="button"${rows.length<2?' disabled':''}>${ico('link',17)}${t('Copy comparison link','Karşılaştırma bağlantısını kopyala')}</button></div></form>
 <div class="tools">${nav(compareReturn(rows),t('Back to topic filters','Konu filtrelerine dön'),'textlink compareBack')}${browse('faq',t('International student FAQ','Uluslararası öğrencilerin soruları'))}</div>
 <div id="thesisResults">${thesisComparison(rows)}</div></div>`
}
function thesisComparison(rows){
 if(!rows.length)return `<div class="compareDegrees">${['msc','phd'].map(level=>{
  const list=topicRecords.filter(r=>r.degree===level);
  const periods=[...new Set(list.map(r=>Number(r.meta.period)))].sort((a,b)=>a-b);
  const methods=[...new Set(list.map(r=>t(...choices.mode[r.meta.mode])))].sort((a,b)=>a.localeCompare(b,lang));
  const duration=periods.join(t(' or ',' veya '))+t(' months',' ay');
  return `<section><h2>${degreeTag(level)} <small>${list.length} ${t('topics','konu')}</small></h2>
  <p><b>${duration}</b> · ${t('Estimated research time','Tahmini araştırma süresi')}</p>
  <p>${methods.join(' · ')}</p>
  <a class="textlink" href="${base+lang}/students/${level}/">${level==='msc'?t('All master’s topics','Tüm yüksek lisans konuları'):t('All doctoral topics','Tüm doktora konuları')}${ico('arrow',16)}</a></section>`
 }).join('')}</div>`;
 const value=(r,k)=>esc(t(...choices[k][r.meta[k]]));
 const contact=r=>r.m.phdSupervisors?.[0]||r.m.id;
 const maxPeriod=Math.max(...Object.keys(choices.period).map(Number));
 const details=[
  [t('Researcher','Araştırmacı'),r=>personLink(r.m)+(r.m.phdSupervisors?`<small>${t('PhD student · Joint supervisors','Doktora öğrencisi · Ortak danışmanlar')}<br>${lineUp(r.m.phdSupervisors)}</small>`:'')],
  [t('Estimated research time','Tahmini araştırma süresi'),r=>`<b>${value(r,'period')}</b><meter aria-hidden="true" min="0" max="${maxPeriod}" value="${r.meta.period}"></meter>`],
  [t(...filterNames.area),r=>value(r,'area')],
  [t('Research question','Araştırma sorusu'),r=>esc(t(...r.row[3]))],
  [t('Method','Yöntem'),r=>`<b>${value(r,'mode')}</b><br>${esc(t(...r.row[4]))}`],
  ...['programming','math','software','resources'].map(k=>[t(...filterNames[k]),r=>value(r,k)]),
  [t('Expected output','Beklenen çıktı'),r=>esc(t(...r.row[5]))],
  [t(...filterNames.publication),r=>value(r,'publication')],
  [t('Source study','Dayanak çalışma'),r=>{const p=study(r.row[1]);return ex(url(p),esc(p.title),'study')}],
  [t('Availability','Güncel durum'),r=>intake(member(contact(r)),r.degree)],
  [t('Next steps','Sonraki adımlar'),r=>`<div class="compareNext">${downloadLink('files/topics/'+thesisKey(r)+'.pdf',t('Proposal','Araştırma önerisi')+' · PDF')}
  ${browse('apply/'+r.degree+'?person='+contact(r)+'&topic='+r.m.id,t('Prepare an enquiry','Araştırma talebi hazırla'))}</div>`]
 ];
 return `<div class="thesisMatrix">
 <table><caption>${rows.length===1?t('Select another topic to compare','Karşılaştırmak için bir konu daha seçin'):t('Research plans at a glance','Araştırma planlarına genel bakış')}</caption>
 <thead><tr><th scope="col">${t('Proposal','Öneri')}</th>${rows.map((r,i)=>`<th scope="col"><span class="compareMark">${i+1} · ${degreeTag(r.degree)}</span><a class="study" href="${base+topicSlug(r.degree,r.m.id)}">${esc(t(...r.row[2]))}</a></th>`).join('')}</tr></thead>
 <tbody>${details.map(([name,show])=>`<tr><th scope="row">${name}</th>${rows.map((r,i)=>`<td><span class="compareCell">${i+1} · ${degreeTag(r.degree)} · ${esc(bareName(r.m))}</span>${show(r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function bindCompare(){
 const picks=$$('#compareTopics select'),clear=$('#resetTopics'),share=$('#shareTopics');
 const change=()=>{
  const rows=[...new Set(picks.map(el=>thesisForKey(el.value)).filter(Boolean))];
  for(const el of picks){
   for(const option of el.options)option.disabled=option.value!==el.value&&rows.includes(thesisForKey(option.value))
  }
  clear.disabled=!rows.length;
  share.disabled=rows.length<2;
  $('#compareStatus').textContent=thesisCount(rows.length);
  $('#thesisResults').innerHTML=thesisComparison(rows);
  $('.compareBack').href=pageRoot()+'#'+compareReturn(rows);
  const route=compareRoute(rows);
  history.replaceState(null,'','#'+route);
  if(rows.length)query.set('topics',rows.map(thesisKey).join(','));else query.delete('topics')
 };
 for(const el of picks)el.onchange=change;
 clear.onclick=()=>{picks.forEach(el=>el.value='');change();picks[0].focus()};
 share.onclick=()=>copy(groupSite+lang+'/#'+compareRoute(selectedTheses(),true))
}

function faqPage(){
 const official=outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'));
 const entries=[
  [t('How do I choose a topic?','Tez konusunu nasıl seçebilirim?'),
   t('Start with a question you can explain. Read its source study and compare the methods, software and equipment with your experience and the resources you can access.','Açıklayabildiğiniz bir araştırma sorusuyla başlayın. Dayanak çalışmayı okuyun. Yöntem, yazılım ve donanım gereksinimlerini deneyiminizle ve erişebildiğiniz kaynaklarla karşılaştırın.'),topicLinks(['students','compare'])],
  [t('What should my first email include?','İlk e-postamda hangi bilgilere yer vermeliyim?'),
   t('Mention your academic background, the proposed degree and one relevant study. Explain the question, how you would test it and what you would contribute. Check the recipient before sending.','Eğitiminizi, hedeflediğiniz dereceyi ve konuyla ilgili bir yayını belirtin. Sorunuzu, nasıl sınayacağınızı ve katkınızı açıklayın. Göndermeden önce alıcıyı kontrol edin.'),topicLinks(['finder','apply'])],
  [t('Does a topic on this site mean there is a vacancy?','Sitedeki her konu için öğrenci kabul ediliyor mu?'),
   t('Topics are suggestions for discussion. Ask the researcher about supervision. Check the current intake, quotas and application period in the Graduate School announcement.','Konular görüşme amaçlı önerilerdir. Danışmanlık olanağını araştırmacıya sorun. Güncel öğrenci alımını, kontenjanları ve başvuru dönemini enstitü ilanından kontrol edin.'),official],
  [t('Where do I check language and document requirements?','Dil koşullarını ve gerekli belgeleri nereden öğrenebilirim?'),
   t('Find the announcement for the programme and term. Ask the Graduate School which language certificates, degree records and translations apply to your qualifications before preparing documents.','İlgilendiğiniz program ve dönem için yayımlanan ilanı bulun. Belgeleri hazırlamadan önce dil belgesi, diploma ve çeviri koşullarını kendi eğitim durumunuzu belirterek enstitüye sorun.'),official],
  [t('How can I discuss funding?','Burs konusunda nasıl bilgi alabilirim?'),
   t('Check the programme provider’s current call. Ask whether your proposed dates and project fit its rules. Supervision and financial support require separate confirmation.','Destek sağlayan kurumun güncel çağrısını inceleyin. Tarihlerinizin ve projenizin koşullara uyup uymadığını sorun. Danışmanlık ve mali destek için ayrı ayrı teyit alın.'),topicLinks(['funding','international'])],
  [t('Can I propose a short visit?','Kısa süreli bir ziyaret önerebilir miyim?'),
   t('Send a prospective host a goal, possible dates and the resources you need. Confirm arrangements with both institutions before you book travel.','Olası ev sahibine hedefinizi, uygun tarihleri ve gereksinimlerinizi iletin. Seyahat rezervasyonu yapmadan önce her iki kurumdan da teyit alın.'),topicLinks(['visits','contact'])]
 ];
 return `<div class="wrap inner studentFAQ">
 ${intro(t('Planning graduate research at Harran University from abroad? Use these questions to prepare for a first conversation and locate the official application notice.','Yurt dışından Harran Üniversitesinde lisansüstü araştırma yapmayı planlıyorsanız bu sorularla ilk görüşmeye hazırlanabilir ve resmî başvuru ilanına ulaşabilirsiniz.'))}
 <div class="faqLayout"><section>${entries.map(([title,answer,links],i)=>`<details id="applicant-${i+1}"${i===0?' open':''}><summary>${title}</summary><p>${answer}</p><div class="tools">${links}</div></details>`).join('')}</section>
 <aside><h2>${t('Formal applications','Resmî başvuru')}</h2><p>${t('Follow the Graduate School instructions for your programme. An email to a researcher does not submit an application.','Programınız için enstitü yönergelerini izleyin. Araştırmacıya gönderilen e-posta resmî başvuru yerine geçmez.')}</p>
 ${official}<div class="tools">${browse('news/calendar',t('Academic calendar','Akademik takvim'))}</div></aside></div></div>`
}
