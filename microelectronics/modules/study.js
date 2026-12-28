'use strict';
function graduatePage(){
 const dedicated=!location.hash&&document.body.dataset.subject&&topicInfo(part,document.body.dataset.subject);
 if(dedicated)return proposalPage(dedicated);
 const level=['msc','phd','ug'].includes(part)?part:'';
 const selected=member(param('person'));
 const term=param('term').trim().slice(0,110),filters=planKeys.filter(k=>Object.hasOwn(studyChoices[k],param(k)));
 const any=term||filters.length||selected;
 const params=new URLSearchParams();
 if(selected)params.set('person',selected.id);
 if(term)params.set('term',term);
 for(const k of filters)params.set(k,param(k));
 const picked=selectedTheses();
 if(picked.length)params.set('topics',picked.map(thesisKey).join(','));
 const records=studentRecords.filter(r=>(!level||level===r.degree)&&(!selected||r.m===selected)&&(!term||termMatch(r.corpus,term))&&filters.every(k=>r.meta[k]===param(k)));
 const navItems={'':['All','Tümü'],ug:['Undergraduate','Lisans'],msc:['Master’s','Yüksek lisans'],phd:['Doctoral','Doktora']};
 const tabsHtml=Object.entries(navItems).map(([k,v])=>nav(degreeRoute(k,params),t(...v),'',k===level)).join('');
 const select=(name,values,label)=>`<label for="filter-${name}">${label}<select name="${name}" id="filter-${name}"><option value="">${t('Any','Tümü')}</option>${Object.entries(values).map(([key,w])=>`<option value="${key}"${param(name)===key?' selected':''}>${t(...w)}</option>`).join('')}</select></label>`;
 const form=`<form id="topicFilters" class="topicFilters">
 <div class="filterStart">
 <label>${t('Search topics','Konularda ara')}<input type="search" name="term" maxlength="110" value="${esc(term)}" placeholder="${t('Try bending or battery sizing','Örn. bükülme, batarya')}"></label>
 <label for="thesis-owner">${t('Researcher','Araştırmacı')}<select id="thesis-owner" name="person"><option value="">${t('All researchers','Tüm araştırmacılar')}</option>${people.slice().sort(byFamilyName).map(m=>`<option value="${m.id}"${m===selected?' selected':''}>${display(m)}</option>`).join('')}</select></label>
 ${select('area',studyChoices.area,t(...filterNames.area))}
 <button type="submit" class="btn primary">${ico('search',18)}${t('Find topics','Konu bul')}</button></div>
 <details id="moreFilters"${filters.some(k=>k!=='area')?' open':''}><summary>${t('Methods, skills, resources and research time','Yöntem, beceri, kaynak ve araştırma süresi')}${filters.length?' · '+filters.length:''}</summary>
 <div class="filterGrid">${planKeys.slice(1).map(k=>select(k,studyChoices[k],t(...studyFilterNames[k]))).join('')}<button class="btn primary" type="submit">${t('Apply filters','Filtreleri uygula')}</button></div></details>
 <div class="filterStatus"><strong role="status">${records.length} ${t('topics','konu')}</strong>${any?browse(degreeRoute(level,thesisParams(picked)),t('Clear filters','Filtreleri temizle')):''}${browse('funding',t('Positions & funding','İlanlar ve burslar'))}${browse('faq',t('International students','Uluslararası öğrenciler'))}</div></form>
 <div class="thesisTray"><span role="status" id="thesisCount">${thesisCount(picked.length)}</span>
 <button type="button" id="clearTheses" class="textlink"${picked.length?'':' hidden'}>${t('Clear selection','Seçimi temizle')}</button>
 ${nav(compareRoute(picked),t('Compare topics','Konuları karşılaştır')+ico('arrow',17),'btn primary')}</div>`;
 const groups=['ug','msc','phd'].filter(key=>records.some(r=>r.degree===key)).map(key=>{
  const list=records.filter(r=>r.degree===key).sort((a,b)=>byFamilyName(a.m,b.m));
  return `${subhead(t(...navItems[key])+' · '+list.length)}<div class="thesisList">${list.map(r=>r.degree==='ug'?undergraduateCard(r,picked):thesisCard(r.row,key)).join('')}</div>`
 }).join('');
 return `<div class="wrap inner topicsPage">
 ${intro(t('Compare projects and thesis ideas based on published work. Ask the researcher about supervision and confirm any admission requirements separately.','Yayınlardan yola çıkan proje ve tez önerilerini karşılaştırın. Danışmanlık olanağını ilgili araştırmacıyla görüşün. Başvuru koşullarını ayrıca doğrulayın.'))}
 <div class="tools">${browse('planner',t('Build a 12-week plan','12 haftalık plan oluştur'))}</div>
 <div class="tabs">${tabsHtml}</div>
 ${form+(groups||`<p class="empty">${t('No matching topic. Try a different area or clear a filter.','Eşleşen konu yok. Farklı bir alan deneyin veya bir filtreyi kaldırın.')}</p>`)}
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
 const inputs=$$('[data-thesis-pick],[data-project-pick]'),clear=$('#clearTheses'),chosen=selectedTheses().map(thesisKey);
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
  const level=['ug','msc','phd'].includes(part)?part:'';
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
  const link=degreeRoute(['ug','msc','phd'].includes(part)?part:'',params);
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
 ${dedicated?browse('compare?topics='+thesisKey(item),t('Compare this topic','Bu konuyu karşılaştır')):`<label class="thesisPick"><input type="checkbox" data-thesis-pick value="${thesisKey(item)}"${picked.includes(item)?' checked':picked.length===3?' disabled':''}>${t('Compare','Karşılaştır')}<span class="forAT"> · ${studentDegree(level)} · ${esc(t(...title))}</span></label>`}</div>
 ${dedicated?'':`<h3>${t(...title)}</h3>`}
 <p class="byline">${personLink(m)}${m.phdSupervisors?` · ${t('PhD student','Doktora öğrencisi')}<br>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}`:''}</p>
 ${dedicated?`<h2>${t('Research question','Araştırma sorusu')}</h2>`:''}<p>${t(...question)}</p>
 <dl><dt>${t('Method','Yöntem')}</dt><dd>${t(...method)}</dd><dt>${t('Expected output','Beklenen çıktı')}</dt><dd>${t(...output)}</dd></dl>
 <div class="planMeta">${t(...choices.mode[topicInfo(level,id).meta.mode])} · ${t(...choices.period[topicInfo(level,id).meta.period])} ${t('(estimate)','(tahmini)')}</div>
 ${intake(member(contact),level)}${studyPlan(level,id)}
 <details class="cross"><summary>${t('Related publication or thesis','Dayanak yayın veya tez')} · ${p.date.slice(0,4)}</summary><p>${esc(p.title)}</p>${authorLine(p)}<div>${outlet(url(p),p.doi?'DOI':t('Thesis record','Tez kaydı'))}</div>${otherStudy?outlet(url(otherStudy),t('Related reading','İlgili çalışma')):''}<div class="tools">${compose(id+'@harran.edu.tr',t(...title),t('Email the researcher','Araştırmacıya e-posta yaz'))}</div></details>
 ${dedicated?'':topicDownloads(level,m)}
 <div class="tools">${plannerLink(item)}${browse('apply/'+level+'?person='+contact+'&topic='+id,t('Prepare an enquiry','Araştırma talebi hazırla'))}<button class="textlink" data-topic="${level}?person=${id}">${ico('link',16)}${t('Copy topic link','Konu bağlantısını kopyala')}</button></div></article>`
}

