'use strict';
// A path is a classroom exercise. Its tasks and interview prompts do not describe
// admission criteria, open posts or claims about a particular publication.
const researchAcademy=(()=>{
 const lessons={
  analog:{
   tasks:[
    ['Set R to 10 kΩ and C to 5 nF. Calculate the RC corner frequency. Read the combined −3 dB frequency and explain the difference.',
     'R için 10 kΩ, C için 5 nF seçin. RC kesim frekansını hesaplayın. Devrenin toplam −3 dB frekansını okuyup farkı açıklayın.'],
    ['Keep the gain–bandwidth product fixed. Compare gains of 5, 10 and 20 V/V. Plot the bandwidth loss for each setting.',
     'Kazanç ve bant genişliği çarpımını sabit tutun. 5, 10 ve 20 V/V kazançlarını karşılaştırın. Her ayardaki bant genişliği kaybını çizin.'],
    ['Choose a minimum bandwidth. Sweep the gain and repeat with two component tolerances. Report how often the model meets your target.',
     'Bant genişliği için bir alt sınır seçin. Kazancı tarayın ve iki farklı eleman toleransında işlemi yineleyin. Modelin hedefi hangi oranda sağladığını yazın.']
   ],
   prompts:[
    ['Can a higher gain preserve the same cutoff? Test two gain–bandwidth products at the same R and C.','Daha yüksek kazançta aynı kesim frekansı korunabilir mi? R ve C sabitken iki farklı kazanç-bant genişliği çarpımını sınayın.'],
    ['Design two RC pairs with the same time constant. Does the model distinguish them at the same gain?','Zaman sabitleri eşit iki RC çifti tasarlayın. Kazanç aynıyken model iki çifti ayırt edebiliyor mu?']
   ],
   interview:['Why might the measured cutoff fall below the ideal RC prediction?','Ölçülen kesim frekansı ideal RC hesabından neden düşük çıkabilir?'],
   hint:['Compare the RC corner with the closed-loop amplifier bandwidth. Explain how changing only the gain could test your hypothesis.','RC kesim frekansını yükseltecin kapalı çevrim bant genişliğiyle karşılaştırın. Yalnızca kazancı değiştirerek varsayımınızı nasıl sınayacağınızı açıklayın.']
  },
  fractional:{
   tasks:[
    ['Fix the reference at 500 Hz with zero drift. Compare the high-frequency slopes for orders 0.5 and 1. Record dB per decade.',
     'Referans frekansını 500 Hz seçip kaymayı sıfırlayın. 0,5 ve 1 mertebelerinin yüksek frekanstaki eğimlerini dB/dekat cinsinden karşılaştırın.'],
    ['Set the order to 0.75. Compare reference shifts of −20% and +20%. Locate the largest absolute phase error in each exported curve.',
     'Mertebeyi 0,75 seçin. Referans frekansında %20 azalma ve %20 artış durumlarını karşılaştırın. İndirdiğiniz her eğride en büyük mutlak faz hatasının yerini bulun.'],
    ['Define a frequency band and a phase error limit. Test three orders with identical drift and report which intervals meet your criterion.',
     'Bir frekans bandı ve faz hatası sınırı belirleyin. Üç mertebeyi aynı kayma ile sınayın. Ölçütün sağlandığı aralıkları bildirin.']
   ],
   prompts:[
    ['At a fixed 500 Hz reference, which of three orders gives the smallest peak phase error under +10% drift?','500 Hz referansta ve %10 artışta üç mertebeden hangisi en küçük tepe faz hatasını veriyor?'],
    ['Compare the slopes over two separate frequency decades. In which interval does the asymptotic slope better describe the data?','İki farklı frekans dekadının eğimlerini karşılaştırın. Asimptotik eğim hangi aralıkta veriyi daha iyi açıklıyor?']
   ],
   interview:['How would you distinguish an order change from a shift in reference frequency?','Mertebe değişimini referans frekansındaki kaymadan nasıl ayırırsınız?'],
   hint:['Use a wide frequency range. Compare the high-frequency slope and the position of the transition, then check phase.','Geniş bir frekans aralığı kullanın. Yüksek frekans eğimini ve geçiş bölgesinin konumunu karşılaştırıp fazı kontrol edin.']
  },
  rf:{
   tasks:[
    ['Choose an 80 + j60 Ω load with turns ratio 1. Cancel its reactance and record the remaining reflection magnitude on the 50 Ω line.',
     '80 + j60 Ω yük ve 1 sarım oranı seçin. Reaktansı giderip 50 Ω hattaki yansıma katsayısının kalan genliğini kaydedin.'],
    ['Start from the same load. Compare series compensation alone with the combined transformer match. Record |Γ| and standing wave ratio.',
     'Aynı yükle başlayın. Tek başına seri reaktans kullanımını transformatörlü uyumlamayla karşılaştırın. |Γ| ve duran dalga oranını kaydedin.'],
    ['Keep the matching network fixed. Vary the load and map the region where reflected power stays below your chosen threshold.',
     'Uyumlama ağını sabit tutun. Yükü değiştirerek yansıyan gücün belirlediğiniz eşiğin altında kaldığı bölgeyi haritalayın.']
   ],
   prompts:[
    ['For two resistances with equal reactance, can the same network match both? Report reflected power at each load.','Reaktansları eşit iki farklı direnci aynı ağ ile uyumlayabilir misiniz? Her yük için yansıyan gücü bildirin.'],
    ['Match one load. Then change its reactance by ±10 Ω without retuning. Compare the two reflection coefficients.','Bir yükü uyumlayın. Yeniden ayar yapmadan reaktansı ±10 Ω değiştirin. İki yansıma katsayısını karşılaştırın.']
   ],
   interview:['Why can a purely resistive load still reflect power?','Tamamen dirençli bir yük neden hâlâ güç yansıtabilir?'],
   hint:['State the line impedance, compare it with the resistance and give a matched counterexample. Distinguish |Γ| from |Γ|².','Hat empedansını belirtip dirençle karşılaştırın. Uyumlu bir karşı örnek verin. |Γ| ile |Γ|² arasındaki farkı açıklayın.']
  },
  agriculture:{
   tasks:[
    ['Use one sensor node. Change its reporting interval from 60 to 120 seconds. Compare daily demand in mWh and label the assumed loads.',
     'Tek bir sensör düğümü seçin. İletim aralığını 60 saniyeden 120 saniyeye çıkarın. Günlük tüketimi mWh cinsinden karşılaştırıp varsayılan yükleri işaretleyin.'],
    ['Compare the model with the eight published discharge readings. Find the largest absolute voltage difference and when it occurs.',
     'Modeli yayımlanmış sekiz deşarj değeriyle karşılaştırın. En büyük mutlak gerilim farkını ve bu farkın görüldüğü anı bulun.'],
    ['Choose an energy budget and a maximum reporting delay. Find a feasible node count or explain why the constraints conflict.',
     'Bir enerji bütçesi ve en yüksek iletim gecikmesi belirleyin. Uygun düğüm sayısını bulun veya kısıtların neden çeliştiğini açıklayın.']
   ],
   prompts:[
    ['Can doubling the reporting interval halve daily use? Compare two idle loads and keep energy per report fixed.','İletim aralığını iki katına çıkarmak günlük tüketimi yarıya indirebilir mi? İletim başına enerjiyi sabit tutup iki farklı bekleme yükünü karşılaştırın.'],
    ['Set a daily energy limit for 12 nodes. Find the shortest reporting interval that respects it, or show why none works.','12 düğüm için günlük enerji sınırı seçin. Sınıra uyan en kısa iletim aralığını bulun veya hiçbirinin neden uymadığını gösterin.']
   ],
   interview:['Which part of this energy estimate would you validate first in the field?','Bu enerji hesabının hangi kısmını sahada önce doğrularsınız?'],
   hint:['Separate idle power from energy per report. Name a measurable quantity, its units and a source of variation across nodes.','Bekleme gücüyle iletim başına enerjiyi ayırın. Ölçülecek büyüklüğü, birimini ve düğümler arası değişimin olası nedenini belirtin.']
  },
  power:{
   tasks:[
    ['Follow both power curves through step 50. Mark the change in shade and note the available peak power before and after it.',
     'İki güç eğrisini 50. adıma kadar izleyin. Gölgenin değiştiği anı işaretleyip değişimden önceki ve sonraki en yüksek güçleri kaydedin.'],
    ['Keep the shade profile fixed. Compare P&O step sizes of 0.5 V and 2 V. Report the yield over the full 120 steps.',
     'Gölge dağılımını sabit tutun. P&O yönteminde 0,5 V ve 2 V gerilim adımlarını karşılaştırın. 120 adımın tamamı için verimi yazın.'],
    ['Run three starting voltages on two shade profiles. Identify when the ranking of P&O and scanning changes, or document that it does not.',
     'İki gölgelenme durumunda üç farklı başlangıç gerilimini sınayın. P&O ve tarama yöntemlerinin sıralamasının değişip değişmediğini örneklerle gösterin.']
   ],
   prompts:[
    ['Compare an unchanging shade profile with an abrupt change. Which tracker loses less energy to the search itself?','Sabit gölgelenmeyi ani değişimle karşılaştırın. Hangi yöntem arama sırasında daha az enerji kaybediyor?'],
    ['Choose two starting voltages. Compare the cumulative power gap from steps 50 through 79 at equal time intervals.','İki başlangıç gerilimi seçin. Eşit zaman aralıklarında 50–79. adımlardaki güç açıklarının toplamını karşılaştırın.']
   ],
   interview:['Can a tracker reach a peak and still leave energy uncollected?','Bir izleyici tepe noktasına ulaştığı hâlde enerji kaybedebilir mi?'],
   hint:['Distinguish a local peak from the global peak. Include the cost of scanning and compare the complete time series.','Yerel ve genel tepeyi ayırın. Tarama maliyetini hesaba katıp zaman dizisinin tamamını karşılaştırın.']
  },
  signals:{
   tasks:[
    ['Use the same noise seed and image row. Compare the original crack profile with the mean and median filter outputs.',
     'Aynı gürültü tohumunu ve görüntü satırını kullanın. Özgün çatlak kesitini ortalama ve ortanca süzgeçlerinin çıktılarıyla karşılaştırın.'],
    ['Hold the impulse probability at 16%. Change the window radius from 1 to 3 pixels. Record RMSE and the contrast across the crack.',
     'Darbe olasılığını %16 seçin. Pencere yarıçapını 1 pikselden 3 piksele çıkarın. RMSE değerini ve çatlak boyunca karşıtlığı kaydedin.'],
    ['Choose a crack contrast threshold before comparing five noise seeds. Report how often each filter retains the crack and compare its mean error.',
     'Beş gürültü tohumunu karşılaştırmadan önce çatlak karşıtlığı için bir eşik belirleyin. Her süzgecin çatlağı koruma sıklığını ve ortalama hatasını karşılaştırın.']
   ],
   prompts:[
    ['Does the lowest whole-image RMSE preserve a thin crack? Support your answer with two row profiles.','En düşük görüntü RMSE değeri ince çatlağın korunmasını sağlıyor mu? Yanıtınızı iki satır kesitiyle destekleyin.'],
    ['Hold the window size fixed. Test three impulse probabilities and check whether filter rankings change across noise seeds.','Pencere boyutunu sabit tutun. Üç darbe olasılığını sınayın. Süzgeçlerin sıralamasının gürültü tohumuna göre değişip değişmediğini inceleyin.']
   ],
   interview:['How would you check whether a filter hides a defect?','Bir süzgecin kusuru gizleyip gizlemediğini nasıl sınarsınız?'],
   hint:['Use a known reference and a local contrast measure alongside the global error. Repeat the test under different noise conditions.','Bilinen bir kaynak görüntü kullanın. Genel hatanın yanında yerel karşıtlığı ölçün. Sınamayı farklı gürültü koşullarında yineleyin.']
  }
 };

 const stages=[
  ['Explore','Keşfet'],['Compare','Karşılaştır'],['Investigate','Araştır']
 ];
 const outputs=[
  ['A sketch with units and one observation.','Birimleri gösteren bir çizim ve bir gözlem.'],
  ['One graph, a list of fixed variables and a comparison.','Bir grafik, sabit değişkenlerin listesi ve bir karşılaştırma.'],
  ['A reproducible protocol, a figure and a limitation.','Yinelenebilir bir deney planı, bir şekil ve bir sınırlılık.']
 ];
 const checkpoints=[
  ['Define the question and a measurable outcome.','Araştırma sorusunu ve ölçülebilir bir sonucu tanımladım.'],
  ['Map related studies and identify a gap with citations.','İlgili çalışmaları sınıflandırıp eksik kalan noktayı kaynaklarıyla gösterdim.'],
  ['Agree on a method and check access, permissions and any required approvals.','Yöntemi danışmanımla belirleyip erişimi, izinleri ve gerekli onayları kontrol ettim.'],
  ['Run a pilot and document settings, units and uncertainties.','Ön deneyi yapıp ayarları, birimleri ve belirsizlikleri kaydettim.'],
  ['Compare against a baseline and test an alternative explanation.','Referansla karşılaştırıp alternatif bir açıklamayı sınadım.'],
  ['Review the figures, citations and limitations with a supervisor.','Şekilleri, atıfları ve sınırlılıkları danışmanımla gözden geçirdim.'],
  ['Rehearse the defence and archive the permitted materials.','Savunma provası yaptım ve paylaşımına izin verilen içeriği arşivledim.']
 ];
 const skills=[
  {
   name:['Literature search','Kaynak taraması'],
   prompt:['A search returns 150 papers. How can a colleague repeat your selection?','Bir taramada 150 makale buldunuz. Bir arkadaşınız aynı seçimi nasıl yineleyebilir?'],
   choices:[['Send the five most cited titles.','En çok atıf alan beş başlığı gönderirim.'],['Share the database, query, date and selection rules.','Veri tabanını, sorguyu, tarihi ve seçim ölçütlerini paylaşırım.']],
   answer:1,
   advice:['Record why you excluded a paper. Citation counts alone cannot explain which studies answer your question.','Bir makaleyi neden elediğinizi kaydedin. Atıf sayıları tek başına hangi çalışmaların sorunuzu yanıtladığını göstermez.'],
   link:'learning/reading',label:['Reading guide','Okuma rehberi']
  },{
   name:['Experiment design','Deney tasarımı'],
   prompt:['Two settings changed and the error fell. How would you isolate the cause?','İki ayar değişti ve hata azaldı. Nedenini nasıl ayırırsınız?'],
   choices:[['Test all four combinations with repeated runs.','Dört ayar birleşimini de yinelemeli deneylerle sınarım.'],['Repeat only the run with the lowest error.','Yalnızca en düşük hatayı veren deneyi yinelerim.']],
   answer:0,
   advice:['Two values for each of two factors give four combinations. Compare the effects of each factor and their interaction.','İki etkenin ikişer değeri dört birleşim verir. Her etkenin etkisini ve aralarındaki etkileşimi karşılaştırın.'],
   link:'learning/project',label:['Experiment templates','Deney şablonları']
  },{
   name:['Scientific writing','Bilimsel yazım'],
   prompt:['You simulated a single circuit. Which sentence states the scope of the result?','Tek bir devrenin benzetimini yaptınız. Hangi cümle bulgunun kapsamını açıklıyor?'],
   choices:[['This method always works better.','Bu yöntem her zaman daha iyi sonuç verir.'],['For the simulated circuit, error fell relative to the baseline at the tested settings.','Benzetimi yapılan devrede, sınanan ayarlar için hata referansa göre azaldı.']],
   answer:1,
   advice:['Name the reference and the conditions. In your own report, add the numerical change, units and uncertainty.','Referansı ve koşulları belirtin. Kendi raporunuza sayısal değişimi, birimleri ve belirsizliği ekleyin.'],
   link:'learning/report',label:['Report rubric','Rapor değerlendirmesi']
  }
 ];
 const key=id=>'hu.microelectronics.academy.thesis.v1.'+id;
 const readFlags=id=>{
  const data=getStored(key(id))||'';
  return data.length===checkpoints.length&&/^[01]+$/.test(data)?data:'0'.repeat(checkpoints.length)
 };
 const monthName=(year,m)=>new Intl.DateTimeFormat(t('en-GB','tr-TR'),{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(year,m,1)));
 function monthly(year,m){
  // Every calendar year features two different tasks per field.
  const f=fields[m%fields.length];
  return {id:f.id,month:monthName(year,m),task:t(...lessons[f.id].prompts[Math.floor(m/fields.length)])}
 }
 function selectedStage(){
  const choice=query.get('stage');
  return ['1','2','3'].includes(choice)?Number(choice)-1:0
 }
 const selected=()=>field(part)||fields[(Number(today().slice(5,7))-1)%fields.length];
 const practicum={
  analog:['bjt','conveyor','pll'],fractional:['cpe','fosc','fopid'],rf:['resonance','smith','array'],
  agriculture:['soil','network','solar'],power:['dcdc','pwm','mppt'],signals:['gamma','haar','classification']
 };
 function dashboard(){
  const rows=fields.map(f=>{
   const flags=readFlags(f.id),n=flags.split('1').length-1;
   return `<div>${browse('academy/'+f.id,t(...shortAreas[f.id]))}<progress value="${n}" max="${flags.length}" aria-label="${t(...f.name)}"></progress><strong>${n} / ${flags.length}</strong></div>`
  });
  return rows.join('')
 }
 function capstone(f){
  return `<section class="academySection">
   <h2>${t('Design workshop','Tasarım atölyesi')}</h2>
   <div class="academyPair"><div class="academyBox">
   <div class="kicker">RC · 100 kHz</div><h3>${t('Design a loaded low-pass filter','Yüklü alçak geçiren süzgeç tasarlayın')}</h3>
   <ol><li>${t('Start with a 50 Ω source, a series 100 Ω resistor and a 50 Ω load. The resistance seen by the shunt capacitor is 150 Ω in parallel with 50 Ω.','50 Ω kaynak, 100 Ω seri direnç ve 50 Ω yük ile başlayın. Paralel kondansatörün gördüğü direnç, 150 Ω ile 50 Ω direncin paralel eşdeğeridir.')}</li>
   <li>${t('Use C = 1/(2πRf). Select the RC preset in the circuit builder and enter 42.44 nF.','C = 1/(2πRf) bağıntısını kullanın. Devre kurucuda RC örneğini seçip 42,44 nF girin.')}</li>
   <li>${t('Check the Bode response at 100 kHz against the low-frequency plateau. Expect a drop of about 3.01 dB. Change the load and export your report.','100 kHz değerindeki Bode yanıtını düşük frekans kazancıyla karşılaştırın. Yaklaşık 3,01 dB düşüş beklenir. Yükü değiştirip raporunuzu indirin.')}</li></ol>
   <div class="academyLinks">${topicLinks(['instruments','glossary'])}</div></div>
   <div class="academyBox"><h3>${t('Graduation project outline','Bitirme projesi taslağı')}</h3>
   <p>${t('Adapt the proposed question to your project. Your text is downloaded locally and never submitted.','Önerilen soruyu projenize uyarlayın. Metin cihazınıza indirilir. Başvuru gönderilmez.')}</p>
   <form id="ak-outline">
   ${[t('Research question','Araştırma sorusu'),t('Method and reference case','Yöntem ve referans durum'),t('Success criterion and output','Başarı ölçütü ve çıktı')].map((label,i)=>`<label>${label}<textarea rows="3" required maxlength="1500" name="p${i}">${i?'':esc(t(...f.proposal))}</textarea></label>`).join('')}
   <button class="textlink">${t('Download outline','Taslağı indir')} · TXT</button></form>
   <div class="academyLinks">${browse('planner?area='+f.id+'&level=ug',t('Schedule','Çalışma takvimi'))}</div>
   </div></div>
   <div class="academyBox"><h3>${t('My progress across six fields','Altı alandaki ilerlemem')}</h3><p>${t('Based on thesis milestones checked in this browser.','Bu tarayıcıda işaretlenen tez aşamalarını gösterir.')}</p><div id="ak-progress">${dashboard()}</div></div>
   </section>`
 }


 function lesson(f,i){
  const id=f.id,topic=lessons[id],paper=study(f.study);
  return `<div class="academyTask"><p>${t(...topic.tasks[i])}</p>
   <p><strong>${t('Deliverable','Beklenen çıktı')}</strong> · ${t(...outputs[i])}</p>
   <div class="academyLinks">${nav('workbench/'+id,t('Open experiment','Deneyi aç')+ico('arrow',17),'btn primary')}
   ${browse('studio/'+id+'?model='+practicum[id][i],titleFor('studio')+' · '+practicum[id][i].toUpperCase())}
   ${browse('planner?area='+id+'&level='+['ug','msc','phd'][i],t('12-week plan','12 haftalık plan'))}</div>
   <div class="academyReading"><span>${t('Related reading','İlgili kaynak')}</span>
   ${recordLink(paper,`<span lang="${paper.degree||paper.language==='tr'||paper.id==='soil'?'tr':'en'}">${esc(paper.title)}</span>`)}</div>
  </div>`
 }
 function challenge(year,m){
  const {id,task}=monthly(year,m);
  return `<div class="fieldPlate">${fieldDrawing(id)}</div><div class="academyPrompt">
   <h3>${t(...shortAreas[id])}</h3><p>${task}</p>
   <div class="academyLinks">${browse('workbench/'+id,t('Run experiment','Deneyi yap'))}
   <button type="button" class="textlink" id="academy-sheet">${ico('export',16)}${t('Worksheet','Çalışma kâğıdı')} · TXT</button></div></div>`
 }
 function worksheet(year,m){
  const {id,month,task}=monthly(year,m);
  return [group(),month+' · '+t(...field(id).name),task,languageUrl('workbench/'+id),'',
   t('Prediction before the run','Deney öncesi tahmin'),
   t('Controlled variables and units','Sabit tutulan değişkenler ve birimler'),
   t('Settings and outcomes for at least two runs','En az iki deney için ayarlar ve sonuçlar'),
   t('Figure and numerical comparison','Şekil ve sayısal karşılaştırma'),
   t('Model limitation and next test','Modelin sınırlılığı ve sonraki sınama')
  ].map((line,i)=>i<5?line:(i-4)+'. '+line+'\n______________________\n').join('\n')
 }
 function practice(skill,i){
  return `<article><h3>${t(...skill.name)}</h3><fieldset data-academy-skill="${i}"><legend>${t(...skill.prompt)}</legend>
   ${skill.choices.map((choice,k)=>`<label><input type="radio" name="ac-skill-${i}" value="${k}"><span>${t(...choice)}</span></label>`).join('')}
   <p class="academyAnswer" role="status"></p></fieldset>${browse(skill.link,t(...skill.label))}</article>`
 }
 const note=(flags)=>{
  const done=flags.split('1').length-1,next=flags.indexOf('0');
  return `<span>${done} / ${flags.length} · ${t('Completed','Tamamlanan')}</span>
   <progress aria-label="${t('Thesis progress','Tez ilerlemesi')}" value="${done}" max="${flags.length}"></progress>
   <span>${next<0?t('All stages checked. Review the final requirements with your supervisor.','Tüm aşamalar işaretlendi. Son koşulları danışmanınızla gözden geçirin.'):t('Next stage','Sonraki aşama')+' · '+(next+1)}</span>`
 };
 function tracker(id){
  const flags=readFlags(id);
  return `<section class="academyBox" id="academy-track">
   <div class="kicker">${t(...shortAreas[id])}</div><h2>${t('Thesis milestones','Tez aşamaları')}</h2>
   <p>${t('A personal checklist for this field. Only the ticks are stored in this browser, independently of weekly plans.','Bu alana özgü kişisel takip listesi. Yalnızca işaretler bu tarayıcıya haftalık planlardan ayrı kaydedilir.')}</p>
   <div id="academy-progress" role="status">${note(flags)}</div>
   <div class="academyChecks">${checkpoints.map((label,i)=>`<label><input type="checkbox"${flags[i]==='1'?' checked':''}><span>${t(...label)}</span></label>`).join('')}</div>
   <p id="academy-save" role="status"></p>
   <div class="academyLinks"><button type="button" class="textlink" id="academy-export">${ico('export',16)}${t('Export checklist','Listeyi indir')} · TXT</button>
   ${browse('planner?area='+id+'&level=msc',t('Master’s plan','Yüksek lisans planı'))}${browse('planner?area='+id+'&level=phd',t('Doctoral plan','Doktora planı'))}</div></section>`
 }
 function questions(id){
  return [
   [lessons[id].interview,lessons[id].hint],
   [['Which part of the related study would you extend?','İlgili çalışmanın hangi bölümünü geliştirmek istersiniz?'],
    ['Name the source, an unresolved question and a test that might disprove your idea.','Kaynağı, açık kalan bir soruyu ve fikrinizi çürütebilecek bir sınamayı belirtin.']],
   [['Your result contradicts a published figure. What do you check first?','Sonucunuz yayımlanmış bir şekille çelişiyor. Önce neyi kontrol edersiniz?'],
    ['Check units and settings. Reproduce one point, document uncertainty and propose an independent check.','Birimleri ve ayarları kontrol edin. Bir noktayı yeniden üretin, belirsizliği kaydedin ve bağımsız bir kontrol önerin.']]
  ]
 }
 function interview(id,index){
  const prompts=questions(id),[ask,hint]=prompts[index];
  return `<div class="academyInterview">
   <div id="academy-question" role="status"><span>${index+1} / ${prompts.length}</span><h3>${t(...ask)}</h3></div>
   <details><summary>${t('Compare your answer','Yanıtınızı karşılaştırın')}</summary><p>${t(...hint)}</p></details>
   <fieldset><legend>${t('What did you include?','Neleri açıkladınız?')}</legend>
    ${[t('A clear claim','Açık bir sav'),t('Evidence or an example','Kanıt veya örnek'),t('A limitation or a test','Sınırlılık veya sınama')].map(label=>`<label><input type="checkbox"><span>${label}</span></label>`).join('')}
   </fieldset><p role="status" id="academy-coach">${t('Select what you covered for feedback.','Geri bildirim için değindiklerinizi seçin.')}</p>
  </div>`
 }
 function showcase(){
  return papers.filter(p=>p.degree).sort((a,b)=>b.date.localeCompare(a.date)).map(p=>`<article class="academyThesis">
   <div class="kicker">${degreeLabel(p.degree)} · ${esc(p.date.slice(0,4))}</div>
   <h3 lang="tr">${esc(p.title)}</h3><p>${esc(p.authors)}</p>
   <div class="academyLinks">${recordLink(p,t('Record and poster','Kayıt ve poster')+ico('arrow',17),'textlink')}
   ${outlet(p.url,t('Thesis','Tez')+' '+esc(p.issue))}</div>
   </article>`).join('')
 }

 function render(){
  const f=selected(),id=f.id,i=selectedStage(),[year,month]=today().split('-').map(Number);
  return `<div class="wrap inner academy">
   <div class="academyAreas">${fields.map(area=>nav('academy/'+area.id,ico(area.icon,20)+t(...shortAreas[area.id]),'academyArea',area===f)).join('')}</div>
   <div class="academyPair">
    <section class="academyBox">
     <div class="kicker">${t('Learning path','Öğrenme yolu')}</div>
     <h2>${t(...f.name)}</h2>
     <div class="academyStages" role="group" aria-label="${t('Level','Düzey')}">
      ${stages.map((pair,n)=>`<button type="button" data-academy-stage="${n}" aria-pressed="${i===n}" aria-controls="academy-lesson"><span>0${n+1}</span>${t(...pair)}</button>`).join('')}
     </div>
     <div id="academy-lesson" aria-live="polite">${lesson(f,i)}</div>
    </section>
    <section class="academyBox academyMonthly">
     <h2>${t('Monthly challenge','Ayın araştırma sorusu')}</h2>
     <label>${t('Month','Ay')}<select id="academy-month">${Array.from({length:12},(_,j)=>`<option value="${j}"${j===month-1?' selected':''}>${monthName(year,j)}</option>`).join('')}</select></label>
     <div id="academy-challenge" aria-live="polite">${challenge(year,month-1)}</div>
    </section>
   </div>
   <section class="academySection">
    <h2>${t('Research skills','Araştırma becerileri')}</h2>
    <p>${t('Choose an answer in each scenario to see why it matters.','Her örnekte bir yanıt seçerek gerekçesini inceleyin.')}</p>
    <div class="academyGrid">${skills.map(practice).join('')}</div>
   </section>
   <div class="academyPair">
    ${tracker(id)}
    <section class="academyBox">
     <div class="kicker">${t(...shortAreas[id])}</div>
     <h2>${t('Practise an interview','Mülakat provası')}</h2>
     <p>${t('Try a one-minute answer out loud before opening the guide. These are practice questions. No audio is recorded.','Rehberi açmadan önce bir dakika boyunca sesli yanıt verin. Bu sorular alıştırma amaçlıdır. Ses kaydedilmez.')}</p>
     <div id="academy-interview">${interview(id,0)}</div>
     <div class="academyLinks"><button type="button" class="btn primary" id="academy-next">${t('Next question','Sonraki soru')}${ico('arrow',16)}</button></div>
    </section>
   </div>
   ${capstone(f)}
   <section class="academySection">
    <h2>${t('Student research showcase','Öğrenci araştırmaları')}</h2>
    <p>${t('These theses are listed in the group catalogue. Open a record and select “Print poster / PDF” for a summary prepared by the site.','Bu tezler grup kataloğunda kayıtlıdır. Sitenin hazırladığı özet için bir kaydı açın ve “Posteri yazdır / PDF” seçeneğine basın.')}</p>
    <div class="academyGrid">${showcase()}</div>
    <div class="academyLinks">${browse('learning/gallery',t('Undergraduate project ideas','Lisans projesi önerileri'))}${fixedPage('students')}${fixedPage('learning')}</div>
   </section></div>`
 }
 function bind(){
  const id=selected().id,year=Number(today().slice(0,4)),buttons=$$('[data-academy-stage]');
  buttons.forEach((btn,i)=>btn.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   $('#academy-lesson').innerHTML=lesson(field(id),i);
   history.replaceState(null,'','#academy/'+id+'?stage='+(i+1))
  });
  $('#ak-outline').onsubmit=e=>{
   e.preventDefault();
   const items=$$('#ak-outline label').map(label=>label.firstChild.textContent+'\n'+label.querySelector('textarea').value.trim());
   const text=[group(),t(...field(id).name),fullDate(today()),...items,t('Related work','İlgili yayın'),citation(study(field(id).study))].join('\n\n');
   downloadFile(text,'Harran-'+id+'-'+lang+'.txt','text/plain')
  };
  const choice=$('#academy-month');
  choice.onchange=()=>{$('#academy-challenge').innerHTML=challenge(year,choice.selectedIndex)};
  $('#academy-challenge').onclick=e=>{
   if(e.target.closest('#academy-sheet'))downloadFile(worksheet(year,choice.selectedIndex),'Harran-'+year+'-'+String(choice.selectedIndex+1).padStart(2,'0')+'-'+lang+'.txt','text/plain')
  };
  $$('[data-academy-skill]').forEach((box,i)=>box.onchange=e=>{
   const skill=skills[i],ok=Number(e.target.value)===skill.answer;
   box.querySelector('p').textContent=(ok?t('Correct. ','Doğru. '):t('Try again. ','Yeniden deneyin. '))+t(...skill.advice)
  });
  const flags=()=>$$('.academyChecks input').map(input=>input.checked?'1':'0').join('');
  $('.academyChecks').onchange=()=>{
   const state=flags();
   $('#academy-progress').innerHTML=note(state);
   setStored(key(id),state);
   $('#ak-progress').innerHTML=dashboard();
   $('#academy-save').textContent=getStored(key(id))===state?'':t('Storage is unavailable. Export your checklist before leaving.','Kayıt yapılamadı. Sayfadan çıkmadan önce listenizi indirin.')
  };
  $('#academy-export').onclick=()=>{
   const state=flags();
   const text=[group(),t(...field(id).name),fullDate(today()),'',...checkpoints.map((line,i)=>(state[i]==='1'?'[x] ':'[ ] ')+t(...line))].join('\n');
   downloadFile(text,'Harran-'+id+'-checklist-'+lang+'.txt','text/plain')
  };
  let question=0;
  const host=$('#academy-interview');
  host.onchange=()=>{
   const missing=Array.from(host.querySelectorAll('input:not(:checked)'),input=>input.parentElement.textContent);
   $('#academy-coach').textContent=missing.length?t('Review','Gözden geçirin')+' · '+missing.join(' · '):t('All three covered. Try a shorter answer with one numerical example.','Üçüne de değindiniz. Sayısal bir örnekle daha kısa bir yanıt deneyin.')
  };
  $('#academy-next').onclick=()=>{
   question=(question+1)%questions(id).length;
   host.innerHTML=interview(id,question);
   const heading=host.querySelector('h3');
   heading.tabIndex=-1;
   heading.focus()
  }
 }
 return {render,bind,monthly,worksheet,lessons,skills,key,checkpoints,readFlags,questions}
})();
function academyPage(){return researchAcademy.render()}
function bindAcademy(){researchAcademy.bind()}
