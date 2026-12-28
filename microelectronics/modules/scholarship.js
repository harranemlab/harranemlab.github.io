'use strict';
function publications(){
 const values=(key,items)=>items.map(([v,label])=>`<option value="${esc(v)}"${param(key)===v?' selected':''}>${esc(label)}</option>`).join('');
 const select=(id,label,items)=>`<label>${label}<select name="${id}" id="${id}">${values(id,items)}</select></label>`;
 const years=Array.from(new Set(papers.map(p=>p.date.slice(0,4)))).sort().reverse();
 return `<div class="wrap inner">
 <div class="tools relation">${topicLinks(['methods','review','highlights','impact','feeds'])}</div>
 <form id="filters" class="find"><label class="wide">${ico('search',20)}<input name="q" id="q" type="search" maxlength="200" aria-label="${t('Search publications','Yayınlarda ara')}" placeholder="${t('Search by topic, title, author, journal or DOI','Konu, başlık, yazar, dergi veya DOI ara')}" value="${esc(param('q'))}"></label>
 ${select('member',t('Researcher','Araştırmacı'),[['',t('All researchers','Tüm araştırmacılar')],...people.map(m=>[m.id,display(m)])])}
 ${select('area',t('Research area','Araştırma alanı'),[['',t('All areas','Tüm alanlar')],...fields.map(f=>[f.id,t(...f.name)])])}
 ${select('year',t('Year','Yıl'),[['',t('All years','Tüm yıllar')],...years.map(y=>[y,y])])}
 ${select('kind',t('Type','Tür'),[['',t('All works','Tüm çalışmalar')],['articles',t('Articles','Makaleler')],['theses',t('Theses','Tezler')]])}
 ${select('method',t('Main method','Ana yöntem'),[['',t('All methods','Tüm yöntemler')],...Object.entries(methodTypes).map(([id,label])=>[id,t(...label)])])}
 </form>
 <details class="qNote"><summary>${t('How are studies classified?','Yöntemler nasıl sınıflandırıldı?')}</summary><p>${t('Each record has one primary method based on its published description. Hardware or field trials, numerical models, analysis of existing observations and reviews are grouped separately. A study can use additional methods.','Her kaydın yayımlanan açıklamasına göre bir ana yöntem seçildi. Donanım veya saha deneyi, sayısal modelleme, mevcut verilerin çözümlenmesi ve derlemeler ayrı gruplardadır. Çalışmada başka yöntemler de kullanılmış olabilir.')}</p></details>
 <div class="summary"><span id="resultcount" role="status"></span><span id="pair"></span><button id="reset">${t('Clear filters','Filtreleri temizle')}</button></div>
 <div class="tools export"><button id="allris">${ico('export',17)}${t('Export results','Sonuçları indir')} · RIS / EndNote</button><button id="allbib">${ico('export',17)}BibTeX</button>
 ${nav('members/network',ico('network',17)+t('Co-authorship','Ortak yazarlık'))}<button data-share>${ico('link',16)}${t('Copy link','Bağlantıyı kopyala')}</button></div>
 <details class="cross" id="metadata-panel"><summary>${t('Update publication details via Crossref','Crossref ile yayın bilgilerini güncelle')}</summary>
 <p>${t('Check the volume, issue and pages for the filtered articles. This browser sends only the DOIs to Crossref and saves the results for seven days. The original catalogue stays available.','Süzülen makalelerin cilt, sayı ve sayfa bilgilerini kontrol edin. Tarayıcı Crossref’e yalnızca DOI numaralarını gönderir ve sonuçları yedi gün saklar. Özgün katalog erişilebilir kalır.')}</p>
 <div class="tools"><button id="refresh">${t('Check filtered articles now','Süzülen makaleleri şimdi kontrol et')}</button><label><input type="checkbox" id="enable"${autoSync?' checked':''}>${t('Automatically update all articles weekly when I visit this page','Bu sayfayı ziyaret ettiğimde tüm makaleleri haftada bir güncelle')}</label></div>
 <p role="status" id="crossStatus">${esc(refreshNote)}</p></details><section class="papers" id="results"></section><section id="reviewedList"></section></div>`
}

function showList(){
 const list=selection();
 $('#resultcount').textContent=t(`${list.length} of ${papers.length} records`,`Gösterilen yayınlar · ${list.length} / ${papers.length}`);
 $('#results').innerHTML=list.length?list.map(p=>paper(p)).join(''):`<p class="empty">${t('No records match these filters. Try removing a filter.','Bu ölçütlere uygun kayıt bulunamadı. Bir filtreyi kaldırarak tekrar deneyin.')}</p>`;
 $('#allris').disabled=$('#allbib').disabled=!list.length;
 $('#refresh').disabled=refreshing||!list.some(p=>p.doi);
 const other=member(param('coauthor'));
 $('#pair').innerHTML=other?`<button class="tag" id="dropPair">${t('Co-author','Ortak yazar')} · ${display(other)} ${ico('close',16)}</button>`:'';
 if(other)$('#dropPair').onclick=()=>{query.delete('coauthor');updateQuery()}
}