function studyPlan(d,id){
 const {meta}=thesisForKey(d+'-'+id);
 return `<details class="planDetails"><summary>${t('Skills, resources and time','Beceriler, kaynaklar ve süre')}</summary><dl>${planKeys.map(k=>`<dt>${t(...studyFilterNames[k])}</dt><dd>${t(...studyChoices[k][meta[k]])}</dd>`).join('')}</dl>
 <p class="fine">${d==='ug'?t('A suggested schedule. Check access to equipment and data in advance.','Örnek çalışma takvimidir. Donanım ve veri erişimini önceden doğrulayın.'):t('Indicative research time only. Confirm software, equipment and data access before starting. Publication depends on the results.','Süre yalnızca araştırma aşaması için tahmin edilmiştir. Başlamadan önce yazılım, donanım ve veri erişimini doğrulayın. Yayın olanağı sonuçlara bağlıdır.')}</p></details>`
}

function projectEnquiry(r){
 return compose(r.m.id+'@harran.edu.tr',t('Project idea','Proje fikri')+' — '+t(...r.row[2]),t('Write to ','Yaz · ')+bareName(r.m))
}
function undergraduateCard(r,picked){
 const {m,row,station}=r;
 const [id,ref,title,task,method,output]=row;
 return `<article class="thesisIdea" id="idea-ug-${id}">
 <div class="thesisTop"><div class="kicker">${t('Undergraduate project','Lisans projesi')}</div>
 <label class="thesisPick"><input type="checkbox" data-project-pick value="${thesisKey(r)}"${picked.includes(r)?' checked':picked.length===3?' disabled':''}>${t('Compare','Karşılaştır')}<span class="forAT"> · ${esc(t(...title))}</span></label></div>
 <h3>${t(...title)}</h3>
 <p class="byline">${personLink(m)}${m.phdSupervisors?` · ${t('PhD student','Doktora öğrencisi')}<br>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}`:''}</p>
 <p>${t(...task)}</p>
 <dl><dt>${t('Background','Ön bilgi')}</dt><dd>${t(...r.background)}</dd>
 <dt>${t('Method','Yöntem')}</dt><dd>${t(...method)}</dd>
 <dt>${t('Suggested output','Önerilen çıktı')}</dt><dd>${t(...output)}</dd></dl>
 ${studyPlan('ug',id)}
 <div class="tools">${browse('lab/'+station.id,t('Try the experiment','Uygulamayı dene'))}${outlet(url(study(ref)),t('Reading','Kaynak'))}
 ${moreLab(m)}${plannerLink(r)}${projectEnquiry(r)}
 ${id==='kircay'?'':compose(lead,t('Project idea','Proje fikri')+' — '+t(...title),t('Write to the PI','Yürütücüye yaz'))}</div></article>`
}

