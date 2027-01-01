'use strict';
// Proposed exchanges. A suggested route is not a grant or institutional agreement.
const jointPilots={
 analog:['erasmus',['A partner lab repeats a supply sweep using the same bandwidth and input termination.','Ortak laboratuvar aynı bant genişliği ve giriş sonlandırmasıyla besleme taramasını yineler.'],['Input-referred RMS noise and power at each voltage','Her gerilimde girişe indirgenmiş etkin gürültü ve güç']],
 fractional:['cost',['Two teams agree on a frequency grid, a tolerance distribution and a common set of RC values.','İki ekip frekans noktalarını, tolerans dağılımını ve ortak RC değerlerini belirler.'],['Phase error across the agreed band with tolerance intervals','Ortak bantta tolerans aralıklarıyla faz hatası']],
 rf:['cost',['Exchange flat and curved specimen protocols. Repeat each loading case using the same port calibration.','Düz ve bükülü örneklerin deney planlarını paylaşın. Her yüklemeyi aynı kapı kalibrasyonuyla yineleyin.'],['Frequency shift and repeatability versus bend radius','Bükülme yarıçapına göre frekans kayması ve tekrarlanabilirlik']],
 agriculture:['exchange',['Replay the same solar input trace at both sites with fixed and adaptive sampling.','İki merkezde aynı güneş enerjisi giriş kaydını sabit ve uyarlamalı örneklemeyle kullanın.'],['Missing samples and energy per delivered reading','Eksik örnekler ve iletilen okuma başına enerji']],
 power:['horizon',['Test two tracking algorithms on an identical sequence of partial shading conditions.','İki izleme algoritmasını aynı kısmi gölgelenme dizisi üzerinde sınayın.'],['Settling time and recovered energy against a reference sweep','Referans taramaya göre yerleşme süresi ve elde edilen enerji']],
 signals:['horizon',['Keep the test manufacturer outside training and agree on a shared labelling guide.','Sınama üreticisini eğitim kümesi dışında tutun ve ortak etiketleme kılavuzu hazırlayın.'],['Per-class recall and false alarm rates by manufacturer','Üreticiye göre sınıf duyarlılığı ve yanlış alarm oranı']]
};
function pilotBrief(f){
 const [id,protocol,output]=jointPilots[f.id],r=byID(partnerRoutes,id),p=study(f.study);
 return ['Harran University · Microelectronics Research Group','International pilot proposal · '+f.name[0],'For discussion only. Funding and supervision require separate approval.','',
  f.proposal[0],protocol[0],'Deliverable — '+output[0], '', 'Related work',citation(p),'','Programme to check — '+r.name[0],r.official,
  'Visit planning','https://harranemlab.github.io/microelectronics/en/visits/',''].join('\n')
}
function collaborationDesk(){
 return `<section class="pilotDesk"><h2>${t('Visit our group','Grubumuzu ziyaret edin')}</h2>
  <p>${t('For a research visit, propose a host, dates and one shared experiment. For a potential joint doctorate, identify supervisors at both institutions and check degree rules and agreements with both graduate schools.','Araştırma ziyareti için ev sahibi, tarih ve ortak deney önerin. Ortak doktora olasılığında her iki kurumdan danışman belirleyin. Diploma koşullarını ve protokolleri iki enstitüyle de doğrulayın.')}</p>
  <div class="tools">${fixedPage('visits')}${browse('international/doctorate',t('Doctoral networks','Doktora ağları'))}${downloadLink('files/Research-partners-en.pdf',t('English group brief · PDF','İngilizce grup tanıtımı · PDF'))}</div>
  <h2>${t('Six proposed joint studies','Altı ortak çalışma önerisi')}</h2>
  <div class="pilotRows">${fields.map(f=>{
   const [route,method,output]=jointPilots[f.id],r=byID(partnerRoutes,route);
   return `<details><summary>${t(...f.name)}</summary><h3>${t(...f.proposal)}</h3><p>${t(...method)}</p>
    <p><strong>${t('Deliverable','Beklenen çıktı')}</strong> · ${t(...output)}</p>
    <div class="tools"><button class="textlink" type="button" data-pilot="${f.id}">${t('English proposal','İngilizce öneri')} · TXT</button>${browse('international/'+route,t(...r.name))}${recordLink(study(f.study),t('Related work','İlgili yayın'),'textlink')}</div></details>`
  }).join('')}</div>
  <p>${t('Selected catalogue','Seçili katalog')} · ${people.length} ${t('researchers','araştırmacı')} · ${papers.filter(p=>p.doi).length} ${t('articles','makale')} · ${papers.filter(p=>p.degree).length} ${t('theses','tez')}</p>
  <div class="tools">${topicLinks(['report','impact'])}${browse('activities/awards',t('Awards','Ödüller'))}${browse('activities/patents',t('Patents','Patentler'))}${browse('projects/drone',t('Technology transfer','Teknoloji transferi'))}</div>
 </section>`
}

function internationalPage(){
 const chosen=partnerRoutes.find(r=>r.id===part),filter=Object.hasOwn(partnershipKinds,part)?part:'all';
 const routes=chosen?[chosen]:partnerRoutes.filter(r=>filter==='all'||r.kind===filter);
 return `<div class="wrap inner partnerHub"><div class="hubIntro"><div>${intro(t('Identify a partner, check the programme and prepare a first enquiry. These are research ideas. Participation, supervision and funding require separate approval.','Bir ortaklık yolu seçin, programı kontrol edin ve ilk görüşme talebinizi hazırlayın. Çalışmalar öneri aşamasındadır. Katılım, danışmanlık ve finansman ayrıca onay gerektirir.'))}
 <p class="fine">${t('Sources checked on 27 December 2026. Confirm eligibility, dates and local deadlines with the programme.','Kaynaklar 27 Aralık 2026 tarihinde kontrol edildi. Uygunluk, tarihler ve yerel son başvuru saatleri için resmî duyuruyu inceleyin.')}</p></div>
 <div class="hubLinks">${fixedPage('briefs')}${fixedPage('portfolio')}${outlet('https://ec.europa.eu/info/funding-tenders/opportunities/portal/',t('EU Funding & Tenders','AB çağrı portalı'))}</div></div>
 ${!part?collaborationDesk():''}
 <div class="switchRow">${Object.entries(partnershipKinds).map(([key,label])=>nav('international'+(key==='all'?'':'/'+key),t(...label),'pillChoice',!chosen&&filter===key)).join('')}</div>
 <div class="partnerCards">${routes.map(cooperationCard).join('')}</div><div class="tools">${topicLinks(['world','national','visits','contact'])}</div></div>`
}