function bindPublications(){
 showList();
 for(const el of $$('#filters [name]')){
  el.addEventListener(el.name==='q'?'input':'change',()=>{
   if(el.value)query.set(el.name,el.value);else query.delete(el.name);
   if(el.name==='member')query.delete('coauthor');
   updateQuery();
  })
 }
 $('#filters').onsubmit=e=>e.preventDefault();
 $('#reset').onclick=()=>{for(const el of $$('#filters [name]'))el.value='';query=new URLSearchParams();updateQuery();$('#q').focus()};
 $('#allris').onclick=()=>exportPapers(selection(),'ris');
 $('#allbib').onclick=()=>exportPapers(selection(),'bib');
 $('#refresh').onclick=()=>crossref(selection(),true);
 $('#enable').onchange=e=>{autoSync=e.target.checked;setStored(syncKey,autoSync?'1':'0');if(autoSync)crossref(papers)};
 if(autoSync)crossref(papers);
}

function publicationView(){
 const entry=study(part);
 return entry?publicationRecord(entry):publications()
}

function publicationRecord(p){
 const detail=p.degree?degreeLabel(p.degree):t('Journal article','Dergi makalesi');
 const imageID=publishedVisuals[p.id];
 const visual=imageID?figure(imageID):visualSummary(p);
 const facts=[
 [['Authors','Yazarlar'],authorLine(p)],
 [p.degree?['University','Üniversite']:['Journal','Dergi'],esc(p.journal)],
 [p.degree?['Thesis number','Tez numarası']:['Volume, issue or article number','Cilt, sayı veya makale numarası'],esc(p.issue)],
 [p.degree?['Thesis record','Tez kaydı']:['DOI','DOI'],outlet(url(p),esc(p.doi||p.issue))]];
 if(p.supervisor)facts.push([['Supervisor','Danışman'],personLink(member(p.supervisor))]);
 const proj=projects.filter(a=>a.paper===p.id),related=themes.filter(r=>r[4].includes(p.id));
 return `<div class="wrap inner"><article class="recordLayout${visual?' imageRecord':''}"><div><div class="recordType">${detail} · ${esc(p.date)} ${methodBadge(p)}</div>
 <h2 lang="${p.degree||p.id==='soil'||p.language==='tr'?'tr':'en'}">${esc(p.title)}</h2>
 <dl class="citationData">${facts.map(([k,v])=>`<dt>${t(...k)}</dt><dd>${v}</dd>`).join('')}</dl>
 ${tags(p.topics)}<div class="tools"><button data-record="${p.id}">${ico('link',16)}${t('Copy page link','Sayfa bağlantısını kopyala')}</button><button data-cite="${p.id}">${ico('copy',16)}${t('Copy citation','Künyeyi kopyala')}</button><button data-bib="${p.id}">${ico('export',15)}BibTeX</button><button data-ris="${p.id}">${ico('export',15)}RIS / EndNote</button></div>
 <p class="fine">${esc(citation(p))}</p></div>${visual}</article>
 <div class="tools">${fixedPage('publications',t('All records','Tüm yayınlar'))}${browse('explorer?record='+p.id,titleFor('explorer'))}${p.id==='soil'?fixedPage('science'):''}${topicRecords.filter(r=>r.row[1]===p.id).map(r=>topicResult(r)).join(' ')}${p.members.map(id=>personLink(member(id),display(member(id)),'textlink')).join('')}${proj.map(a=>browse('projects/'+a.id,t(...a.title))).join('')}${related.map(r=>themeLink(r)).join('')}</div></div>`
}

function citationBlock(){
 const {rows,known,count}=citationData(filteredImpact());
 const dateLabel=t('Accessed','Erişim');
 const dates=[...new Set(known.map(([,v])=>v.date))].sort();
 const range=dates.length>1?[dates[0],dates.at(-1)].join(' – '):dates[0];
 return `<div id="citationSummary" class="stats">${stats([
 [known.length?num(count):'—',t('Citations to selected articles','Seçili makalelere yapılan atıflar')],
 [known.length+' / '+rows.length,t('Articles with citation data','Atıf bilgisi olan makaleler')],
 [known.length?num(known.filter(([,v])=>v.count>0).length):'—',t('Articles cited at least once','En az bir atıf alan makale')]
 ])}</div><p class="fine">${t('Counts are per article in this selected catalogue. Crossref coverage varies. Blank values are excluded. Totals can include the same citing work for multiple articles.','Atıflar bu seçkideki makaleler için sayılır. Crossref kapsamı yayına göre değişir. Eksik değerler toplama katılmaz. Aynı çalışma birden fazla makaleye atıf yapmış olabilir.')}</p>
 ${range?`<p class="fine"><strong>${t('Crossref access date','Crossref erişim tarihi')} · ${esc(range)}</strong></p>`:''}
 <details id="citeDetails"><summary>${t('Counts and sources by article','Makale bazında atıflar ve kaynaklar')}</summary>${rows.map(([p,v])=>`<div class="citeline"><span>${ex(url(p),esc(p.title),'study')}<small>${dateLabel} · ${v?v.date:'—'} · ${ex(crossUrl(p),'Crossref','study')}</small></span><b>${v?num(v.count):'—'}</b></div>`).join('')}</details>`
}

