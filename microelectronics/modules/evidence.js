'use strict';
function research(){
 if(part==='studies')return studyCollection();
 const f=field(part);
 if(!f)return `<div class="wrap inner"><div class="tools">${topicLinks(['explorer','workbench','challenges','methods','glossary'])}</div>${subhead(t('Research Areas','Araştırma Alanları'),'grid')}${areas()}
 <div class="tools">${browse('research/studies',t('One study from each researcher','Her araştırmacıdan bir çalışma'))}${guide('highlights')}${guide('national')}${guide('lab')}${guide('world')}${guide('timeline')}${guide('ideas')}${guide('partners')}</div>
 ${subhead(t('Six studies from the group','Gruptan altı çalışma'),'wave')}
 <div class="focuses">${fields.map(a=>`<article>${highlight(a)}${researchLink(a,t('Explore this area','Alanı incele')+ico('arrow',16))}</article>`).join('')}</div>
 ${network()}</div>${joinBand()}`;
 const list=papers.filter(p=>p.topics.includes(f.id)),related=projects.filter(a=>a.area===f.id);
 return `<div class="wrap inner"><div class="tools">${browse('research',t('All research areas','Tüm araştırma alanları'))}${browse('explorer?area='+f.id,titleFor('explorer'))}${browse('methods?area='+f.id,titleFor('methods'))}${browse('challenges?area='+f.id,titleFor('challenges'))}</div>${intro(t(...f.intro))}
 <div class="credits fieldRoster">${t('Research interests','Bu alanla ilgilenen araştırmacılar')} · ${lineUp(f.members)}</div>
 <div class="detail">${highlight(f)}${f.figs.length?`<div>${figures[f.figs[0]][0]!==f.study?`<p class="related">${t('From a related paper','İlgili başka bir makaleden')} · ${ex(url(study(figures[f.figs[0]][0])),esc(t(figures[f.figs[0]][6],figures[f.figs[0]][7])),'study')}</p>`:''}${figure(f.figs[0])}</div>`:visualSummary(study(f.study))}</div>
 <div class="tools">${browse('toolbox/'+f.id,titleFor('toolbox'))}${browse('analysis/'+f.id,titleFor('analysis'))}${browse('workbench/'+f.id,t('Try an interactive model','Etkileşimli modeli dene'))}${browse('planner?area='+f.id,t('Plan a student project','Öğrenci projesi planla'))}</div>
 ${f.figs.length>1?`<div class="trio extra">${f.figs.slice(1).map(id=>figure(id)).join('')}</div>`:''}
 ${subhead(t('Selected work','Seçili çalışmalar'),'book')}${list.slice(0,3).map(p=>paper(p,true)).join('')}
 ${listLink({area:f.id},t('Browse and export all','Tümünü incele ve dışa aktar')+` (${list.length}) `+ico('arrow',17))}
 ${subhead(t('Projects and applications','Projeler ve uygulamalar'),'chip')}
 ${related.length?related.map(projectCard).join(''):outputCard(f)}
 ${subhead(t('A question for prospective students','Öğrenciler için araştırma sorusu'),'cap')}<p>${t(...f.proposal)}</p><div class="tools">${browse('join',t('Discuss a thesis idea','Tez fikrini paylaş'))}${guide('ideas')}</div></div>`
}

