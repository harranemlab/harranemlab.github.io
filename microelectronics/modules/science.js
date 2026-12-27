'use strict';

// Each technique has one source in the catalogue. The last pair describes a
// possible independent check, distinct from the published work.
const researchMethods = [
 ['analog','biomedical',['Electronic tuning of a low-pass filter','Alçak geçiren süzgecin elektronik ayarı'],
  ['The circuit simulation varies the bias current and tracks the cut-off frequency of a biomedical filter.',
   'Biyomedikal süzgecin devre benzetiminde kutuplama akımı değiştirilerek kesim frekansı izlenir.'],
  ['Compare gain and cut-off frequency at a fixed supply voltage.','Besleme gerilimini sabit tutup kazancı ve kesim frekansını karşılaştırın.']],
 ['analog','genetic',['Genetic search for circuit designs','Genetik algoritmayla devre tasarımı'],
  ['A genetic algorithm explores a population of candidate circuits. Grouping similar candidates helps keep distinct solutions in play.',
   'Genetik algoritma, aday devrelerden oluşan bir toplulukta arama yapar. Benzer adayların gruplandırılması farklı çözümlerin korunmasına yardımcı olur.'],
  ['Repeat the search with different initial populations and the same number of evaluations.','Aynı sayıda değerlendirmeyle farklı başlangıç toplulukları için aramayı yineleyin.']],
 ['fractional','audio',['Audio shelving filters','Ses işaretleri için basamak süzgeçler'],
  ['A current-mode filter adjusts gain at the low or high end of the audio spectrum. Changing the order shapes the transition.',
   'Akım modlu süzgeç, düşük ya da yüksek ses frekanslarında kazancı ayarlar. Mertebe, iki kazanç düzeyi arasındaki geçişi biçimlendirir.'],
  ['Compare transition slopes at the same two gain levels.','İki kazanç düzeyini sabit tutarak geçiş eğimlerini karşılaştırın.']],
 ['fractional','multi',['Multifunction filter synthesis','Çok işlevli süzgeç sentezi'],
  ['A single current-mode circuit produces low-pass, band-pass and high-pass responses. A fractional order gives another way to shape each response.',
   'Tek bir akım modlu devre alçak, bant ve yüksek geçiren yanıtlar üretir. Kesirli mertebe, her yanıtı biçimlendirmek için ek bir serbestlik sağlar.'],
  ['Vary the same component in all three responses and compare the shifts.','Aynı devre elemanının değerini değiştirip üç yanıttaki kaymaları karşılaştırın.']],
 ['rf','flexible',['Antenna deformation modelling','Anten şekil değişiminin modellenmesi'],
  ['Numerical models compare a flexible antenna under twisting, spherical bending and saddle deformation.',
   'Sayısal modellerde esnek antenin burulma, küresel bükülme ve eyer biçiminde şekil değiştirme durumlarındaki yanıtları karşılaştırılır.'],
  ['Keep the feed fixed and use the flat antenna as a reference.','Beslemeyi sabit tutup düz anteni referans alın.']],
 ['rf','resonator',['Resonator frequency sweeps','Rezonatörlerde frekans taraması'],
  ['A simulation sweeps frequency to compare reflection and transmission for different bends of a split-ring resonator.',
   'Yarık halka rezonatörün farklı bükülme durumlarındaki yansıma ve iletim yanıtları benzetimde frekans taramasıyla karşılaştırılır.'],
  ['Refine the mesh and check whether the resonance frequency stabilises.','Çözüm ağını sıklaştırıp rezonans frekansının yakınsayıp yakınsamadığını inceleyin.']],
 ['agriculture','soil',['Discharge test in darkness','Karanlıkta deşarj deneyi'],
  ['Disconnecting a solar panel lets the team track the voltage of the supercapacitor powering a wireless soil sensor.',
   'Güneş paneli devreden çıkarıldığında kablosuz toprak sensörünü besleyen süper kapasitörün gerilimi izlenir.'],
  ['Record the reporting interval and compare the time above the operating voltage.','İletim aralığını kaydedip gerilimin çalışma eşiği üzerinde kaldığı süreyi karşılaştırın.']],
 ['agriculture','nitrogen',['Field validation of remote observations','Uzaktan algılama verilerinin sahada doğrulanması'],
  ['Remote observations of wheat are compared with field measurements of nitrogen uptake and biomass under irrigated and rainfed conditions.',
   'Sulu ve yağışa bağlı koşullarda yetişen buğday için uzaktan algılama verileri, sahadaki azot alımı ve biyokütle ölçümleriyle karşılaştırılır.'],
  ['Set aside an entire plot and report its prediction errors separately.','Bir deneme parselini sınama için ayırıp kestirim hatalarını ayrıca raporlayın.']],
 ['power','inverters',['Inverter power management','Eviricilerde güç yönetimi'],
  ['A model links multiple sources and a backup battery to study the supply of single-phase and three-phase loads.',
   'Tek fazlı ve üç fazlı yüklerin beslenmesini incelemek için birden çok enerji kaynağı ve yedek batarya birlikte modellenir.'],
  ['Use identical load profiles and compare changes in stored energy.','Aynı yük profilleri için depolanan enerjideki değişimi karşılaştırın.']],
 ['power','pv-thesis',['Maximum power point tracking','Maksimum güç noktası takibi'],
  ['Under partial shading a solar array can have several power peaks. A tracking algorithm searches for the highest one in simulation.',
   'Kısmi gölgelenme altında güneş paneli dizisinin güç eğrisinde birden çok tepe oluşabilir. Takip algoritması benzetimde en yüksek tepeyi arar.'],
  ['Change the shading pattern and measure how quickly the controller finds the new peak.','Gölgelenme düzenini değiştirip denetleyicinin yeni tepeyi bulma süresini ölçün.']],
 ['signals','solar',['Cell segmentation and defect classification','Hücre bölütleme ve kusur sınıflandırma'],
  ['An image analysis system locates individual solar cells in a module image before assigning defect classes.',
   'Görüntü işleme sistemi, kusurları sınıflandırmadan önce modül görüntüsündeki güneş hücrelerinin yerlerini belirler.'],
  ['Keep all images of a module in one data split and report errors by class.','Aynı modüle ait görüntüleri tek bir veri grubunda tutup her sınıf için hataları raporlayın.']],
 ['signals','forest',['Decision trees for satellite data','Uydu verileri için karar ağaçları'],
  ['A decision tree uses successive tests on features derived from satellite observations to predict forest fires.',
   'Karar ağacı, uydu gözlemlerinden elde edilen özellikleri art arda sınayarak orman yangını kestirimi yapar.'],
  ['Test on a different period and count false alarms and missed events separately.','Farklı bir döneme ait verilerle sınayıp yanlış alarmları ve gözden kaçan olayları ayrı ayrı sayın.']]
];