function refreshCitations(){
 const target=$('#citations');
 if(!target)return;
 const wasOpen=$('#citeDetails')?.open;
 target.innerHTML=citationBlock();
 if(wasOpen)$('#citeDetails').open=true;
 $('#get-counts').disabled=refreshing;
}

function impact(){
 const list=filteredImpact(),who=member(part);
 const articles=list.filter(p=>p.doi),theses=list.filter(p=>p.degree);
 const groups=byYear(list);
 const peak=Math.max(...groups.map(([,a])=>a.length),1);
 return `<div class="wrap inner">${upLink()}
 <div class="station-row"><label for="impact-by">${t('Author','Yazar')}</label><select id="impact-by"><option value="">${t('Entire catalogue','Kataloğun tamamı')}</option>
 ${people.map(m=>`<option value="${m.id}"${m===who?' selected':''}>${display(m)}</option>`).join('')}</select><button data-impact-csv class="textlink">${ico('export',17)}CSV</button></div>
 <div class="stats">${stats([[articles.length,t('Journal articles','Makale')],[theses.length,t('Theses authored','Yazılan tez')],[groups.length,t('Years represented','Kayıt bulunan yıl')]])}</div>
 <p class="fine">${t('Selected works only. A thesis is counted under its author. Choose a year to open the relevant records.','Göstergeler seçili çalışmalarla sınırlıdır. Her tez, yazarının altında sayılır. Kayıtları açmak için bir yıl seçin.')}</p>
 ${subhead(t('Works by publication year','Yıllara göre çalışmalar'),'grid')}
 <div class="legend"><span><i></i>${t('Articles','Makaleler')}</span><span><i style="border-color:#077c70"></i>${t('Theses','Tezler')}</span></div>
 ${groups.map(([y,works])=>listLink({year:y,...(who?{member:who.id}:{})},`<b>${y}</b><span class="bars"><i style="width:${works.filter(p=>p.doi).length/peak*100}%"></i><i style="width:${works.filter(p=>p.degree).length/peak*100}%"></i></span><strong>${works.length}</strong>${ico('arrow',17)}`,'barlink')).join('')}
 ${collabStats(who)}
 ${subhead(t('Citations in Crossref','Crossref atıfları'),'book')}
 ${articles.length?`<div id="citations">${citationBlock()}</div>
 <div class="tools"><button id="get-counts"${refreshing?' disabled':''}>${ico('link',16)}${t('Refresh citation counts','Atıfları güncelle')}</button>${outlet('https://www.crossref.org/services/cited-by/',t('Counting method','Sayım yöntemi'))}</div>
 <div role="status" id="crossStatus">${esc(refreshNote)}</div>
 <p class="fine">${t('Refreshing sends the selected DOIs to Crossref and caches verified results in this browser for seven days.','Güncelleme sırasında seçilen DOI numaraları Crossref’e gönderilir. Doğrulanmış sonuçlar bu tarayıcıda yedi gün saklanır.')}</p>`:intro(t('There are no journal articles with DOIs under this selection.','Bu seçimde DOI numaralı makale bulunmuyor.'))}</div>`
}

function bindImpact(){
 $('#impact-by').onchange=e=>{location.hash='impact'+(e.target.value?'/'+e.target.value:'')};
 if($('#get-counts'))$('#get-counts').onclick=()=>crossref(filteredImpact(),true);
 $('[data-impact-csv]').onclick=()=>downloadCSV([['year','type','title','authors','record','crossref_citations','accessed_date'],...filteredImpact().map(p=>{
  const d=citationInfo(p);return [p.date.slice(0,4),p.degree||'journal',p.title,p.authors,url(p),d?.count??'',d?.date??'']
 })],'impact')
}

function milestones(){
 const data=[...papers,...news.filter(n=>n.category==='transfer')],groups=byYear(data);
 const y=groups.some(([year])=>year===part)?part:'';
 return `<div class="wrap inner">${upLink()}${milestonesIntro()}${intro(t('Browse the selected publications, completed theses and technology transfer milestones of our members. Years refer to the individual works.','Ekip üyelerinin seçili yayınlarını, tamamlanmış tezlerini ve teknoloji transferi çalışmalarını inceleyin. Yıllar ilgili çalışmaların kayıtlarına dayanır.'))}
 <div class="tabs">${nav('timeline',t('All years','Tüm yıllar'),'',!y)}${groups.map(([year])=>nav('timeline/'+year,year,'',y===year)).join('')}</div>
 ${groups.filter(([year])=>!y||y===year).map(([year,items])=>`<section class="milestone"><h2>${year}</h2><div>${items.map(p=>`<article class="chronicle"><div class="kicker">${p.category?t('Technology transfer','Teknoloji transferi'):p.degree?degreeLabel(p.degree):esc(p.journal)}</div><h3>${p.category?ex(p.link,esc(p[lang])):ex(url(p),esc(p.title))}</h3>
 <p>${p.category?esc(t(p.descEn,p.descTr)):lineUp(p.members)}</p></article>`).join('')}
 ${listLink({year},t('Publications in','Yayınlar')+' '+year+' '+ico('arrow',17))}</div></section>`).join('')}</div>`
}