function projectPage(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['national','briefs','technical','roadmap'])}${guide('industry')}${guide('world')}${guide('ideas')}${guide('partners')}</div>${subhead(t('Funded studies','Destekli çalışmalar'),'book')}
 <div class="duo">${projects.filter(p=>p.type==='funded').map(projectCard).join('')}</div>
 ${subhead(t('Technology transfer and laboratory research','Teknoloji transferi ve laboratuvar araştırmaları'),'chip')}
 <div class="duo">${projects.filter(p=>p.type!=='funded').map(projectCard).join('')}</div>
 ${subhead(t('Research outputs','Araştırma çıktıları'),'wave')}
 <div class="duo">${fields.map(f=>outputCard(f)).join('')}</div></div>`
}

function portfolio(){
 const item=byID(projects,part);
 if(!item)return projectPage();
 const [aim,method,out,id]=portfolioSteps[part];
 return `<div class="wrap inner"><div class="tools">${topicLinks(['projects','national','roadmap'])}</div>
 <h2>${t(...item.title)}</h2><div class="credits">${lineUp(item.members)}</div>
 <div class="duo portfolio"><div><p>${t(...item.text)}</p>
 ${item.grant?`<p><strong>${esc(item.grant)}</strong></p>`:''}
 <div class="tools">${outlet(item.url,t('Source','Kaynak'))}${item.paper?outlet(url(study(item.paper)),'DOI'):outlet(item.demo,t('Test flight','Deneme uçuşu'))}</div>
 ${id?figure(id):''}</div><div class="panel">${[aim,method,out].map((a,i)=>`<h3>${[t('Subject','Konu'),t('Method','Yöntem'),t('What to look for','İncelenecek çıktı')][i]}</h3><p>${t(...a)}</p>`).join('')}<div class="tools">${researchLink(field(item.area))}${browse('apply/joint?person='+item.members[0],t('Propose a follow-up','Devam çalışması öner'))}</div></div></div></div>`
}

function facilities(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['inventory','gallery','data'])}</div>${equipment()}${subhead(t('Prototypes and measurements','Prototipler ve ölçümler'),'wave')}
 ${intro(t('The team built a solar-powered soil moisture sensor and measured how its supply voltage changed in the dark. Explore the hardware, the system design and the discharge measurements in the original paper.','Ekip, güneş enerjisiyle çalışan toprak nem sensörünü geliştirdi ve karanlıkta besleme geriliminin nasıl değiştiğini ölçtü. Makaleden alınan görseller prototipi, sistemin yapısını ve boşalma ölçümlerini gösteriyor.'))}
 <div class="trio">${['sensor','diagram','discharge'].map(id=>figure(id)).join('')}</div>
 ${subhead(t('Circuit and electromagnetic simulation','Devre ve elektromanyetik alan benzetimleri'),'chip')}
 <div class="trio">${['vlf','gain','bending'].map(id=>figure(id)).join('')}</div>
 ${subhead(t('Research facilities at Harran University','Harran Üniversitesinde araştırma olanakları'),'grid')}
 <div class="duo panels">${panel(faculty(),t('The faculty lists electronics laboratories for circuit design, communications and control. Computing facilities support software development and data analysis.','Fakültenin elektronik laboratuvarlarında devre tasarımı, haberleşme ve kontrol çalışmaları yürütülüyor. Bilgisayar laboratuvarları yazılım geliştirme ve veri analizini destekliyor.'),outlet(hu+'/akademik/fakulteler/muhendislik-fakultesi/bolumler/arastirma-olanaklari',t('Faculty facilities','Fakültenin araştırma olanakları'))+outlet(hu+'/akademik/fakulteler/muhendislik-fakultesi/bolumler/laboratuvar-olanaklari',t('Laboratory directory','Laboratuvar olanakları')))}
 ${panel(t('Applied Electromagnetics Lab','Uygulamalı Elektromanyetik Laboratuvarı'),t('Work at the related laboratory includes electromagnetic modelling and measurements of the frequency response of microwave resonators. Contact the researchers to discuss the needs of a specific experiment.','İlgili laboratuvarda elektromanyetik modelleme ve mikrodalga rezonatörlerinin frekans yanıtı ölçümleri yapılıyor. Deneyinizin gereksinimlerini görüşmek için araştırmacılarla iletişime geçebilirsiniz.'),outlet('https://harranemlab.github.io/research/microwave-resonant-sensing.html',t('Resonant sensing','Rezonatörle algılama'))+outlet(emHome,t('Lab website','Laboratuvar sitesi'))+outlet('https://github.com/harranemlab','GitHub')+browse('contact',t(...menus.contact)))}</div></div>`
}

