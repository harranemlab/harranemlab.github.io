'use strict';
function byFamilyName(a,b){
 const family=m=>bareName(m).trim().split(/\s+/).at(-1);
 return family(a).localeCompare(family(b),'tr')||bareName(a).localeCompare(bareName(b),'tr')
}

function members(){
 const items={'':['Research team','Araştırma ekibi'],phd:['PhD students','Doktora öğrencileri'],msc:['MSc students','Yüksek lisans öğrencileri'],alumni:['Alumni','Mezunlar'],network:['Co-authorship','Ortak yazarlık']};
 const section=Object.hasOwn(items,part)?part:'';
 let body;
 if(section==='alumni')body=subhead(t('Completed degrees','Tamamlanan tezler'),'cap')+intro(t('These public records document degrees supervised at Harran University by members of the research group.','Bu listede, grup üyelerinin danışmanlığında Harran Üniversitesinde tamamlanan ve tez kaydı yayımlanan çalışmalar yer alıyor.'))+papers.filter(p=>p.degree).map(thesisRow).join('');
 else if(section==='network')body=network();
 else if(section==='phd')body=doctoralRoster();
 else if(section)body=subhead(t(...items[section]),'cap')+intro(t('There are no published names on the current student roster. For supervision enquiries, contact the group leader or explore the completed theses below.','Bu program için güncel öğrenci listesi yayımlanmadı. Danışmanlık hakkında grup yürütücüsüne yazabilir, aşağıda tamamlanmış tezleri inceleyebilirsiniz.'))+
 `<div class="tools">${email(lead)}${browse('join',t('Explore thesis ideas','Tez fikirlerini incele'))}</div>`+subhead(t('Previous theses','Tamamlanmış tezler'))+papers.filter(p=>p.degree===section).map(thesisRow).join('');
 else body=`${subhead(t('Research team','Araştırma ekibi'),'users')}<div class="rosterHead"><p>${t('Listed alphabetically by surname.','Soyadına göre alfabetik sırayla listelenmiştir.')}</p>${browse('research/studies',t('One study from each researcher','Her araştırmacıdan bir çalışma'))}</div>
 <div class="teamRoster">${[...people].sort(byFamilyName).map(person).join('')}</div>`;
 return `<div class="wrap inner">${tabs(items,'members',section)}<div class="tools relation">${topicLinks(['explorer','clusters','expertise','finder'])}</div>${body}</div>`
}