function join(){
 const call=byID(news,'graduate-2027-spring'),period=calendar.find(e=>e[0]==='apply');
 const open=call&&period&&today()>=period[1]&&today()<=period[2];
 return `<div class="wrap inner"><div class="tools">${topicLinks(['planner','compare','faq','funding','apply','finder','stories'])}${guide('students')}${guide('mentors')}${guide('industry')}${guide('partners')}${guide('ideas')}${brochure()}</div>${subhead(t('Graduate research','Lisansüstü araştırma'),'cap')}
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
const thesisForKey=key=>studentRecords.find(r=>thesisKey(r)===key);
function selectedTheses(){
 return [...new Set(param('topics').slice(0,350).split(','))].map(thesisForKey).filter(Boolean).slice(0,3)
}
function thesisParams(rows,withFilters=false){
 const params=new URLSearchParams();
 if(rows.length)params.set('topics',rows.map(thesisKey).join(','));
 if(withFilters){
  if(member(param('person')))params.set('person',param('person'));
  if(param('term'))params.set('term',param('term').slice(0,110));
  for(const k of planKeys)if(Object.hasOwn(studyChoices[k],param(k)))params.set(k,param(k))
 }
 return params
}
function compareRoute(rows,share=false){
 const params=thesisParams(rows,!share);
 const degree=page==='students'?part:param('level');
 if(!share&&['ug','msc','phd'].includes(degree))params.set('level',degree);
 return 'compare'+(params.size?'?'+params:'')
}
function thesisCount(n){
 return n===0?t('Select two or three topics','İki veya üç konu seçin'):
 n===3&&page==='students'?t('3 of 3 selected. Remove one to change it.','3 / 3 konu seçildi. Değiştirmek için birini kaldırın.'):
 t(n+' of 3 selected',n+' / 3 konu seçildi')
}
function compareReturn(rows){
 return degreeRoute(['ug','msc','phd'].includes(param('level'))?param('level'):'',thesisParams(rows,true))
}
function comparePage(){
 const rows=selectedTheses();
 const options=(index)=>['ug','msc','phd'].map(key=>{
  const list=studentRecords.filter(r=>r.degree===key).sort((a,b)=>t(...a.row[2]).localeCompare(t(...b.row[2]),lang));
  return `<optgroup label="${studentDegree(key)}">${list.map(r=>`<option value="${thesisKey(r)}"${r===rows[index]?' selected':rows.includes(r)?' disabled':''}>${studentDegree(key)} · ${esc(t(...r.row[2]))}</option>`).join('')}</optgroup>`
 }).join('');
 return `<div class="wrap inner comparePage">
 ${intro(t('Choose two or three proposals to compare their methods, skills and resources. The time estimates cover research only. Confirm supervision, access and admission separately.','Yöntemleri, gereken becerileri ve kaynakları karşılaştırmak için iki veya üç öneri seçin. Tahminler yalnızca araştırma süresini kapsar. Danışmanlık, kaynaklara erişim ve kabul koşullarını ayrıca doğrulayın.'))}
 <form id="compareTopics">
 <div class="compareSelectors">${[0,1,2].map(i=>`<label><span>${t('Topic','Konu')} ${i+1}${i===2?t(' (optional)',' (isteğe bağlı)'):''}</span>
 <select name="topic${i+1}"><option value="">${t('Select a topic','Konu seçin')}</option>${options(i)}</select></label>`).join('')}</div>
 <div class="compareActions"><span role="status" id="compareStatus">${thesisCount(rows.length)}</span>
 <button class="textlink" type="button" id="resetTopics"${rows.length?'':' disabled'}>${t('Clear selection','Seçimi temizle')}</button>
 <button class="btn primary" id="shareTopics" type="button"${rows.length<2?' disabled':''}>${ico('link',17)}${t('Copy comparison link','Karşılaştırma bağlantısını kopyala')}</button></div></form>
 <div class="tools">${nav(compareReturn(rows),t('Back to topic filters','Konu filtrelerine dön'),'textlink compareBack')}${browse('planner',t('Build a 12-week plan','12 haftalık plan oluştur'))}${browse('faq',t('International student FAQ','Uluslararası öğrencilerin soruları'))}</div>
 <div id="thesisResults">${thesisComparison(rows)}</div></div>`
}
function thesisComparison(rows){
 if(!rows.length)return `<div class="compareDegrees">${['ug','msc','phd'].map(level=>{
  const list=studentRecords.filter(r=>r.degree===level);
  const periods=[...new Set(list.map(r=>Number(r.meta.period)))].sort((a,b)=>a-b);
  const methods=[...new Set(list.map(r=>t(...choices.mode[r.meta.mode])))].sort((a,b)=>a.localeCompare(b,lang));
  const duration=periods.map(n=>t(...studyChoices.period[n])).join(t(' or ',' veya '));
  return `<section><h2>${studentDegree(level)} <small>${list.length} ${t('topics','konu')}</small></h2>
  <p><b>${duration}</b> · ${t('Estimated research time','Tahmini araştırma süresi')}</p>
  <p>${methods.join(' · ')}</p>
  <a class="textlink" href="${routeHref('students/'+level)}">${level==='ug'?t('All undergraduate projects','Tüm lisans projeleri'):level==='msc'?t('All master’s topics','Tüm yüksek lisans konuları'):t('All doctoral topics','Tüm doktora konuları')}${ico('arrow',16)}</a></section>`
 }).join('')}</div>`;
 const value=(r,k)=>esc(t(...studyChoices[k][r.meta[k]]));
 const contact=r=>r.m.phdSupervisors?.[0]||r.m.id;
 const maxPeriod=Math.max(...Object.keys(studyChoices.period).map(Number));
 const details=[
  [t('Researcher','Araştırmacı'),r=>personLink(r.m)+(r.m.phdSupervisors?`<small>${t('PhD student · Joint supervisors','Doktora öğrencisi · Ortak danışmanlar')}<br>${lineUp(r.m.phdSupervisors)}</small>`:'')],
  [t('Estimated research time','Tahmini araştırma süresi'),r=>`<b>${value(r,'period')}</b><meter aria-hidden="true" min="0" max="${maxPeriod}" value="${r.meta.period}"></meter>`],
  [t(...filterNames.area),r=>value(r,'area')],
  [t('Task or question','Görev veya araştırma sorusu'),r=>esc(t(...r.row[3]))],
  [t('Method','Yöntem'),r=>`<b>${value(r,'mode')}</b><br>${esc(t(...r.row[4]))}`],
  ...['programming','math','software','resources'].map(k=>[t(...studyFilterNames[k]),r=>value(r,k)]),
  [t('Expected output','Beklenen çıktı'),r=>esc(t(...r.row[5]))],
  [t(...studyFilterNames.publication),r=>value(r,'publication')],
  [t('Source study','Dayanak çalışma'),r=>{const p=study(r.row[1]);return ex(url(p),esc(p.title),'study')}],
  [t('Availability','Güncel durum'),r=>r.degree==='ug'?t('Discuss the scope with the researcher.','Kapsamı araştırmacıyla görüşün.'):intake(member(contact(r)),r.degree)],
  [t('Next steps','Sonraki adımlar'),r=>`<div class="compareNext">${plannerLink(r)}${r.degree==='ug'?browse('lab/'+r.station.id,t('Experiment','Uygulama')):downloadLink('files/topics/'+thesisKey(r)+'.pdf',t('Proposal','Araştırma önerisi')+' · PDF')}
  ${r.degree==='ug'?projectEnquiry(r):browse('apply/'+r.degree+'?person='+contact(r)+'&topic='+r.m.id,t('Prepare an enquiry','Araştırma talebi hazırla'))}</div>`]
 ];
 return `<div class="thesisMatrix">
 <table><caption>${rows.length===1?t('Select another topic to compare','Karşılaştırmak için bir konu daha seçin'):t('Research plans at a glance','Araştırma planlarına genel bakış')}</caption>
 <thead><tr><th scope="col">${t('Proposal','Öneri')}</th>${rows.map((r,i)=>`<th scope="col"><span class="compareMark">${i+1} · ${studentDegree(r.degree)}</span><a class="study" href="${studentHref(r)}">${esc(t(...r.row[2]))}</a></th>`).join('')}</tr></thead>
 <tbody>${details.map(([name,show])=>`<tr><th scope="row">${name}</th>${rows.map((r,i)=>`<td><span class="compareCell">${i+1} · ${studentDegree(r.degree)} · ${esc(bareName(r.m))}</span>${show(r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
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

// The projects share the filters and compare view with the graduate catalogue.
// Keep degree-specific PDFs, admissions information and routes separate.
const studyFilterNames={...filterNames,publication:['Possible output','Olası çıktı']};
const studyChoices={
 ...choices,
 programming:{...choices.programming,none:['No coding required','Programlama gerekmez']},
 period:{...choices.period,3:['12 weeks','12 hafta']},
 software:{...choices.software,sheet:['Browser and spreadsheet','Tarayıcı ve hesap tablosu']},
 resources:{...choices.resources,demo:['Interactive exercise','Etkileşimli uygulama'],meter:['Sensor node and power meter','Algılayıcı düğüm ve güçölçer']},
 publication:{...choices.publication,report:['Project report','Proje raporu']}
};
const projectMethods={
 power:[['Use an hourly power balance and state the initial battery charge.','Başlangıçtaki batarya doluluğunu belirtin ve saatlik güç dengesini hesaplayın.'],'model','energy','profiles'],
 fractional:[['Fix the scale frequency and compare the gain for three orders at the same frequencies.','Ölçek frekansını sabitleyin. Üç farklı mertebe için aynı frekanslardaki kazançları karşılaştırın.'],'model','signals','demo',
  ['Frequency response and decibels','Frekans yanıtı ve desibel'],['A gain plot for three filter orders','Üç süzgeç mertebesi için kazanç grafiği']],
 biomedical:[['Keep the signal and interference frequencies fixed. Record both gains as the cut-off changes.','İşaret ve girişim frekanslarını sabit tutun. Kesim frekansını değiştirip iki kazancı da kaydedin.'],'model','signals','demo',
  ['Low-pass filters','Alçak geçiren süzgeçler'],['A cut-off recommendation with a gain table','Kazanç tablosu ve kesim frekansı önerisi']],
 audio:[['Calculate a reference curve in Python. Use test tones to check the gains of the digital filter.','Python ile bir referans eğrisi hesaplayın. Sayısal süzgecin kazancını sınama işaretleriyle kontrol edin.'],'code','signals','models'],
 cells:[['Inspect the six examples before revealing the labels. Count false alarms and missed defects separately.','Etiketlere bakmadan altı örneği inceleyin. Yanlış alarmları ve gözden kaçan kusurları ayrı ayrı sayın.'],'code','images','dataset',
  ['Image contrast and simple counts','Görüntü karşıtlığı ve temel sayma işlemleri'],['A table of six decisions with notes on sample size','Altı kararı içeren tablo ve örneklem büyüklüğüne dair bir değerlendirme']],
 antenna:[['Vary electrical length independently of the drawing. Record the model resonance at three settings.','Çizimden bağımsız olarak elektriksel uzunluğu değiştirin. Üç ayar için modelin rezonans frekansını kaydedin.'],'model','em','demo',
  ['Resonance and percentage changes','Rezonans ve yüzde değişim'],['A shift plot with the limits of the electrical model','Frekans kayması grafiği ve elektriksel modelin sınırları']],
 sensor:[['Estimate usage in the simulator and check the energy per transmission with a meter if available.','Benzetimde tüketimi kestirin. Güçölçer varsa iletim başına harcanan enerjiyi ölçün.'],'hybrid','energy','meter'],
 pv:[['Repeat the voltage sweep at three shading levels. Compare the power at a fixed voltage with the highest power.','Üç gölgelenme düzeyi için gerilimi tarayın. Sabit bir gerilimdeki gücü en yüksek güçle karşılaştırın.'],'model','control','demo',
  ['Voltage, current and power','Gerilim, akım ve güç'],['Three power curves and a table of losses','Üç güç eğrisi ve kayıp tablosu']]
};
const studentRecords=[...topicRecords,...undergraduateTopics.map(({m,station,title,task,idea,corpus})=>{
 const [method,mode,math,resources,prereq,out]=projectMethods[station.id];
 const coding=station.id==='audio';
 const meta={area:plans[m.id][0][0],mode,math,resources,software:coding?'python':'sheet',programming:coding?'basic':'none',period:'3',publication:'report'};
 const row=[m.id,station.paper,title,task,method,idea?.[5]||out],background=idea?.[4]||prereq;
 return {row,m,station,background,degree:'ug',meta,corpus:[corpus,...background,...method,...row[5],...planKeys.flatMap(k=>studyChoices[k][meta[k]])].join(' ')}
})];
const studentDegree=d=>d==='ug'?t('Undergraduate','Lisans'):degreeTag(d);
const studentHref=r=>r.degree==='ug'?routeHref(undergraduateRoute(r.m)):base+topicSlug(r.degree,r.m.id);
const plannerLink=r=>browse('planner?topic='+thesisKey(r),t('12-week plan','12 haftalık plan'));

// Only public topic IDs and preset preferences appear in a shared plan.
const plannerSkills={
 any:['No preference','Tercihim yok'],
 start:['Getting started','Yeni başlıyorum'],
 python:['Python','Python'],
 circuit:['Circuit simulation','Devre benzetimi'],
 data:['Data analysis','Veri analizi'],
 field:['Measurements and hardware','Ölçüm ve donanım']
};
function plannerFit(r,skill){
 const {mode,software,programming,math}=r.meta;
 switch(skill){
  case 'any':return 0;
  case 'python':return software==='python'?2:software==='sheet'?0:1;
  case 'circuit':return ['spice','pythonspice'].includes(software)?2:['analog','fractional','rf'].includes(r.meta.area)?1:0;
  case 'data':return ['images','statistics'].includes(math)?2:mode==='code'?1:0;
  case 'field':return ['hybrid','field'].includes(mode)?2:software==='embedded'?1:0;
  default:return programming==='none'?2:programming==='basic'?1:0
 }
}
function plannerState(params){
 const requested=thesisForKey(params.get('topic'));
 const degree=['ug','msc','phd'].includes(params.get('level'))?params.get('level'):requested?.degree||'ug';
 const area=params.has('area')?(field(params.get('area'))?.id||''):requested?.meta.area||'';
 const skill=Object.hasOwn(plannerSkills,params.get('skill'))?params.get('skill'):'any';
 const n=Number(params.get('hours')),hours=Number.isInteger(n)&&n>=1&&n<=40?n:8;
 // Rotate ties rather than presenting a permanent default researcher.
 const pool=studentRecords.filter(r=>r.degree===degree&&(!area||r.meta.area===area));
 const matches=[2,1,0].flatMap(score=>{
  const tied=pool.filter(r=>plannerFit(r,skill)===score);
  if(!tied.length)return [];
  const offset=wrapIndex(groupWeek(),tied.length);
  return [...tied.slice(offset),...tied.slice(0,offset)]
 });
 const topic=matches.includes(requested)?requested:matches[0];
 return {degree,area,skill,hours,matches,topic}
}
function plannerParams(s){
 return new URLSearchParams({level:s.degree,area:s.area,skill:s.skill,hours:s.hours,topic:thesisKey(s.topic)})
}
function plannerWeeks({topic:r,hours,skill,degree}){
 const reference=study(r.row[1]);
 const entry={
  any:t('Try the linked exercise and note the settings you will use for comparison.','Bağlantıdaki uygulamayı deneyin ve karşılaştırmada kullanacağınız ayarları not edin.'),
  start:t('Try the linked exercise. Record one input and its output with units.','Bağlantıdaki uygulamayı deneyin. Bir girdiyi ve karşılık gelen çıktıyı birimleriyle kaydedin.'),
  python:t('Read an example in Python. Plot the raw values and check the units.','Bir örneği Python ile okuyun. Ham değerleri çizip birimleri kontrol edin.'),
  circuit:t('Draw the signal path. Identify a source of noise or loss and define a test.','İşaret yolunu çizin. Bir gürültü veya kayıp kaynağı belirleyip nasıl sınayacağınızı yazın.'),
  data:t('Prepare a small table. Flag missing values and record how each column was obtained.','Küçük bir tablo hazırlayın. Eksik değerleri işaretleyin ve her sütunun kaynağını yazın.'),
  field:t('Draw a measurement setup and list units, resolution and likely errors.','Bir ölçüm düzeneği çizin. Birimleri, çözünürlüğü ve olası hata kaynaklarını listeleyin.')
 };
 const pilot={
  power:t('Compare supply and demand over one day. Mark the hour with the largest deficit.','Bir gün için üretim ile talebi karşılaştırın. Açığın en yüksek olduğu saati işaretleyin.'),
  fractional:t('Change the order at fixed scale frequency and plot both gains.','Ölçek frekansını sabit tutarak mertebeyi değiştirin ve iki kazanç eğrisini çizin.'),
  biomedical:t('Plot signal loss and interference suppression for two cut-offs.','İki kesim frekansı için işaret kaybını ve girişim bastırma miktarını çizin.'),
  audio:t('Compare a target frequency response with a candidate filter.','Hedef frekans yanıtını bir aday süzgecin yanıtıyla karşılaştırın.'),
  cells:t('Inspect a small set of cell images. Reserve a different panel for testing if available.','Birkaç hücre görüntüsünü inceleyin. Varsa farklı bir paneli sınama için ayırın.'),
  antenna:t('Change one model parameter and tabulate the shifts in resonance.','Bir model parametresini değiştirin ve rezonans frekansındaki kaymaları tabloya aktarın.'),
  sensor:t('Use the published discharge curve to estimate how long the sensor can operate.','Yayımlanmış deşarj eğrisinden sensörün çalışma süresini kestirin.'),
  pv:t('Trace a power curve with and without shade. Mark the highest point of each.','Gölgeli ve gölgesiz durumlar için güç eğrilerini çizin. Her iki eğrinin en yüksek noktasını işaretleyin.')
 };
 return [
  t('Write the project goal in one sentence. Define a measurable success criterion.','Proje amacını tek cümlede yazın. Ölçülebilir bir başarı ölçütü seçin.'),
  t('Read the linked '+(reference.degree?'thesis':'paper')+' and note one assumption and one limitation.','Bağlantıdaki '+(reference.degree?'tezi':'makaleyi')+' okuyun. Bir varsayım ve bir sınırlama belirleyin.'),
  entry[skill],
  t('Check access to the listed resources. Prepare one reference case with documented settings.','Gerekli kaynaklara erişimi doğrulayın. Ayarlarını kaydettiğiniz bir referans durum oluşturun.'),
  pilot[labFor(r.m).id],
  t('Compare your first result with the reference. Investigate the largest discrepancy.','İlk sonucu referansla karşılaştırın. En büyük farkın nedenini araştırın.'),
  hours<=4?t('Repeat one case and document any differences.','Bir durumu tekrarlayın ve ortaya çıkan farkları kaydedin.'):
  hours<=10?t('Test two additional settings and compare the result with the reference.','İki yeni ayarı sınayın ve sonuçları referansla karşılaştırın.'):
  t('Sweep one input, then repeat at a second operating point.','Bir girdiyi adım adım değiştirin. Taramayı ikinci bir çalışma noktasında yineleyin.'),
  degree==='phd'?t('Find a counterexample to your working hypothesis and design a test.','Varsayımınızı çürütebilecek bir örnek bulun ve bir sınama tasarlayın.'):
  degree==='msc'?t('Check whether a new case changes your conclusion. Keep it separate from tuning.','Ayar seçiminde kullanmadığınız bir örneğin sonucunuzu değiştirip değiştirmediğine bakın.'):
  t('Check units and axis labels. Explain your most unexpected observation.','Birimleri ve eksen adlarını kontrol edin. En şaşırtıcı gözleminizi açıklayın.'),
  t('Estimate one source of error and state where the result applies.','Bir hata kaynağının etkisini kestirin. Sonucun hangi koşullarda geçerli olduğunu belirtin.'),
  t('Prepare a draft of the expected output. Label measured and simulated results separately.','Hedeflenen çıktının taslağını hazırlayın. Ölçüm ve benzetim sonuçlarını ayrı ayrı etiketleyin.'),
  t('Recreate the main figure from your notes. Record any missing steps.','Ana grafiği notlarınızdan yeniden üretin. Eksik adımları kaydedin.'),
  t('Summarise the evidence, limitations and next test on one page for the researcher.','Bulguları, sınırlamaları ve bir sonraki deneyi araştırmacıyla görüşmek üzere tek sayfada özetleyin.')
 ]
}
function plannerOptions({matches,topic}){
 return matches.map(r=>`<option value="${thesisKey(r)}"${r===topic?' selected':''}>${esc(t(...r.row[2]))}</option>`).join('')
}
function roadmapPage(){
 const s=plannerState(query);
 const select=(id,label,current,items)=>`<label>${label}<select name="${id}">${Object.entries(items).map(([k,v])=>`<option value="${k}"${k===current?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
 const translated=dict=>Object.fromEntries(Object.entries(dict).map(([k,v])=>[k,t(...v)]));
 return `<div class="wrap inner planner">
 ${intro(t('Choose a level, an interest and a skill to practise. The plan suggests a first study and adjusts the workload to your weekly hours.','Düzeyinizi, ilgi alanınızı ve kullanmak istediğiniz beceriyi seçin. Plan bir başlangıç çalışması önerir ve iş yükünü haftalık sürenize göre ayarlar.'))}
 <div class="plannerGrid">
 <form id="planForm">
 <h2>${t('Your preferences','Tercihleriniz')}</h2>
 ${select('level',t('Level','Düzey'),s.degree,Object.fromEntries(['ug','msc','phd'].map(k=>[k,studentDegree(k)])))}
 ${select('area',t('Interest','İlgi alanı'),s.area,{'':t('All areas','Tüm alanlar'),...translated(choices.area)})}
 ${select('skill',t('Skill','Beceri'),s.skill,translated(plannerSkills))}
 <label>${t('Hours per week (1–40)','Haftalık süre (1–40 saat)')}<input type="number" min="1" max="40" step="1" required name="hours" value="${s.hours}"></label>
 <label>${t('Suggested topics','Önerilen konular')}<select name="topic">${plannerOptions(s)}</select></label>
 <p class="fine" role="status" id="planStatus">${plannerStatus(s)}</p>
 <button type="submit" class="btn primary">${t('View my schedule','Takvimimi göster')}${ico('arrow',18)}</button>
 </form>
 <div id="planResult">${plannerResult(s)}</div></div></div>`
}
function plannerStatus(s){
 return s.matches.length===1?t('One topic matches this level and area.','Bu düzey ve alan için bir konu bulundu.'):
 s.skill==='any'?t(s.matches.length+' topics. The order rotates weekly.',s.matches.length+' konu bulundu. Sıralama her hafta değişir.'):
 t(s.matches.length+' topics. Skill matches appear first.',s.matches.length+' konu bulundu. Seçtiğiniz beceriye uygun konular önce gösterilir.')
}
function plannerResult(s){
 const {topic:r,hours,skill}=s;
 const {m,row,degree,meta}=r,p=study(row[1]),station=labFor(m);
 const prereq=[...new Set([r.background?t(...r.background):t(...studyChoices.math[meta.math]),t(...studyChoices.programming[meta.programming]),t(...studyChoices.software[meta.software])])].join(' · ');
 const firstContact=m.phdSupervisors?.[0]||m.id;
 const weeks=plannerWeeks(s);
 const facts=[
  [t('Background','Ön bilgi'),prereq],
  [t('Resources','Kaynaklar'),t(...studyChoices.resources[meta.resources])],
  [t('Method','Yöntem'),t(...row[4])],
  [t('Project goal','Proje hedefi'),t(...row[5])]
 ];
 const reading=Math.ceil(hours*0.25),practice=Math.max(hours-reading,0);
 const allocation=hours===1?t('Alternate reading and practice within the hour.','Bir saat içinde okuma ve uygulamaya dönüşümlü zaman ayırın.'):
 t(reading+' h for reading and notes, '+practice+' h for practice each week.', 'Haftada '+reading+' saat okuma ve not tutma, '+practice+' saat uygulama.');
 return `<section aria-labelledby="planTitle">
 <div class="planHeadline"><div class="kicker">${studentDegree(degree)} · ${skill==='any'?t(...field(meta.area).name):t(...plannerSkills[skill])}</div>
 <h2 id="planTitle" tabindex="-1">${esc(t(...row[2]))}</h2><p>${t(...row[3])}</p>
 <dl>${facts.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
 <p class="fine">${t('Suggested first phase only. Confirm the scope, access and supervision with the researcher.','Bu plan başlangıç aşaması için bir öneridir. Kapsamı, kaynaklara erişimi ve danışmanlık durumunu araştırmacıyla görüşün.')}</p></div>
 <div class="planSources">
 <h3>${t('Reading and contacts','Okuma ve iletişim')}</h3>
 ${outlet(url(p),esc(p.title))}
 <p>${personLink(m)}${m.phdSupervisors?` · ${t('PhD student','Doktora öğrencisi')}<br>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}`:''}</p>
 <div class="tools">${degree==='ug'?projectEnquiry(r):browse('apply/'+degree+'?person='+firstContact+'&topic='+m.id,t('Prepare an enquiry','Araştırma talebi hazırla'))}
 ${browse('lab/'+station.id,t('Try the exercise','Uygulamayı dene'))}
 ${browse('compare?topics='+thesisKey(r),t('Compare topics','Konuları karşılaştır'))}</div></div>
 <div id="planWeeks" tabindex="-1">
 <h3>${t('12 weeks · '+hours*12+' hours','12 hafta · '+hours*12+' saat')}</h3><p>${allocation}</p>
 <div class="tools"><button type="button" class="textlink" id="savePlan">${ico('export',17)}${t('Download schedule','Takvimi indir')} · TXT</button>
 <button type="button" class="textlink" id="copyPlan">${ico('link',17)}${t('Copy plan link','Plan bağlantısını kopyala')}</button></div>
 <ol>${weeks.map((task,i)=>`<li><strong>${t('Week '+(i+1),(i+1)+'. hafta')}</strong><span>${esc(task)}</span></li>`).join('')}</ol></div>
 </section>`
}
function planText(state){
 const {topic:r,hours}=state;
 return [group(),studentDegree(r.degree)+' · '+(state.skill==='any'?t(...field(r.meta.area).name):t(...plannerSkills[state.skill])),t(...r.row[2]),t(...r.row[3]),
  t(...r.row[4]),t(...r.row[5]),t(...studyChoices.software[r.meta.software]),t(...studyChoices.resources[r.meta.resources]),
  display(r.m),url(study(r.row[1])),planUrl(state),'',
  t('12 weeks · '+hours+' hours per week','12 hafta · haftada '+hours+' saat'),...plannerWeeks(state).map((task,i)=>(i+1)+'. '+task)].join('\n')
}
const planUrl=state=>groupSite+lang+'/#planner?'+plannerParams(state);
function bindRoadmap(){
 const form=$('#planForm'),topics=form.elements.topic;
 let state=plannerState(query);
 function update(e){
  const params=new URLSearchParams(new FormData(form));
  if(['level','area','skill'].includes(e.target.name))params.delete('topic');
  if(!form.elements.hours.validity.valid)params.set('hours',state.hours);
  state=plannerState(params);
  if(e.target!==topics)topics.innerHTML=plannerOptions(state);
  query=plannerParams(state);
  history.replaceState(null,'','#planner?'+query);
  $('#planStatus').textContent=plannerStatus(state);
  $('#planResult').innerHTML=plannerResult(state)
 }
 // A blur-driven rerender would remove the download button between pointerdown and click.
 form.elements.hours.oninput=e=>{if(e.target.validity.valid)update(e)};
 form.onchange=e=>{if(e.target!==form.elements.hours)update(e)};
 form.onsubmit=e=>{e.preventDefault();update(e);$('#planWeeks').focus()};
 $('#planResult').onclick=e=>{
  if(e.target.closest('#copyPlan,#savePlan')&&!form.reportValidity())return;
  if(e.target.closest('#copyPlan'))copy(planUrl(state));
  if(e.target.closest('#savePlan')){
   downloadFile(planText(state),'Harran-'+thesisKey(state.topic)+'-'+lang+'.txt','text/plain')
  }
 }
}