function equipment(){
 const rows=[
 ['Arduino Mini Pro · HC11',t('433 MHz telemetry, three soil probes and ambient temperature','433 MHz veri iletimi, üç toprak algılayıcısı ve ortam sıcaklığı'),t('Readings and reporting interval','Ölçümler ve iletim aralığı'),t('Published prototype','Yayımlanmış prototip')],
 ['TPS61023 · 25 F / 5 V',t('Solar charging and discharge in darkness','Güneş enerjisiyle şarj ve karanlıkta deşarj'),t('Voltage over time','Zamana bağlı gerilim'),t('Published prototype','Yayımlanmış prototip')]
 ];
 const fieldClip='https://www.urfadasin.com/harran-universitesi-zirai-dronenin-test-ucusunu-yapti';
 return `<div class="tools">${guide('industry')}${guide('partners')}</div>${subhead(t('Soil moisture sensor components','Toprak nem sensörünün bileşenleri'),'chip')}
 <div class="resourceRows">${rows.map(([name,task,out,where])=>`<article><div><div class="kicker">${where}</div><h3>${name}</h3></div><p>${task}</p><div><b>${out}</b><div>${outlet(url(study('soil')),t('Paper','Makale'))}</div></div></article>`).join('')}</div>
 ${subhead(t('Field test and photographs','Saha deneyi ve fotoğraflar'),'wave')}
 <div class="duo panels">${panel(t('Agricultural drone test flight','Tarımsal dronun deneme uçuşu'),t('The university team, including Mehmet Hadi Süzer and Mehmet Şenbayram, tested a spraying drone in 2022. View the flight video in the local report and the photographs in the university record.','Mehmet Hadi Süzer ve Mehmet Şenbayram’ın yer aldığı üniversite ekibi 2022’de ilaçlama dronunu sınadı. Yerel haberde uçuş videosuna, üniversite kaydında fotoğraflara ulaşabilirsiniz.'),outlet(fieldClip,t('Video · Urfadasın','Video · Urfadasın'))+outlet(projects.find(a=>a.id==='drone').demo,t('University photos','Üniversite fotoğrafları')))}
 ${panel(t('From a prototype to a discharge curve','Prototipten boşalma eğrisine'),t('The photographs below show the enclosure and its electronics. Trace the eight reported voltage readings, or study a clouded week in a separate model.','Aşağıdaki fotoğraflar sensör kutusunu ve iç devreyi gösteriyor. Yayımlanan sekiz gerilim ölçümünü inceleyebilir veya ayrı bir modelle bulutlu bir haftayı sınayabilirsiniz.'),browse('lab/sensor?curve=measured',t('Measurements','Ölçümler'))+browse('bench/sensor',t('Week model','Haftalık model')))}</div>`
}

function discovery(){
 const notes={
  ideas:['Explore six potential collaborations and plan a first experiment.','Altı ortak çalışma önerisini ve ilk deneyleri inceleyin.'],
  partners:['Plan a research visit, postdoctoral project or joint funding proposal.','Araştırma ziyareti, doktora sonrası çalışma veya ortak proje başvurusu planlayın.'],
  lab:['Change a circuit parameter, inspect a solar cell or bend an antenna in 3D.','Devre parametrelerini değiştirin, güneş hücresi inceleyin veya anteni üç boyutta bükün.'],
  impact:['Filter the catalogue by researcher and check citations on Crossref.','Kataloğu araştırmacıya göre süzün, atıfları Crossref üzerinden kontrol edin.'],
  mentors:['Follow current and completed supervision relationships.','Devam eden ve tamamlanan tezlerde öğrenci ve danışman ilişkilerini izleyin.'],
  industry:['Match an engineering problem with a team and prepare a first enquiry.','Mühendislik probleminize uygun uzmanları bulun ve görüşme talebi hazırlayın.'],
  open:['Download the teaching models, data and bibliographic records.','Öğretici modelleri, verileri ve yayın künyelerini indirin.'],
  timeline:['Trace publications, degrees and technology transfer by year.','Yayınları, tamamlanan tezleri ve teknoloji transferini yıllara göre inceleyin.'],
  world:['See the institutions and publications behind international co-authorship.','Uluslararası ortak yayınları ve bu yayınlarda yer alan kurumları inceleyin.'],
  students:['Find a starting question, suggested methods and a concrete deliverable.','Seviyenize uygun bir soru, önerilen yöntemler ve beklenen çıktıları bulun.']
 };
 return `<div class="wrap inner"><div class="tools">${topicLinks(['explorer','challenges','methods','compare','faq','review','science','glossary','activities','clusters','technical','briefs','software','feeds','questions','expertise','visits','archive','national','finder','highlights','find','apply','roadmap','gallery','data','report','seminars','ecosystem','funding','stories','inventory','cases','international','portfolio'])}</div><div class="discovery">${Object.keys(extra).map(k=>nav(k,`<div>${ico(extra[k][2],26)}${ico('arrow',18)}</div><h2>${sectionLabel(k)}</h2><p>${t(...notes[k])}</p>`,'discover')).join('')}</div></div>`
}