function science(){
 const openIds=['ccii','shelving','sinh','busbar','forest','genetic','multi','universal','vlf','biomedical','soil','resonator','nitrogen','inverters','khn','drawings'];
 const openPapers=papers.filter(p=>openIds.includes(p.id));
 return `<div class="wrap inner">${upLink()}<div class="tools">${topicLinks(['science','data','review','report'])}</div>${intro(t('Reuse the teaching examples, inspect original measurements and follow the source of each dataset. The model outputs are separate from the published experiments.','Öğretici modelleri deneyin, ölçüm noktalarını inceleyin ve veri kaynaklarına ulaşın. Model çıktıları ve yayımlanan deney verileri ayrı sunuluyor.'))}
 <div class="duo panels">
 ${panel(t('Numerical models','Sayısal modeller'),t('Use models.js for the basic calculations. Download both files into one folder for the advanced models. The scripts document units and assumptions.','Temel hesaplamalar için models.js dosyasını kullanın. İleri uygulamalar için iki dosyayı aynı klasöre indirin. Birimler ve varsayımlar kodda açıklanıyor.'),sourceLab()+`<a class="textlink" href="${base}advanced.js" download>${ico('export',16)}advanced.js</a>`+guide('lab'))}
 ${panel(t('Simulation data','Benzetim verileri'),t('Download a table of default settings and calculated values for the seven models. Each experiment can also export your own settings.','Yedi modelin başlangıç ayarlarını ve hesaplanan değerleri tablo olarak indirin. Her uygulama içinden kendi ayarlarınızla da veri alabilirsiniz.'),`<button data-simulations>${ico('export',17)}${t('Default outputs','Başlangıç değerleri')} (.csv)</button>`)}
 ${panel(t('Measured voltage · 8 points','Ölçülen gerilim · 8 nokta'),t('Values transcribed from Figure 5 of M. H. Suzer (2023). The supercapacitor powered the circuit in the dark. The CSV includes the original DOI.','M. H. Suzer’in (2023) makalesinin 5. şeklinden aktarılan ölçüm noktaları. Süper kapasitör karanlıkta devreyi besliyor. CSV dosyası kaynak DOI numarasını içeriyor.'),`<button data-measurement>${ico('export',16)}CSV</button>`+outlet('https://dergipark.org.tr/tr/download/article-file/2797510#page=8',t('Source figure','Özgün şekil'))+outlet('https://dergipark.org.tr/tr/pub/humder/about-journal',t('Journal terms','Dergi lisansı')))}
 ${panel(t('Solar cell images','Güneş hücresi görüntüleri'),t('The visual exercise uses six unchanged images with the original dataset labels. Download the label table with links to the source files.','Görsel alıştırma, özgün etiketleri korunmuş altı görüntü içeriyor. Kaynak dosyalara bağlantı veren etiket tablosunu indirin.')+`<br><small>${imageCredits()}</small>`,`<button data-images>${ico('export',16)}${t('Labels','Etiketler')} (.csv)</button>`+browse('lab/cells',t('Inspect samples','Örnekleri incele')))}
 </div>
 ${subhead(t('Open-access papers','Açık erişimli makaleler'),'book')}
 <div class="tools"><button data-open-ris>${ico('export',16)}RIS · EndNote</button><button data-open-bib>${ico('export',16)}BibTeX</button>${browse('publications',t('Full catalogue','Tüm yayınlar'))}</div>
 <div id="open-list" data-open="${openPapers.map(p=>p.id).join(',')}">${openPapers.map(p=>paper(p,true)).join('')}</div></div>`
}

function bindScience(){
 const articles=$('#open-list').dataset.open.split(',').map(study);
 $('[data-open-ris]').onclick=()=>exportPapers(articles,'ris');
 $('[data-open-bib]').onclick=()=>exportPapers(articles,'bib');
 $('[data-measurement]').onclick=()=>downloadCSV([['hour','voltage_V','source'],...measured.map(a=>[...a,'M. H. Suzer, Fig. 5 (2023) https://doi.org/10.46578/humder.1210812'])],'soil-measurements');
 $('[data-images]').onclick=()=>downloadCSV([['file','type','defect_probability','source','copyright','license'],...exampleImages.map(([i,v,k])=>{
  const file='cell'+String(i).padStart(4,'0')+'.png';
  return [file,k,v,'https://github.com/zae-bayern/elpv-dataset/blob/master/src/elpv_dataset/data/images/'+file,'2018 ZAE Bayern & Sergiu Deitsch','CC BY-NC-SA 4.0']
 })],'ELPV');
 $('[data-simulations]').onclick=()=>{
  const rows=[['experiment','input_settings','outputs','related_article_or_thesis','type']];
  for(const s of stations.filter(s=>s.id!=='cells')){
   const x=defaultsFor(s);
   const init=s.inputs.map(r=>r[0]+'='+x[r[0]]+' '+r.at(-1)).join(' | ');
   const prev=[shape,sensorMode];let vals;
   try{shape='bend';sensorMode='model';vals=computeStation(s,x).values}
   finally{[shape,sensorMode]=prev}
   rows.push([s.id,init,vals.map(([v,n])=>n+' = '+v).join(' | '),url(study(s.paper)),'illustrative simulation'])
  }
  downloadCSV(rows,'teaching-models')
 }
}

