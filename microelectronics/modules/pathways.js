'use strict';
// Editorial research prompts. A pair of references provides context, not validation of a proposal.
const researchWorkshop=(()=>{
 const ids=['analog','fractional','rf','agriculture','power','signals'];
 const cases=[
  [0,1,'At equal bandwidth, how does filter order change the integrated output noise?','Bant genişliği sabitken süzgeç mertebesi toplam çıkış gürültüsünü nasıl değiştirir?','Output noise, µV RMS','Etkin çıkış gürültüsü, µV','Integer-order filter','Tam sayı mertebeli süzgeç','biomedical','multi'],
  [0,2,'Can a fixed-frequency readout track a resonance shift as reliably as a sweep?','Sabit frekanslı okuma, rezonans kaymasını frekans taraması kadar güvenilir biçimde izleyebilir mi?','Frequency error, MHz','Frekans hatası, MHz','Swept readout','Frekans taraması','biomedical','resonator'],
  [0,3,'How much does a low-pass front end change the repeatability of soil probe readings?','Alçak geçiren giriş katı, toprak ölçümlerinin tekrarlanabilirliğini ne kadar değiştirir?','Voltage standard deviation, mV','Gerilimin standart sapması, mV','Direct sampling','Doğrudan örnekleme','vlf','soil'],
  [0,4,'How does current-sense bandwidth affect measured converter ripple?','Akım algılama devresinin bant genişliği, ölçülen dalgalanmayı nasıl etkiler?','Peak-to-peak ripple error, mA','Tepeden tepeye dalgalanma hatası, mA','Wideband reference','Geniş bantlı referans','ccii','inverters'],
  [0,5,'Does analog filtering before sampling reduce false event detections?','Örnekleme öncesi analog süzme, yanlış olay algılamalarını azaltır mı?','False detections per hour','Saat başına yanlış algılama','Digital filtering only','Yalnızca sayısal süzme','biomedical','forest'],
  [1,2,'Can a fractional model fit a bent resonator over a wider span?','Kesir mertebeli model bükülmüş rezonatörün daha geniş frekans aralığındaki yanıtını açıklayabilir mi?','Mean absolute reflection error','Ortalama mutlak yansıma hatası','Integer-order equivalent circuit','Tam sayı mertebeli eşdeğer devre','multi','flexible'],
  [1,3,'Does fractional smoothing reduce drift in a soil probe across wetting cycles?','Kesir mertebeli yumuşatma, sulama çevrimlerinde toprak algılayıcısının sürüklenmesini azaltır mı?','Drift, mV per cycle','Çevrim başına sürüklenme, mV','Moving average','Hareketli ortalama','shelving','soil'],
  [1,4,'Can a fractional controller reduce settling time after an irradiance step?','Kesir mertebeli bir denetleyici, ışınımdaki basamak değişiminden sonra yerleşme süresini kısaltır mı?','Settling time, ms','Yerleşme süresi, ms','Proportional–integral controller','Oransal ve tümlevsel denetleyici','khn','pv-thesis'],
  [1,5,'Does a fractional edge operator improve defect localisation in solar cell images?','Kesir mertebeli kenar işleci güneş hücresi görüntülerinde kusur konumunu daha iyi belirleyebilir mi?','Intersection over union','Kesişim alanının birleşim alanına oranı','Sobel operator','Sobel işleci','multi','solar'],
  [2,3,'Can a resonant sensor distinguish soil moisture levels across different soil types?','Rezonanslı bir algılayıcı farklı toprak türlerinde nem düzeylerini ayırt edebilir mi?','Moisture error, percentage points','Nem hatası, yüzde puan','Gravimetric reference','Kütle ölçümüne dayalı referans','resonator','soil'],
  [2,4,'Does the spacing from a switching converter alter the resonance frequency?','Anahtarlamalı dönüştürücüye uzaklık rezonans frekansını değiştirir mi?','Frequency shift, MHz','Frekans kayması, MHz','Converter off','Dönüştürücü kapalı','resonator','inverters'],
  [2,5,'Does fitting the full response improve tracking in noisy resonance spectra?','Tüm yanıtı eğriye uydurma, gürültülü spektrumda rezonans takibini iyileştirir mi?','Root mean square frequency error, MHz','Frekans hatasının karekök ortalama karesi, MHz','Minimum search','En küçük değeri arama','flexible','forest'],
  [3,4,'How does adaptive sampling affect the daily energy balance of a solar sensor node?','Uyarlanır örnekleme güneş enerjili bir algılayıcı düğümün günlük enerji dengesini nasıl değiştirir?','Net energy per day, Wh','Günlük net enerji, Wh','Fixed sampling interval','Sabit örnekleme aralığı','soil','pv-thesis'],
  [3,5,'Does adding leaf image features improve estimation across new plots?','Yaprak görüntüsü özniteliklerini eklemek yeni parsellerde kestirimi iyileştirir mi?','Mean absolute estimation error','Ortalama mutlak kestirim hatası','Sensor features alone','Yalnızca algılayıcı öznitelikleri','nitrogen','solar'],
  [4,5,'Can image-based defect scores predict power loss under changing irradiance?','Görüntüden elde edilen kusur puanları, değişken ışınım altında güç kaybını öngörebilir mi?','Absolute power error, W','Mutlak güç hatası, W','Irradiance-only estimate','Yalnızca ışınıma dayalı kestirim','pv-thesis','solar']
 ];
 const checks=[
 ['Repeatability','Tekrarlanabilirlik','Repeat the same input under the same conditions. Record the spread of the paired differences.','Aynı girişi aynı koşullarda tekrarlayın. Eşleştirilmiş farkların dağılımını kaydedin.'],
 ['Generalisation','Genelleme','Reserve an independent device or data set before tuning. Compare the two methods on that held-out sample.','Ayarlamadan önce bağımsız bir aygıt veya veri kümesi ayırın. İki yöntemi bu örnek üzerinde karşılaştırın.'],
 ['Robustness','Dayanıklılık','Select one disturbance and a range. Test the baseline and the proposed method at identical levels. Report the worst case.','Bir bozucu etki ve aralık seçin. Referans ve önerilen yöntemi eşit düzeylerde sınayın. En olumsuz durumu raporlayın.']
 ];
 const terms={
  analog:'analog devre circuit ota mosfet transistor tranzistor cmos gürültü noise amplifier yükselteç gerilim voltage',
  fractional:'fractional kesir cpe süzgeç filter mertebe order faz phase empedans impedance',
  rf:'rf anten antenna microwave mikrodalga rfid rezonans resonance thz radar yansıma reflection wireless kablosuz',
  agriculture:'soil toprak moisture nem tarım agriculture sulama irrigation crop bitki nitrogen azot tarla field',
  power:'pv enerji energy solar güneş güç power inverter evirici converter dönüştürücü mppt battery pil',
  signals:'image görüntü defect kusur işaret signal classification sınıflandırma segmentation bölütleme vision fotoğraf learning öğrenme'
 };
 function match(input){
  const words=new Set(normalize(input).split(/[^a-z0-9]+/).filter(x=>x.length>1));
  return ids.map(id=>({id,hits:normalize(terms[id]).split(' ').filter(w=>[...words].some(k=>k===w||w.length>=5&&k.startsWith(w)))}))
   .filter(q=>q.hits.length).sort((a,b)=>b.hits.length-a.hits.length)
 }
 function pair(a,b){
  const i=ids.indexOf(a),j=ids.indexOf(b);
  return cases.find(r=>r[0]===Math.min(i,j)&&r[1]===Math.max(i,j))
 }
 function prompt(r,k){
  return [t(r[2],r[3]),t(r[4],r[5]),t(r[6],r[7]),t(checks[k][2],checks[k][3])]
 }
 function selected(){
  const a=field(part)||fields[wrapIndex(groupWeek(),6)];
  const other=field(param('with')),b=other&&a!==other?other:fields[(fields.indexOf(a)+1)%6];
  const k=['0','1','2'].includes(param('check'))?Number(param('check')):0;
  return {a,b,k,r:pair(a.id,b.id)}
 }
 function render(){
  const {a,b,k,r}=selected(),[question,measure,baseline,test]=prompt(r,k);
  const select=(id,label,active)=>`<label>${label}<select id="${id}">${fields.map(f=>`<option value="${f.id}"${f===active?' selected':''}>${t(...f.name)}</option>`).join('')}</select></label>`;
  return `<div class="wrap inner pathwayPage">
   <div class="pathMatch"><h2>${t('Find researchers for an industry problem','Sanayi problemine uygun araştırmacı bul')}</h2>
    <p>${t('Use general terms only. Matching runs here, using a bilingual keyword list. No text is sent or saved.','Genel terimler yazın. Eşleştirme iki dilli anahtar sözcüklerle tarayıcıda yapılır. Metin gönderilmez ve kaydedilmez.')}</p>
    <form id="problemForm"><label for="problemText">${t('Problem keywords','Problemin anahtar sözcükleri')}</label>
     <div><input type="text" id="problemText" maxlength="240" required autocomplete="off" placeholder="${t('e.g. solar cell image defects','Ör. güneş hücresi görüntüsü ve kusurlar')}"><button class="btn primary">${t('Match','Eşleştir')}</button></div></form>
    <div id="problemMatches" aria-live="polite"></div>
   </div>
   <h2>${t('Design a research question','Araştırma sorusu oluştur')}</h2>
   <p>${t('Combine two areas with a way to test the idea. The papers are starting points for a proposal.','İki alanı ve bir sınama biçimini birleştirin. Kaynaklar öneri için başlangıç noktasıdır.')}</p>
   <form id="questionForm">${select('fromField',t('First field','Birinci alan'),a)}${select('toField',t('Second field','İkinci alan'),b)}
    <label>${t('Test','Sınama')}<select id="testKind">${checks.map(([en,tr],i)=>`<option value="${i}"${i===k?' selected':''}>${t(en,tr)}</option>`).join('')}</select></label>
    <button class="btn primary">${t('Generate','Oluştur')}</button></form>
   <section class="researchPrompt" tabindex="-1"><div class="kicker">${t('Proposed study','Çalışma önerisi')} · ${t(...checks[k])}</div><h3>${question}</h3>
   <dl>${[t('Metric','Ölçüt'),t('Baseline','Referans'),t('Test plan','Sınama planı')].map((n,i)=>`<div><dt>${n}</dt><dd>${[measure,baseline,test][i]}</dd></div>`).join('')}</dl>
   <div class="tools"><button class="textlink" id="questionFile">${ico('export',17)}${t('Download plan','Planı indir')}</button><button class="textlink" id="questionCopy">${ico('copy',17)}${t('Copy link','Bağlantıyı kopyala')}</button>
   ${browse('apply/joint',t('Draft a proposal','Öneri hazırla'))}</div></section>
   <div class="pairedRecords">${[a,b].map(f=>{
    const p=study(r[ids[r[0]]===f.id?8:9]);
    return `<article><h3>${t(...f.name)}</h3>${recordLink(p)}<p>${methodBadge(p)}</p>
     <h4>${t('Researchers with this interest','Bu alanla ilgilenen araştırmacılar')}</h4>${lineUp(f.members)}
     <div class="tools">${browse('explorer?record='+p.id,t('Evidence map','Kaynak ağı'))}${browse('studio/'+f.id,titleFor('studio'))}${browse('industry/'+f.id,t('Prepare an enquiry','İş birliği talebi hazırla'))}</div></article>`
   }).join('')}</div></div>`
 }
 function bind(){
  const {a,b,r,k}=selected();
  $('#problemForm').onsubmit=e=>{
   e.preventDefault();
   const list=match($('#problemText').value);
   $('#problemMatches').innerHTML=list.length?list.map(({id,hits})=>{
    const f=field(id);
    return `<article><h3>${t(...f.name)}</h3><p>${t('Matching terms','Eşleşen terimler')} · ${hits.join(', ')}</p>
     ${lineUp(f.members)}<div class="tools">${browse('industry/'+id,t('Select a recipient','Alıcı seç'))}${browse('pathways/'+id+'?with='+(list.find(q=>q.id!==id)?.id||ids[(ids.indexOf(id)+1)%6]),t('Propose a study','Çalışma öner'))}</div></article>`
   }).join(''):`<p>${t('Try a different term, or choose the fields below.','Başka bir sözcük deneyin veya aşağıdan alanları seçin.')}</p>`
  };
  const x=$('#fromField'),y=$('#toField');
  for(const item of [x,y])item.onchange=()=>{
   if(x.value===y.value)(item===x?y:x).value=ids[(ids.indexOf(item.value)+1)%6]
  };
  $('#questionForm').onsubmit=e=>{
   e.preventDefault();
   const path='pathways/'+x.value+'?with='+y.value+'&check='+$('#testKind').value;
   history.pushState(null,'','#'+path);
   part=x.value;query=new URLSearchParams(path.split('?')[1]);
   const term=$('#problemText').value,results=$('#problemMatches').innerHTML;
   $('.pathwayPage').outerHTML=render();bind();
   $('#problemText').value=term;$('#problemMatches').innerHTML=results;
   $('.researchPrompt').focus()
  };
  $('#questionCopy').onclick=()=>copy(languageUrl('pathways/'+a.id+'?with='+b.id+'&check='+k));
  $('#questionFile').onclick=()=>downloadFile([t('Study proposal','Çalışma önerisi'),...prompt(r,k),...r.slice(8).map(key=>citation(study(key)))].join('\n\n'),'Harran-'+a.id+'-'+b.id+'.txt','text/plain')
 }
 return {render,bind,pair,match,cases,ids,prompt}
})();
function pathwaysPage(){return researchWorkshop.render()}
function bindPathways(){researchWorkshop.bind()}