function national(){
 const u=institutionFor(part),who=member(param('author')),pool=nationalRecords.filter(r=>(!u||r.u===u.id)&&(!who||r.people.includes(who.id)));
 const univCount=new Set(nationalRecords.map(r=>r.u)).size;
 return `<div class="wrap inner"><div class="tools">${guide('world')}${guide('finder')}${browse('projects',t('Project portfolio','Proje portföyü'))}${downloadLink('data/national.csv',t('Download records','Kayıtları indir')+' · CSV')}</div>
 ${intro(t('Select a university or a researcher to see who published together. Each record links to the author affiliations at the time of the work.','Bir üniversite veya araştırmacı seçerek ortak yazarları ve çalışmalarını inceleyin. Her kayıtta yazarların çalışma sırasındaki kurumlarını gösteren kaynak yer alır.'))}
 <section class="natlist" aria-label="${t('University filter','Üniversite filtresi')}">
 ${nav('national',`<span><strong>${t('All universities','Tüm üniversiteler')}</strong><small>${univCount} ${t('universities','üniversite')}</small></span><b>${nationalRecords.length}</b>`,'uniRow',!u&&!who)}
 ${universitiesTR.map(a=>nav('national/'+a.id,`<span><strong>${t(...a.name)}</strong><small>${a.city}</small></span><b>${nationalRecords.filter(r=>r.u===a.id).length}</b>`,'uniRow',a===u)).join('')}</section>
 <div class="natFilters"><label for="nat-owner">${t('Filter by researcher','Araştırmacıya göre süz')}</label><select id="nat-owner"><option value="">${t('All researchers','Tüm araştırmacılar')}</option>${people.filter(m=>natOf(m).length).map(m=>`<option value="${m.id}" ${m===who?'selected':''}>${display(m)}</option>`).join('')}</select>${u||who?browse('national',t('Reset selection','Seçimi temizle')):''}</div>
 <h2>${u?t(...u.name):who?display(who):t('Joint publications','Ortak yayınlar')} · ${pool.length}</h2>
 <div class="natCards">${pool.map(nationalCard).join('')}</div>
 ${subhead(t('Project funding in Türkiye','Türkiye’deki proje destekleri'),'book')}
 <p>${t('The following outputs document funding from Harran University and the GAP programme. Their funding statements do not name another Turkish university as a project partner.','Aşağıdaki çalışmalarda Harran Üniversitesi ve GAP destekleri belirtiliyor. Destek beyanlarında başka bir Türk üniversitesinin proje ortağı olduğu bilgisi yer almıyor.')}</p>
 <div class="duo">${projects.filter(p=>p.type==='funded').map(projectCard).join('')}</div>
 <p class="fine">${t('This selection covers work by individual researchers. A shared paper is evidence of co-authorship only. Affiliations do not establish a university agreement. The collaboration index also includes works outside the selected publications catalogue.','Bu seçki araştırmacıların ortak yazarlıklarını gösterir. Ortak yayın, üniversiteler arasında protokol yapıldığı anlamına gelmez. İş birliği dizininde seçili yayın kataloğunun dışındaki çalışmalar da bulunur.')}</p>${collabOpportunities()}</div>`
}