function profile(m){
 const list=papers.filter(p=>p.members.includes(m.id)),related=projects.filter(a=>a.members.includes(m.id)),theses=papers.filter(p=>p.supervisor===m.id);
 const degrees={BSc:['BSc','Lisans'],MSc:['MSc','Yüksek lisans'],PhD:['PhD','Doktora']};
 const education=m.degrees.map(([d,u,y])=>`<li><strong>${t(...degrees[d])}${y?' · '+y:''}</strong>${u?`<span>${u}${/University|Technology/.test(u)?'':t(' University',' Üniversitesi')}</span>`:''}</li>`).join('');
 return `<div class="wrap inner profile">${browse('members',t('All researchers','Tüm araştırmacılar'))}
 <div class="twocol"><section>${m.id==='kircay'?`<div class="kicker">${t('Group leader','Grup yürütücüsü')}</div>`:''}
 <div class="profileIntro">${memberInitials(m)}${intro(bio(m))}</div>${intake(m)}<div class="tools">${email(m.id+'@harran.edu.tr')}${labLink(m)}${moreLab(m)}${shortCV(m)}<button data-share>${ico('copy',16)}${t('Copy profile link','Profil bağlantısını kopyala')}</button></div>
 ${subhead(t('Research interests','Araştırma alanları'))}${tags(m.topics)}
 ${subhead(t('Academic profiles','Akademik profiller'))}${resources(m,true)}${profileExtras(m)}</section>
 <aside class="panel">${m.id==='mhsuzer'?`<h2>${t('Academic position','Akademik görev')}</h2><p class="position">${t('Assistant Professor, Department of Computer Engineering','Bilgisayar Mühendisliği Bölümü, Dr. Öğretim Üyesi')}<br>${uni()}</p><div>${outlet(hu+'/personel/mhsuzer%40harran.edu.tr',t('University record','Üniversite kaydı'))}</div>`:''}
 ${m.phdSupervisors?`<h2>${t('PhD in progress','Devam eden doktora')}</h2><p class="position">${t('Joint supervisors','Ortak danışmanlar')}</p><div class="mentor-links">${m.phdSupervisors.map(id=>personLink(member(id),display(member(id)),'textlink')).join('')}${browse('members/phd',t('PhD students','Doktora öğrencileri'))}</div>`:''}
 <h2>${m.phdSupervisors?t('Completed degrees','Tamamlanan eğitim'):t('Education','Eğitim')}</h2><ul class="education">${education}</ul><div class="tools">${outlet(m.source,t('Source','Kaynak'))}${m.id==='fadilesen'?outlet(hu+'/personel/fadilesen%40harran.edu.tr/egitimbilgilerim',t('University record','Üniversite kaydı')):''}</div></aside></div>
 ${memberHighlights(m)}
 ${subhead(t('Open research problem','Açık araştırma problemi'),'wave')}
 <div class="profileProblem">${questionCard(researchQuestions.find(r=>r[0]===m.id),true)}</div>
 <div class="tools">${topicLinks(['questions','expertise','ideas'])}</div>
 <details class="memberMore"><summary>${t('Research portfolio and thesis topics','Araştırma portföyü ve tez konuları')}</summary>${workPortfolio(m)}</details>
 ${subhead(t('Selected publications and theses','Seçili yayınlar ve tezler'),'book')}
 <details class="memberMore"><summary>${t('View all selected records','Seçili kayıtların tümü')} · ${list.length}</summary>${list.map(p=>paper(p,true)).join('')}</details>
 ${listLink({member:m.id},t('Filter and export','Süz ve dışa aktar')+` (${list.length}) `+ico('arrow',18))}
 ${subhead(t('Projects and research outputs','Projeler ve araştırma çıktıları'),'chip')}
 ${related.length?related.map(projectCard).join(''):outputCard(field(m.topics[0]),m)}
 ${activeDoctorates(m)}
 ${theses.length?subhead(t('Completed theses supervised','Danışmanlığında tamamlanan tezler'),'cap')+theses.map(thesisRow).join(''):''}
 <div class="actions">${nav('members',t('Back to people','Ekibe dön'),'btn outline')}${nav('join',t('Thesis enquiries','Tez hakkında bilgi al'),'btn primary')}</div></div>`
}

function memberHighlights(m){
 const [refs,,tech]=focusNotes[m.id];
 const topic=researchQuestions.find(q=>q[0]===m.id),related=themes.filter(a=>a[3].includes(m.id));
 const e=examples[m.id],ref=study(e.paper),other=refs.filter(id=>id!==e.paper).map(study);
 return `<section class="personalHighlights"><div class="featureText"><div class="kicker">${t('Research focus','Araştırma odağı')}</div>
 <h2>${profileTitle(m)}</h2><h3>${t('Contribution of the selected work','Seçili çalışmanın bilimsel katkısı')}</h3>
 <p>${t(...e.result)}</p>${recordLink(ref,t('View the source record','Dayanak kaydı incele')+ico('arrow',16),'textlink')}
 <h3>${t('Methods','Yöntemler')}</h3><p>${t(...tech)}</p>
 <h3>${t('Future direction · proposal','Gelecek araştırma yönü · öneri')}</h3><p>${t(...topic[3])}</p></div>
 <div class="profileReading"><h2>${t('Selected work','Öne çıkan çalışmalar')}</h2>
 <ul class="workLines">${compactWork(ref)}</ul>${other.length?`<h3>${t('Further reading','İlgili diğer çalışmalar')}</h3><ul class="workLines">${other.map(compactWork).join('')}</ul>`:''}
 <h3>${t('Related research themes','İlgili araştırma kümeleri')}</h3><div class="themeTags">${related.map(a=>themeLink(a)).join('')}</div></div></section>
 ${activityChart(m)}`
}