function cooperationCard(r){
 const status=dateWindow(r),names={past:['Closed period','Süre sona erdi'],guide:['Check the programme','Program koşullarına bakın'],current:['Within the call period','Çağrı dönemi'],deadline:['Check today’s cutoff','Son saati kontrol edin'],indicative:['Provisional dates','Geçici takvim'],future:['Upcoming','Yaklaşan çağrı']};
 const windowLabel=r.end?`<p class="proDates">${fullDate(r.start)} – ${fullDate(r.end)}</p>
 ${status==='past'?'':`<div class="callSchedule"><button type="button" data-call-calendar="${r.id}" class="textlink">${ico('calendar',18)}${t('Add deadline to calendar','Son günü takvime ekle')} · ICS<span class="forAT"> · ${t(...r.name)}</span></button>
 <small>${t('All-day entry. Check the exact closing time with the programme.','Tüm gün etkinliği. Son başvuru saatini kurumdan doğrulayın.')} ${callReminderText(r)}</small></div>`}`:'';
 const q='apply/'+(r.kind==='mobility'?'visit':r.id==='postdoc'?'postdoc':'joint')+'?person='+r.team[0]+'&programme='+r.id;
 return `<article class="partnerCard" id="route-${r.id}"><div class="proHead"><span>${t(...partnershipKinds[r.kind])}</span><span class="period ${status}">${t(...names[status])}</span></div>
 <h2>${t(...r.name)}</h2>${windowLabel}<p>${t(...r.goal)}</p>
 <dl><dt>${t('Our proposed contribution','Önerdiğimiz katkı')}</dt><dd>${t(...r.offer)}</dd>
 <dt>${t('Partner sought','Aradığımız ortak')}</dt><dd>${t(...r.need)}</dd></dl>
 <div class="teamNames">${lineUp(r.team)}</div><div class="tools">${outlet(r.official,t('Official source','Resmî kaynak'))}${status==='past'?'':browse(q,t('Draft an enquiry','Görüşme talebi hazırla'))}</div></article>`
}

function callReminderDays(r,day=today()){
 const remaining=(Date.parse(r.end)-Date.parse(day))/86400000;
 return [7,1].filter(days=>days<remaining)
}
function callReminderText(r){
 const days=callReminderDays(r).join(t(' and ',' ve '));
 if(!days)return '';
 return t('Reminder '+days+(days==='1'?' day':' days')+' before the deadline.', 'Son günden '+days+' gün önce anımsatma.')
}
function callCalendar(r,day=today()){
 // End is a calendar date only. Never infer a closing hour or local time zone.
 if(!r?.end||day>r.end)return '';
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z');
 const date=r.end.replaceAll('-','');
 const next=new Date(Date.parse(r.end)+86400000).toISOString().slice(0,10).replaceAll('-','');
 const safe=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\r\n?|\n/g,'\\n');
 const label=safe(t(...r.name)+' · '+(r.provisional?t('Provisional deadline','Geçici son başvuru tarihi'):t('Deadline','Son başvuru tarihi')));
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Harran Microelectronics//International Calls//EN','CALSCALE:GREGORIAN',
  'BEGIN:VEVENT','UID:call-'+r.id+'-'+date+'@harranemlab.github.io','DTSTAMP:'+stamp,
  'DTSTART;VALUE=DATE:'+date,'DTEND;VALUE=DATE:'+next,'SUMMARY:'+label,
  'DESCRIPTION:'+safe(t('Check the date, exact closing time and eligibility at the official source.','Tarihi, son başvuru saatini ve uygunluk koşullarını resmî kaynaktan doğrulayın.')),
  'URL:'+r.official,'TRANSP:TRANSPARENT','STATUS:'+(r.provisional?'TENTATIVE':'CONFIRMED')];
 for(const days of callReminderDays(r,day))lines.push('BEGIN:VALARM','TRIGGER:-P'+days+'D','ACTION:DISPLAY','DESCRIPTION:'+label,'END:VALARM');
 lines.push('END:VEVENT','END:VCALENDAR','');
 const encoder=new TextEncoder();
 const fold=line=>{
  let width=0,out='';
  for(const ch of line){
   const bytes=encoder.encode(ch).length;
   if(width+bytes>75){out+='\r\n ';width=1}
   width+=bytes;out+=ch
  }
  return out
 };
 return lines.map(fold).join('\r\n')
}
function bindCallCalendar(){
 for(const button of $$('[data-pilot]'))button.onclick=()=>{
  const f=field(button.dataset.pilot);
  downloadFile(pilotBrief(f),'Harran-pilot-'+f.id+'-en.txt','text/plain')
 };
 for(const button of $$('[data-call-calendar]'))button.onclick=()=>{
  const route=byID(partnerRoutes,button.dataset.callCalendar),ics=callCalendar(route);
  if(ics)downloadFile(ics,'Harran-'+route.id+'-'+lang+'.ics','text/calendar');
  else{button.disabled=true;button.textContent=t('Period closed','Süre sona erdi')}
 }
}