function annualArchive(){
 return `<div class="wrap inner"><div class="tools">${fixedPage('review')}${fixedPage('activities')}</div>${intro(t('The archive lists annual reports issued for the group’s selected research catalogue. Earlier publications are available separately by year.','Arşiv, grubun seçili çalışmalarını içeren yıllık raporları listeler. Önceki yılların yayınlarını yıl seçerek ayrıca inceleyebilirsiniz.'))}
 ${reportYears.map(y=>`<section class="panel"><div class="kicker">${t('Through 26 December 2026','26 Aralık 2026 itibarıyla')}</div>
 <h2>${y} · ${t('Scientific activity report','Bilimsel faaliyet raporu')}</h2>
 <p>${t('This report covers six selected articles, their subjects and the group members who contributed.','Rapor, seçili altı makaleyi, araştırma konularını ve katkıda bulunan grup üyelerini kapsıyor.')}</p><div class="tools">
 ${browse('report',t('View report','Raporu incele'))}${['tr','en'].map(l=>downloadLink('files/Research-'+y+'-'+l+'.pdf',l==='tr'?'Türkçe · PDF':'English · PDF')).join('')}</div></section>`).join('')}
 ${subhead(t('Browse records by year','Yıllara göre yayınlar'),'book')}
 <div class="interestList">${Array.from(new Set(papers.map(p=>p.date.slice(0,4)))).sort().reverse().map(year=>listLink({year},year+' · '+papers.filter(p=>p.date.startsWith(year)).length,'choice')).join('')}</div>
 ${subhead(t('Catalogue and automated checks','Katalog ve otomatik denetim'))}
 <p>${t('The site checks internal links, DOI metadata and external addresses on GitHub. Requests blocked by a host are listed for manual review. The footer date refers to the last technical review of the page.','GitHub üzerinde site içi bağlantılar, DOI künyeleri ve dış adresler denetlenir. Erişimi engellenen adresler ayrıca incelenir. Sayfa altındaki tarih son teknik doğrulamayı gösterir.')}</p>
 <div class="tools">${topicLinks(['data'])}${outlet(auditLink,t('Check history','Denetim geçmişi'))}</div></div>`
}

function rightsPanel(){
 return `<section>${subhead(t('Dataset versions and licences','Veri sürümleri ve lisanslar'),'book')}
 <div class="qGrid three">${datasetEntries.map(([file,title,terms])=>`<article class="qCard"><div class="kicker">v1.0.0 · 26.12.2026</div><h3>${t(...title)}</h3><p>${t(...terms)}</p>${downloadLink('data/'+file+'.csv',file+'.csv')}</article>`).join('')}</div>
 <div class="tools">${downloadLink('data/manifest.json',t('Version and source metadata','Sürüm ve kaynak bilgileri')+' · JSON')}${downloadLink('data/catalogue.bib','BibTeX')}${downloadLink('data/catalogue.ris','RIS / EndNote')}</div></section>`
}

