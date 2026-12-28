'use strict';
// The only observed values are the eight readings in data/discharge.csv.
const fieldExperiments=(()=>{
 const {PI,log10,hypot,sqrt,min,max,abs}=Math;
 const range=(n,fn)=>Array.from({length:n},(_,k)=>fn(k));
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
 const rms=a=>sqrt(mean(a.map(x=>x*x)));
 const xlog=(lo,hi,fn)=>range(201,i=>fn(10**(lo+i*(hi-lo)/200)));
 const fLabel=()=>t('Frequency (Hz)','Frekans (Hz)');
 const gain=()=>t('Gain (dB)','Kazanç (dB)');
 const percent=(a,b)=>num(100*a/b,1)+'%';
 function analog({R,C,G,GBW}){
  const fc=1e6/(2*PI*R*C),fb=1000*GBW/G;
  const db=(f,cut)=>-10*log10(1+(f/cut)**2);
  const rows=xlog(1,6,f=>{
   const ideal=20*log10(G)+db(f,fc),error=db(f,fb);
   return [f,ideal,ideal+error,error]
  });
  // Positive solution of (1 + x/fc²)(1 + x/fb²) = 2 for x = f².
  const sum=fc**2+fb**2;
  const combined=sqrt(2*(fc*fb)**2/(sum+hypot(sum,2*fc*fb)));
  return {headers:['frequency_Hz','ideal_dB','finite_GBW_dB','difference_dB'],rows,
   plots:[{x:fLabel(),y:gain(),log:true,series:[[1,t('Ideal op-amp','İdeal yükselteç')],[2,t('Finite bandwidth','Sınırlı bant')]]}],
   summary:[[num(fc)+' Hz',t('RC corner','RC kesimi')],[num(combined)+' Hz',t('Combined −3 dB','Toplam −3 dB')],[percent(fc-combined,fc),t('Bandwidth loss','Bant kaybı')]]}
 }
 function fractional({alpha,f0,drift}){
  const f1=f0*(1+drift/100);
  const rows=xlog(0,5,f=>{
   const a=model.fractional(f,f0,alpha),b=model.fractional(f,f1,alpha);
   return [f,a.db,b.db,a.phase,b.phase,b.db-a.db,b.phase-a.phase]
  });
  function plots(y,k){
   return {x:fLabel(),y,log:true,series:[[k,t('Nominal','Anma değeri')],[k+1,t('Shifted','Kaydırılmış')]]}
  }
  return {headers:['frequency_Hz','nominal_dB','shifted_dB','nominal_deg','shifted_deg','error_dB','error_deg'],rows,
   plots:[plots(gain(),1),plots(t('Phase (°)','Faz (°)'),3)],
   summary:[[num(f1)+' Hz',t('Shifted f₀','Yeni f₀')],[num(-20*alpha),t('dB per decade','Dekat başına dB')],[num(max(...rows.map(r=>abs(r[6]))))+'°',t('Peak phase error','En büyük faz hatası')]]}
 }
 function smith(R,X){
  const real=R/50,imag=X/50,d=(real+1)**2+imag**2;
  const a=(real**2+imag**2-1)/d,b=2*imag/d;
  return [a,b,hypot(a,b)]
 }
 function rf({R,X,Xs,n}){
  const start=smith(R,X),end=smith(n*n*R,n*n*(X+Xs));
  const rows=range(301,i=>{
   const series=i-150;
   const [a,b,m]=smith(n*n*R,n*n*(X+series));
   return [series,a,b,m,(1+m)/(1-m),100*m*m]
  });
  return {headers:['series_reactance_ohm','real_Gamma','imag_Gamma','abs_Gamma','VSWR','reflected_percent'],rows,
   chart:smithGraphic(start,end,rows),
   summary:[[num(start[2],4),t('Initial |Γ|','İlk |Γ|')],[num(end[2],4),t('Adjusted |Γ|','Yeni |Γ|')],[num((1+end[2])/(1-end[2]),3),t('Standing wave ratio','Duran dalga oranı')]]}
 }
 function agriculture({nodes,idle,energy,period}){
  // Idle in mW. mJ / s = mW. Hold at the cut-off after shutdown.
  const draw=idle+energy/period,hours=25*(25-.25)/(2*3.6*draw);
  const rows=measured.map(([h,v])=>{
   const volts=sqrt(max(.25,25-2*draw*h*3.6/25));
   return [h,v,volts,volts-v]
  });
  return {headers:['hours','reported_V_Fig5','example_model_V','model_minus_reported_V'],rows,
   plots:[{x:t('Time (h)','Süre (sa)'),y:t('Voltage (V)','Gerilim (V)'),points:1,series:[[1,t('Figure 5','Şekil 5')],[2,t('Example model','Örnek model')]]}],
   summary:[[num(nodes*draw*24)+' mWh',t('Daily network demand','Günlük ağ tüketimi')],[num(hours)+t(' h',' sa'),t('Time to cut-off','Çalışma süresi')],[num(rms(rows.map(r=>r[3])),3)+' V',t('Voltage RMSE','Gerilim hatası (RMSE)')]]}
 }
 // Invert the piecewise V(I) model in models.js. Both branches meet at
 // V = 20 (1 − g^10) when the shaded section goes into bypass.
 function pvCurve(shade){
  const g=1-shade/100,pivot=20*(1-g**10);
  const watts=v=>5*v*(v<=pivot?1-v/20:(2-v/20)/(1+g**-10))**.1;
  const peak=max(watts(min(pivot,200/11)),watts(max(pivot,400/11)));
  return {watts,peak}
 }
 function power({before,after,start,step}){
  const curves=[pvCurve(before),pvCurve(after)];
  let v=start,d=step,last,hold=0,best=-1;
  const rows=range(120,k=>{
   const curve=curves[+(k>=50)],p=curve.watts(v),i=k%40;
   // Each method takes one sample at each step including the scan.
   const probe=i<=20?i*2:hold,scan=curve.watts(probe);
   if(i===0||scan>best){hold=probe;best=scan}
   const row=[k,p,scan,curve.peak,v,probe,curve.peak-p,curve.peak-scan];
   if(last!==undefined&&p<last)d=-d;
   if(v+d>40||v+d<0)d=-d;
   last=p;v+=d;
   return row
  });
  const avg=i=>mean(rows.map(r=>r[i]));
  return {headers:['step','perturb_W','scan_W','global_peak_W','perturb_V','scan_V','perturb_gap_W','scan_gap_W'],rows,
   plots:[{x:t('Sampling step','Örnekleme adımı'),y:t('Power (W)','Güç (W)'),series:[[1,'P&O'],[2,t('Scan','Tarama')],[3,t('Peak','Tepe')]]}],
   summary:[[percent(avg(1),avg(3)),t('P&O yield','P&O verimi')],[percent(avg(2),avg(3)),t('Scan yield','Tarama verimi')],[num(avg(3))+' W',t('Mean available peak','Ortalama tepe gücü')]]}
 }
 const side=48;
 function signals({noise,radius,seed,line}){
  // Reproducible impulse noise on a synthetic cell with a one-pixel crack.
  let state=seed;
  const random=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);
  const clean=range(side*side,i=>{
   const x=i%side,y=Math.floor(i/side);
   if(y>5&&y<43&&x===Math.round(10+y*.45+3*Math.sin(y/6)))return 30;
   if(x===14||x===33||y%8===0)return 82;
   return 142+Math.round(32*Math.sin((x+4)*PI/56)*Math.sin(y*PI/48))
  });
  const noisy=clean.map(v=>{
   const u=random()*100;
   return u<noise/2?0:u<noise?255:v
  });
  const at=i=>max(0,min(side-1,i));
  const rows=clean.map((value,i)=>{
   const x=i%side,y=Math.floor(i/side),box=[];
   for(let a=-radius;a<=radius;a++)for(let b=-radius;b<=radius;b++)box.push(noisy[at(y+a)*side+at(x+b)]);
   box.sort((a,b)=>a-b);
   return [x,y,value,noisy[i],Math.round(mean(box)),box[box.length>>1]]
  });
  const labels=[t('Original','Kaynak'),t('Noisy','Gürültülü'),t('Mean','Ortalama'),t('Median','Ortanca')];
  return {headers:['x','y','clean','noisy','mean_filter','median_filter'],rows,tiles:{labels,line},
   plots:[{x:t('Pixel column','Piksel sütunu'),y:t('Intensity','Yoğunluk'),subset:rows.slice(line*side,(line+1)*side),series:[[2,labels[0]],[4,labels[2]],[5,labels[3]]]}],
   summary:[3,4,5].map(k=>[num(rms(rows.map(r=>r[k]-r[2]))),labels[k-2]+' · RMSE'])}
 }
const experiments={
  analog:{
   title:['Op-amp filter design','İşlemsel yükselteçli süzgeç tasarımı'],
   prompt:['Raise the gain. How much bandwidth does the amplifier cost you?','Kazancı artırın. Yükselteç yüzünden bant genişliği ne kadar azalıyor?'],
   inputs:[['R','Resistance','Direnç',1,50,1,10,'kΩ'],['C','Capacitance','Kapasite',1,50,1,5,'nF'],['G','DC gain','Doğru akım kazancı',1,50,1,20,'V/V'],['GBW','Gain–bandwidth product','Kazanç-bant genişliği çarpımı',20,1000,10,100,'kHz']],
   formula:'H(f) = G / [(1 + jf/fc)(1 + jf/fb)]     fc = 1/(2πRC)     fb = GBW/G',
   note:['A passive RC stage drives a non-inverting op-amp with one closed-loop pole. The ideal reference omits the second pole. The cutoff is where power falls to half its low-frequency value. The model excludes saturation, slew rate and loading.',
    'Pasif RC katı, tek kapalı çevrim kutbu olan evirmeyen bir işlemsel yükselteci sürer. İdeal durumda ikinci kutup yoktur. Kesim frekansında güç, alçak frekanstaki değerinin yarısına düşer. Model doyumu, çıkış geriliminin değişim hızı sınırını ve yüklemeyi hesaba katmaz.'],compute:analog
  },
  fractional:{
   title:['Fractional-order Bode plots','Kesir mertebeli Bode eğrileri'],
   prompt:['Shift the reference frequency and check how order α affects the phase error.','Referans frekansını değiştirin. Mertebenin (α) faz hatasına etkisini inceleyin.'],
   inputs:[['alpha','Order α','Mertebe α',.2,1.5,.05,.75,''],['f0','Reference frequency','Referans frekansı',100,2000,50,500,'Hz'],['drift','Frequency shift','Frekans kayması',-50,50,1,25,'%']],
   formula:'H(f) = 1 / [1 + (jf/f₀)ᵅ]     (jx)ᵅ = xᵅ exp(jπα/2)',
   note:['Both filters have the same order. The shifted model changes f₀ by the selected percentage. At high frequencies the slope approaches −20α dB per decade. The displayed phase error is the largest absolute difference over 201 logarithmically spaced frequencies.',
    'İki süzgecin mertebesi aynıdır. İkinci süzgeçte f₀ seçilen oranda değişir. Yüksek frekansta frekans on katına çıktığında kazanç yaklaşık 20α dB azalır. Faz hatası, logaritmik aralıklı 201 frekansta iki faz arasındaki en büyük mutlak farktır.'],compute:fractional
  },
  rf:{
   title:['Smith chart matching','Smith abağı ile empedans uyumlama'],
   prompt:['Match the load to a 50 Ω line. Bring the adjusted point to the centre of the chart.','Yükü 50 Ω hatta uyumlayın. Yeni noktayı abağın merkezine getirin.'],
   inputs:[['R','Load resistance','Yük direnci',10,200,1,80,'Ω'],['X','Load reactance','Yük reaktansı',-150,150,1,60,'Ω'],['Xs','Series reactance','Seri reaktans',-150,150,1,-30,'Ω'],['n','Turns ratio n','Sarım oranı n',.5,2.5,.001,.9,'']],
   formula:'Zᵢₙ = n²[R + j(X + Xₛ)]     Γ = (Zᵢₙ − 50 Ω)/(Zᵢₙ + 50 Ω)',
   note:['At one frequency an ideal transformer follows the line, with a series reactance on the load side. Set Xₛ = −X and the primary-to-secondary turns ratio n = √(50/R). The button rounds n to 0.001. The arc sweeps Xₛ at fixed n. Grid values are normalised to 50 Ω.',
    'Tek frekansta, hattın ucunda ideal bir transformatör ve yük tarafında seri reaktans vardır. Xₛ = −X ve birincil sargının ikincile sarım oranı n = √(50/R) seçilir. Düğme n değerini üç ondalığa yuvarlar. Yay, n sabitken Xₛ taramasını gösterir. Izgara değerleri 50 Ω değerine göre normalize edilmiştir.'],compute:rf
  },
  agriculture:{
   title:['Sensor network energy','Sensör ağında enerji tüketimi'],
   prompt:['Compare the measured discharge of one sensor with an assumed load. How much energy would a network need per day?','Bir sensörün ölçülen deşarjını varsayılan yükle karşılaştırın. Ağın günlük enerji ihtiyacı nedir?'],
   inputs:[['nodes','Identical nodes','Özdeş düğüm sayısı',1,50,1,12,''],['idle','Base load per node','Düğüm başına sabit yük',.1,4,.1,1.3,'mW'],['energy','Energy per report','İletim başına enerji',0,300,5,120,'mJ'],['period','Reporting interval','İletim aralığı',30,600,10,120,'s']],
   formula:'P = P₀ + E/T     V(t) = √(V₀² − 2Pt/C)     C = 25 F     V₀ = 5 V',
   note:['Dots are eight readings from Figure 5 of the linked paper, measured in darkness. The line connects predictions for a separate constant-power load with no charging and a 0.5 V cutoff. RMSE compares the eight voltages, holding the model at cutoff after shutdown. Daily demand assumes uninterrupted operation. Check reuse rights for the source data.',
    'Noktalar bağlantıdaki makalenin 5. şeklinden alınan sekiz karanlık ortam ölçümüdür. Çizgi, şarj olmadan sabit güç çeken ayrı bir modelin tahminlerini birleştirir. Kök ortalama kare hatası (RMSE) sekiz noktada hesaplanır. Model kapandıktan sonra 0,5 V sınırında tutulur. Günlük enerji ihtiyacı kesintisiz çalışma içindir. Verileri yeniden kullanmadan önce izin koşullarını inceleyin.'],compute:agriculture
  },
  power:{
   title:['MPPT under moving shade','Değişen gölgede MPPT'],
   prompt:['At step 50 the shadow changes. Which maximum power point tracker collects more energy over all 120 steps?','Gölge 50. adımda değişiyor. Hangi en yüksek güç noktası izleme yöntemi 120 adımda daha fazla enerji topluyor?'],
   inputs:[['before','Initial shade','İlk gölgelenme',0,95,1,15,'%'],['after','Shade from step 50','50. adımdan sonra gölgelenme',0,95,1,75,'%'],['start','P&O start','P&O başlangıç gerilimi',0,40,.5,32,'V'],['step','P&O step','P&O gerilim adımı',.25,4,.25,1,'V']],
   formula:'V = ∑ 20 max(0, 1 − (I/Iₛ꜀)¹⁰)     η = ∑P / ∑Pₘₐₓ',
   note:['The two series sections have ideal bypass diodes. One has 5 A short-circuit current and the other scales with light. Perturb and observe (P&O) reverses direction when power drops. Every 40 steps the scan samples 0–40 V in 2 V steps, then holds its best voltage. The shade can change during a scan. Yield includes scanning losses over equal time steps.',
    'İki seri bölümde ideal köprüleme diyotları vardır. Bir bölümün kısa devre akımı 5 A, diğerininki ışıkla orantılıdır. Değiştir ve gözle (P&O) yöntemi güç azaldığında yön değiştirir. Tarama yöntemi her 40 adımda 0–40 V aralığını 2 V adımlarla tarar ve en iyi gerilimi korur. Tarama sırasında gölge değişebilir. Verim, eşit süreli adımlardaki tarama kayıplarını içerir.'],compute:power
  },
  signals:{
   title:['Noise removal in images','Görüntüde gürültü giderme'],
   prompt:['Remove impulse noise without erasing a thin crack. Move the profile line to compare pixel intensities.','İnce çatlağı silmeden darbe gürültüsünü giderin. Piksel değerlerini karşılaştırmak için kesit çizgisini kaydırın.'],
   inputs:[['noise','Impulse probability','Darbe olasılığı',0,60,1,16,'%'],['radius','Window radius','Pencere yarıçapı',1,3,1,1,'px'],['seed','Noise seed','Gürültü tohumu',1,20,1,7,''],['line','Profile row','Kesit satırı',0,47,1,21,'']],
   formula:'RMSE = √[∑(I − I₀)² / N]     N = 48 × 48',
   note:['Each pixel of a synthetic cell can turn black or white with equal probability when corrupted. Both filters use a square window of width 2r + 1 and repeat edge pixels. RMSE uses the whole image. A lower error can still hide the crack. The cyan marks indicate the row shown in the plot.',
    'Yapay hücre görüntüsünde bozulmuş pikseller eşit olasılıkla siyah veya beyaz olur. Her iki süzgeç 2r + 1 genişliğinde kare pencere kullanır ve sınırdaki pikselleri tekrarlar. Kök ortalama kare hatası (RMSE) tüm görüntüden hesaplanır. Hata azalsa bile çatlak kaybolabilir. Turkuaz işaretler grafikteki satırı gösterir.'],compute:signals
  }
 };
const ink='#153855',blue='#0269aa',orange='#bc4911',teal='#00746b';
 const text=(x,y,value,anchor='middle',size=16,color=ink)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}">${esc(value)}</text>`;
 const line=(x,y,u,v,c='#dbe6ed',width=1)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${width}"/>`;
 const curve=(points,c,width=3,dash='')=>`<path d="M${points.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" fill="none" stroke-linejoin="round"/>`;
 const circle=(x,y,r,c,fill='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" fill="${fill}" stroke-width="${w}"/>`;
 const colors=[blue,orange,teal],dashes=['','8 4','3 4'];
 function plotGraphic({x,y,series,log,points,subset},rows,h,showLegend){
  const data=subset||rows;
  const vals=series.flatMap(([i])=>data.map(r=>r[i]));
  const lo=Math.floor(min(...vals)),hi=max(lo+1,Math.ceil(max(...vals)));
  const left=84,right=566,top=showLegend?44:10,bottom=h-54;
  const a=data[0][0],b=data.at(-1)[0];
  const X=v=>left+(right-left)*(log?log10(v/a)/log10(b/a):(v-a)/(b-a));
  const Y=v=>bottom-(v-lo)*(bottom-top)/(hi-lo);
  const ticks=log?range(6,i=>a*10**i):range(5,i=>Math.round(a+i*(b-a)/4));
  const legend=series.map(([i,s],j)=>{
   const start=25+j*560/series.length;
   const sample=points===i?circle(start+14,19,5,blue,blue):curve([[start,19],[start+29,19]],colors[j],3,dashes[j]);
   return sample+text(start+37,24,s,'start')
  }).join('');
  const grid=ticks.map(v=>line(X(v),top,X(v),bottom)+text(X(v),bottom+22,v>=1000?num(v/1000)+'k':num(v)))
   .concat(range(5,i=>{
    const value=lo+(hi-lo)*i/4;
    return line(left,Y(value),right,Y(value))+text(left-8,Y(value)+5,num(value,2),'end',15)
   })).join('');
  const mid=(top+bottom)/2;
  return (showLegend?legend:'')+grid+text((left+right)/2,h-6,x)+`<g transform="translate(18 ${mid}) rotate(-90)">${text(0,0,y)}</g>`+
   series.map(([i],j)=>{
    const coords=data.map(r=>[X(r[0]),Y(r[i])]);
    return points===i?coords.map(([x,y])=>circle(x,y,5,'#fff',blue,1.5)).join(''):curve(coords,colors[j],3,dashes[j])
   }).reverse().join('')
 }
 function smithGraphic(start,end,rows){
  const project=([x,y])=>[300+185*x,230-185*y];
  const values=[.2,.5,1,2,5];
  const rGrid=values.map(r=>circle(300+185*r/(r+1),230,185/(1+r),'#bfceda')+text(300+185*(r-1)/(r+1),247,num(r),'middle',13)).join('');
  const xGrid=values.flatMap(x=>[-x,x]).map(x=>{
   const [u,v]=project(smith(0,x*50));
   return curve(range(151,i=>project(smith(50*i/(151-i),50*x))).concat([[485,230]]),'#bfceda',1)+text(u+(u-300)*.145,v+(v-230)*.105+5,(x>0?'+':'')+num(x),'middle',14)
  }).join('');
  const dot=(pt,r,c)=>circle(...project(pt),r,'#fff',c,2);
  return circle(300,230,185,'#7896af','#f8fcff',2)+line(115,230,485,230,'#90abc0')+rGrid+xGrid+
   curve(rows.map(([,a,b])=>project([a,b])),blue,3)+circle(300,230,9,teal,'none',2)+dot(start,9,orange)+dot(end,6,blue)+
   circle(28,18,6,orange,orange)+text(41,23,t('Load','Yük'),'start')+circle(196,18,6,blue,blue)+text(210,23,t('Adjusted','Yeni değer'),'start')+
   circle(379,18,7,teal,'none',2)+text(394,23,t('Match','Uyum'),'start')
 }
 function imageGraphic({labels,line:row},rows){
  return labels.map((label,k)=>{
   const paths=new Map();
   for(const r of rows){
    const v=r[2+k];
    paths.set(v,(paths.get(v)||'')+`M${r[0]} ${r[1]}h1v1h-1Z`)
   }
   const gray=[...paths].map(([v,p])=>`<path fill="rgb(${v},${v},${v})" d="${p}"/>`).join('');
   const y=(row+.5)*3;
   return `<g transform="translate(${3+150*k} 11)"><g transform="scale(3)" shape-rendering="crispEdges">${gray}</g>${line(0,y,10,y,'#0ff',3)+line(134,y,144,y,'#0ff',3)+text(72,166,label)}</g>`
  }).join('')
 }
 function chart(id,data,v){
  const def=experiments[id];
  const source=id==='agriculture'?t('Fig. 5','Şekil 5')+' · DOI 10.46578/humder.1210812 + model':t('Teaching model · Synthetic data','Eğitim modeli · Yapay veri');
  let height=0,body='';
  function add(d,h){body+=`<g transform="translate(0 ${height})">${d}</g>`;height+=h}
  if(data.chart)add(data.chart,450);
  if(data.tiles)add(imageGraphic(data.tiles,data.rows),185);
  if(data.plots)data.plots.forEach((plot,i)=>{
   const h=data.tiles||data.plots.length>1?224:338;
   add(plotGraphic(plot,data.rows,h,i===0),h)
  });
  const params=def.inputs.map(([k,,,,,,,unit])=>k+'='+num(v[k],3)+unit).join('  ·  ');
  const label=t(...def.title)+' · '+source;
  const desc=data.summary.map(([val,key])=>key+' '+val).join(', ');
  const title=text(300,25,t(...def.title),'middle',19);
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label+' · '+desc)}" viewBox="0 0 600 ${height+93}" width="600" height="${height+93}" font-family="Arial,sans-serif"><title>${esc(label)}</title><desc>${esc(desc)}</desc><rect width="600" height="${height+93}" fill="#fff"/>${title}<g transform="translate(0 37)">${body}</g>${text(300,height+57,params,'middle',14)}${text(300,height+80,source,'middle',14)}</svg>`
 }