function portfolioPage(){
 const chosen=selectedAreas();
 return `<div class="wrap inner composePack">
 <div class="hubIntro"><div>${intro(t('Select one or more areas. Each page includes contacts, two catalogue records, a technical application and an idea for collaboration.','Bir veya birkaç alan seçin. Her sayfada ilgili kişiler, katalogdan iki çalışma, teknik bir uygulama ve bir iş birliği önerisi yer alır.'))}
 <p class="fine">${t('The PDF is assembled on your device in the language of this page.','PDF, sayfanın dilinde ve cihazınızda hazırlanır.')}</p></div>
 <div class="hubLinks">${fixedPage('technical')}${fixedPage('international')}${downloadLink('files/Portfolio-'+lang+'.pdf',t('All six areas · PDF','Altı alanın tamamı · PDF'))}</div></div>
 <form id="portfolioForm"><fieldset><legend>${t('Research areas','Araştırma alanları')}</legend><div class="areaChoices">${fields.map(f=>`<label><input type="checkbox" name="area" value="${f.id}"${chosen.some(r=>r[0]===f.id)?' checked':''}><span>${ico(({analog:'chip',fractional:'wave',rf:'radio',agriculture:'leaf',power:'bolt',signals:'grid'})[f.id],23)} ${t(...f.name)}</span></label>`).join('')}</div></fieldset>
 <div class="packBar"><button id="getPack" type="submit" class="btn primary"${chosen.length?'':' disabled'}>${ico('export',18)}${t('Download my PDF','PDF indir')}</button>
 <button type="button" id="chooseAll" class="textlink">${t('Select all','Tümünü seç')}</button><button type="reset" class="textlink">${t('Clear','Temizle')}</button>
 <button id="sharePack" type="button" class="textlink"${chosen.length?'':' disabled'}>${ico('link',16)}${t('Copy selection link','Seçim bağlantısını kopyala')}</button>
 <span role="status" id="packStatus">${packCount(chosen)}</span></div></form>
 <div id="selectionPreview" class="partnerCards">${selectedSections(chosen)}</div></div>`
}

function selectedSections(rows){
 return rows.map(([id,refs,initiative])=>{
  const f=field(id),proposal=byID(initiatives,initiative);
  return `<section class="selectionCard"><div class="kicker">${t('Research area','Araştırma alanı')}</div><h2>${researchLink(f,t(...f.name),'')}</h2>
   <p>${lineUp(f.members)}</p><ul class="workLines">${refs.map(k=>compactWork(study(k))).join('')}</ul>
   <h3>${t('Technical capabilities','Teknik yetkinlikler')}</h3><p>${casebook.filter(row=>row[0]===id).map(row=>nav('technical/'+id+'?pilot='+row[1],t(...row[4]),'study')).join(' · ')}</p>
   <h3>${t('Project idea','Proje önerisi')}</h3>${browse('ideas/'+proposal.id,t(...proposal.name))}</section>`
 }).join('')
}

function bindPortfolio(){
 const form=$('#portfolioForm'),out=$('#packStatus'),go=$('#getPack'),share=$('#sharePack');
 let generating=false;
 const change=()=>{
  const ids=[...form.querySelectorAll('[name=area]:checked')].map(e=>e.value);
  query=new URLSearchParams();if(ids.length)query.set('areas',ids.join(','));
  const pageURL=new URL(location.href);pageURL.hash='portfolio'+(ids.length?'?'+query.toString():'');
  history.replaceState(null,'',pageURL);
  const selected=selectedAreas();go.disabled=generating||!selected.length;share.disabled=!selected.length;
  $('#selectionPreview').innerHTML=selectedSections(selected);out.textContent=packCount(selected)
 };
 const toggle=bool=>{for(const entry of form.elements.area)entry.checked=bool;change()};
 form.onchange=change;form.onreset=e=>{e.preventDefault();toggle(false)};$('#chooseAll').onclick=()=>toggle(true);
 share.onclick=()=>copy(groupSite+lang+'/portfolio/#portfolio?'+query.toString());
 form.onsubmit=async e=>{
  e.preventDefault();const ids=selectedAreas().map(r=>r[0]),language=lang;
  if(!ids.length||generating)return;
  generating=true;go.disabled=true;form.querySelector('fieldset').disabled=true;
  out.textContent=t('Preparing PDF…','PDF hazırlanıyor…');
  try{
   const result=await fetch(base+'data/portfolio-'+language+'.json?v=20261227');
   if(!result.ok)throw Error('data');
   const blob=assemblePortfolio(await result.json(),ids);
   if(!form.isConnected)return;
   const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Harran-'+language+'-'+ids.join('-')+'.pdf';
   document.body.append(link);link.click();link.remove();eventData('portfolio_download','','pdf',ids.length);setTimeout(()=>URL.revokeObjectURL(link.href),30000);
   out.textContent=packCount(selectedAreas())+' · '+t('PDF ready','PDF hazır')
  }catch{out.textContent=t('PDF could not be created. Print the preview or use the full PDF above.','PDF hazırlanamadı. Önizlemeyi yazdırabilir veya üstteki tam PDF’yi indirebilirsiniz.')}
  finally{generating=false;form.querySelector('fieldset').disabled=false;go.disabled=!selectedAreas().length}
 }
}

function assemblePortfolio(pack,ids){
 const pages=[...new Set(ids)].map(id=>pack.pages[id]);
 if(!pages.length||pages.some(p=>!p))throw Error('area');
 const parts=[],offsets=[],encoder=new TextEncoder();let byte=0;
 function append(s){const bytes=typeof s==='string'?encoder.encode(s):s;parts.push(bytes);byte+=bytes.length}
 function obj(i,bytes){offsets[i]=byte;append(i+' 0 obj\n');append(bytes);append('\nendobj\n')}
 append('%PDF-1.5\n%âãÏÓ\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R /Lang ('+pack.lang+') >>');
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map(p=>p.ref+' 0 R').join(' ')+'] >>');
 const refs=new Set(pages.flatMap(p=>p.deps));
 for(const i of [...refs].sort((a,b)=>a-b))obj(i,Uint8Array.from(atob(pack.parts[i]),x=>x.charCodeAt(0)));
 const start=byte,free=[];
 for(let i=0;i<offsets.length;i++)if(!offsets[i])free.push(i);
 append('xref\n0 '+offsets.length+'\n');
 for(let i=0;i<offsets.length;i++){
  const addr=offsets[i]||free[free.indexOf(i)+1]||0;
  append(String(addr).padStart(10,'0')+(i===0?' 65535 f \n':offsets[i]?' 00000 n \n':' 00000 f \n'))
 }
 append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'})
}