function activityChart(m){
 const authored=papers.filter(p=>p.members.includes(m.id));
 const years=Array.from(new Set(authored.map(p=>p.date.slice(0,4)))).sort().reverse();
 const rows=years.map(year=>[year,...['articles','theses'].map(kind=>authored.filter(p=>p.date.startsWith(year)&&(kind==='articles'?p.doi:p.degree)).length)]);
 const max=Math.max(...rows.map(([y,a,b])=>a+b));
 const own=projects.filter(p=>p.members.includes(m.id));
 return `<section class="activityPanel"><h2>${t('Research activity by year','Yıllara göre bilimsel faaliyet')}</h2><p class="fine">${t('Years with a selected publication or thesis by this author. Select a bar to see the records.','Araştırmacının katalogda yazarı olduğu makale ve tezlerin yıllara göre dağılımı. Kayıtları görmek için bir çubuk seçin.')}</p>
 <div class="activityRows">${rows.map(([year,a,b])=>listLink({member:m.id,year},`<strong>${year}</strong><span class="bars" aria-hidden="true"><i style="width:${100*a/max}%"></i><i style="width:${100*b/max}%"></i></span><span>${a?t(a+(a===1?' article':' articles'),a+' makale'):''}${a&&b?' · ':''}${b?t(b+(b===1?' thesis':' theses'),b+' tez'):''}</span>`,'activityLink')).join('')}</div>
 ${own.length?`<div class="tools">${t('Project records','Proje kayıtları')}  ${own.map(p=>browse('projects/'+p.id,t(...p.title))).join('')}</div>`:''}</section>`
}

