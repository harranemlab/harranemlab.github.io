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
 const records=topicRecords.filter(r=>(!level||level===r.degree)&&(!selected||r.m===selected)&&(!term||termMatch(r.corpus,term))&&filters.every(k=>r.meta[k]===param(k)));
 const navItems={'':['All','Tümü'],ug:['Undergraduate','Lisans'],msc:['Master’s','Yüksek lisans'],phd:['Doctoral','Doktora']};
 const tabsHtml=Object.entries(navItems).map(([k,v])=>nav(degreeRoute(k,k==='ug'?new URLSearchParams():params),t(...v),'',k===level)).join('');
 const select=(name,values,label)=>`<label for="filter-${name}">${label}<select name="${name}" id="filter-${name}"><option value="">${t('Any','Tümü')}</option>${Object.entries(values).map(([key,w])=>`<option value="${key}"${param(name)===key?' selected':''}>${t(...w)}</option>`).join('')}</select></label>`;
 const form=`<form id="topicFilters" class="topicFilters">
 <div class="filterStart">
 <label>${t('Search topics','Konularda ara')}<input type="search" name="term" maxlength="110" value="${esc(term)}" placeholder="${t('Try bending or battery sizing','Örn. bükülme, batarya')}"></label>
 <label for="thesis-owner">${t('Researcher','Araştırmacı')}<select id="thesis-owner" name="person"><option value="">${t('All researchers','Tüm araştırmacılar')}</option>${people.map(m=>`<option value="${m.id}"${m===selected?' selected':''}>${display(m)}</option>`).join('')}</select></label>
 ${select('area',choices.area,t(...filterNames.area))}
 <button type="submit" class="btn primary">${ico('search',18)}${t('Find topics','Konu bul')}</button></div>
 <details id="moreFilters"${filters.some(k=>k!=='area')?' open':''}><summary>${t('Methods, skills, resources and research time','Yöntem, beceri, kaynak ve araştırma süresi')}${filters.length?' · '+filters.length:''}</summary>
 <div class="filterGrid">${planKeys.slice(1).map(k=>select(k,choices[k],t(...filterNames[k]))).join('')}<button class="btn primary" type="submit">${t('Apply filters','Filtreleri uygula')}</button></div></details>
 <div class="filterStatus"><strong role="status">${records.length} ${t('graduate topics','lisansüstü konu')}</strong>${any?browse('students'+(level?'/'+level:''),t('Clear filters','Filtreleri temizle')):''}${browse('funding',t('Positions & funding','İlanlar ve burslar'))}</div></form>`;
 const groups=['msc','phd'].filter(key=>records.some(r=>r.degree===key)).map(key=>{
  const list=records.filter(r=>r.degree===key);
  return `${subhead(t(...navItems[key])+' · '+list.length)}<div class="thesisList">${list.map(r=>thesisCard(r.row,key)).join('')}</div>`
 }).join('');
 const ug=level==='ug'||(!level&&!any)?`${subhead(t('Undergraduate projects','Lisans projeleri'))}<div class="focuses ideas">${undergraduateIdeas()}</div>`:'';
 return `<div class="wrap inner topicsPage">
 ${intro(t('Explore proposals based on published work. Confirm supervision and admission with the researcher and Graduate School.','Yayınlardan yola çıkan konu önerilerini inceleyin. Danışmanlık ve kabul koşullarını ilgili araştırmacı ve enstitüyle görüşün.'))}
 <div class="tabs">${tabsHtml}</div>
 ${level==='ug'?'':form+(groups||`<p class="empty">${t('No matching topic. Try a different area or clear a filter.','Eşleşen konu yok. Farklı bir alan deneyin veya bir filtreyi kaldırın.')}</p>`)}${ug}
 <div class="tools">${topicLinks(['finder','mentors','join','apply','funding'])}${outlet(admissionPage,t('Graduate School','Lisansüstü Eğitim Enstitüsü'))}</div></div>`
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
 const apply=()=>{
  const params=new URLSearchParams();for(const [k,v] of new FormData(form))if(v.trim())params.set(k,v.trim());
  const link=degreeRoute(['phd','msc'].includes(part)?part:'',params);
  if(location.hash==='#'+link){$('.filterStatus').scrollIntoView({block:'center'});return}
  location.hash=link
 };
 form.onsubmit=e=>{e.preventDefault();apply()};
 $('#thesis-owner').onchange=apply;
}