function partnerships(){
 const routes=[
 [['Research visit','Araştırma ziyareti'],['Suggest dates, a host researcher and one experiment with a clear output. Indicate the equipment or data you would bring.','Tarih aralığını, görüşmek istediğiniz araştırmacıyı ve somut çıktısı olan bir deneyi belirtin. Getirebileceğiniz cihazları veya verileri yazın.']],
 [['Postdoctoral research','Doktora sonrası araştırma'],['Share a short CV, two relevant works, a one-page plan and a possible funding route. Contact the group before naming a host.','Kısa özgeçmiş, ilgili iki çalışma, bir sayfalık plan ve olası destek kaynağını paylaşın. Ev sahibi araştırmacıyı belirtmeden önce ekiple görüşün.']],
 [['TÜBİTAK collaboration','TÜBİTAK iş birliği'],['A possible joint study would compare a microwave soil sensor against reference moisture measurements. Partners could contribute controlled samples, reference instruments or field validation.','Olası bir ortak çalışmada mikrodalga toprak sensörü referans nem ölçümleriyle karşılaştırılabilir. Ortaklar kontrollü numune, referans cihaz ya da saha doğrulaması sağlayabilir.'],'soil','https://tubitak.gov.tr/'],
 [['European partnerships','Avrupa Birliği ortaklıkları'],['One possible work package would compare solar tracking methods across sites. We welcome discussions with partners who can contribute field sequences, independent testing or power converters.','Önerilen iş paketinde farklı sahalardaki güneş enerjisi izleme yöntemleri karşılaştırılabilir. Saha verisi, bağımsız sınama veya güç dönüştürücüsü sağlayabilecek ekiplerle görüşebiliriz.'],'solar','https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home']
 ];
 return `<div class="wrap inner"><div class="tools">${guide()}${topicLinks(['national','roadmap','apply'])}${guide('ideas')}${guide('world')}${brochure()}</div>
 ${intro(t('Explore a visit or a joint proposal with the Microelectronics Research Group in Şanlıurfa, Türkiye. These are discussion routes. Funding, formal invitations and appointments require separate approval.','Şanlıurfa’daki Mikroelektronik Araştırma Grubu ile bir ziyaret veya proje önerisi planlayabilirsiniz. Bunlar görüşme konularıdır. Finansman, resmî davet ve görevlendirme ayrıca değerlendirilir.'))}
 <div class="questiongrid">${routes.map(([name,desc,id,url])=>`<article class="question"><h2>${t(...name)}</h2><p>${t(...desc)}</p><div class="tools">${id?browse('ideas/'+id,t('Project concept','Proje fikri')):browse('members',t('Find a researcher','Araştırmacı bul'))}
 ${url?outlet(url,t('Official portal','Resmî portal')):''}
 ${compose(lead,t(...name)+' · '+group(),t('Contact the PI','Yürütücüye yaz'),t('Dear Prof. Kırçay,\n\nInstitution and role\n\nResearch question\n\nContribution and dates\n\nFunding route, if known\n','Sayın Prof. Dr. Kırçay,\n\nKurum ve görev\n\nAraştırma sorusu\n\nKatkı ve tarihler\n\nVarsa destek kaynağı\n'))}</div></article>`).join('')}</div>
 ${topicLinks(['visits','ideas','expertise'])}${subhead(t('Before you contact us','İlk görüşmeden önce'),'mail')}<p>${t('Send only information you can share. The links open a draft to Prof. Dr. Ali Kırçay. Current students can start with our suggestions by study level.','Yalnızca paylaşabileceğiniz bilgileri yazın. Bağlantılar Prof. Dr. Ali Kırçay için e-posta taslağı açar. Öğrenciler, eğitim düzeylerine göre konu önerilerinden başlayabilir.')}</p><div class="tools">${guide('students')}${guide('industry')}</div></div>`
}

function ideaPanel(c){
 return `<article class="question"><div class="kicker">${t('Proposed collaboration','İş birliği önerisi')}</div><h2>${t(...c.name)}</h2>
 <p class="challenge-q">${t(...c.q)}</p><span class="credits">${t('Potential team','Önerilen ekip')} · ${lineUp(c.team)}</span>
 <dl><dt>${t('First experiment','İlk deney')}</dt><dd>${t(...c.pilot)}</dd><dt>${t('Target output','Hedeflenen çıktı')}</dt><dd>${t(...c.out)}</dd></dl>
 <div class="tools">${c.team.map(id=>{return browse('questions/'+id,bareName(member(id)))}).join('')}</div>
 <div class="tools">${({soil:['soil','resonator'],bio:['biomedical'],readout:['resonator','genetic'],solar:['solar','pv-thesis'],resonance:['cheby','resonator'],optimisation:['genetic','cheby']})[c.id].map(ref=>{const p=study(ref);return outlet(url(p),bareName(member(p.members[0]))+' · '+p.date.slice(0,4))}).join('')}
 ${compose(lead,t(...c.name),t('Discuss with the group leader','Yürütücüyle görüş'),t('Dear Prof. Kırçay,\n\nI am interested in the following question.\n','Sayın Prof. Dr. Kırçay,\n\nŞu araştırma sorusuyla ilgileniyorum.\n')+t(...c.q)+'\n\n'+t('Our proposed contribution and available data','Önerdiğimiz katkı ve mevcut veriler')+'\n')}</div></article>`
}

function openQuestions(){
 const select=initiatives.find(c=>c.id===part);
 return `<div class="wrap inner"><div class="tools">${topicLinks(['questions','expertise'])}${guide('partners')}${guide('students')}</div>
 ${intro(t('Six proposed studies connecting the group’s research areas. Teams and experiments are suggestions for discussion. Participation and funding have yet to be agreed.','Grubun araştırma alanlarını buluşturan altı araştırma önerisi. Ekipler ve deneyler görüşme için önerilmiştir. Katılım ve finansman henüz kesinleşmemiştir.'))}
 <div class="tabs">${nav('ideas',t('All proposals','Tüm öneriler'),'',!select)}${initiatives.map(c=>nav('ideas/'+c.id,c.id==='optimisation'?t('Optimisation','Eniyileme'):t(...field(c.area).name),'',select===c)).join('')}</div>
 <div class="questiongrid${select?' single':''}">${(select?[select]:initiatives).map(ideaPanel).join('')}</div></div>`
}