// Area, example paper, symbol or acronym, names and definitions.
const scienceTerms = [
 ['analog','biomedical','CMOS',['Complementary metal–oxide–semiconductor','Tamamlayıcı metal oksit yarı iletken'],
  ['A circuit technology that uses complementary n-channel and p-channel transistors.','Birbirini tamamlayan n ve p kanallı tranzistörleri kullanan devre teknolojisi.']],
 ['analog','biomedical','',['Cut-off frequency','Kesim frekansı'],
  ['A frequency marking a specified boundary of a filter’s passband.','Bir süzgecin geçirme bandının tanımlanmış sınırını gösteren frekans.']],
 ['analog','vlf','VLF',['Very low frequency','Çok düşük frekans'],
  ['The frequency band from 3 to 30 kHz.','3 ile 30 kHz arasındaki frekans bandı.']],
 ['analog','biomedical','',['Bias current','Kutuplama akımı'],
  ['A steady current used to set a circuit’s operating point.','Devrenin çalışma noktasını ayarlamak için kullanılan sürekli akım.']],
 ['fractional','multi','',['Fractional order','Kesirli mertebe'],
  ['An order that can take non-integer values in a mathematical model of a system.','Bir sistemin matematiksel modelinde tam sayı dışında değerler de alabilen mertebe.']],
 ['fractional','audio','',['Shelving filter','Basamak süzgeç'],
  ['A filter that changes between two gain levels over a range of frequencies.','Belirli bir frekans aralığında iki kazanç düzeyi arasında geçiş sağlayan süzgeç.']],
 ['fractional','multi','',['Band-pass filter','Bant geçiren süzgeç'],
  ['A filter that passes a range of frequencies and attenuates frequencies outside it.','Bir frekans aralığını geçirip bu aralığın dışındaki bileşenleri zayıflatan süzgeç.']],
 ['fractional','cheby','',['Current mode','Akım modu'],
  ['A circuit approach that represents signals primarily as currents.','İşaretlerin ağırlıklı olarak akımlarla temsil edildiği devre yaklaşımı.']],
 ['rf','flexible','RF',['Radio frequency','Radyo frekansı'],
  ['A frequency in the part of the electromagnetic spectrum used for radio communication.','Elektromanyetik tayfın telsiz haberleşmesinde kullanılan bölümündeki bir frekans.']],
 ['rf','resonator','S₁₁',['Input reflection coefficient','Giriş yansıma katsayısı'],
  ['The complex ratio of reflected to incident waves at port one with the other ports matched.','Diğer kapılar uyumluyken birinci kapıda yansıyan dalganın gelen dalgaya karmaşık oranı.']],
 ['rf','resonator','S₂₁',['Forward transmission coefficient','İleri iletim katsayısı'],
  ['The complex ratio of the outgoing wave at port two to the incident wave at port one with the other ports matched.','Diğer kapılar uyumluyken ikinci kapıdan çıkan dalganın birinci kapıya gelen dalgaya karmaşık oranı.']],
 ['rf','resonator','SRR',['Split-ring resonator','Yarık halka rezonatör'],
  ['A resonant structure formed by one or more conducting rings with gaps.','Bir veya birden çok yarıklı iletken halkadan oluşan rezonans yapısı.']],
 ['agriculture','soil','',['Supercapacitor','Süper kapasitör'],
  ['An energy storage component with a high capacitance that can power a sensor between charges.','İki şarj arasında bir sensörü besleyebilen, yüksek sığalı enerji depolama elemanı.']],
 ['agriculture','soil','',['Sampling interval','Örnekleme aralığı'],
  ['The time between successive samples of a signal.','Bir işaretin ardışık iki örneği arasında geçen süre.']],
 ['agriculture','soil','',['Telemetry','Uzölçüm'],
  ['The transmission of measurements from a remote sensor to a receiver.','Uzak bir sensörün ölçümlerinin alıcıya iletilmesi.']],
 ['agriculture','nitrogen','',['Remote sensing','Uzaktan algılama'],
  ['Collecting information about a target without touching it, for example using satellite images.','Bir hedef hakkında fiziksel temas kurmadan, örneğin uydu görüntüleriyle bilgi toplama.']],
 ['power','pv-thesis','PV',['Photovoltaic','Fotovoltaik'],
  ['Relating to the direct conversion of light into electrical energy.','Işığın doğrudan elektrik enerjisine dönüştürülmesiyle ilgili.']],
 ['power','pv-thesis','MPPT',['Maximum power point tracking','Maksimum güç noktası takibi'],
  ['A control strategy that adjusts the operating point to extract the most available power from a source.','Kaynaktan alınabilecek en yüksek gücü elde etmek için çalışma noktasını ayarlayan denetim yöntemi.']],
 ['power','pv-thesis','',['Partial shading','Kısmi gölgelenme'],
  ['A condition in which shadows reduce illumination on only part of a solar array.','Bir güneş paneli dizisinin yalnızca bir bölümüne düşen gölge nedeniyle aydınlanmanın azalması.']],
 ['power','inverters','',['Inverter','Evirici'],
  ['A converter that changes direct current into alternating current.','Doğru akımı alternatif akıma dönüştüren güç dönüştürücüsü.']],
 ['signals','solar','EL',['Electroluminescence','Elektrolüminesans'],
  ['Emission of light under electrical excitation. Images of this light can reveal defects in solar cells.','Elektriksel uyarım altında ışık yayımı. Bu ışığın görüntüleri güneş hücrelerindeki kusurları gösterebilir.']],
 ['signals','solar','',['Image segmentation','Görüntü bölütleme'],
  ['Dividing an image into regions, for example to separate individual cells in a solar module.','Örneğin bir güneş modülündeki hücreleri ayırmak için görüntüyü bölgelere ayırma işlemi.']],
 ['signals','solar','',['Classification','Sınıflandırma'],
  ['Assigning a sample to a category such as a specific defect type.','Bir örneği belirli bir kusur türü gibi bir kategoriye atama işlemi.']],
 ['signals','forest','',['Decision tree','Karar ağacı'],
  ['A prediction model that follows a sequence of tests on features to reach a decision.','Özellikleri bir dizi sınamadan geçirerek karara ulaşan kestirim modeli.']]
];