function thesisCard(row,level,dedicated=false){
 const [id,ref,title,question,method,output]=row,m=member(id),p=study(ref);
 const contact=id==='ruknettin'?'kircay':id;
 return `<article class="thesisIdea" id="idea-${level}-${id}">
 <div class="kicker">${level==='phd'?t('PhD proposal','Doktora önerisi'):t('MSc proposal','Yüksek lisans önerisi')}</div>
 ${dedicated?'':`<h3>${t(...title)}</h3>`}
 <p class="byline">${personLink(m)}${id==='ruknettin'?` · ${t('PhD student','Doktora öğrencisi')}<br>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(['kircay','nbesli'])}`:''}</p>
 ${dedicated?`<h2>${t('Research question','Araştırma sorusu')}</h2>`:''}<p>${t(...question)}</p>
 <dl><dt>${t('Method','Yöntem')}</dt><dd>${t(...method)}</dd><dt>${t('Expected output','Beklenen çıktı')}</dt><dd>${t(...output)}</dd></dl>
 <div class="planMeta">${t(...choices.mode[topicInfo(level,id).meta.mode])} · ${t(...choices.period[topicInfo(level,id).meta.period])} ${t('(estimate)','(tahmini)')}</div>
 ${intake(member(contact),level)}${studyPlan(level,id)}
 <details class="cross"><summary>${t('Related publication or thesis','Dayanak yayın veya tez')} · ${p.date.slice(0,4)}</summary><p>${esc(p.title)}</p>${authorLine(p)}<div>${outlet(url(p),p.doi?'DOI':t('Thesis record','Tez kaydı'))}</div>${id==='ekremaltinozen'&&level==='phd'?outlet(url(study('resonator')),t('Related resonator paper','İlgili rezonatör makalesi')):''}<div class="tools">${compose(id+'@harran.edu.tr',t(...title),t('Email the researcher','Araştırmacıya e-posta yaz'))}</div></details>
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
 const call=news[0],open=today()>=calendar[0][1]&&today()<=calendar[0][2];
 return `<div class="wrap inner"><div class="tools">${topicLinks(['funding','apply','finder','stories'])}${guide('students')}${guide('mentors')}${guide('industry')}${guide('partners')}${guide('ideas')}${brochure()}</div>${subhead(t('Graduate research','Lisansüstü araştırma'),'cap')}
 ${intro(t('Interested in a master’s or doctoral thesis? Choose a question, look at a related paper and send a brief proposal to the researcher whose work matches your interests.','Yüksek lisans veya doktora tezi için önce bir araştırma sorusu seçin. İlgili bir yayını inceleyin ve kısa önerinizi o alanda çalışan araştırmacıya gönderin.'))}
 <div class="duo panels">${panel(t('Contact a researcher','Araştırmacıya ulaşın'),t('Describe your background, what you want to test and the methods you would like to use. For a collaboration, include the experiment or measurement you have in mind.','Eğitiminizi, sınamak istediğiniz fikri ve kullanmayı düşündüğünüz yöntemleri kısaca anlatın. İş birliği için planladığınız deneyi veya ölçümü de belirtin.'),browse('members',t('Find a researcher','Araştırmacı bul'))+`<a href="mailto:${lead}?subject=${encodeURIComponent(t('Graduate research enquiry','Lisansüstü araştırma talebi'))}">${t('Email the group leader','Grup yürütücüsüne yazın')}</a>`)}
 ${panel(t('Apply through the Graduate School','Enstitü üzerinden başvurun'),open?t('The application window for spring 2027 runs from 20 to 30 December 2026. Check programme quotas and requirements in the official announcement.','2026–2027 bahar yarıyılı için başvurular 20–30 Aralık 2026 tarihlerinde alınıyor. Program kontenjanları ve koşulları için resmî ilanı inceleyin.'):t('Check the official announcements for application dates, required documents and programme quotas.','Başvuru tarihlerini, istenen belgeleri ve program kontenjanlarını enstitünün duyurularından kontrol edin.'),outlet(open?call.link:admissionPage,t('Official announcements','Resmî duyurular'))+browse('news/calendar',t('Calendar','Takvim')))}</div>
 ${subhead(t('Ideas for discussion','Görüşmeye açık araştırma soruları'),'book')}<p>${t('These questions are starting points for a conversation. Supervision and funding depend on the programme and the researcher.','Bu sorular, olası tez konularını görüşmek için birer başlangıç önerisidir. Danışmanlık ve burs olanakları programa ve araştırmacıya göre değişir.')}</p>
 <div class="duo">${fields.map(f=>`<article class="project"><div class="kicker">${t(...f.name)}</div><h3>${t(...f.proposal)}</h3><div class="credits">${lineUp(f.members)}</div>${researchLink(f,t('Explore the research','Araştırmayı incele')+ico('arrow',16))}</article>`).join('')}</div></div>`
}

function newsPage(){
 const id=/^\d+$/.test(part)?Number(part):-1;
 const tab=part==='calendar'?'calendar':(part==='archive'||(news[id]&&expired(news[id])))?'archive':'';
 let content;
 if(tab==='calendar'){
  const past=calendar.filter(e=>e[2]<today()).sort((a,b)=>b[1].localeCompare(a[1]));
  content=subhead(t('Academic calendar','Akademik takvim'),'calendar')+(liveEvents().map(eventRow).join('')||intro(t('No upcoming dates have been announced.','Yaklaşan bir etkinlik tarihi açıklanmadı.')))+(past.length?`<details class="cross"><summary>${t('Past events','Geçmiş etkinlikler')} (${past.length})</summary>${past.map(eventRow).join('')}</details>`:'')
 }else{
  const list=news.filter(n=>n.date<=today()&&expired(n)===(tab==='archive'));
  content=list.map(notice).join('')||intro(t('There are no notices in this section.','Bu bölümde duyuru bulunmuyor.'));
 }
 return `<div class="wrap inner"><div class="tools">${topicLinks(['seminars','report'])}</div>${tabs({'':['News and announcements','Haberler ve duyurular'],calendar:['Calendar','Takvim'],archive:['Archive','Arşiv']},'news',tab)}${content}
 <div class="tools">${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}${outlet(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div></div>`
}

function seminars(){
 return `<div class="wrap inner"><div class="tools">${browse('news/calendar',t('Academic calendar','Akademik takvim'))}${topicLinks(['news','partners'])}</div>
 ${intro(t('Harran University seminar announcements and reports relevant to students and collaborators. The listed academic unit is the source of each event.','Öğrenciler ve araştırmacılar için Harran Üniversitesindeki seminerlerden seçilen duyuru ve haberler. Her kayıtta ilgili akademik birimin sayfası yer alır.'))}
 ${seminarList.map(([d,ti,who,ref])=>`<article class="event"><div>${dateBox(d)}</div><div><h3>${t(...ti)}</h3><p>${t(...who)} · ${fullDate(d)}</p><div class="tools">${outlet(ref,t('University record','Üniversite kaydı'))}</div></div></article>`).join('')}</div>`
}