function expertisePage(){
 const names=[['Analog','Analog'],['Fractional order','Kesir mertebesi'],['RF / microwave','RF / mikrodalga'],['Smart farming','Akıllı tarım'],['Power','Güç'],['Signal / image','İşaret / görüntü']];
 const rows=[...people].sort(byFamilyName).map(m=>[m,fields.map(f=>papers.filter(p=>p.members.includes(m.id)&&p.topics.includes(f.id)).length)]);
 return `<div class="wrap inner">${intro(t('Select a number to see the articles and theses behind it. A work can appear in several columns. A dash means this catalogue has no matching record.','Bir sayı seçerek ilgili makaleleri ve tezleri açın. Bir çalışma birden fazla sütunda yer alabilir. Çizgi, katalogda eşleşen kayıt bulunmadığını gösterir.'))}
 <div class="tools">${topicLinks(['questions','finder','members'])}</div>
 <table class="evidence"><caption>${t('Selected works by researcher and subject','Araştırmacı ve alana göre seçili çalışmalar')}</caption>
 <thead><tr><th scope="col">${t('Researcher','Araştırmacı')}</th>${fields.map((f,i)=>`<th scope="col">${researchLink(f,t(...names[i]),'')}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(([m,count])=>`<tr><th scope="row">${personLink(m,bareName(m))}${nav('questions/'+m.id,t('Open problem','Açık problem'),'rowQ')}</th>${count.map((n,i)=>`<td data-label="${t(...names[i])}">${n?listLink({area:fields[i].id,member:m.id},`<span class="forAT">${esc(bareName(m))} · ${t(...fields[i].name)} · </span>${n}`,'cellCount'):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p>${t('Each cell counts authorship, including the student author of a thesis. Supervising a thesis alone does not add an authorship credit.','Her hücre yazarlık kayıtlarını sayar. Tezlerde öğrencinin yazarlığı dikkate alınır. Yalnızca danışmanlık yapan kişi yazar olarak sayılmaz.')}</p></div>`
}

// Rotate each tie separately so a two-way tie alternates every week, even in a larger roster.
function finderResults(picked,week){
 const bins=new Map();
 for(const m of [...people].sort(byFamilyName)){
  const matches=picked.filter(a=>a[2].includes(m.id)),score=matches.length;
  if(picked.length&&!score)continue;
  if(!bins.has(score))bins.set(score,[]);
  bins.get(score).push([m,matches])
 }
 return [...bins.keys()].sort((a,b)=>b-a).flatMap(score=>{
  const rows=bins.get(score),offset=wrapIndex(week,rows.length);
  return rows.slice(offset).concat(rows.slice(0,offset))
 })
}
function finder(){
 const picked=interests.filter(a=>param('focus').split(',').includes(a[0]));
 const toggle=id=>{
  let ids=picked.map(a=>a[0]);ids=ids.includes(id)?ids.filter(i=>i!==id):ids.concat(id);
  return 'finder'+(ids.length?'?focus='+ids.join(','):'')
 };
 const items=finderResults(picked,groupWeek());
 const topicLinksFor=m=>['msc','phd'].filter(d=>topicInfo(d,m.id)).map(d=>`<a class="textlink" href="${base+topicSlug(d,m.id)}">${d==='msc'?t('MSc topic','Yüksek lisans konusu'):t('PhD topic','Doktora konusu')}${ico('arrow',16)}</a>`).join('');
 return `<div class="wrap inner">
 ${intro(t('Choose one or more topics. Researchers with more matches appear first. Those with the same number of matches rotate weekly.','Bir veya birkaç konu seçin. En çok konuyla eşleşen araştırmacılar önce gösterilir. Eşleşme sayısı aynı olanların sırası her hafta değişir.'))}
 <div class="interestList">${interests.map(a=>nav(toggle(a[0]),(picked.includes(a)?'✓ ':'')+t(...a[1]),'choice',picked.includes(a))).join('')}</div>
 <div class="tools">${picked.length?browse('finder',t('Clear selection','Seçimi temizle')):''}${topicLinks(['national','roadmap','apply'])}</div>
 <div class="natCards">${items.map(([m,matches])=>`<article class="natItem"><div class="kicker">${matches.length?matches.length+' / '+picked.length+' · '+t('Matching topics','Konu eşleşmesi'):t('Researcher','Araştırmacı')}</div><h3>${personLink(m)}</h3>
 ${m.phdSupervisors?`<small>${t('PhD student · Joint supervisors','Doktora öğrencisi · Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}</small>`:''}
 <p>${(matches.length?matches:interests.filter(a=>a[2].includes(m.id))).map(a=>t(...a[1])).join(' · ')}</p>
 ${rankedWorks(m,matches).slice(0,1).map(p=>`<div class="matchWork">${ex(url(p),esc(p.title),'study')}</div>`).join('')}
 <div class="tools">${topicLinksFor(m)}${browse('apply/joint?person='+m.id,t('Discuss a joint project','Ortak proje öner'))}${listLink({member:m.id},t('All selected work','Seçili çalışmaların tümü'))}${natOf(m).length?browse('national?author='+m.id,t('National co-authors','Ulusal ortak yazarlar')):''}</div></article>`).join('')}</div></div>`
}

function mentorGraph(){
 const active=people.filter(m=>m.phdSupervisors?.length);
 const past=papers.filter(p=>p.supervisor);
 const ids=[...new Set([...active.flatMap(a=>a.phdSupervisors),...past.map(p=>p.supervisor)])];
 const id=ids.includes(part)?part:'';
 const name=id=>display(member(id));
 const parents=ids.map(person=>nav('mentors/'+person,name(person),'mentor-select',id===person)).join('');
 const card=(m,p=null)=>`<article class="trainee"><div class="kicker">${p?degreeLabel(p.degree)+' · '+p.date:t('PhD in progress','Doktora sürüyor')}</div>
 <h3>${personLink(m,display(m)+ico('arrow',17),'featurelink')}</h3>
 <p>${p?esc(p.title):t('Joint doctoral supervision','Ortak doktora danışmanlığı')}</p>
 <div class="credits">${p?t('Supervisor','Danışman'):t('Supervisors','Danışmanlar')} · ${lineUp(p?[p.supervisor]:m.phdSupervisors)}</div>${p?outlet(p.url,t('Thesis','Tez kaydı')):browse('members/phd',t('Doctoral roster','Doktora öğrencileri'))}</article>`;
 const records=group=>past.filter(p=>p.supervisor===group);
 return `<div class="wrap inner">${upLink()}${intro(t('Choose a supervisor to follow current and completed degrees in the group’s records. A researcher may appear at more than one degree level.','Grubun kayıtlarındaki devam eden ve tamamlanan tezleri görmek için bir danışman seçin. Aynı araştırmacı farklı eğitim düzeylerinde yer alabilir.'))}
 <div class="mentor-picks">${nav('mentors',t('All supervisors','Tüm danışmanlar'),'mentor-select',!id)}${parents}</div>
 <div class="family">${active.filter(m=>!id||m.phdSupervisors.includes(id)).map(m=>`<section class="joint"><div class="parents">${m.phdSupervisors.map(i=>personLink(member(i),name(i),'parent')).join('')}</div>${card(m)}</section>`).join('')}
 ${subhead(t('Completed degrees','Tamamlanan tezler'),'cap')}
 <div class="duo panels">${ids.filter(i=>!id||id===i).map(i=>`<section class="branch">${personLink(member(i),name(i),'parent')}${records(i).map(p=>card(member(p.members[0]),p)).join('')}</section>`).join('')}</div></div></div>`
}

function graduateStories(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['activities','mentors','members','students','timeline'])}</div>
 ${intro(t('These public records trace completed theses and later research. A related article shares an author and a research area. It may be an independent study.','Bu kayıtlar tamamlanmış tezleri ve sonraki çalışmaları gösterir. İlgili makaleler tez yazarıyla aynı alandaki çalışmalarından seçildi. Makale bağımsız bir çalışmanın ürünü olabilir.'))}
 <div class="journey">${pathwaysAfter.map(([id,later,name])=>{
 const thesis=study(id),m=member(thesis.members[0]),next=study(later);
 return `<article><div class="kicker">${degreeLabel(thesis.degree)} · ${thesis.date.slice(0,4)}</div><h2>${personLink(m)}</h2><h3>${t(...name)}</h3>
 <p>${t('Supervisor','Danışman')} · ${personLink(member(thesis.supervisor))}</p>
 <p lang="tr">${esc(thesis.title)}</p><div class="tools">${outlet(thesis.url,t('Thesis record','Tez kaydı'))}</div>
 <div class="nextStep">${next?`<b>${next.date.slice(0,4)} · ${t('Later publication','Sonraki yayın')}</b><p lang="en">${ex(url(next),esc(next.title),'study')}</p>`:`<b>${t('Current PhD student','Doktora öğrencisi')}</b><p>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}</p>`}</div></article>`
 }).join('')}</div></div>`
}

function workPortfolio(m){
 const e=examples[m.id],p=study(e.paper),foreign=byAbroad(m),partners=people.filter(other=>other!==m&&sharedPaper(m,other).length),topics=topicRecords.filter(x=>x.m===m);
 return `<section class="spotPortfolio" aria-label="${t('Research portfolio','Araştırma portföyü')}"><div class="kicker">${t('Research portfolio','Araştırma portföyü')}</div><h2>${t(...specialties[m.id])}</h2>
 <div class="duo"><div>${publishedVisuals[p.id]?figure(publishedVisuals[p.id]):graphical(m)}</div>
 <div><h3>${t(...e.question)}</h3><p>${recordLink(p)}</p>
 <div class="tools">${outlet(url(p),t('Source','Kaynak')+' · '+p.date.slice(0,4))}${browse('ecosystem/'+m.id,t('Explore connections','Bağlantıları incele'))}</div></div></div>
 <div class="portfolioRows">${topics.map(topicResult).map(x=>`<div>${x}</div>`).join('')}
 ${partners.length?`<div><b>${t('Group co-authors','Gruptaki ortak yazarlar')}</b> · ${lineUp(partners.map(x=>x.id))}</div>`:''}
 ${foreign.length?`<div><b>${t('International co-authorship','Uluslararası ortak yazarlık')}</b> · ${foreign.map(a=>nav('world/'+a[0],a[1],'study')).join(' · ')}</div>`:''}</div>${qrShare(m)}</section>`
}

function questionPage(){
 const item=researchQuestions.find(([id])=>id===part);
 return `<div class="wrap inner">${intro(t('Each question builds on a published article or thesis. These are suggestions for future work. Supervision and funding require separate confirmation.','Her soru bir makaleden veya tezden yola çıkıyor. Bunlar gelecekteki çalışmalar için önerilerdir. Danışmanlık ve destek için ayrıca onay gerekir.'))}
 <div class="tools">${item?browse('questions',t('All eight questions','Sekiz problemi göster')):''}${topicLinks(['expertise','ideas','students'])}</div>
 <div class="qGrid${item?' singleQ':''}">${item?questionCard(item,true):researchQuestions.map(row=>questionCard(row)).join('')}</div></div>`
}