function world(){
 const selected=linksAbroad.find(a=>a[0]===part),list=selected?[selected]:linksAbroad;
 const articleCount=new Set(list.map(a=>a[4])).size;
 return `<div class="wrap inner">${upLink()}<div class="tools">${topicLinks(['national','finder'])}</div>
 ${intro(t('Select an institution to see the co-authors, article and source. Author affiliations refer to individual publications and do not establish a formal agreement.','Ortak yazarları, makaleyi ve kaynağı görmek için bir kurum seçin. Yazarların yayınlarda belirttiği kurumlar resmî bir ortaklık anlaşması anlamına gelmez.'))}
 <div class="interestList" aria-label="${t('Institution filter','Kurum filtresi')}">${nav('world',t('All institutions','Tüm kurumlar')+' · '+linksAbroad.length,'choice',!selected)}${linksAbroad.map(a=>nav('world/'+a[0],affiliationCity(a[2])+' · '+countryName(a[3]),'choice',a===selected)).join('')}</div>
 <h2>${t('Distinct joint articles','Farklı ortak makale sayısı')} · ${articleCount}</h2>
 <div class="natCards">${list.map(([key,name,city,country,work,coauthor,source])=>{
 const p=study(work);
 return `<article class="natItem"><div class="kicker">${affiliationCity(city)} · ${countryName(country)}</div>
 <h3>${nav('world/'+key,name,'featurelink')}</h3><dl class="nationAuthors"><dt>Harran</dt><dd>${lineUp(p.members)}</dd><dt>${affiliationCity(city)}</dt><dd>${esc(coauthor)}</dd></dl>
 <h4 lang="en">${esc(p.title)}</h4><p class="fine">${esc(p.journal)} · ${p.date.slice(0,4)}</p>
 <div class="tools">${outlet(source,t('Institutional record','Kurum kaydı'))}${outlet(url(p),'DOI')}${listLink({q:p.doi},t('Catalogue','Katalog'))}</div></article>`
 }).join('')}</div>
 ${!selected||selected[4]==='nitrogen'?`<p class="fine">${t('The same 2025 article lists both Bangor and Jülich for Roland Bol. It counts once in the article total.','Roland Bol, 2025 tarihli aynı makalede Bangor ve Jülich kurumlarını birlikte belirtmiştir. Makale toplamda bir kez sayılır.')}</p>`:''}${collabOpportunities()}</div>`
}

function inventory(){
 return `<div class="wrap inner">${intro(t('Use these publication records to plan a study. The team must confirm access to hardware, software and facilities.','Bir çalışma planlarken bu yayın kayıtlarından yararlanabilirsiniz. Donanıma, yazılıma ve altyapıya erişimi ekiple doğrulayın.'))}
 <div class="tools">${topicLinks(['inventory','facilities','gallery','data','apply'])}</div>
 <div class="visualGrid">${groupEquipment.filter(r=>!groupEquipment.some(a=>a[0]===part)||r[0]===part).map(([img,name,description,note,paper,area])=>{
 const p=study(paper);
 return `<article class="natItem"><div class="kicker">${paper==='soil'?t('Published prototype','Yayımlanmış prototip'):t('Simulation resource','Benzetim kaynağı')}</div><h3>${t(...name)}</h3>${figure(img)}<b>${t(...description)}</b><p>${t(...note)}</p><div>${lineUp(p.members)}</div><div class="tools">${outlet(url(p),t('Source paper','Kaynak makale'))}${browse('industry/'+area,t('Discuss a test','Deney planla'))}${img==='diagram'?downloadLink('data/discharge.csv','CSV'):''}</div></article>`
 }).join('')}</div></div>`
}

function visualEntry(m){
 const example=examples[m.id],p=study(example.paper);
 return `<article class="visualEntry">
 ${m.id===part&&publishedVisuals[p.id]?figure(publishedVisuals[p.id]):graphical(m)}<div class="visualBody">${methodBadge(p)}<div class="kicker">${personLink(m)} · ${p.date.slice(0,4)}</div>
 <h3>${t(...example.question)}</h3><p>${t(...example.result)}</p>
 <details class="cross"><summary>${t('Authors and source','Yazarlar ve kaynak')}</summary><h4>${esc(p.title)}</h4>${authorLine(p)}<p>${esc(p.journal)}</p></details>
 <div class="tools">${outlet(url(p),p.doi?t('Article','Makale'):t('Thesis','Tez'))}${personLink(m,t('Academic profile','Akademik profil'),'textlink')}${listLink({member:m.id},t('More work','Diğer çalışmalar'))}</div></div></article>`
}

