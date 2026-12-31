'use strict';
// Local analysis only. The protocol describes a follow-up exercise, separate
// from the authors' methods. Of the catalogue records only soil has site data.
const reproductionLab=(()=>{
 const protocols={
  khn:['cpe','Sweep fractional order at a fixed reference frequency. Check all three outputs with the same input current.','Referans frekansını sabit tutup kesir mertebesini tarayın. Üç çıkışı aynı giriş akımıyla sınayın.'],
  vlf:['feedback','Record each output at the design cutoff. Check the all-pass phase separately from the two magnitude responses.','Tasarım kesim frekansında her çıkışı kaydedin. Tüm geçiren fazını diğer iki genlik yanıtından ayrı inceleyin.'],
  cheby:['cpe','Measure passband ripple inside the approximation band. Hold the reference gain and frequency grid fixed.','Yaklaşım bandında geçirme bandı dalgalanmasını ölçün. Referans kazancı ve frekans ızgarasını sabit tutun.'],
  graphene:['smith','Use the same reference medium and record the resonant frequency for each geometry. Track the same mode throughout.','Aynı referans ortamda her geometri için rezonans frekansını kaydedin. Tüm taramada aynı kipi izleyin.'],
  solar:['segmentation','Keep all cells of each module together when splitting data. Evaluate segmentation errors before classifying defects.','Veriyi bölerken bir modülün tüm hücrelerini birlikte tutun. Kusurları sınıflandırmadan önce bölütleme hatalarını değerlendirin.'],
  mos2:['smith','Vary refractive index while keeping layer thickness fixed. Record both frequency shift and resonance linewidth.','Tabaka kalınlığını sabit tutup kırılma indisini değiştirin. Frekans kaymasını ve rezonans çizgi genişliğini kaydedin.'],
  biomedical:['companding','Sweep bias current at fixed supply voltage. Check distortion and cutoff on the same frequency grid.','Sabit besleme geriliminde kutuplama akımını tarayın. Bozulmayı ve kesim frekansını aynı frekans ızgarasında inceleyin.'],
  resonator:['microstrip','Use the flat reference, then change bend angle. Label the S-parameter and keep port reference planes fixed.','Düz referanstan başlayıp bükülme açısını değiştirin. S parametresini belirtin ve kapı referans düzlemlerini sabit tutun.'],
  drawings:['classification','Use synthetic shapes to study class errors. Do not use identifiable drawings or infer a child’s mental state.','Sınıf hatalarını yapay şekillerle inceleyin. Kimlik bilgisi içeren çizimleri kullanmayın. Çocukların ruhsal durumları hakkında çıkarım yapmayın.'],
  nitrogen:['irrigation','Hold out one plot. Compare estimated and observed uptake per unit area separately for each irrigation regime.','Bir parseli sınamaya ayırın. Birim alandaki gözlenen ve kestirilen azot alımını her sulama düzeni için ayrı karşılaştırın.'],
  multi:['cpe','Select one order. Plot low-pass, band-pass and high-pass responses on the same axes and compare transition slopes.','Tek mertebe seçin. Alçak, bant ve yüksek geçiren yanıtları aynı eksenlerde çizip geçiş eğimlerini karşılaştırın.'],
  'vlf-thesis':['stability','Compare integer and fractional designs at a matched reference gain. Record phase and magnitude on the same band.','Tam ve kesir mertebeli tasarımlarda referans kazancını eşitleyin. Aynı bantta fazı ve genliği kaydedin.'],
  inverters:['pwm','Apply one load profile. Separate the input, the output and changes in stored energy before comparing power.','Tek yük profili uygulayın. Gücü karşılaştırmadan önce girişi, çıkışı ve depolanan enerjideki değişimi ayırın.'],
  pvgan:['classification','Use generated images in training only. Compare class recall with and without augmentation on the same held-out modules.','Yapay görüntüleri yalnızca eğitimde kullanın. Ayrılan modüllerde sınıf duyarlılığını veri artırımı ile ve veri artırımı olmadan karşılaştırın.'],
  busbar:['segmentation','Keep image scale constant. Compare marked and predicted busbar positions in pixels for each held-out cell.','Görüntü ölçeğini sabit tutun. Ayrılan her hücrede işaretlenen ve kestirilen bara konumlarını piksel cinsinden karşılaştırın.'],
  universal:['cpe','Keep the gain fixed. Change one component at a time and compare shifts in the cutoff for a single output.','Kazancı sabit tutun. Her adımda tek eleman değiştirip aynı çıkıştaki kesim frekansı kaymalarını inceleyin.'],
  flexible:['patch','Use a flat antenna as the reference. Compare resonance changes under each deformation with an unchanged feed.','Düz anteni referans alın. Beslemeyi değiştirmeden her şekil değişiminde rezonans kaymasını karşılaştırın.'],
  audio:['cpe','Match both gain limits. Measure the transition slope over the same frequency decade at two fractional orders.','İki kazanç sınırını eşitleyin. Aynı on katlık frekans aralığında iki kesir mertebesi için geçiş eğimini ölçün.'],
  soil:['network','Compare the eight labelled voltages at their original times. The last interval is two hours, earlier intervals are six.','Sekiz gerilim değerini özgün zamanlarında karşılaştırın. Son aralık iki saat, öncekiler altı saattir.'],
  shelving:['cpe','Compare ideal and approximated impedance within the chosen RC network band before plotting each shelving response.','Her basamak yanıtını çizmeden önce seçilen RC ağı bandında ideal ve yaklaşık empedansları karşılaştırın.'],
  geometry:['patch','Hold footprint and substrate fixed. Compare mesh convergence for each geometry before comparing resonance.','Kaplanan alanı ve taban malzemesini sabit tutun. Rezonansı karşılaştırmadan önce her geometri için ağ yakınsamasını inceleyin.'],
  'elin-thesis':['companding','Fix input amplitude and signal bandwidth. Compare supply power and distortion as bias changes.','Giriş genliğini ve işaret bant genişliğini sabitleyin. Kutuplama değişirken besleme gücünü ve bozulmayı karşılaştırın.'],
  ccii:['cpe','Compare each order with the same second-order reference. Restrict error estimates to the approximation band.','Her mertebeyi aynı ikinci mertebe referansla karşılaştırın. Hata hesabını yaklaşım bandıyla sınırlayın.'],
  sinh:['companding','Choose one circuit from the review. Retrieve its original conditions and plot a separate transfer curve for each bias.','Derlemeden bir devre seçin. Özgün sınama koşullarını belirleyip her kutuplama için ayrı aktarım eğrisi çizin.'],
  forest:['classification','Reserve a separate season for testing. Count false alarms and missed events independently for each region.','Bir mevsimi sınamaya ayırın. Her bölgede yanlış alarmları ve gözden kaçan olayları ayrı ayrı sayın.'],
  genetic:['ota','Use identical seeds and evaluation budgets. Compare the best feasible result for each trial with a baseline design.','Başlangıç tohumlarını ve değerlendirme bütçelerini eşitleyin. Her denemenin en iyi uygulanabilir sonucunu referans tasarımla karşılaştırın.'],
  'pv-thesis':['mppt','Replay one shading sequence. Integrate tracked power and compare it with the energy at the global peak over the same intervals.','Aynı gölgelenme dizisini uygulayın. İzlenen gücün integralini aynı zaman aralıklarında küresel tepedeki enerjiyle karşılaştırın.']
 };
 const conditions={
  analog:['Record supply, process, bias, signal amplitude and temperature.','Besleme, üretim süreci, kutuplama, işaret genliği ve sıcaklığı kaydedin.'],
  fractional:['Record order, approximation band, component values and term count.','Mertebeyi, yaklaşım bandını, eleman değerlerini ve terim sayısını kaydedin.'],
  rf:['Record dimensions, material parameters, mesh, frequency resolution and reference planes.','Boyutları, malzeme parametrelerini, çözüm ağını, frekans çözünürlüğünü ve referans düzlemlerini kaydedin.'],
  agriculture:['Record location, sampling times, calibration and environmental conditions.','Konumu, örnekleme zamanlarını, kalibrasyonu ve ortam koşullarını kaydedin.'],
  power:['Record the source and load profiles, time step, losses and initial conditions.','Kaynak ve yük profillerini, zaman adımını, kayıpları ve başlangıç koşullarını kaydedin.'],
  signals:['Record the data split, class counts, annotation rules and the decision threshold.','Veri bölümünü, sınıf sayılarını, etiketleme kurallarını ve karar eşiğini kaydedin.']
 };
 const limits={
  numeric:['To compare a simulation with hardware, match units and operating conditions. Include instrument uncertainty before judging agreement.','Benzetimi donanımla karşılaştırmak için birimleri ve çalışma koşullarını eşitleyin. Uyumu yorumlarken ölçüm belirsizliğini belirtin.'],
  field:['Keep field conditions and sampling times with each result. Extrapolation to other sites or seasons requires separate evidence.','Saha koşullarını ve örnekleme zamanlarını sonuçlarla birlikte saklayın. Başka saha veya mevsimlere genelleme için ek kanıt gerekir.'],
  data:['Use independent test groups. Numerical differences between class codes have no meaning. Compare scores such as recall for matching classes.','Bağımsız sınama grupları kullanın. Sınıf kodları arasındaki sayısal fark anlamsızdır. Aynı sınıfa ait duyarlılık gibi ölçütleri karşılaştırın.'],
  review:['Trace each value to the underlying study and record its conditions before comparing designs.','Tasarımları karşılaştırmadan önce her değerin alındığı özgün çalışmayı ve koşulları kaydedin.']
 };
 const selected=()=>study(part)||study('soil');
 const prompt=p=>t(...protocols[p.id].slice(1));
 const isSoil=p=>p.id==='soil';
 const standard='x,reference,trial';
 const fixedHeader='hours,reference_V,trial_V';
 const times=measured.map(row=>row[0]);
 function parseRows(text,soil=false){
  if(!text||text.length>65536)throw Error(t('Use a CSV of up to 64 KiB.','En fazla 64 KiB boyutunda CSV kullanın.'));
  const lines=text.trim().split(/\r?\n/),header=lines.shift();
  if(header!==(soil?fixedHeader:standard))throw Error(t('Keep the template header. Use commas between columns and a decimal point.','Şablondaki başlığı koruyun. Sütunlar için virgül, ondalık ayracı için nokta kullanın.'));
  if(soil?lines.length!==times.length:lines.length<2||lines.length>512)throw Error(soil?t('Use exactly the eight original times.','Özgün sekiz zamanı kullanın.'):t('Use 2 to 512 data rows.','2 ile 512 arasında veri satırı girin.'));
  let prev=-Infinity;
  return lines.map((line,i)=>{
   const cells=line.split(',').map(v=>v.trim()),values=cells.map(Number);
   if(values.length!==3||cells.some((v,j)=>!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(v)||!Number.isFinite(values[j])||Math.abs(values[j])>1e12||(/[1-9]/.test(v.split(/[eE]/)[0])&&Math.abs(values[j])<1e-12)))throw Error(t(`Row ${i+2} needs three numbers. Use zero or magnitudes between 10⁻¹² and 10¹².`,`${i+2}. satırda üç sayı olmalı. Sıfır veya mutlak değeri 10⁻¹² ile 10¹² arasında olan sayılar girin.`));
   if(values[0]<=prev)throw Error(t('The first column must increase strictly.','İlk sütunun değerleri kesin artan sırada olmalı.'));
   if(soil&&(values[0]!==times[i]||values[1]!==measured[i][1]||values[2]<0||values[2]>10))throw Error(t('Keep the source times and voltages fixed. Enter trial voltages between 0 and 10 V.','Kaynak zamanlarını ve gerilimlerini değiştirmeyin. Deneme gerilimleri 0 ile 10 V arasında olmalı.'));
   prev=values[0];
   return values
  })
 }
 function checkReference(text){
  const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
  return lines.shift()==='"hours","volts","figure","source"'&&lines.length===measured.length&&
    measured.every(([h,v],i)=>lines[i]===`"${h}","${v}","5","${url(study('soil'))}"`)
 }
 function summary(data){
  const errors=data.map(([,r,v])=>v-r),n=errors.length;
  const mean=values=>values.reduce((a,v)=>a+v,0)/n;
  return {errors,bias:mean(errors),mae:mean(errors.map(Math.abs)),rmse:Math.sqrt(mean(errors.map(e=>e*e))),peak:Math.max(...errors.map(Math.abs))}
 }
 function discharge(){
  const [[start,first]]=measured,[end,last]=measured.at(-1);
  const integral=measured.slice(1).reduce((sum,[h,v],i)=>sum+(h-measured[i][0])*(v+measured[i][1])/2,0);
  return {duration:end-start,drop:first-last,average:integral/(end-start),energy:25*(first**2-last**2)/2}
 }
 function draft(p){
  if(!isSoil(p))return standard+'\n';
  const [[h0,v0]]=measured,[h1,v1]=measured.at(-1);
  return [fixedHeader,...measured.map(([h,v])=>[h,v,Number((v0+(v1-v0)*(h-h0)/(h1-h0)).toFixed(6))].join(','))].join('\n')
 }
 const fmt=value=>Math.abs(value)>0&&Math.abs(value)<.0001||Math.abs(value)>=1e7?value.toExponential(4).replace('.',t('.',',')):num(value,5);
 function chart(data,soil){
  const x0=data[0][0],x1=data.at(-1)[0];
  const ys=data.flatMap(row=>row.slice(1)),y0=Math.min(...ys),y1=Math.max(...ys);
  const x=v=>95+525*((v-x0)/(x1-x0)),y=v=>y0===y1?130:213-165*((v-y0)/(y1-y0));
  const coords=j=>data.map(row=>[x(row[0]),y(row[j])].join(',')).join(' ');
  const ref=t('Reference','Referans'),trial=t('Trial','Deneme');
  const title=soil?t('Voltage (V) over time (h)','Zamana (saat) göre gerilim (V)'):t('Reference and trial at matching x','Aynı x değerinde referans ile deneme');
  const ticks=[...new Set([y0,(y0+y1)/2,y1])];
  const tickLabel=v=>fmt(v).length>10?v.toExponential(3).replace('.',t('.',',')):fmt(v);
  return `<svg viewBox="0 0 682 265" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
   <title>${title}</title><rect width="682" height="265" fill="#f5faff"/>
   <g fill="#153760" font-family="Arial,sans-serif" font-size="15">
    <path stroke="#085da0" stroke-width="3" d="M96 21h36"/><text x="140" y="26">${ref}</text>
    <path stroke="#a54500" stroke-width="3" stroke-dasharray="7 4" d="M300 21h36"/><text x="344" y="26">${trial}</text>
    ${ticks.map(v=>`<path stroke="#d0dcea" d="M95 ${y(v)}h525"/><text text-anchor="end" x="88" y="${y(v)+5}">${tickLabel(v)}</text>`).join('')}
    <path d="M95 48V213H620" stroke="#375d7f" fill="none"/>
    <polyline fill="none" stroke="#085da0" stroke-width="3" points="${coords(1)}"/>
    <polyline fill="none" stroke="#a54500" stroke-width="3" stroke-dasharray="7 4" points="${coords(2)}"/>
    ${data.length<=40?data.map(([h,v])=>`<circle cx="${x(h)}" cy="${y(v)}" r="4" fill="#085da0" stroke="white"/>`).join(''):''}
    <text x="95" y="238">${fmt(x0)}</text><text x="620" text-anchor="end" y="238">${fmt(x1)}</text>
    <text x="357" y="256" text-anchor="middle">${title}</text>
   </g></svg>`
 }
 function output(data,p){
  const soil=isSoil(p),result=summary(data);
  const unit=soil?' V':'';
  const statsEntries=[[result.bias,t('Mean error','Ortalama hata')],[result.mae,t('Mean absolute error','Ortalama mutlak hata')],[result.rmse,t('Root mean square error','Kök ortalama kare hatası')],[result.peak,t('Largest absolute error','En büyük mutlak hata')]];
  return `<div class="repStats">${statsEntries.map(([v,label])=>`<div><strong>${fmt(v)}${unit}</strong><span>${label}</span></div>`).join('')}</div>
  <figure class="repChart">${chart(data,soil)}<figcaption>${t('The signed error is trial minus reference. Each row has equal weight. A small error alone cannot validate a study.','İşaretli hata, denemeden referansın çıkarılmasıyla bulunur. Tüm satırlar eşit ağırlıktadır. Küçük hata tek başına araştırmayı doğrulamaz.')}</figcaption></figure>
  <details><summary>${t('Inspect each difference','Farkları satır satır inceleyin')} · ${data.length}</summary>
   <div class="repTable" tabindex="0" role="region" aria-label="${t('Comparison values','Karşılaştırma değerleri')}"><table>
   <caption>${soil?t('Time in hours, voltage in volts','Zaman saat, gerilim volt cinsinden'):t('Input values and signed differences','Girdi değerleri ve işaretli farklar')}</caption>
   <thead><tr>${[soil?t('Time','Zaman'):'x',t('Reference','Referans'),t('Trial','Deneme'),'Δ'].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
   <tbody>${data.map((row,i)=>`<tr>${[...row,result.errors[i]].map(v=>`<td>${fmt(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  </details>`
 }
 function sourceCard(){
  const d=discharge();
  return `<section class="repSource">
   <div class="kicker">${t('Published points · Figure 5','Yayımlanan noktalar · Şekil 5')}</div>
   <h2>${t('Recreate the discharge curve','Deşarj eğrisini yeniden oluşturun')}</h2>
   <p>${t('The source reports voltage in darkness. The eight transcribed points span 5 V to 0.5 V. The time-weighted mean assumes a straight line between each pair.','Kaynakta karanlıktaki gerilim veriliyor. Aktarılan sekiz nokta 5 V ile 0,5 V arasında. Zaman ağırlıklı ortalama için her iki nokta arası doğrusal kabul edildi.')}</p>
   <div class="repStats">${[[d.duration+' h',t('Elapsed time','Geçen süre')],[num(d.drop)+' V',t('Voltage drop','Gerilim düşümü')],[num(d.average,4)+' V',t('Time-weighted mean','Zaman ağırlıklı ortalama')],[num(d.energy,4)+' J',t('Ideal energy change · magnitude','İdeal enerji değişiminin büyüklüğü')]].map(([value,label])=>`<div><strong>${value}</strong><span>${label}</span></div>`).join('')}</div>
   <p><b>ΔE = ½ C (V₀² − V₁²)</b> · ${t('This estimate uses the nominal 25 F capacitance. Conversion losses and capacitance tolerance affect the energy delivered to a load.','Bu hesapta anma kapasitesi 25 F alınır. Dönüşüm kayıpları ve kapasite toleransı yüke ulaşan enerjiyi etkiler.')}</p>
   <div class="tools">${downloadLink('data/discharge.csv',t('Figure 5 · CSV','Şekil 5 · CSV'))}${downloadLink('data/research-2026.zip',t('Offline script and tables · ZIP','Çevrim dışı betik ve tablolar · ZIP'))}${fixedPage('science',t('Run with Node.js','Node.js ile çalıştırın'))}</div>
   <p class="repStatus" id="rep-source" role="status">${t('Checking the eight rows against discharge.csv…','Sekiz satır discharge.csv ile karşılaştırılıyor…')}</p>
  </section>`
 }
 function render(){
  const p=selected(),soil=isSoil(p),area=p.topics[0],model=protocols[p.id][0];
  const list=papers.map(r=>`<option value="${esc(r.id)}"${p===r?' selected':''}>${r.date.slice(0,4)} · ${esc(r.title)}</option>`).join('');
  return `<div class="wrap inner repPage">
  <section class="repPicker"><h2>${t('Paper to experiment','Yayından deneye')}</h2>
  <p>${t('Each record has a proposed check and a related teaching model. The soil sensor record includes a numerical example based on published readings.','Her kayıtta önerilen bir sınama ve ilgili bir eğitim modeli var. Toprak sensörü kaydında yayımlanan değerlere dayalı sayısal bir örnek de bulunuyor.')}</p>
  <form id="rep-form"><label>${t('Select a publication or thesis','Yayın veya tez seçin')}
  <select id="rep-record">${list}</select></label><button type="submit" class="btn primary">${t('Open guide','Rehberi aç')}</button></form>
  <div class="tools">${soil?'':browse('reproduction/soil',t('Try the published example','Yayımlanan örneği deneyin'))}${fixedPage('publications')}<button type="button" data-share>${ico('link',16)}${t('Copy link','Bağlantıyı kopyala')}</button></div></section>
  <section class="repPlan">
   <div class="kicker">${t(...shortAreas[area])} · ${soil?t('Figure data','Şekil verileri'):t('Reading and planning','Okuma ve planlama')}</div>
   <h2>${recordLink(p,esc(p.title),'repTitle')}</h2>
   <p>${esc(p.authors)} · ${p.date.slice(0,4)} · ${methodBadge(p)}</p>
   <div class="tools">${outlet(url(p),esc(p.doi||p.issue))}${recordLink(p,t('Read the study comparison','Çalışma karşılaştırmasını oku'),'textlink')}</div>
   <div class="repSteps">
   <section><h3>01 · ${t('Proposed check','Önerilen sınama')}</h3><p>${prompt(p)}</p></section>
   <section><h3>02 · ${t('Log conditions','Koşulları kaydet')}</h3><p>${t(...conditions[area])}</p></section>
   <section><h3>03 · ${t('Interpret limits','Sınırları yorumla')}</h3><p>${t(...limits[methodIndex[p.id]])}</p></section></div>
   <p>${soil?t('Check the original source for reuse terms.','Yeniden kullanım koşulları için özgün kaynağı kontrol edin.'):t('This site has no study-specific data file for this record. Obtain permitted reference values, units and conditions from the original source first.','Bu çalışma için sitede özgün veri dosyası bulunmuyor. Önce izinli referans değerlerini, birimleri ve koşulları asıl kaynaktan alın.')}</p>
   <p>${t('The following models illustrate a related concept. Their outputs are independent of the published results.','Aşağıdaki modeller ilgili bir kavramı örnekliyor. Model çıktıları yayın sonuçlarından bağımsızdır.')}</p>
   <div class="tools">${browse('studio/'+area+'?model='+model,t('Explore a teaching model','Eğitim modelini incele'))}${browse('workbench/'+area,titleFor('workbench'))}${browse('analysis/'+area,'Python / MATLAB')}<button type="button" id="rep-protocol">${ico('export',16)}${t('Download protocol · TXT','Sınama planını indir · TXT')}</button></div>
  </section>
  ${soil?sourceCard():''}
  <section class="repCompare"><h2>${t('Compare paired values','Eşleştirilmiş değerleri karşılaştırın')}</h2>
   <p>${soil?t('The initial trial is a straight line through the first and last published readings, rounded to six decimal places. Replace the third column with your own voltages to compare them with the source.','İlk deneme, yayımlanan ilk ve son noktadan geçen doğrunun altı ondalığa yuvarlanmış değerlerini içerir. Kendi gerilimlerinizi kaynakla karşılaştırmak için üçüncü sütunu değiştirin.'):t('For every x, enter a reference and a trial in the same units. These could be paired measurements and simulations. Use 2–512 rows in strictly increasing x order.','Her x için aynı birimde bir referans ve bir deneme değeri girin. Örneğin ölçüm ve benzetimi eşleştirebilirsiniz. x artan sırada olacak biçimde 2–512 satır kullanın.')}</p>
   <div class="repTwo"><div class="repInputs">
   <label for="rep-csv">${t('Three-column CSV','Üç sütunlu CSV')}</label>
   <textarea id="rep-csv" rows="10" spellcheck="false" maxlength="65536" dir="ltr" aria-describedby="rep-help">${esc(draft(p))}</textarea>
   <p id="rep-help">${t('Keep the header, use commas between columns and a point for decimals. Values stay in this tab. Only enter data you can use.','Başlığı koruyun. Sütunlar için virgül, ondalık ayracı için nokta kullanın. Değerler bu sekmede kalır. Yalnızca kullanım izniniz olan verileri girin.')}</p>
   <label for="rep-file">${t('Load local CSV','Yerel CSV dosyası aç')} · 64 KiB</label><input type="file" id="rep-file" accept=".csv,text/csv"/>
   <div class="tools"><button type="button" class="btn primary" id="rep-run">${t('Compare','Karşılaştır')}</button><button type="button" id="rep-reset">${t('Reset','Sıfırla')}</button><button type="button" id="rep-template">${t('Template · CSV','Şablon · CSV')}</button></div>
   <p id="rep-notice" role="status"></p>
   </div><div class="repResults"><div id="rep-result"></div>
   <aside class="repReady"><h3>${t('Before comparing','Karşılaştırmadan önce')}</h3>
   <dl><dt>x</dt><dd>${t('Align the two sets on the same sample points. The tool does not interpolate.','İki kümeyi aynı örnekleme noktalarında eşleştirin. Araç ara değer hesaplamaz.')}</dd>
   <dt>Δ</dt><dd>${t('Use the same units in the last two columns. A positive difference means the trial is higher.','Son iki sütunda aynı birimleri kullanın. Pozitif fark deneme değerinin daha büyük olduğunu gösterir.')}</dd>
   <dt>RMSE</dt><dd>${t('Squaring the differences makes this metric sensitive to large errors. Inspect the individual values as well.','Farkların karesi alındığı için bu ölçüt büyük hatalara duyarlıdır. Tek tek değerleri de inceleyin.')}</dd></dl></aside>
   <div id="rep-save" hidden><div class="tools"><button type="button" id="rep-data">${ico('export',16)}${t('Differences · CSV','Farklar · CSV')}</button><button type="button" id="rep-plot">${ico('export',16)}${t('Chart · SVG','Grafik · SVG')}</button></div></div></div></div>
  </section></div>`
 }
 function bind(){
  const p=selected(),soil=isSoil(p),area=p.topics[0],input=$('#rep-csv'),file=$('#rep-file'),message=$('#rep-notice'),result=$('#rep-result'),save=$('#rep-save');
  const owner=$('#rep-form'),name='Harran-'+p.id;
  owner.onsubmit=e=>{e.preventDefault();const chosen=study($('#rep-record').value);if(chosen)location.hash='reproduction/'+chosen.id};
  $('#rep-protocol').onclick=()=>{
   const lines=[titleFor('reproduction'),citation(p),t('Proposed check','Önerilen sınama'),prompt(p),t(...conditions[area]),t(...limits[methodIndex[p.id]]),
    t('Record data and code versions, permissions, units, settings, uncertainty and deviations from the source.','Veri ve kod sürümlerini, izinleri, birimleri, ayarları, belirsizliği ve kaynaktan sapmaları kaydedin.'),
    soil?t('Figure 5, hours and volts. The reference values are transcribed readings.','Şekil 5, saat ve volt. Referans değerler şekilden aktarılan verilerdir.'):t('Reference file and access date','Referans dosya ve erişim tarihi'),
    t('Trial conditions','Deneme koşulları'),t('Results and limitations','Sonuçlar ve sınırlılıklar')];
   downloadFile(lines.join('\n\n'),name+'-protocol.txt','text/plain')
  };
  let loadTicket=0;
  function invalidate(){
   loadTicket++;
   result.replaceChildren();save.hidden=true;
   message.textContent='';
   $('#rep-data').onclick=$('#rep-plot').onclick=null
  }
  function compare(){
   invalidate();
   try{
    const rows=parseRows(input.value,soil);
    result.innerHTML=output(rows,p);
    message.textContent=t('Rows compared','Karşılaştırılan satırlar')+' · '+rows.length;
    save.hidden=false;
    $('#rep-data').onclick=()=>{
     const header=(soil?fixedHeader:standard)+',trial_minus_reference';
     const body=rows.map(([x,r,v])=>[x,r,v,v-r].join(',')).join('\r\n');
     downloadFile('\uFEFF'+header+'\r\n'+body+'\r\n',name+'-comparison.csv','text/csv')
    };
    $('#rep-plot').onclick=()=>downloadFile(chart(rows,soil),name+'-comparison.svg','image/svg+xml')
   }catch(error){message.textContent=error.message}
  }
  input.oninput=()=>{invalidate();file.value=''};
  file.onchange=async()=>{
   const f=file.files[0];
   if(!f)return;
   invalidate();
   const token=loadTicket;
   if(f.size>65536){message.textContent=t('Maximum file size is 64 KiB.','En büyük dosya boyutu 64 KiB.');file.value='';return}
   try{
    const text=await f.text();
    if(token!==loadTicket||!owner.isConnected)return;
    parseRows(text,soil);
    input.value=text;
    compare()
   }catch(err){if(token===loadTicket)message.textContent=err.message}finally{if(token===loadTicket)file.value=''}
  };
  $('#rep-run').onclick=compare;
  $('#rep-template').onclick=()=>downloadFile('\uFEFF'+draft(p),name+'-template.csv','text/csv');
  $('#rep-reset').onclick=()=>{invalidate();file.value='';input.value=draft(p);if(soil)compare()};
  if(!soil)return;
  compare();
  const status=$('#rep-source');
  fetch(base+'data/discharge.csv',{credentials:'omit'}).then(async response=>{
   if(!response.ok)throw Error();
   const ok=checkReference(await response.text());
   status.textContent=ok?t('Verified 8 of 8 rows against the site CSV, including time, voltage, figure and DOI.','Sitedeki CSV ile sekiz satırın tamamı doğrulandı. Saat, gerilim, şekil ve DOI bilgileri eşleşiyor.'):t('The CSV differs from the eight catalogue points. Check the original figure before using these results.','CSV, katalogdaki sekiz noktadan farklı. Sonuçları kullanmadan önce özgün şekli inceleyin.')
  }).catch(()=>{status.textContent=t('Could not load the CSV. The chart uses the stored catalogue points.','CSV yüklenemedi. Grafik katalogda kayıtlı noktaları kullanıyor.')})
 }
 return {render,bind,checkReference,parseRows,summary,discharge,draft,chart,protocols}
})();
function reproductionPage(){return reproductionLab.render()}
function bindReproduction(){reproductionLab.bind()}