function technicalPage(){
 const byField=casebook.filter(r=>!field(part)||r[0]===part),pilot=byField.find(r=>r[1]===param('pilot')),relevant=pilot?[pilot]:byField;
 return `<div class="wrap inner">${intro(t('Choose an engineering problem to identify the input, expected deliverable and technical contact. These pilots are proposals. Confirm feasibility, equipment, cost and schedule with the team.','Mühendislik problemini seçerek gerekli girdileri, beklenen çıktıyı ve ilgili araştırmacıyı inceleyin. Bunlar pilot çalışma önerileridir. Uygulanabilirlik, donanım, maliyet ve takvim ekip ile görüşülür.'))}
 <div class="tools">${downloadLink('files/Industry-'+lang+'.pdf',t('Capability catalogue','Yetkinlik kataloğu')+' · PDF')}${field(part)?browse('portfolio?areas='+part,titleFor('portfolio')):fixedPage('portfolio')}${browse(field(part)?'industry/'+part:'industry',titleFor('industry'))}${topicLinks(['briefs'])}${browse(field(part)?'cases/'+part:'cases',titleFor('cases'))}</div>
 <div class="interestList">${nav('technical',t('All areas','Tüm alanlar'),'choice',!field(part))}${fields.map(f=>nav('technical/'+f.id,t(...f.name),'choice',part===f.id)).join('')}</div>
 <div class="qGrid">${relevant.map(([area,ref,id,sector,name,test,metric])=>{const [need,out]=engineeringInputs[ref];return `<article class="qCard"><div class="kicker">${t(...sector)}</div><h3>${t(...name)}</h3>
 <dl>${[[['Input','Girdi'],need],[['Deliverable','Önerilen çıktı'],out],[['Evaluation','Değerlendirme'],metric]].map(([k,v])=>`<dt>${t(...k)}</dt><dd>${t(...v)}</dd>`).join('')}</dl>
 ${personLink(member(id))}<div class="tools">${browse('industry/'+area,t('Select a contact','İlgili kişiyi seç'))}${recordLink(study(ref),t('Reference','Dayanak çalışma'),'textlink')}${browse('apply/joint?person='+id+'&case='+ref,t('Contact the team','Teknik talep hazırla'))}</div></article>`}).join('')}</div></div>`
}

function briefsPage(){
 return `<div class="wrap inner">${intro(t(...briefNote))}<div class="tools">${fixedPage('international')}${fixedPage('portfolio')}${part?fixedPage('briefs'):''}${topicLinks(['technical','visits'])}${downloadLink('files/Research-partners-en.pdf','Research partner profile · PDF (EN)')}</div>
 <div class="qGrid">${partnershipBriefs.filter(b=>!partnershipBriefs.some(v=>v.id===part)||b.id===part).map(b=>`<article class="qCard"><div class="kicker">${t(...b.name)}</div>
 <h2>${t(...b.title)}</h2><p>${t(...b.question)}</p><dl><dt>${t('Proposed contribution','Önerilen katkı')}</dt><dd>${t(...b.offer)}</dd>
 <dt>${t('Partner sought','Aranan ortak')}</dt><dd>${t(...b.need)}</dd></dl>
 <details><summary>${t('Work plan and deliverables','Çalışma planı ve çıktılar')}</summary><ol>${b.steps.map(s=>`<li>${t(...s)}</li>`).join('')}</ol><p>${t(...b.output)}</p>
 <ul class="workLines">${b.refs.map(id=>compactWork(study(id))).join('')}</ul></details>
 <div class="tools">${['tr','en'].map(l=>downloadLink('files/Proposal-'+b.id+'-'+l+'.pdf',l==='tr'?'Türkçe PDF':'English PDF')).join('')}
 ${browse('apply/joint?person='+b.contact+'&brief='+b.id,t('Draft an enquiry','Görüşme talebi hazırla'))}</div></article>`).join('')}</div></div>`
}

function industryPage(){
 const c=currentCase(),f=field(c.area),p=study(f.study);
 return `<div class="wrap inner">${upLink()}<div class="tools">${browse('technical/'+c.area,titleFor('technical'))}${browse('cases/'+c.area,titleFor('cases'))}${browse('portfolio?areas='+c.area,titleFor('portfolio'))}${topicLinks(['briefs','inventory','funding'])}</div>${intro(t('Choose an engineering challenge to find relevant researchers and prepare an initial discussion. Scope, equipment availability, timing and costs are agreed separately.','İlgili araştırmacıları bulmak ve ilk görüşmeyi hazırlamak için bir mühendislik problemi seçin. Kapsam, cihaz uygunluğu, süre ve maliyet ayrıca görüşülür.'))}
 <div class="tools">${browse('pathways/'+f.id,t('Find an area by keyword','Anahtar sözcükle alan bul'))}</div>
 <div class="challenge"><div class="challenge-nav">${casesIndustry.map(item=>`<a class="station" href="#industry/${item.area}"${item===c?' aria-current="page"':''}>${ico(field(item.area).icon,21)}${t(...item.title)}</a>`).join('')}</div>
 <section><h2>${t(...c.title)}</h2><div class="credits">${lineUp(f.members)}</div>
 <h3>${t('What to bring','Görüşme için gerekli bilgiler')}</h3><p>${t(...c.need)}</p><h3>${t('A possible first study','Olası ilk çalışma')}</h3>
 <p>${t(...c.plan)}</p><div class="tools">${researchLink(f,t('Research area','Araştırma alanı'))}${outlet(url(p),t('Relevant publication','İlgili yayın'))}</div>
 ${services(c.area)}<div class="brief-form">
 <label for="recipient">${t('Who should receive your enquiry?','İletinizi kime yöneltmek istersiniz?')}</label>
 <select id="recipient"><option value="">${t('Select a recipient','Alıcı seçin')}</option>
 <optgroup label="${t('Researchers in this area','Bu alandaki araştırmacılar')}">${f.members.map(id=>`<option value="${id}">${display(member(id))}</option>`).join('')}</optgroup>
 <option value="coordination">${t('General coordination','Genel koordinasyon')} · ${display(member('kircay'))}</option></select>
 <label for="brief">${t('Describe your objective in a sentence','Hedefinizi bir cümleyle anlatın')}</label>
 <textarea id="brief" maxlength="550" rows="3" placeholder="${t('Omit confidential information.','Gizli bilgileri paylaşmayın.')}"></textarea>
 <label for="deliverable">${t('Desired first outcome','İlk aşamada beklenen çıktı')}</label>
 <select id="deliverable">${[t('Feasibility discussion','Yapılabilirlik görüşmesi'),t('Joint research proposal','Ortak araştırma önerisi'),t('Measurement plan','Ölçüm planı'),t('Student project','Öğrenci projesi')].map(a=>`<option>${a}</option>`).join('')}</select>
 <div class="actions"><a class="btn primary" id="draft" aria-disabled="true">${ico('mail',18)}${t('Open email draft','E-posta taslağını aç')}</a><button class="textlink" id="briefclear" type="button">${t('Clear draft','Taslağı temizle')}</button><button class="textlink" id="briefcopy" disabled>${ico('copy',17)}${t('Copy brief','Metni kopyala')}</button></div>
 <p class="fine">${t('A separate draft for each topic stays in this tab until it is cleared, reloaded or closed. Review the draft in your email app before sending it to','Her konunun taslağı yalnızca bu sekmede kalır. Taslağı temizlediğinizde, sekmeyi yenilediğinizde veya kapattığınızda silinir. Göndermeden önce taslağı e-posta uygulamanızda inceleyin. Alıcı')} <span id="recipient-address" role="status">—</span>.</p></div>
 </section></div></div>`
}