function highlights(){
 const m=member(part);
 return `<div class="wrap inner"><div class="tools">${topicLinks(['members','gallery','national','publications'])}</div>
 ${intro(t('Read one research question and result from each researcher. Diagrams illustrate the method. The linked article or thesis gives the experimental or numerical conditions.','Her araştırmacıdan bir soru ve bir sonuç. Şemalar yöntemi özetler. Deney veya benzetim koşulları için ilgili makaleye ya da teze ulaşabilirsiniz.'))}
 ${m?'':subhead(t('Figures from published articles','Makalelerden seçili görseller'),'book')+realFigures()+subhead(t('One study per researcher','Her araştırmacıdan bir çalışma'),'users')}
 <div class="interestList">${nav('highlights',t('All','Tümü'),'choice',!m)}${people.map(a=>nav('highlights/'+a.id,bareName(a),'choice',m===a)).join('')}</div>
 <div class="visualGrid${m?' one':''}">${(m?[m]:people).map(visualEntry).join('')}</div></div>`
}

function gallery(){
 const currentFilter=Object.hasOwn(mediaGroups,part)?part:'';
 return `<div class="wrap inner"><div class="tools">${topicLinks(['facilities','highlights','data'])}</div>
 ${intro(t('Select an image for the full figure, original paper and licence. The university hosts the field photographs of the agricultural drone.','Görseli büyütmek, makaleye ve lisansa ulaşmak için görsele dokunun. Tarım dronunun saha fotoğrafları üniversitenin sayfasındadır.'))}
 <div class="interestList">${nav('gallery',t('All figures','Tüm görseller'),'choice',!currentFilter)}${Object.entries(mediaGroups).map(([id,[a,b]])=>nav('gallery/'+id,t(a,b),'choice',id===currentFilter)).join('')}</div>
 <div class="visualGrid">${Object.entries(mediaGroups).filter(([id])=>!currentFilter||id===currentFilter).flatMap(([,arr])=>arr[2].map(id=>{
 const p=study(figures[id][0]);return `<article class="natItem"><div class="kicker">${t(...arr)} · ${p.date.slice(0,4)}</div>
 <h3>${t(...figures[id].slice(6))}</h3>${figure(id)}<div class="tools">${outlet(url(p),t('Paper','Makale'))}${lineUp(p.members)}</div></article>`
 })).join('')}</div>
 ${subhead(t('Field recordings','Saha kayıtları'))}<div class="tools">${outlet(byID(projects,'drone').demo,t('University photo report','Üniversitenin fotoğraf haberi'))}${outlet('https://www.urfadasin.com/harran-universitesi-zirai-dronenin-test-ucusunu-yapti',t('Flight video in the news report','Haberdeki uçuş videosu'))}</div></div>`
}

function roadPage(){
 return `<div class="wrap inner">
 <div class="tools">${outlet(emHome,'Applied Electromagnetics Lab')}${topicLinks(['partners','ideas','national'])}</div>
 ${subhead(t('2027–2030 · Proposed milestones','2027–2030 · Önerilen aşamalar'))}
 ${intro(t('A discussion plan for the Microelectronics Research Group and the Applied Electromagnetics Lab. The proposed teams, milestones and funding are subject to agreement.','Mikroelektronik Araştırma Grubu ve Uygulamalı Elektromanyetik Laboratuvarı için görüşmeye açık bir taslak. Ekipler, takvim ve destekler henüz kesinleşmemiştir.'))}
 <div class="road">${planYears.map(([y,h,b])=>`<section><strong>${y}</strong><h3>${t(...h)}</h3><p>${t(...b)}</p></section>`).join('')}</div>
 ${subhead(t('Six possible collaborations','Altı ortak çalışma önerisi'))}
 <div class="natCards">${jointPlans.map(([h,ids,ref,task])=>`<article class="natItem"><div class="kicker">${t('Proposed team','Önerilen ekip')}</div><h3>${t(...h)}</h3><div>${lineUp(ids)}</div><p>${t(...task)}</p>
 <div class="tools">${ref==='analog'?outlet(url(study('genetic')),t('Related paper','İlgili makale')):browse('ideas/'+ref,t('Pilot study design','Pilot çalışma tasarımı'))}${browse('apply/joint?person='+ids[0],t('Start a discussion','Öneriyi görüş'))}</div></article>`).join('')}</div></div>`
}