function scienceHeader(keys,description){
 return `<div class="hubIntro"><div>${intro(description)}</div><div class="hubLinks">${topicLinks(keys)}</div></div>`
}
function scienceCatalogue(isGlossary){
 const key=isGlossary?'glossary':'methods', rows=isGlossary?scienceTerms:researchMethods;
 const area=field(param('area')),term=param('q').trim().slice(0,100);
 const clean=s=>normalize(s.normalize('NFKC')).replace(/[-‐–_]/g,' ').replace(/\bs\s*([12])\s*([12])\b/g,'s$1$2');
 const words=clean(term).split(/\s+/).filter(Boolean);
 const hits=rows.filter(([id,ref,...text])=>{
  if(area&&id!==area.id)return false;
  const related=isGlossary?[]:[...field(id).name,study(ref).title,indexedTopics[ref]];
  const corpus=clean([...text.flat(),...related].join(' '));
  return words.every(w=>w.length<=2?corpus.split(/[^a-z0-9]+/).includes(w):corpus.includes(w))
 });
 if(isGlossary)hits.sort((a,b)=>t(...a[3]).localeCompare(t(...b[3]),lang));
 const lead=isGlossary
  ?t('Look up an English or Turkish term, its abbreviation and an example from the group’s work.','Türkçe veya İngilizce bir terimi, kısaltmasını ve grubun çalışmalarındaki bir örneğini bulun.')
  :t('Explore the methods behind selected studies. Each entry pairs a published example with a suggestion for an independent check.','Seçili çalışmalarda kullanılan yöntemleri inceleyin. Her örnekte yayımlanan çalışmanın yanında bağımsız bir sınama önerisi bulunuyor.');
 const label=isGlossary?t('Term or abbreviation','Terim veya kısaltma'):t('Method or keyword','Yöntem veya anahtar sözcük');
 return `<div class="wrap inner scPage">
 ${scienceHeader(isGlossary?['methods','science','find']:['glossary','science','review'],lead)}
 <form class="scSearch" id="scSearch">
 <label>${label}<input type="search" name="q" maxlength="100" value="${esc(term)}" placeholder="${isGlossary?'CMOS, MPPT, S₁₁':t('e.g. simulation','Örn. benzetim')}"></label>
 <label>${t('Research area','Araştırma alanı')}<select name="area">
 <option value="">${t('All areas','Tüm alanlar')}</option>${fields.map(f=>`<option value="${f.id}"${area===f?' selected':''}>${t(...f.name)}</option>`).join('')}
 </select></label><button class="btn primary" type="submit">${ico('search',18)}${t('Search','Ara')}</button>
 </form>
 <div class="scResults"><h2><span role="status">${t('Results','Sonuçlar')} · ${hits.length} / ${rows.length}</span></h2>${term||area?browse(key,t('Clear filters','Filtreleri temizle')):''}</div>
 ${hits.length?`<section aria-label="${label}" class="scCards${isGlossary?' scDictionary':''}">${hits.map(isGlossary?scienceTermCard:scienceMethodCard).join('')}</section>`
 :`<p class="empty">${t('No matches. Try a shorter phrase or choose all areas.','Eşleşme bulunamadı. Daha kısa bir ifade deneyin veya tüm alanları seçin.')}</p>`}
 </div>`
}
function glossaryPage(){return scienceCatalogue(true)}
function methodsPage(){return scienceCatalogue(false)}
function scienceTermCard([id,ref,abbr,names,definitions]){
 const p=study(ref),alt=lang==='tr'?'en':'tr';
 return `<article class="scTerm">
 <div class="scTermPair"><h3>${t(...names)}${abbr&&lang==='en'?` <span>(${abbr})</span>`:''}</h3><span lang="${alt}">${lang==='tr'?'('+names[0]+(abbr?', '+abbr:'')+')':names[1]}</span></div>
 <p>${t(...definitions)}</p>
 <div class="scSources">${recordLink(p,t('Example study','Örnek çalışma')+' · '+p.date.slice(0,4)+'<span class="forAT"> '+esc(p.title)+'</span>','textlink')} ${browse('methods?area='+id,t('Methods','Yöntemler'))}</div></article>`
}
function scienceMethodCard([id,ref,title,description,check]){
 const f=field(id),p=study(ref);
 return `<article class="scMethod">
 <div class="scField">${ico(f.icon,23)}${researchLink(f,t(...f.name),'')}</div>
 <h3>${t(...title)}</h3><p>${t(...description)}</p>
 <div class="scCheck"><strong>${t('Suggested check','Sınama önerisi')}</strong><p>${t(...check)}</p></div>
 <div class="scSources">${methodBadge(p)}${browse('glossary?area='+id,t('Terms','Terimler'))}</div>
 <span lang="${p.degree||p.id==='soil'||p.language==='tr'?'tr':'en'}">${recordLink(p)}</span></article>`
}