// Retain form fields only in this document, never in the URL, analytics or storage.
const industryDrafts=new Map();
function bindIndustry(){
 const c=currentCase(),title=t(...c.title);
 const draft=industryDrafts.get(c.area);
 if(draft){
  $('#recipient').value=draft.to;
  $('#brief').value=draft.text;
  $('#deliverable').selectedIndex=draft.goal
 }
 function prepare(){
  industryDrafts.set(c.area,{to:$('#recipient').value,text:$('#brief').value,goal:$('#deliverable').selectedIndex});
  const id=$('#recipient').value;
  const person=id==='coordination'?member('kircay'):field(c.area).members.includes(id)?member(id):null;
  const address=person?person.id+'@harran.edu.tr':'';
  $('#recipient-address').textContent=address||'—';
  $('#briefcopy').disabled=!address;
  const link=$('#draft');
  link.setAttribute('aria-disabled',String(!address));
  if(!address){link.removeAttribute('href');return ''}
  const name=display(person);
  const lines=[t('Dear '+name+',','Sayın '+name+','),'',t('We would like to discuss a potential collaboration in the following area.','Aşağıdaki konuda bir iş birliği olasılığını görüşmek istiyoruz.'),title,$('#deliverable').value,$('#brief').value.trim(),'',t('Kind regards,','Saygılarımla,')];
  const text=lines.join('\n');
  link.href='mailto:'+address+'?subject='+encodeURIComponent(t('Collaboration','İş birliği')+' — '+title)+'&body='+encodeURIComponent(text);
  return text
 }
 $('#recipient').onchange=prepare;$('#brief').oninput=prepare;$('#deliverable').onchange=prepare;
 $('#briefclear').onclick=()=>{
  $('#recipient').value='';$('#brief').value='';$('#deliverable').selectedIndex=0;prepare();
  industryDrafts.delete(c.area);$('#recipient').focus()
 };
 $('#briefcopy').onclick=()=>copy(prepare());prepare()
}

function sectorCases(){
 const rows=casebook.filter(a=>!field(part)||part===a[0]);
 return `<div class="wrap inner"><div class="tools">${browse(field(part)?'industry/'+part:'industry',titleFor('industry'))}${browse(field(part)?'technical/'+part:'technical',titleFor('technical'))}${topicLinks(['projects','inventory','partners'])}</div>
 ${intro(t('These are proposed pilots based on published work. Each outlines a test and a way to judge its results. Scope, access and costs must be agreed with the team.','Bunlar yayımlanmış çalışmalardan hareketle önerilen pilot çalışmalardır. Her örnekte deney ve değerlendirme ölçütleri yer alır. Kapsam, erişim ve maliyeti ekiple görüşün.'))}
 <div class="interestList">${nav('cases',t('All areas','Tüm alanlar'),'choice',!field(part))}${fields.map(f=>nav('cases/'+f.id,t(...f.name),'choice',part===f.id)).join('')}</div>
 <div class="natCards">${rows.map(([area,ref,id,sector,title,test,metric])=>`<article class="natItem"><div class="kicker">${t(...sector)} · ${t('Pilot proposal','Pilot önerisi')}</div><h3>${t(...title)}</h3>${personLink(member(id))}<p>${t(...test)}</p><p><strong>${t('Evaluate','Ölçütler')}</strong> · ${t(...metric)}</p>
 <div class="tools">${outlet(url(study(ref)),t('Related paper','İlgili makale'))}${browse('apply/joint?person='+id+'&case='+ref,t('Discuss this pilot','Pilot çalışmayı görüş'))}${browse('industry/'+area,t('Technical brief','Teknik talep'))}</div></article>`).join('')}</div></div>`
}