function reportPage(){
 const list=reportSet(),authors=new Set(list.flatMap(p=>p.members)),n=Object.values(crossrefSnapshot).reduce((a,b)=>a+b,0);
 return `<div class="wrap inner"><div class="tools">
 ${downloadLink('files/Research-2026-'+lang+'.pdf',t('Download English report','Türkçe raporu indir')+' · PDF')}
 ${topicLinks(['review','archive','impact','timeline','data'])}</div>
 ${intro(t('A snapshot of selected records through 26 December 2026. Counts refer only to the works indexed by the group.','26 Aralık 2026 tarihine kadar kaydedilen seçili çalışmaların özeti. Sayılar grubun kataloğuyla sınırlıdır.'))}
 <div class="stats">${stats([[list.length,t('Articles dated 2026','2026 tarihli makale')],[authors.size,t('Group authors of those articles','Bu yayınlarda yer alan grup üyesi')],[universitiesTR.length,t('Universities in the national index, all years','Ulusal dizindeki üniversite, tüm yıllar')]])}</div>
 ${subhead(t('2026 articles by area','2026 makalelerinin alanlara dağılımı'))}
 <p class="fine">${t('An article can belong to more than one area. Select a bar to see the records.','Bir makale birden fazla alana girebilir. Kayıtları görmek için ilgili çubuğu seçin.')}</p>
 <div class="yearBars">${fields.map(f=>[f,list.filter(p=>p.topics.includes(f.id)).length]).filter(a=>a[1]).map(([f,n])=>listLink({area:f.id,year:2026},`<span>${t(...f.name)}</span><i style="--fill:${100*n/list.length}%"></i><b>${n}</b>`,'yearBar')).join('')}</div>
 ${list.map(p=>paper(p,true)).join('')}
 ${subhead(t('Catalogue across all years','Tüm yılları kapsayan katalog'))}
 <p>${t(`The ${papers.filter(p=>p.doi).length} selected articles have ${n} citations in the Crossref snapshot of 26 December. One citing paper can contribute to several counts.`,`26 Aralık tarihli Crossref kaydında seçili ${papers.filter(p=>p.doi).length} makalenin toplam atıf sayısı ${n}. Bir makale, birden fazla yayına atıfta bulunmuş olabilir.`)}</p>
 <div class="tools">${topicLinks(['national','projects','roadmap'])}</div></div>`
}

function clustersPage(){
 const selected=themes.find(r=>r[0]===part);
 return `<div class="wrap inner">${intro(t('These six themes connect researchers with complementary expertise. The names suggest possible teams. Each publication lists its actual authors.','Altı tema, uzmanlıkları birbirini tamamlayan araştırmacıları buluşturuyor. Ekipler öneri niteliğindedir. Her yayının yazarları kendi kaydında belirtilmiştir.'))}
 <div class="tools">${selected?fixedPage('clusters'):''}${topicLinks(['expertise','questions','ideas'])}</div>
 <div class="themeGrid${selected?' oneTheme':''}">${(selected?[selected]:themes).map(r=>themeCard(r,!!selected)).join('')}</div></div>`
}

function themeCard(row,full){
 const [id,icon,name,team,refs,ask,approach,pilot]=row;
 return `<article class="themeCard"><div class="themeMark">${ico(icon,25)}<span>${t('Proposed research theme','Önerilen araştırma teması')}</span></div>
 <h2>${full?t(...name):themeLink(row)}</h2><p>${t(...ask)}</p>
 <div class="themeNames">${lineUp(team)}</div>
 ${full?`<h3>${t('One way to start','İlk çalışma önerisi')}</h3><p>${t(...approach)}</p>
 <h3>${t('Reading across fields','Farklı alanlardan çalışmalar')}</h3><ul class="workLines">${refs.map(r=>compactWork(study(r))).join('')}</ul>
 <div class="tools">${browse('ideas/'+pilot,t('Related project proposal','İlgili proje önerisi'))}${browse('apply/joint?theme='+id,t('Discuss this topic','Konuyu görüş'))}${fixedPage('briefs')}</div>`:themeLink(row,t('See methods and publications','Yöntem ve yayınları incele'))}</article>`
}