function dataPage(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['open','report','publications'])}</div>
 ${intro(t('Download the tables used here. The accompanying script checks the source rows and recreates the discharge plot without a network connection.','Sayfadaki tabloları indirin. Paketteki betik, kaynak satırlarını denetler ve deşarj grafiğini internet bağlantısı olmadan yeniden oluşturur.'))}
 <div class="duo portfolio"><section class="panel"><div class="kicker">${t('Published measurement','Yayımlanan ölçüm')}</div>
 <h2>${t('Sensor discharge in the dark','Sensörün karanlıkta deşarjı')}</h2>
 <p>${t('Eight values transcribed from the labelled points of Figure 5, not a raw instrument log. The voltage falls from 5 V to 0.5 V over 38 hours.','Şekil 5’te etiketlenen sekiz nokta makaleden aktarılmıştır. Ham cihaz kaydı bulunmuyor. Gerilim 38 saatte 5 V’tan 0,5 V’a düşüyor.')}</p>
 <div class="tools">${downloadLink('data/discharge.csv','CSV')}${outlet(url(study('soil')),'DOI')}${outlet('https://dergipark.org.tr/tr/pub/humder/about-journal',t('Current journal policy','Güncel dergi politikası'))}</div></section>${figure('discharge')}</div>
 ${rightsPanel()}
 ${subhead(t('Data tables and repeatable analysis','Veri tabloları ve tekrarlanabilir çözümleme'))}
 <div class="tools">${downloadLink('data/national.csv',t('National co-authorship','Ulusal ortak yazarlık')+' · CSV')}${downloadLink('data/catalogue.csv',t('Selected works','Seçili çalışmalar')+' · CSV')}${downloadLink('data/research-2026.zip',t('Data, instructions and code','Veriler, yönerge ve kod')+' · ZIP')}</div>
 <ol class="howTo"><li>${t('Extract the ZIP archive, keeping all files together.','ZIP paketini açın ve dosyaları aynı klasörde tutun.')}</li><li>${t('From this directory, run','Bu klasörde şu komutu çalıştırın')} <code>node reproduce.mjs</code> (Node.js 22+).</li><li>${t('Compare the generated SVG with the published points. The summary file counts studies and institutions separately.','Oluşan SVG grafiğini makaledeki noktalarla karşılaştırın. Özet dosyası çalışma ve kurum sayılarını ayrı verir.')}</li></ol>
 <p>${t('See the original publications for usage terms. The archive contains data tables and a script, with source links for every row.','Kullanım koşulları için özgün yayınları inceleyin. Arşivde her satır için kaynak bağlantısı bulunan tablolar ve bir betik yer alır.')}</p></div>`
}

function softwarePage(){
 const tools=[
 ['research-2026.zip',['Reproduce sensor discharge','Sensör deşarj eğrisini yeniden üretme'],['Read the three CSV files, check the eight transcribed points and write discharge.svg and summary.json.','Üç CSV dosyasını okur, aktarılan sekiz ölçüm noktasını denetler ve discharge.svg ile summary.json dosyalarını oluşturur.'],'node reproduce.mjs','reproduce.mjs'],
 ['models-v1.zip',['Electronic circuit and sensing models','Elektronik devre ve algılama modelleri'],['Run calculation examples for a filter and capacitor. The package includes both model libraries and an offline test. These are illustrative models.','Süzgeç ve kondansatör hesaplarını çalıştırın. Paket iki model kitaplığı ve çevrimdışı test içerir. Modeller öğretim amaçlıdır.'],'node check.cjs','check.cjs']];
 return `<div class="wrap inner">${intro(t('Download a release, extract the archive and run the indicated command from the extracted folder using Node.js 22 or later. No additional packages are needed.','Sürümü indirin, arşivi açın ve belirtilen komutu dosyaların bulunduğu klasörde Node.js 22 veya üzeriyle çalıştırın. Ek paket gerekmez.'))}
 <div class="qGrid">${tools.map(([file,title,text,cmd,src])=>`<article class="qCard"><div class="kicker">v1.0.0 · ${file==='research-2026.zip'?'26':'27'}.12.2026</div><h2>${t(...title)}</h2><p>${t(...text)}</p><code>${cmd}</code>
 <div class="tools">${downloadLink('data/'+file,'ZIP')}${outlet('https://github.com/harranemlab/harranemlab.github.io/blob/main/microelectronics/data/'+src,t('Source code','Kaynak kod'))}</div></article>`).join('')}</div>
 <p>${t('These site releases contain reproducibility scripts and instructional code. The catalogue records the source publications separately. No independent software licence is specified.','Site sürümleri, tekrarlanabilirlik betikleri ve öğretim kodları içerir. İlgili yayınlar katalogda ayrıca listelenir. Ayrı bir yazılım lisansı belirtilmemiştir.')}</p>
 <div class="tools">${downloadLink('models.js','models.js')}${downloadLink('advanced.js','advanced.js')}${topicLinks(['data','open','publications'])}</div></div>`
}

function rssPage(){
 return `<div class="wrap inner">${intro(t('Add a feed address to your RSS reader to follow additions to the publication catalogue and project portfolio.','Yayın kataloğuna ve proje portföyüne eklenen kayıtları izlemek için akış adresini RSS okuyucunuza ekleyin.'))}
 <div class="qGrid">${['publications','projects'].map(k=>`<article class="qCard"><div class="kicker">RSS 2.0</div><h2>${titleFor(k)}</h2>${['tr','en'].map(l=>`<div class="tools"><a class="textlink" href="${base+feedPath(k,l)}">${l==='tr'?'Türkçe':'English'} · XML</a><button data-feed="${feedPath(k,l)}">${ico('copy',15)}${t('Copy address','Adresi kopyala')}</button></div>`).join('')}</article>`).join('')}</div>
 <div class="tools">${topicLinks(['publications','projects'])}</div></div>`
}

async function bindAdditions(){
 const box=$('#reviewedList');if(!box)return;
 try{
 const found=await readReviewed();if(!found.length)return;
 box.innerHTML=subhead(t('Newly reviewed articles','Yeni doğrulanan makaleler'))+found.map(verifiedEntry).join('')
 }catch{box.textContent=t('The supplementary list is unavailable.','Ek yayın listesine ulaşılamadı.')}
}

function updatesPage(){
 const guide=base+'scripts/publication-review.md';
 return `<div class="wrap inner">${editorPanel()}<h2>${t('Publication review','Yayın doğrulama')}</h2>
 <div class="tools">${topicLinks(['publications','impact'])}<a class="textlink" href="${guide}">${t('Publication review guide','Yayın inceleme rehberi')} · TR / EN</a>
 ${outlet(auditLink,t('Weekly candidates and links','Haftalık adaylar ve bağlantılar'))}</div>
 ${intro(t('The weekly report checks all profiles against Crossref and OpenAlex. It uses ORCID where available and flags exact name matches for manual review otherwise. Check the author, affiliation, journal and date before selecting a paper.',
 'Haftalık rapor tüm profilleri Crossref ve OpenAlex üzerinden tarar. ORCID yoksa tam ad eşleşmelerini inceleme için işaretler. Makaleyi seçmeden önce yazarı, kurumu, dergiyi ve tarihi doğrulayın.'))}
 <form id="candidateLookup" class="topicFilters"><div class="filterStart">
 <label>${t('Researcher','Araştırmacı')}<select name="owner" required><option value="">${t('Select a researcher','Araştırmacı seçin')}</option>${[...people].sort(byFamilyName).map(m=>`<option value="${m.id}">${display(m)}${m.orcid?'':' · DOI'}</option>`).join('')}</select></label>
 <label>${t('DOI, optional with ORCID','DOI, ORCID varsa isteğe bağlı')}<input name="doi" placeholder="10.…/…" type="text" maxlength="235"></label>
 <label>${t('Sources','Kaynaklar')}<select name="source"><option value="cr">Crossref</option><option value="oa">${t('Crossref + OpenAlex (open access)','Crossref + OpenAlex (açık erişim)')}</option></select></label>
 <button class="btn primary">${t('Check records','Kayıtları ara')}</button></div>
 <p class="fine">${t('Search sends the public ORCID or DOI to Crossref. Only the second option sends article DOIs to OpenAlex. Suggested areas use title keywords. Check access and licence separately. Only new records can be exported.',
 'Arama, genel ORCID veya DOI bilgisini Crossref’e iletir. Yalnızca ikinci seçenek makale DOI’lerini OpenAlex’e gönderir. Alan önerileri başlıktaki sözcüklere dayanır. Erişimi ve lisansı ayrıca kontrol edin. Yalnızca yeni kayıtlar dışa aktarılabilir.')}</p></form>
 <p id="reviewStatus" role="status"></p><div id="reviewCandidates"></div><div class="tools"><button class="btn primary" id="reviewExport" disabled>${t('Export reviewed list','Doğrulanan listeyi indir')}</button></div>
 <p class="fine">${t('Selections are local. A repository maintainer must check the exported file and commit it as','Seçimler bu tarayıcıda kalır. Site sorumlusu dışa aktarılan dosyayı kontrol edip şu yola kaydetmelidir')} <code>microelectronics/data/reviewed.json</code>. ${t('The publications page lists these additions separately from the dated catalogue.','Yeni kayıtlar yayın sayfasında tarihli katalogdan ayrı listelenir.')}</p></div>`
}

async function accessPreview(rows,tools){
 const ids=rows.map(r=>tools.doiKey(r.doi)).filter(id=>/^[a-z0-9./_()-]+$/i.test(id));
 const links=new Map();
 if(ids.length){
  const query=new URLSearchParams({filter:'doi:'+ids.join('|'),per_page:ids.length,select:'doi,open_access,best_oa_location'});
  const response=await fetch('https://api.openalex.org/works?'+query,{signal:AbortSignal.timeout(9500),credentials:'omit',redirect:'error'});
  if(!response.ok)throw Error('OpenAlex unavailable');
  for(const work of (await response.json()).results){
   const id=tools.doiKey(work.doi);
   if(ids.includes(id))links.set(id,tools.openURL(work))
  }
 }
 return links
}

function bindUpdates(){
 const form=$('#candidateLookup'),report=$('#reviewStatus'),results=$('#reviewCandidates'),save=$('#reviewExport');
 let old=[],ready=[],busy=false;
 const picked=()=>[...results.querySelectorAll('input:checked')].map(i=>ready[Number(i.value)]);
 results.onchange=()=>{save.disabled=!picked().length};
 const clear=()=>{save.disabled=true;ready=[];results.replaceChildren();report.textContent=''};
 form.oninput=clear;save.onclick=()=>{if(picked().length)downloadFile(JSON.stringify([...old,...picked()],null,2)+'\n','reviewed.json','application/json')};
 form.onsubmit=async e=>{
  e.preventDefault();if(busy)return;clear();
  const m=member(form.elements.owner.value),id=form.elements.doi.value.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'');
  const askOA=form.elements.source.value==='oa';
  if(!m||!id&&!m.orcid||id&&!doiOK(id)){report.textContent=t('Enter a valid DOI for this researcher.','Bu araştırmacı için geçerli bir DOI girin.');return}
  busy=true;for(const el of form.elements)el.disabled=true;
  try{
   report.textContent=t('Checking Crossref…','Crossref taranıyor…');
   const request=id?'/'+encodeURIComponent(id):'?'+new URLSearchParams({filter:'orcid:'+m.orcid+',type:journal-article',sort:'published',order:'desc',rows:'15',select:'DOI,title,author,published,container-title,type'});
   const [approved,response,tools]=await Promise.all([readReviewed(),fetch('https://api.crossref.org/works'+request,{signal:AbortSignal.timeout(15000),credentials:'omit'}),import(new URL(base+'scripts/review-tools.js?v=20261228a',document.baseURI).href)]);
   if(!response.ok)throw Error('Crossref unavailable');
   const {message}=await response.json();
   if(id&&(!tools.doiKey(id)||tools.doiKey(message.DOI)!==tools.doiKey(id)))throw Error('Incorrect DOI');
   old=approved;ready=crossrefRows(id?[message]:message.items,m.id,approved);
   const existing=id&&[...papers,...approved].find(v=>v.doi?.toLowerCase()===id.toLowerCase());
   const rows=existing?[{doi:existing.doi,title:existing.title,journal:existing.journal,authors:existing.authors,year:existing.year||existing.date?.slice(0,4)}]:ready;
   let links=new Map(),unavailable=false;
   if(askOA&&rows.length){
    report.textContent=t('Checking open access…','Açık erişim kontrol ediliyor…');
    try{links=await accessPreview(rows,tools)}catch{unavailable=true}
   }
   report.textContent=existing?t('Already in the catalogue. Preview only.','Kayıt zaten katalogda. Yalnızca ön izleme.'):
    ready.length?`${t('Records to review','İncelenecek kayıtlar')} · ${ready.length}`:t('No new complete journal record was found.','Eklenecek eksiksiz yeni makale kaydı bulunamadı.');
   if(unavailable)report.textContent+=' '+t('OpenAlex is unavailable. Crossref results are shown.','OpenAlex’e ulaşılamadı. Crossref sonuçları gösteriliyor.');
   results.innerHTML=rows.map((v,i)=>{
    const areas=tools.topics(v.title).map(k=>t(...field(k).name));
    const link=links.get(tools.doiKey(v.doi));
    const access=link?outlet(link,t('Open access candidate','Açık erişim adayı')+' · '+esc(new URL(link).hostname)):askOA&&!unavailable?t('No open link confirmed','Açık bağlantı doğrulanamadı'):'';
    return `<div class="reviewRow">${verifiedEntry(v)}<p>${t('Suggested areas','Önerilen alanlar')} · ${areas.join(' · ')||t('Check manually','Elle inceleyin')}</p>${access}
    ${existing?'':`<label><input type="checkbox" value="${i}"> ${t('I verified this work and its authorship','Yayını ve yazarlığı doğruladım')} · ${display(m)}</label>`}</div>`
   }).join('');
  }catch{report.textContent=t('Could not verify the records. Please try again later. The published list is unchanged.','Kayıtlar doğrulanamadı. Daha sonra tekrar deneyin. Yayındaki liste değişmedi.')}
  finally{for(const el of form.elements)el.disabled=false;busy=false}
 }
}

function bindEditor(){
 const button=$('#readRuns'),area=$('#auditSummary');
 button.onclick=async()=>{
  button.disabled=true;
  area.textContent=t('Reading GitHub…','GitHub kaydı alınıyor…');
  try{
   const result=await fetch('https://api.github.com/repos/harranemlab/harranemlab.github.io/actions/workflows/microelectronics-audit.yml/runs?per_page=1');
   if(!result.ok)throw Error();
   const job=(await result.json()).workflow_runs[0];
   if(!Number.isSafeInteger(job.id)||!/^\d{4}-\d\d-\d\dT/.test(job.created_at))throw Error();
   const label=job.status!=='completed'?t('Running','Sürüyor'):job.conclusion==='success'?t('Checks passed','Denetim geçti'):t('Review needed','İnceleme gerekli');
   area.innerHTML=outlet('https://github.com/harranemlab/harranemlab.github.io/actions/runs/'+job.id,label+' · '+fullDate(job.created_at.slice(0,10)));
  }catch{area.textContent=t('Open the reports above to check the latest result.','Son sonucu yukarıdaki rapor bağlantısından inceleyin.')}
  finally{button.disabled=false}
 }
}

function editorPanel(){
 return `<section class="auditBox"><h2>${t('Link health','Bağlantı durumu')}</h2>
 <p>${t('The scheduled check separates missing destinations from access restrictions, redirects and network errors. Open a run summary for the detailed report.','Zamanlanmış denetim bulunamayan hedefleri, erişim kısıtlarını, yönlendirmeleri ve ağ hatalarını ayrı gösterir. Ayrıntılar için ilgili çalıştırmanın özetini açın.')}</p>
 <div class="tools"><button class="textlink" id="readRuns">${t('Check latest run','Son denetimi getir')}</button>${outlet(auditLink,t('All reports and reruns','Raporlar ve yeniden denetim'))}</div><p role="status" id="auditSummary"></p></section>`
}