function visitingPage(){
 const formats=[
 [['Research seminar','Araştırma semineri'],['Send a title, a short abstract and proposed dates. Identify a method or open question for the discussion.','Başlık, kısa özet ve uygun tarihleri iletin. Tartışmak istediğiniz yöntemi veya açık problemi belirtin.']],
 [['Short research visit','Kısa araştırma ziyareti'],['Choose a host and a joint experiment. List the necessary equipment, sample access and the test result you would compare.','Bir ev sahibi ve ortak deney belirleyin. Gerekli donanımı, numunelere erişim koşullarını ve karşılaştırılacak ölçüm sonucunu yazın.']],
 [['Research exchange','Araştırma değişimi'],['Propose milestones, complementary responsibilities and a shared output such as a protocol or dataset.','Takvimi, tarafların görevlerini ve ölçüm protokolü ya da veri kümesi gibi ortak çıktıları önerin.']]];
 return `<div class="wrap inner">${intro(t('Plan a visit with a prospective host. Confirm dates, access and funding with both institutions before booking travel. A request carries no guarantee of acceptance or financial support.','Olası ev sahibiyle ziyaretinizi planlayın. Seyahat öncesinde tarihleri, erişim koşullarını ve bütçeyi her iki kurumla doğrulayın. Ziyaret talebi kabul veya maddi destek garantisi vermez.'))}
 <div class="tools">${topicLinks(['expertise','questions','ideas','faq'])}</div>
 <div class="qGrid three">${formats.map(([name,description],i)=>`<article class="qCard"><h3>${t(...name)}</h3><p>${t(...description)}</p>
 ${browse('apply/visit?format='+i,t('Draft a visit request','Ziyaret talebi hazırla'))}</article>`).join('')}</div>
 ${subhead(t('Before the visit','Ziyaret öncesi'),'calendar')}
 <ol class="howTo"><li>${t('Select a researcher and send a short plan with your role, dates and funding route.','Bir araştırmacı seçin. Görevinizi, tarihleri ve bütçe kaynağını içeren kısa bir plan paylaşın.')}</li>
 <li>${t('Agree on laboratory access, data permissions, safety requirements and the proposed output.','Laboratuvar erişimini, veri kullanım izinlerini, güvenlik koşullarını ve beklenen çıktıyı birlikte belirleyin.')}</li>
 <li>${t('Ask the host and your institution for written confirmation. Plan a closing presentation and agree how results can be shared.','Ev sahibinden ve kurumunuzdan yazılı teyit alın. Sonuçların nasıl paylaşılacağını belirleyip bir kapanış sunumu planlayın.')}</li></ol>
 ${subhead(t('Working with your host','Ev sahibiyle çalışma planı'))}
 <div class="visitSteps">
 ${[
  [t('Before you travel','Yola çıkmadan önce'),t('Ask both institutions who issues the invitation and how they record dates, expenses and responsibilities. Confirm your meeting point on the Osmanbey campus with your host.','Davet yazısını kimin düzenleyeceğini, tarihleri, masrafları ve görevleri nasıl kayda alacağınızı iki kurumla görüşün. Osmanbey Yerleşkesi’ndeki buluşma yerini ev sahibinizle netleştirin.'),browse('contact',t('Campus address','Yerleşke adresi'))],
  [t('On arrival','İlk gün'),t('Review the work plan and arrange the required inductions. Agree on file formats, test conditions and a shared record of changes.','Çalışma planını gözden geçirin, gerekli eğitimleri planlayın. Dosya biçimlerini ve deney koşullarını belirleyin. Değişiklikler için ortak bir kayıt tutun.'),browse('inventory',t('Discuss equipment needs','Donanım gereksinimlerini incele'))],
  [t('Before departure','Ayrılmadan önce'),t('Review results with the host. Agree who will keep the files, which findings can be shared and when to meet again.','Sonuçları ev sahibiyle değerlendirin. Dosyaları kimin saklayacağını, hangi bulguların paylaşılabileceğini ve sonraki görüşmenin tarihini belirleyin.'),browse('data',t('Data and sources','Veriler ve kaynaklar'))]
 ].map(([name,description,link])=>`<article><h3>${name}</h3><p>${description}</p>${link}</article>`).join('')}</div>
 ${subhead(t('Funding and mobility information','Destek ve hareketlilik bilgileri'))}
 <div class="tools">${supportRoutes.filter(r=>r[0]==='visit').map(r=>outlet(r[4],t(...r[2]))).join('')}${topicLinks(['international','funding','national','world'])}</div></div>`
}

function funding(){
 return `<div class="wrap inner">
 <div class="tools">${browse('students/msc',t('MSc topics','Yüksek lisans konuları'))}${browse('students/phd',t('PhD topics','Doktora konuları'))}${topicLinks(['finder','partners','apply'])}</div>
 <section class="panel noticeBox"><div class="kicker">${t('Group vacancies','Grup ilanları')}</div>
 <h2>${t('No confirmed vacancy is listed here.','Bu sayfada doğrulanmış açık kadro ilanı bulunmuyor.')}</h2>
 <p>${t('The thesis topics are proposals. Formal admissions, funding and host approval are separate decisions. Check current dates and quotas with the Graduate School.','Tez konuları öneridir. Kabul, burs ve ev sahibi onayı ayrı değerlendirilir. Güncel tarihleri ve kontenjanları enstitüden doğrulayın.')}</p>
 <div class="tools">${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}${browse('news/calendar',t('Academic calendar','Akademik takvim'))}</div></section>
 ${subhead(t('Funding and mobility programmes','Burs ve hareketlilik programları'))}
 <p>${t('These are programme references. Follow the official link to see whether a call is open and who can apply.','Aşağıda programlar listelenmiştir. Açık çağrıları ve başvuru koşullarını ilgili kurumun sayfasından kontrol edin.')}</p>
 <div class="natCards">${supportRoutes.map(([kind,role,provider,task,link])=>`<article class="natItem"><div class="kicker">${t(...role)}</div><h3>${t(...provider)}</h3><p>${t(...task)}</p><div class="tools">${outlet(link,t('Official programme','Resmî program'))}${browse('apply/'+kind,t('Discuss with the group','Grupla görüş'))}</div></article>`).join('')}</div></div>`
}