// Reading the same transcribed points as the existing sensor example keeps
// the table, plotted curve and downloadable source in agreement.
function scienceDischarge(index=0){
 const [h,v]=measured[index];
 const unit=t('h','sa.'),format=x=>x.toLocaleString(lang);
 const x=n=>34+n*9,y=n=>181-31*n;
 const axes=[0,1,2,3,4,5].map(n=>`<path d="M34 ${y(n)}H376" stroke="currentColor" opacity=".2"/><text x="24" y="${y(n)+4}" text-anchor="end">${n}</text>`).join('');
 return `<svg viewBox="0 0 413 216" role="img" aria-label="${t('Voltage in volts by time in hours. All readings follow the chart.','Zamana (saat) bağlı gerilim (volt). Tüm değerler grafiğin altındadır.')}">
 <g font-size="13" fill="currentColor">${axes}<text x="18" y="13">V</text>
 ${[0,6,12,18,24,30,38].map(n=>`<text x="${x(n)}" y="202" text-anchor="middle">${n}</text>`).join('')}<text x="390" y="202">${unit}</text></g>
 <polyline points="${measured.map(([a,b])=>x(a)+','+y(b)).join(' ')}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
 <path d="M${x(h)} ${y(v)}V181" stroke="currentColor" stroke-dasharray="3 4"/>
 ${measured.map(([a,b],i)=>`<circle cx="${x(a)}" cy="${y(b)}" r="${i===index?6:3.5}" fill="${i===index?'var(--copper)':'var(--blue)'}" stroke="var(--card)" stroke-width="1.5"/>`).join('')}</svg>
 <output aria-live="polite">${t('Selected reading','Seçilen değer')} <strong>${h} ${unit} · ${format(v)} V</strong></output>`
}
function sciencePage(){
 const origin=study('soil');
 return `<div class="wrap inner scPage">
 ${scienceHeader(['data','software','open'],t('Trace a result from its publication to a data table, reproduce a figure and check a model with the group’s downloadable files.','Bir yayındaki sonucun veri tablosuna ulaşın, grafiği yeniden oluşturun ve grubun sunduğu dosyalarla bir modeli sınayın.'))}
 <section class="scLab"><div>
 <div class="kicker">${t('From a paper to a dataset','Yayından veri kümesine')}</div>
 <h2>${t('How does the voltage change after dark?','Karanlıkta gerilim nasıl değişiyor?')}</h2>
 <p>${t('A solar-powered soil sensor drew energy from a supercapacitor. The published curve shows its voltage falling from 5 V to 0.5 V over 38 hours.','Güneş enerjisiyle çalışan toprak sensörü, karanlıkta enerjisini bir süper kapasitörden aldı. Yayımlanan eğri, gerilimin 38 saatte 5 V’tan 0,5 V’a düştüğünü gösteriyor.')}</p>
 <p class="fine">${t('The table contains eight labelled values from Figure 5. The raw instrument log is unavailable here. Lines connect the displayed points.','Tabloda Şekil 5’te etiketlenen sekiz değer yer alıyor. Ham cihaz kaydı burada sunulmuyor. Çizgiler gösterilen noktaları birleştiriyor.')}</p>
 <div class="tools">${recordLink(origin,t('Publication record','Yayın kaydı'),'textlink')}${outlet(url(origin),'DOI')}${downloadLink('data/discharge.csv','CSV')}</div>
 </div><figure><div id="scPlot">${scienceDischarge()}</div>
 <figcaption>${t('Time and voltage at each reading.','Her ölçümün zamanı ve gerilim değeri.')}</figcaption>
 <div class="scValues">${measured.map(([h,v],i)=>`<button type="button" data-point="${i}" aria-pressed="${!i}"><span>${h} ${t('h','sa.')}</span><b>${v.toLocaleString(lang)} V</b></button>`).join('')}</div>
 <p class="scDataPoints">${measured.map(([h,v])=>h+' '+t('h','sa.')+' / '+v.toLocaleString(lang)+' V').join(' · ')}</p>
 </figure></section>
 <section><h2 class="scTitle">${t('Run the checks offline','Çevrimdışı sınama')}</h2>
 <p>${t('Extract each ZIP into its own folder. Run the command from that folder using Node.js 22 or later.','Her ZIP arşivini ayrı bir klasöre açın. İlgili komutu o klasörde Node.js 22 veya üzeriyle çalıştırın.')}</p>
 <div class="scCards">
 <article class="scMethod">
 <h3>${t('Recreate the discharge curve','Deşarj eğrisini yeniden oluşturun')}</h3>
 <code>node reproduce.mjs</code>
 <p>${t('Check all eight values in discharge.svg against the table. The script also checks the format of the source links and writes the catalogue totals to summary.json.','discharge.svg içindeki sekiz değeri tabloyla karşılaştırın. Betik, kaynak bağlantılarının biçimini de denetler ve katalog toplamlarını summary.json dosyasına yazar.')}</p>
 <div class="scSources">${downloadLink('data/research-2026.zip',t('Data and script','Veriler ve betik')+' · ZIP')}${browse('data',titleFor('data'))}</div></article>
 <article class="scMethod">
 <h3>${t('Test the teaching models','Öğretim modellerini sınayın')}</h3>
 <code>node check.cjs</code>
 <p>${t('At the cut-off frequency the model gives approximately −3.01 dB. The script also checks the usable energy of an ideal capacitor. Its operating time is a model prediction.','Model, kesim frekansında yaklaşık −3,01 dB kazanç verir. Betik, ideal bir kondansatörün kullanılabilir enerjisini de denetler. Çalışma süresi modelin öngörüsüdür.')}</p>
 <div class="scSources">${downloadLink('data/models-v1.zip',t('Models and tests','Modeller ve sınamalar')+' · ZIP')}${browse('software',titleFor('software'))}</div></article>
 </div></section>
 <section><h2 class="scTitle">${t('Sources and reuse','Kaynaklar ve yeniden kullanım')}</h2>
 <p>${t('Check the original terms before sharing data. The software archive does not specify a separate licence.','Verileri paylaşmadan önce özgün kullanım koşullarına bakın. Yazılım arşivi için ayrı bir lisans belirtilmedi.')}</p>
 ${datasetEntries.map(([file,title,rights])=>`<div class="scRights">${downloadLink('data/'+file+'.csv',t(...title)+' · CSV')}<p>${t(...rights)}</p></div>`).join('')}
 <div class="tools">${downloadLink('data/manifest.json',t('Metadata and rights','Üst veriler ve haklar')+' · JSON')}${topicLinks(['methods','review','publications'])}</div></section></div>`
}