const selected=()=>field(part)||fields[wrapIndex(groupWeek(),fields.length)];
 function settings(id,args){
  return Object.fromEntries(experiments[id].inputs.map(([key,,,lo,hi,step,initial])=>{
   const raw=args.get(key),v=Number(raw),count=(v-lo)/step;
   return [key,raw&&raw.trim()&&v>=lo&&v<=hi&&abs(count-Math.round(count))<1e-7?v:initial]
  }))
 }
 function controls(def,v){
  return def.inputs.map(([key,en,tr,lo,hi,step,,unit])=>`<div class="slider">
   <label for="wb-${key}">${t(en,tr)}</label><span id="wb-out-${key}">${num(v[key],3)} ${unit}</span>
   <input id="wb-${key}" type="range" min="${lo}" max="${hi}" step="${step}" value="${v[key]}" aria-valuetext="${num(v[key],3)} ${unit}">
  </div>`).join('')
 }
 function render(){
  const f=selected(),id=f.id,def=experiments[id],p=study(f.study);
  const v=settings(id,query),result=def.compute(v);
  return `<div class="wrap inner wb">
   <div class="wbSelect">${fields.map(area=>nav('workbench/'+area.id,ico(area.icon,21)+t(...shortAreas[area.id]),'wbLink',area===f)).join('')}</div>
   <div class="labgrid">
    <section class="instruments">
     <div class="kicker">${id==='agriculture'?t('Published readings and model','Yayımlanmış ölçümler ve model'):t('Teaching model · Synthetic data','Eğitim modeli · Yapay veri')}</div>
     <h2>${t(...def.title)}</h2><p>${t(...def.prompt)}</p>
     <div class="wbInputs">${controls(def,v)}</div>
     <div class="tools">${id==='rf'?`<button id="wb-match" class="btn primary">${t('Match to 50 Ω','50 Ω değerine uyumla')}</button>`:''}
      <button id="wb-reset">${t('Reset controls','Ayarları sıfırla')}</button>
     </div>
    </section>
    <div class="plotbox">
     <div id="wb-chart">${chart(id,result,v)}</div>
     <div class="wbSweep"><label>${t('Parameter sweep','Parametre taraması')}
      <select id="wb-variable">${def.inputs.map(([key,en,tr])=>`<option value="${key}">${t(en,tr)}</option>`).join('')}</select></label>
      <button id="wb-play" type="button" class="textlink" aria-controls="wb-chart" aria-pressed="false">${t('Run sweep','Taramayı başlat')}</button>
     </div>
     <button id="wb-zoom"  class="textlink" type="button" aria-pressed="false" aria-controls="wb-chart">${ico('zoom',17)}${t('Enlarge chart','Grafiği büyüt')}</button>
     <div id="wb-summary" class="stats" aria-live="polite" aria-atomic="true">${stats(result.summary)}</div>
     <div class="tools">
      <button id="wb-csv">${ico('export',16)}${t('Data','Veri')} · CSV</button>
      <button id="wb-svg">${ico('export',16)}${t('Chart','Grafik')} · SVG</button>
      <button id="wb-link">${ico('link',16)}${t('Copy settings link','Ayar bağlantısını kopyala')}</button>
     </div>
    </div>
   </div>
   <div class="wbGuide">
    <section><h3>${t('Model and assumptions','Model ve varsayımlar')}</h3><p class="wbFormula">${esc(def.formula)}</p><p>${t(...def.note)}</p></section>
    <section><h3>${t('Related research','İlgili araştırma')}</h3><p>${ex(url(p),esc(p.title),'study')}</p>
     <div class="tools">${researchLink(f)}${browse('explorer?area='+id,t('Research network','Araştırma ağı'))}
      ${id==='agriculture'?downloadLink('data/discharge.csv',t('Figure 5 readings · CSV','Şekil 5 ölçümleri · CSV'))+fixedPage('data'):''}
      ${browse('lab',t('More experiments','Diğer deneyler'))}
     </div>
    </section>
   </div></div>`
 }
 function csv(id,v,result){
  const def=experiments[id],source=id==='agriculture'?'10.46578/humder.1210812 Fig. 5 + teaching model':'synthetic teaching model';
  const params=def.inputs.map(([key,,,,,,,unit])=>'setting_'+key+(unit?'_'+unit:''));
  const values=def.inputs.map(([key])=>v[key]);
  return [[...result.headers,...params,'source'],...result.rows.map(r=>[...r,...values,source])]
 }
 function bind(){
  const id=selected().id,def=experiments[id];
  let v=settings(id,query),result=def.compute(v);
  const zoom=$('#wb-zoom'),plot=$('#wb-chart');
  zoom.onclick=()=>{
   const expanded=zoom.getAttribute('aria-pressed')!=='true';
   zoom.setAttribute('aria-pressed',String(expanded));
   plot.classList.toggle('wbZoomed',expanded);
   plot.tabIndex=expanded?0:-1;
   plot.scrollLeft=0;
   if(expanded)plot.focus()
  };
  function saveSettings(){
   query=new URLSearchParams(v);
   history.replaceState(null,'','#workbench/'+id+'?'+query)
  }
  function refresh(){
   for(const [key,,,,,,,unit] of def.inputs){
    const input=$('#wb-'+key),label=num(v[key],3)+' '+unit;
    input.value=v[key];input.setAttribute('aria-valuetext',label);
    $('#wb-out-'+key).textContent=label
   }
   result=def.compute(v);
   $('#wb-chart').innerHTML=chart(id,result,v);
   $('#wb-summary').innerHTML=stats(result.summary)
  }
  // One user-initiated traversal of the actual input range. Never autoplay.
  const play=$('#wb-play'),variable=$('#wb-variable'),summary=$('#wb-summary');
  let frame=0;
  function stopSweep(save=true){
   if(!frame)return;
   cancelAnimationFrame(frame);frame=0;
   play.setAttribute('aria-pressed','false');play.textContent=t('Run sweep','Taramayı başlat');
   summary.setAttribute('aria-live','polite');
   if(save)saveSettings()
  }
  play.onclick=()=>{
   if(frame){stopSweep();return}
   const [key,,,low,high,step]=def.inputs[variable.selectedIndex];
   const control=$('#wb-'+key),start=performance.now(),hash=location.hash;
   summary.setAttribute('aria-live','off');
   play.setAttribute('aria-pressed','true');play.textContent=t('Stop sweep','Taramayı durdur');
   let last=-Infinity;
   const advance=now=>{
    if(!play.isConnected||location.hash!==hash){stopSweep(false);return}
    const progress=Math.min(1,Math.max(0,(now-start)/6000));
    if(progress===1||now-last>=70){
     control.value=low+Math.round(progress*(high-low)/step)*step;
     v[key]=control.valueAsNumber;
     refresh();last=now
    }
    if(progress===1)stopSweep();
    else frame=requestAnimationFrame(advance)
   };
   frame=requestAnimationFrame(advance)
  };
  variable.onchange=()=>stopSweep();
  for(const button of $$('.wb button:not(#wb-play)'))button.addEventListener('click',()=>stopSweep());
  for(const [key] of def.inputs){
   const control=$('#wb-'+key);
   control.oninput=e=>{stopSweep(false);v[key]=e.target.valueAsNumber;refresh()};
   control.onchange=saveSettings
  }
  $('#wb-reset').onclick=()=>{v=settings(id,new URLSearchParams());refresh();saveSettings()};
  if(id==='rf')$('#wb-match').onclick=()=>{v.Xs=-v.X;v.n=round(sqrt(50/v.R),3);refresh();saveSettings()};
  const name='workbench-'+id+'-'+lang;
  $('#wb-svg').onclick=()=>downloadFile(chart(id,result,v),'Harran-'+name+'.svg','image/svg+xml');
  $('#wb-csv').onclick=()=>downloadCSV(csv(id,v,result),name);
  $('#wb-link').onclick=()=>copy(languageUrl('workbench/'+id+'?'+new URLSearchParams(v)))
 }
 return {render,bind,experiments,chart,settings,csv,pvCurve,smith}
})();
function workbenchPage(){return fieldExperiments.render()}
function bindWorkbench(){fieldExperiments.bind()}