function proposalForm(){
 const author=member(param('question'));
 const topic=topicInfo(part,param('topic'));
 const m=member(param('person'))||(author&&!author.phdSupervisors?author:people[0]);
 const kind=Object.hasOwn(applicationKinds,part)?part:'visit';
 const input=(id,label,limit,large=false)=>`<label>${label}${large?`<textarea rows="4" name="${id}" maxlength="${limit}" required></textarea>`:`<input type="text" name="${id}" maxlength="${limit}" required>`}</label>`;
 return `<div class="wrap inner"><div class="tools">${topicLinks(['finder','students','partners'])}</div>
 ${intro(t('Prepare an initial research enquiry. Review the draft before sending it from your email account. Formal degree applications go through the Graduate School.','Araştırma talebinizi hazırlayın. Taslağı inceleyip kendi e-posta hesabınızdan gönderebilirsiniz. Resmî lisansüstü başvurularınızı enstitü üzerinden yapın.'))}
 <div class="duo applyWrap"><form id="applyForm" class="panel">
 <label>${t('Purpose','Başvuru türü')}<select name="kind">${Object.entries(applicationKinds).map(([key,words])=>`<option value="${key}" ${kind===key?'selected':''}>${t(...words)}</option>`).join('')}</select></label>
 <label>${t('Recipient','Alıcı')}<select name="who">${people.map(p=>`<option value="${p.id}" ${p===m?'selected':''}>${display(p)}${p.id==='kircay'?' · PI':''}</option>`).join('')}</select></label>
 ${input('fullname',t('Full name','Ad ve soyad'),65)}${input('institution',t('Institution and current role','Kurum ve mevcut görev'),96)}
 ${input('goal',t('Research question and proposed method','Araştırma sorusu ve yöntem'),topic?900:465,true)}
 ${topic?`<div class="thesisDraft"><button id="addThesisPlan" type="button" class="textlink">${ico('plus',17)}${t('Add the proposed question and method','Önerilen soruyu ve yöntemi ekle')}</button>
 <small role="status" id="planNote">${t('Edit the text to describe your own contribution.','Metni kendi katkınızı da açıklayacak şekilde düzenleyin.')}</small></div>`:''}
 ${input('time',t('Preferred dates and duration','Tarih aralığı ve süre'),70)}
 <div class="tools"><button class="btn primary" type="submit">${t('Prepare draft','Taslağı hazırla')}</button><button class="textlink" type="reset">${t('Clear','Temizle')}</button></div></form>
 <aside><h2>${t('Before sending','Göndermeden önce')}</h2><p>${t('Explain the expected output and how you would contribute. For a visit, mention any funding arrangements. Do not include identity numbers or confidential data.','Beklediğiniz çıktıyı ve katkınızı açıklayın. Ziyaret için varsa finansman planını belirtin. Kimlik numarası veya gizli bilgi girmeyin.')}</p>
 <p>${t('The site does not store or transmit the form. Opening a draft transfers the text to your email application. A proposal does not confirm admission, a position or funding.','Site form bilgilerini kaydetmez veya göndermez. E-posta taslağını açtığınızda metin e-posta uygulamasına aktarılır. Bu talep kabul, kadro veya burs garantisi sağlamaz.')}</p>
 ${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}
 <div id="draftPane" hidden><h3 id="draftWho"></h3><pre id="draftText" tabindex="-1"></pre><div class="tools">
 <a id="draftMail" class="btn primary">${t('Open email','E-postayı aç')}</a><button class="textlink" id="copyDraft">${t('Copy','Kopyala')}</button><button id="saveDraft" class="textlink">${t('Download TXT','TXT indir')}</button>
 </div></div></aside></div></div>`
}

function bindProposal(){
 const form=$('#applyForm'),pane=$('#draftPane');
 const opportunity=collaborationOptions.find(a=>a[0]===param('opportunity'));
 const item=researchQuestions.find(r=>r[0]===param('question'));
 if(opportunity)form.elements.goal.value=t(...opportunity[1])+'\n'+t('Our contribution','Katkımız')+'\n';
 if(item)form.elements.goal.value=t(...item[3])+'\n'+t(...item[5]);
 const formats=[['Research seminar','Araştırma semineri'],['Short research visit','Kısa araştırma ziyareti'],['Research exchange','Araştırma değişimi']];
 if(part==='visit'&&/^[0-2]$/.test(param('format')))form.elements.goal.value=t(...formats[Number(param('format'))])+'\n';
 const theme=themes.find(row=>row[0]===param('theme')),brief=partnershipBriefs.find(b=>b.id===param('brief'));
 if(theme)form.elements.goal.value=t(...theme[5])+'\n'+t(...theme[6]);
 if(brief)form.elements.goal.value=t(...brief.title)+'\n'+t(...brief.question);
 const programme=partnerRoutes.find(r=>r.id===param('programme'));
 if(programme)form.elements.goal.value=t(...programme.name)+'\n'+t(...programme.goal)+'\n'+t('Our contribution','Katkımız')+'\n';
 const area=field(param('area'));if(area)form.elements.goal.value=t(...area.name)+'\n'+t(...area.proposal)+'\n';
 const chosen=Object.hasOwn(thesisTopics,part)&&thesisTopics[part].find(r=>r[0]===param('topic'));
 const pilot=casebook.find(r=>r[1]===param('case'));if(pilot)form.elements.goal.value=t(...pilot[4])+'\n'+t(...pilot[5]);
 if(chosen){
  const goal=form.elements.goal;
  goal.value=t(...chosen[2])+'\n';
  $('#addThesisPlan').onclick=()=>{
   const extra=[t(...chosen[3]),t(...chosen[4])].filter(line=>!goal.value.includes(line));
   const next=[goal.value.trim(),...extra].filter(Boolean).join('\n')+'\n';
   const note=$('#planNote');
   if(next.length>goal.maxLength){
    note.textContent=t('Shorten the draft before adding the question and method.','Soruyu ve yöntemi eklemek için önce taslağı kısaltın.');
    return
   }
   goal.value=next;
   clear();
   note.textContent=t('Question and method included. Add your own contribution.','Soru ve yöntem eklendi. Kendi katkınızı açıklayın.');
   goal.focus();
   goal.setSelectionRange(next.length,next.length)
  }
 }
 const challenge=byID(groupChallenges,param('challenge'));
 if(challenge)form.elements.goal.value=t(...challenge.title)+'\n'+t(...challenge.question)+'\n';
 const clear=()=>{pane.hidden=true;$('#draftText').textContent='';$('#draftMail').removeAttribute('href');$('#draftWho').textContent=''};
 form.oninput=clear;form.onreset=clear;
 form.onsubmit=e=>{
  e.preventDefault();
  const formData=Object.fromEntries(new FormData(form));
  for(const [k,v] of Object.entries(formData))if(!v.trim()){form.elements[k].value='';form.reportValidity();return}
  const d=formatDraft(formData),full=d.to+'\n'+d.subject+'\n\n'+d.message;
  pane.hidden=false;$('#draftWho').textContent=d.to;$('#draftText').textContent=d.message;$('#draftMail').href=d.href;
  $('#saveDraft').onclick=()=>downloadFile(full,'Harran-'+formData.kind+'.txt','text/plain');
  $('#copyDraft').onclick=()=>copy(full);$('#draftText').focus()
 }
}

function formatDraft(data){
 const who=member(data.who)||people[0],subject=t(...applicationKinds[data.kind])+' · '+group();
 const message=[t('Dear ','Sayın ')+display(who)+',',data.fullname+' · '+data.institution,subject,data.goal,t('Proposed timing','Önerilen dönem')+' · '+data.time,t('Best regards,','Saygılarımla,')+'\n'+data.fullname].join('\n\n');
 const to=who.id+'@harran.edu.tr';
 return {to,message,subject,href:'mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message)}
}