// Report counts come from the same collection and date filter as publications.
// A fixed Crossref snapshot makes reports reproducible across devices.
function scienceAnnual(){
 const years=byYear(papers);
 const [year,works]=years.find(([y])=>y===param('year'))||years[0];
 const articles=works.filter(p=>p.doi),theses=works.filter(p=>p.degree);
 const mentions=articles.map(p=>crossrefSnapshot[p.doi.toLowerCase()]).filter(Number.isInteger);
 const counts=[
  [articles.length,t('Articles','Makale')],[theses.length,t('Theses','Tez')],
  [new Set(works.flatMap(p=>p.members)).size,t('Group authors','Gruptan yazar')],
  [mentions.length?mentions.reduce((a,b)=>a+b,0):'—',t('Crossref citations','Crossref atfı')]
 ];
 const groups=[
  [t('Research areas','Araştırma alanları'),'area',fields.map(f=>[f.id,t(...f.name),works.filter(p=>p.topics.includes(f.id)).length]),
   t('A record can belong to several areas.','Bir kayıt birden çok alana girebilir.')],
  [t('Primary methods','Ana yöntemler'),'method',Object.entries(methodTypes).map(([id,label])=>[id,t(...label),works.filter(p=>methodIndex[p.id]===id).length]),
   t('Each classified record counts once.','Sınıflandırılan her kayıt bir kez sayılır.')]
 ];
 const scope=t('This review covers selected publications and theses dated '+year+'. Group authors are counted once across these records. Supervision alone does not count as authorship.',
  'Bu rapor '+year+' tarihli seçili yayın ve tezleri kapsar. Grubun her yazarı bu kayıtlarda bir kez sayılır. Yalnızca danışmanlık yapılan çalışmalar yazarlık sayısına girmez.');
 const coverage=t('Crossref coverage on '+fullDate(crossrefDate)+' · '+mentions.length+' / '+articles.length+' articles. The total counts citations to these articles up to that date. A single paper can cite several works in the set.',
  fullDate(crossrefDate)+' tarihli Crossref verisinin kapsamı · '+mentions.length+' / '+articles.length+' makale. Toplam, bu makalelere o tarihe kadar yapılan atıfları kapsar. Bir yayın aynı listedeki birçok çalışmaya atıf verebilir.');
 const linked=projects.filter(item=>works.some(p=>p.id===item.paper));
 return {year,years,works,counts,groups,scope,linked,coverage:articles.length?coverage:t('This selection contains theses only. Citation counts cover journal articles.','Bu seçkide yalnızca tezler bulunuyor. Atıf sayıları dergi makalelerini kapsıyor.')}
}
function scienceReportContent(data,offline=false){
 const {year,works,counts,groups,scope,coverage,linked}=data;
 return `<section class="scReport">
 <h2>${year} · ${t('Selected research outputs','Seçili araştırma çıktıları')}</h2>
 <p>${scope}</p><dl class="scMetrics">${counts.map(([value,label])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
 <p class="fine">${coverage}</p>
 <div class="scCards">${groups.map(([heading,key,rows,note])=>`<section class="scChart">
 <h3>${heading}</h3><p>${note}</p>
 ${rows.map(([id,label,n])=>{
   const line=`<span>${esc(label)}</span><strong>${n}</strong><i aria-hidden="true" style="width:${(100*n/works.length).toFixed(3)}%"></i>`;
   return offline||!n?`<div class="scBar">${line}</div>`:listLink({year,[key]:id},line,'scBar')
 }).join('')}</section>`).join('')}</div>
 ${linked.length?`<h3>${t('Projects linked to these records','Bu kayıtlarla bağlantılı projeler')}</h3><ul>${linked.map(item=>`<li>${offline?ex(item.url,esc(t(...item.title))):browse('projects/'+item.id,esc(t(...item.title)))}</li>`).join('')}</ul>`:''}
 <h3>${t('Records in this review','Rapordaki kayıtlar')} · ${works.length}</h3>
 <ol class="scBibliography">${works.map(p=>`<li><span lang="${p.degree||p.id==='soil'||p.language==='tr'?'tr':'en'}">${offline?esc(p.title):recordLink(p)}</span>
 <p>${esc(p.authors)}</p><p>${esc(p.journal)} · ${esc(p.date)} · ${p.degree?degreeLabel(p.degree)+' · ':''}${ex(url(p),esc(p.doi||p.issue),'study')}</p></li>`).join('')}</ol>
 </section>`
}
function reviewPage(){
 const report=scienceAnnual();
 return `<div class="wrap inner scPage">
 <div class="switchRow" aria-label="${t('Publication year','Yayın yılı')}" role="group">${report.years.map(([y])=>nav('review?year='+y,y,'pillChoice',report.year===y)).join('')}</div>
 <div class="tools scExports"><button class="textlink" type="button" id="scReportDownload">${ico('export',17)}${t('Offline report','Çevrimdışı rapor')} · HTML</button>
 ${listLink({year:report.year},t('Export references','Kaynakçayı dışa aktar'))}${topicLinks(['impact','report'])}</div>
 ${scienceReportContent(report)}</div>`
}
function scienceReportFile(){
 const data=scienceAnnual(),label=titleFor('review')+' · '+data.year;
 // Keep the downloaded report self-contained, without scripts, tracking or any remote styles.
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(label)} | ${group()}</title>
 <style>
 body{max-width:960px;margin:auto;padding:4%;font:16px/1.5 system-ui,sans-serif;color:#0a2649;overflow-wrap:anywhere}h1,h2,h3,p{margin:.4em 0}p{color:#375672}a{color:#015f9b}
 .scMetrics,.scCards{display:grid;gap:1.5em;grid-template-columns:repeat(auto-fit,minmax(min(100%,18em),1fr));margin:1.5em 0}.scMetrics{grid-template-columns:repeat(4,1fr);border-block:1px solid #cedce9;padding:1em 0}
 dd{margin:0;font-size:1.7em;font-weight:bold}.scBar{display:grid;grid-template-columns:1fr auto;gap:.2em .8em;margin:1em 0}.scBar i{grid-column:1/-1;border-bottom:5px solid #0076ad}
 li{margin-bottom:1em}li>span{font-weight:bold}li,.scChart,h1,h2,h3{break-inside:avoid}h1,h2,h3{break-after:avoid}
 @media(max-width:600px){.scMetrics{grid-template-columns:repeat(2,1fr)}}@media print{body{padding:0;font-size:10pt}}
 </style></head><body><strong>${uni()} · ${group()}</strong><h1>${esc(label)}</h1>${scienceReportContent(data,true)}</body></html>`;
 downloadFile(html,'Harran-Microelectronics-'+data.year+'-'+lang+'.html','text/html')
}
function bindSciencePages(){
 const form=$('#scSearch');
 if(form)form.onsubmit=e=>{
  e.preventDefault();
  const params=new URLSearchParams();
  for(const [key,value] of new FormData(form))if(value.trim())params.set(key,value.trim());
  const fragment='#'+page+(params.size?'?'+params:'');
  if(fragment!==location.hash)location.hash=fragment;
  else $('.scResults').scrollIntoView({block:'center'})
 };
 const plot=$('#scPlot');
 if(plot)for(const b of $$('.scValues button[data-point]'))b.onclick=()=>{
  for(const item of $$('.scValues button[data-point]'))item.setAttribute('aria-pressed',String(item===b));
  plot.innerHTML=scienceDischarge(Number(b.dataset.point))
 };
 const download=$('#scReportDownload');
 if(download)download.onclick=scienceReportFile
}
