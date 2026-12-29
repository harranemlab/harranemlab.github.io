'use strict';
// The calculators are independent of the publication catalogue. All examples are synthetic.
const engineeringTools=(()=>{
 const {PI,log10,hypot,sqrt,abs,min,max,sin,cos,atan}=Math;
 const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const logarithmic=(low,high,fn)=>range(201,i=>fn(low*(high/low)**(i/200)));
 const fmt=v=>v===0?'0':abs(v)<.001||abs(v)>=1e6?v.toExponential(3).replace('.',t('.',',')):num(+v.toPrecision(5),5);
 const freq=()=>t('Frequency (Hz)','Frekans (Hz)');
 const db=()=>t('Gain (dB)','Kazanç (dB)');
 const phase=()=>t('Phase (°)','Faz (°)');
 function requireValue(condition,en,tr){
  if(!condition)throw new RangeError(t(en,tr))
 }

 function analog({rf,rg,rs,gbw,en,inoise,temp}){
  // Single-pole non-inverting voltage feedback stage. White, independent sources.
  const gain=1+rf/rg,band=gbw*1e6/gain,parallel=1000*rg*rf/(rg+rf);
  const thermal=sqrt(4*1.380649e-23*(temp+273.15)*(rs+parallel))*1e9;
  const input=hypot(en,thermal,inoise*.001*rs,inoise*.001*parallel);
  const enbw=band*PI/2,output=gain*input*sqrt(enbw)*.001;
  return {
   metrics:[[fmt(gain)+' V/V',t('Noise gain','Gürültü kazancı')],[fmt(band/1000)+' kHz',t('−3 dB bandwidth','−3 dB bant genişliği')],[fmt(output)+' µV',t('RMS output noise','Çıkış gürültüsü (RMS)')]],
   table:[[t('Input noise','Giriş gürültüsü'),fmt(input)+' nV/√Hz'],[t('Equivalent noise bandwidth','Eşdeğer gürültü bant genişliği'),fmt(enbw/1000)+' kHz']],
   plots:[{x:freq(),y:db(),log:true,series:[[1,t('Closed loop','Kapalı çevrim')]]}],
   headers:['f_Hz','gain_dB','output_noise_nV_per_sqrt_Hz'],
   rows:logarithmic(band/100,100*band,f=>{const a=gain/hypot(1,f/band);return [f,20*log10(a),input*a]}),
   gain,band,input,output
  }
 }
 // Standard Oustaloup approximation, s normalised to 1 rad/s.
 // See Optimal input signal design in control systems identification, §3.2, (3.14–17).
 function fractional({alpha,n,low,high}){
  requireValue(high>low,'Upper frequency must exceed the lower one.','Üst frekans alt frekanstan büyük olmalı.');
  const pairs=range(2*n+1,i=>[-1,1].map(sign=>low*(high/low)**((i+.5*(1+sign*alpha))/(2*n+1))));
  const K=(2*PI*high)**alpha;
  const rows=logarithmic(low,high,f=>{
   let mag=20*log10(K),angle=0;
   for(const [z,p] of pairs){
    mag+=20*log10(hypot(f,z)/hypot(f,p));
    angle+=(atan(f/z)-atan(f/p))*180/PI
   }
   return [f,mag,20*alpha*log10(2*PI*f),angle,90*alpha]
  });
  const series=[[1,'Oustaloup'],[2,t('Ideal','İdeal')]];
  return {
   metrics:[[String(pairs.length),t('Pole-zero pairs','Kutup-sıfır çiftleri')],[fmt(K),t('Gain K','Kazanç K')],[fmt(rows[100][3])+'°',t('Phase at geometric centre','Geometrik merkezde faz')]],
   table:pairs.map(([z,p],i)=>[t('Zero / pole ','Sıfır / kutup ')+(i+1)+' (Hz)',fmt(z)+' / '+fmt(p)]),
   plots:[{x:freq(),y:db(),series,log:true},{x:freq(),y:phase(),log:true,series:series.map(([i,label])=>[i+2,label])}],
   headers:['f_Hz','approx_dB','ideal_dB','approx_deg','ideal_deg'],rows,pairs,K
  }
 }
 // A strict Touchstone v1 subset. For two-port files the order is 11, 21, 12, 22.
 // IBIS Touchstone File Format Specification v2.1, examples 9–12 (legacy syntax).
 const numeric=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
 function touchstone(text,ports){
  const fail=()=>{throw new RangeError(t('Use Touchstone 1.x with an S option line and one complete frequency record per line.','Touchstone 1.x biçiminde S seçenek satırı ve her frekans için tek tam veri satırı kullanın.'))};
  if(text.length>2_000_000||![1,2].includes(ports))fail();
  let unit,format='MA',z0=50;
  const rows=[],channels=ports===1?['S11']:['S11','S21','S12','S22'];
  for(const line of text.split(/\r\n?|\n/)){
   const clean=line.split('!',1)[0].trim().toUpperCase();
   if(!clean)continue;
   if(clean.startsWith('#')){
    if(unit)fail();
    const parts=clean.slice(1).trim().split(/\s+/);
    unit=1e9;
    while(parts.length){
     const word=parts.shift();
     if(!word||word==='S')continue;
     if(['RI','MA','DB'].includes(word))format=word;
     else if(['HZ','KHZ','MHZ','GHZ'].includes(word))unit=({HZ:1,KHZ:1e3,MHZ:1e6,GHZ:1e9})[word];
     else if(word==='R'&&numeric.test(parts[0]))z0=Number(parts.shift());
     else fail()
    }
    if(!(z0>0&&z0<=1e6))fail();
    continue
   }
   const items=clean.split(/\s+/);
   if(!unit||items.length!==1+2*channels.length||!items.every(v=>numeric.test(v)&&abs(+v)<=1e16)||rows.length>=20000)fail();
   const freq=+items[0]*unit,row=[freq];
   if(freq<0||rows.length&&freq<=rows.at(-1)[0])fail();
   for(let i=1;i<items.length;i+=2){
    const a=+items[i],b=+items[i+1];
    const mag=format==='DB'?10**(a/20):a;
    if(format!=='RI'&&!(mag>=0&&mag<=1e12))fail();
    const theta=b*PI/180;
    const re=format==='RI'?a:mag*cos(theta),im=format==='RI'?b:mag*sin(theta);
    row.push(re,im)
   }
   rows.push(row)
  }
  if(!rows.length)fail();
  return {z0,channels,rows}
 }
 function impedance(re,im,z0){
  const g=hypot(re,im),d=(1-re)**2+im*im;
  return {g,vswr:g<1?(1+g)/(1-g):null,r:d?z0*(1-g*g)/d:null,x:d?2*z0*im/d:null}
 }
 function rf({r,x,z0},data){
  if(!data){
   const d=(r+z0)**2+x*x;
   const a=(r*r+x*x-z0*z0)/d,b=2*z0*x/d;
   const direct=hypot(r+z0,x),reflected=hypot(r-z0,x),g=reflected/direct;
   // Rationalise the VSWR denominator for highly reactive finite loads.
   const vswr=(direct+reflected)**2/(4*r*z0);
   const loss=g>.5?-10*Math.log1p(-4*r*z0/d)/Math.LN10:g?-20*log10(g):null;
   const rows=logarithmic(1,1000,v=>[v,abs((v-z0)/(v+z0))]);
   return {
    metrics:[[fmt(g),'|Γ|'],[fmt(vswr),'VSWR'],[loss!==null?fmt(loss)+' dB':'∞',t('Return loss','Geri dönüş kaybı')]],
    table:[['Re Γ',fmt(a)],['Im Γ',fmt(b)],[t('Reflected power','Yansıyan güç'),fmt(100*g*g)+' %']],
    plots:[{x:t('Resistance (Ω)','Direnç (Ω)'),y:'|Γ|',log:true,series:[[1,t('Resistive sweep, X = 0','Direnç taraması, X = 0')]]}],
    rows,headers:['load_R_ohm','abs_reflection_X0']
   }
  }
  const rows=data.rows.map(([f,...pairs])=>{
   const q=impedance(pairs[0],pairs[1],data.z0);
   return [f,...data.channels.map((_,i)=>20*log10(max(1e-10,hypot(pairs[2*i],pairs[2*i+1])))),q.vswr,q.r,q.x,...pairs]
  });
  const best=rows.reduce((i,r,j)=>r[1]<rows[i][1]?j:i,0);
  return {
   metrics:[[String(rows.length),t('Frequency points','Frekans noktaları')],[fmt(data.z0)+' Ω','Z₀'],[fmt(rows[best][0])+' Hz',t('Minimum |S₁₁|','En düşük |S₁₁|')]],
   plots:[{x:freq(),y:'|S| (dB)',series:data.channels.map((key,i)=>[i+1,key])}],
   headers:['f_Hz',...data.channels.map(k=>k+'_dB_floor_-200'),'VSWR','Zin_re_ohm','Zin_im_ohm',...data.channels.flatMap(k=>[k+'_re',k+'_im'])],
   rows,best,network:data
  }
 }
 function agriculture({volts,capacity,usable,active,sleep,duration,period,nodes}){
  const pulse=duration/1000;
  requireValue(pulse<=period,'Active duration exceeds the cycle.','Etkin süre çevrim süresini aşıyor.');
  const current=s=>sleep/1000+(active-sleep/1000)*pulse/s;
  const days=s=>capacity*(usable/100)/(current(s)*24);
  const daily=volts*current(period)*24;
  return {
   metrics:[[fmt(current(period))+' mA',t('Mean current','Ortalama akım')],[fmt(days(period))+' '+t('days','gün'),t('Life per node','Bir düğümün ömrü')],[fmt(nodes*daily/1000)+' Wh',t('Network per day','Ağın günlük enerjisi')]],
   table:[[t('Duty cycle','Görev oranı'),fmt(100*pulse/period)+' %'],[t('Daily energy per node','Düğüm başına günlük enerji'),fmt(daily)+' mWh']],
   plots:[{x:t('Cycle (s)','Çevrim (s)'),y:t('Days','Gün'),series:[[1,t('Battery life','Batarya ömrü')]],log:true}],
   headers:['cycle_s','life_days','node_average_mA'],rows:logarithmic(max(pulse,period/10),period*10,s=>[s,days(s),current(s)])
  }
 }
 function power({vin,vout,amps,khz,ripple,mv,hours,sun,eff}){
  requireValue(mv<1000*vout,'Choose a ripple below the output voltage.','Çıkış geriliminden küçük bir dalgalanma seçin.');
  requireValue(vin!==vout,'Choose unequal voltages for buck or boost.','Düşürücü veya yükseltici için farklı gerilimler seçin.');
  const buck=vin>vout,d=buck?vout/vin:1-vin/vout;
  const rippleI=(buck?amps:amps/(1-d))*ripple/100;
  const frequency=khz*1000;
  const inductance=(buck?vin-vout:vin)*d/(frequency*rippleI);
  const capacitance=(buck?rippleI/8:amps*d)/(frequency*mv*.001);
  const demand=vout*amps*hours,wp=demand/(sun*eff*.01);
  return {
   metrics:[[fmt(d*100)+' %',buck?t('Buck duty','Düşürücü görev oranı'):t('Boost duty','Yükseltici görev oranı')],[fmt(inductance*1e6)+' µH',t('Inductance','Endüktans')],[fmt(capacitance*1e6)+' µF',t('Capacitance','Kapasite')]],
   table:[[t('Daily load','Günlük yük'),fmt(demand)+' Wh'],[t('PV array by daily energy','Günlük enerjiye göre panel gücü'),fmt(wp)+' Wp'],[t('Inductor ripple','Bobin akımı dalgalanması'),fmt(rippleI)+' A']],
   plots:[{x:t('Peak sun hours','Eşdeğer güneş saati'),y:'Wp',series:[[1,t('PV sizing','Panel boyutlandırma')]]}],
   headers:['peak_sun_hours','required_Wp'],rows:range(121,i=>[sun*(.25+i/80),wp/(.25+i/80)]),inductance,capacitance
  }
 }

 // In-place radix-2 butterfly stages, periodic Hann, one-sided coherent amplitude.
 function spectrum(samples){
  const n=samples.length;
  if(n<4||(n&(n-1)))throw new RangeError('FFT length');
  const re=Float64Array.from(samples,(x,i)=>x*(.5-.5*cos(2*PI*i/n))),im=new Float64Array(n);
  for(let i=1,j=0;i<n;i++){
   let mask=n>>1;
   while(mask&j){j^=mask;mask>>=1}
   j^=mask;
   if(i<j)[re[i],re[j]]=[re[j],re[i]]
  }
  for(let size=2;size<=n;size*=2){
   for(let k=0;k<size/2;k++){
    const a=cos(-2*PI*k/size),b=sin(-2*PI*k/size);
    for(let i=k;i<n;i+=size){
     const j=i+size/2,x=a*re[j]-b*im[j],y=a*im[j]+b*re[j];
     re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y
    }
   }
  }
  return range(n/2+1,i=>hypot(re[i],im[i])*(i===0||i===n/2?2:4)/n)
 }
 function parseSignal(text){
  const samples=text.trim().split(/\s+/);
  requireValue(samples.length>=256&&samples.length<=16384&&samples.every(s=>numeric.test(s)&&abs(+s)<=1e9),
   'Use 256 to 16,384 numeric samples, one per line, with a decimal point and no header.',
   'Başlıksız dosyada ondalık nokta kullanarak her satıra bir örnek yazın. 256–16.384 sayısal örnek gerekir.');
  return samples.map(Number)
 }
 function signals({rate,start,end},samples){
  requireValue(samples||max(start,end)<rate/2,
   'Both frequencies must be below half the sample rate.','İki frekans da örnekleme hızının yarısından düşük olmalı.');
  const n=samples?2**Math.floor(Math.log2(samples.length)):2048;
  const values=samples?samples.slice(0,n):range(n,i=>sin(2*PI*(start*i/rate+(end-start)*i*i/(2*rate*n))));
  const amplitudes=spectrum(values);
  const peak=amplitudes.reduce((i,v,j)=>v>amplitudes[i]?j:i,0);
  const frames=range(1+(n-128)/64,j=>spectrum(values.slice(j*64,j*64+128)));
  const rows=amplitudes.map((v,i)=>[i*rate/n,v]);
  return {
   metrics:[[String(n),t('Samples used','Kullanılan örnek')],[fmt(rate/n)+' Hz',t('FFT bin width','FFT adımı')],[amplitudes[peak]?fmt(peak*rate/n)+' Hz':'—',t('Largest bin','En yüksek genliğin frekansı')]],
   table:[[t('Peak amplitude','Tepe genliği'),fmt(amplitudes[peak])],[t('Record length','Kayıt süresi'),fmt(n/rate)+' s']],
   plots:[{x:freq(),y:t('Amplitude','Genlik'),series:[[1,'FFT']]}],
   headers:['f_Hz','amplitude'],rows,frames,rate
  }
 }
 function quality(reference,other){
  requireValue(reference.length===other.length&&reference.length>0,'Image sizes must match.','Görüntü boyutları aynı olmalı.');
  let sum=0,err=0;
  for(let i=0;i<reference.length;i++){
   const d=reference[i]-other[i];sum+=d*d;err+=abs(d)
  }
  const mse=sum/reference.length;
  return {mse,mae:err/reference.length,psnr:mse?10*log10(255**2/mse):null}
 }
 // Verify dimensions before decoding and reject non-raster inputs, including SVG.
 async function loadImage(file){
  const ok=(condition)=>requireValue(condition,'Choose a PNG image up to 2 MiB and 2 megapixels.','En fazla 2 MiB ve 2 megapiksel boyutunda bir PNG seçin.');
  ok(file&&file.size>=33&&file.size<=2097152);
  const view=new DataView(await file.slice(0,24).arrayBuffer());
  ok(view.getUint32(0)===0x89504e47&&view.getUint32(4)===0x0d0a1a0a&&view.getUint32(12)===0x49484452);
  const w=view.getUint32(16),h=view.getUint32(20);
  ok(w&&h&&w<=4096&&h<=4096&&w*h<=2000000);
  const bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
  try{
   const canvas=document.createElement('canvas');
   canvas.width=bitmap.width;canvas.height=bitmap.height;
   const ctx=canvas.getContext('2d',{alpha:false});
   ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0);
   const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
   const y=new Uint8Array(w*h);
   for(let i=0;i<y.length;i++)y[i]=Math.round(.2126*data[i*4]+.7152*data[i*4+1]+.0722*data[i*4+2]);
   return {width:bitmap.width,height:bitmap.height,y}
  }finally{bitmap.close()}
 }

 // Input metadata is shared by the bilingual form, validation and numerical tests.
 // [key, English, Turkish, lower, upper, default, unit, optional step]
 const tools={
  analog:{
   title:['Op-amp noise and bandwidth','İşlemsel yükselteçte gürültü ve bant genişliği'],compute:analog,
   inputs:[
    ['rf','Feedback Rf','Geri besleme Rf',.01,10000,10,'kΩ'],
    ['rg','Ground leg Rg','Toprak kolu Rg',.01,10000,1,'kΩ'],
    ['rs','Source Rs','Kaynak Rs',0,1e7,50,'Ω'],
    ['gbw','Gain–bandwidth product','Kazanç-bant genişliği çarpımı',.001,1000,10,'MHz'],
    ['en','Voltage noise','Gerilim gürültüsü',0,1000,5,'nV/√Hz'],
    ['inoise','Current noise','Akım gürültüsü',0,1000,1,'pA/√Hz'],
    ['temp','Temperature','Sıcaklık',-100,200,25,'°C']
   ],
   formula:'G = 1 + Rf/Rg     f₃dB = GBW/G     Bₙ = πf₃dB/2',
   note:['Non-inverting, single-pole model. The input noise includes thermal noise from Rs and Rf ∥ Rg, amplifier voltage noise and equal independent current noise at each input. White noise only, integrated over the full response.',
    'Evirmeyen tek kutuplu model. Girişte Rs ve Rf ∥ Rg dirençlerinin ısıl gürültüsü, yükseltecin gerilim gürültüsü ve her girişte eşit, bağımsız akım gürültüsü hesaba katılır. Yalnızca beyaz gürültü tüm frekans yanıtı boyunca tümleştirilir.']
  },
  fractional:{
   title:['Oustaloup approximation','Oustaloup yaklaşımı'],compute:fractional,
   inputs:[
    ['alpha','Order α','Mertebe α',-.99,.99,.5,''],
    ['n','Index N','İndis N',0,12,3,'',1],
    ['low','Lower frequency','Alt frekans',.0001,1e8,1,'Hz'],
    ['high','Upper frequency','Üst frekans',.001,1e9,10000,'Hz']
   ],
   formula:'sᵅ ≈ K ∏ (s + 2πzᵢ)/(s + 2πpᵢ)     K = (2πfₕ)ᵅ',
   note:['The approximation uses 2N + 1 pairs in the selected band. Compare it with the ideal response, especially at the band edges. Listed values are positive corner frequencies. The corresponding roots lie on the negative real axis.',
    'Seçilen bantta 2N + 1 çift kullanılır. Yaklaşımı özellikle bant sınırlarında ideal yanıtla karşılaştırın. Tabloda pozitif köşe frekansları verilir. Karşılık gelen kökler negatif gerçek eksendedir.']
  },
  rf:{
   title:['Impedance and Touchstone viewer','Empedans ve Touchstone görüntüleyici'],compute:rf,
   inputs:[
    ['r','Load resistance','Yük direnci',.001,1e6,75,'Ω'],
    ['x','Load reactance','Yük reaktansı',-1e6,1e6,25,'Ω'],
    ['z0','Reference impedance','Referans empedansı',.1,1e5,50,'Ω']
   ],
   formula:'Γ = (Z − Z₀)/(Z + Z₀)     VSWR = (1 + |Γ|)/(1 − |Γ|)',
   note:['The calculator uses R + jX. Its curve sweeps resistance for X = 0. Loading a file replaces this example. The file reference applies to all ports and Zin is derived from S₁₁ with other ports matched. Magnitudes are floored at −200 dB. VSWR is omitted for |Γ| > 1.',
    'Hesaplayıcı R + jX yükünü kullanır. Eğri X = 0 için direnç taramasını gösterir. Dosya yüklediğinizde örneğin yerini dosyadaki değerler alır. Dosyadaki referans tüm kapılara uygulanır. Diğer kapılar uyumluyken S₁₁ üzerinden giriş empedansı hesaplanır. Genliklerin alt sınırı −200 dB’dir. |Γ| > 1 için VSWR verilmez.']
  },
  agriculture:{
   title:['Sensor network and battery life','Sensör ağı ve batarya ömrü'],compute:agriculture,
   inputs:[
    ['volts','Battery voltage','Batarya gerilimi',.5,60,3.7,'V'],
    ['capacity','Capacity per node','Düğüm başına kapasite',1,1e6,2400,'mAh'],
    ['usable','Usable capacity','Kullanılabilir oran',1,100,80,'%'],
    ['active','Active current','Etkin akım',.001,10000,35,'mA'],
    ['sleep','Sleep current','Uyku akımı',.001,100000,30,'µA'],
    ['duration','Active duration','Etkin süre',.001,1e6,150,'ms'],
    ['period','Sampling period','Örnekleme aralığı',.001,86400,60,'s'],
    ['nodes','Node count','Düğüm sayısı',1,100000,10,'',1]
   ],
   formula:'D = tₐ/T     Iₘ = D·Iₐ + (1 − D)·Iₛ',
   note:['Each cycle has one active interval. Use battery-side currents including the radio. Constant voltage, equal nodes, no harvesting, ageing or self-discharge. Theoretical life can exceed the battery shelf life.',
    'Her çevrimde tek bir etkin aralık vardır. Haberleşme dâhil bataryadan çekilen akımları girin. Gerilim sabittir ve düğümler özdeştir. Enerji hasadı, yaşlanma ve kendiliğinden boşalma hesaba katılmaz. Kuramsal süre bataryanın raf ömrünü aşabilir.']
  },
  power:{
   title:['DC–DC converter and photovoltaic array','DC-DC dönüştürücü ve fotovoltaik dizi'],compute:power,
   inputs:[
    ['vin','Input voltage','Giriş gerilimi',.1,1000,24,'V'],['vout','Output voltage','Çıkış gerilimi',.1,1000,12,'V'],
    ['amps','Output current','Çıkış akımı',.01,1000,2,'A'],['khz','Switching frequency','Anahtarlama frekansı',.1,5000,100,'kHz'],
    ['ripple','Inductor ripple','Bobin akımı dalgalanması',1,100,20,'%'],['mv','Output ripple','Çıkış dalgalanması',.1,10000,50,'mV'],
    ['hours','Use per day','Günlük çalışma',.01,24,8,'h'],['sun','Peak sun hours','Eşdeğer güneş saati',.1,24,5,'h'],
    ['eff','PV system yield factor','FV sistem verim çarpanı',1,100,80,'%']
   ],
   formula:'D = Vout/Vin  (buck)     D = 1 − Vin/Vout  (boost)',
   note:['Ideal continuous conduction, peak-to-peak ripple, zero capacitor ESR. L and C are first estimates for teaching. The separate PV estimate divides daily load energy by peak sun hours and the yield factor. It excludes storage design and peak demand.',
    'İdeal sürekli iletim, tepeden tepeye dalgalanma ve sıfır eşdeğer seri direnç varsayılır. L ve C eğitim amaçlı ilk kestirimlerdir. Ayrı panel hesabında günlük yük enerjisi, eşdeğer güneş saati ile verim çarpımına bölünür. Depolama tasarımı ve anlık tepe yükü bu hesaba dâhil değildir.']
  },
  signals:{
   title:['FFT, spectrogram and image quality','FFT, spektrogram ve görüntü kalitesi'],compute:signals,
   inputs:[
    ['rate','Sample rate','Örnekleme hızı',1,1e9,2048,'Hz'],
    ['start','Start frequency','Başlangıç frekansı',0,5e8,100,'Hz'],['end','End frequency','Bitiş frekansı',0,5e8,700,'Hz']
   ],
   formula:'Δf = fₛ/N     N = 2ᵏ',
   note:['Frequency increases or decreases linearly in the example. The FFT uses the largest power-of-two prefix, a periodic Hann window and one-sided amplitude scaling. The spectrogram uses 128 samples per window with a 64-sample hop. Intensity is relative to its maximum.',
    'Örnekte frekans doğrusal değişir. Hızlı Fourier dönüşümü (FFT) için baştan itibaren ikinin kuvveti olan en uzun kayıt, periyodik Hann penceresi ve tek taraflı genlik ölçeği kullanılır. Spektrogram 128 örneklik pencere ve 64 örneklik adımla hesaplanır. Renk ölçeği en yüksek genliğe göredir.']
  }
 };

 const palette=['#006bb6','#ae4510','#006f63','#784594'];
 const dash=['','8 4','2 4','9 3 2 3'];
 const tx=(x,y,value,anchor='middle',size=15)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="#143757">${esc(value)}</text>`;
 const stroke=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#d7e4ef"/>`;
 // Preserve narrow peaks and notches when many samples fall in one display column.
 function envelope(rows,k){
  if(rows.length<=1024)return rows;
  const out=[rows[0]];
  for(let i=1;i<rows.length-1;){
   const end=min(i+Math.ceil(rows.length/500),rows.length-1);
   let lo=i,hi=i;
   while(i<end){
    if(rows[i][k]<rows[lo][k])lo=i;
    if(rows[i][k]>rows[hi][k])hi=i;
    i++
   }
   out.push(rows[min(lo,hi)]);
   if(lo!==hi)out.push(rows[max(lo,hi)])
  }
  out.push(rows.at(-1));
  return out
 }
 function graph(rows,{x,y,series,log=false}){
  const left=89,right=585,top=42,bottom=239;
  const a=rows[0][0],b=rows.at(-1)[0],scale=log?log10:v=>v;
  const X=v=>scale(a)===scale(b)?(left+right)/2:left+(right-left)*(scale(v)-scale(a))/(scale(b)-scale(a));
  let lower=Infinity,upper=-Infinity;
  for(const row of rows)for(const [i] of series){lower=min(lower,row[i]);upper=max(upper,row[i])}
  if(upper-lower<1e-11){lower-=.5;upper+=.5}
  const Y=v=>bottom-(bottom-top)*(v-lower)/(upper-lower);
  const label=v=>abs(v)<1e-12?'0':fmt(+v.toPrecision(3));
  const axes=range(5,i=>{
   const v=lower+(upper-lower)*i/4;
   const f=log?a*(b/a)**(i/4):a+(b-a)*i/4;
   return stroke(left,Y(v),right,Y(v))+tx(left-7,Y(v)+4,label(v),'end',13)+
    (a===b&&i>0?'':stroke(X(f),top,X(f),bottom)+tx(X(f),bottom+22,label(f),'middle',13))
  }).join('')+tx((left+right)/2,290,x)+`<g transform="translate(17,141) rotate(-90)">${tx(0,0,y)}</g>`;
  const body=series.map(([i,name],j)=>{
   const px=46+j*560/series.length;
   const points=envelope(rows,i).map(r=>X(r[0]).toFixed(2)+','+Y(r[i]).toFixed(2)).join(' ');
   return `<g fill="none" stroke="${palette[j]}" stroke-width="2.6" stroke-linejoin="round" stroke-dasharray="${dash[j]}">
    <path d="M${px} 19h31"/><polyline points="${points}"/></g>${tx(px+38,24,name,'start')}`+
    (rows.length===1?`<circle cx="${X(a)}" cy="${Y(rows[0][i])}" r="4" fill="${palette[j]}"/>`:'')
  }).join('');
  return {body:axes+body,label:y+' · '+x+' · '+series.map(s=>s[1]).join(', ')}
 }
 const colors=['#09183c','#142e63','#17467e','#165f89','#057987','#149480','#37ac75','#76ca6e','#bbe15a','#ffea5a'];
 function heatmap(frames,rate){
  let peak=0;
  for(const values of frames)peak=max(peak,...values);
  const paths=colors.map(()=>'');
  frames.forEach((values,i)=>values.forEach((v,j)=>{
   const level=peak?max(-80,20*log10(max(v/peak,.0001))):-80;
   paths[min(9,Math.floor((80+level)/8))]+=`M${i} ${64-j}h1v1h-1Z`
  }));
  const cells=paths.map((d,i)=>`<path d="${d}" fill="${colors[i]}"/>`).join('');
  const bar=colors.map((color,i)=>`<rect width="19" height="10" x="${306+19*i}" y="12" fill="${color}"/>`).join('');
  const axes=range(5,i=>tx(82,240-i*48,fmt(rate*i/8),'end',13)+tx(89+i*124,261,fmt((.5+frames.length*i/4)*64/rate),'middle',13)).join('');
  const label=t('Spectrogram','Spektrogram');
  return {label,body:tx(89,24,label,'start',17)+bar+tx(299,23,'−80 dB','end',13)+tx(503,23,'0 dB','start',13)+axes+
   tx(332,290,t('Time (s)','Zaman (s)'))+`<g transform="translate(17,141) rotate(-90)">${tx(0,0,freq())}</g>
   <g shape-rendering="crispEdges" transform="translate(89,42) scale(${496/frames.length},${197/65})">${cells}</g>`}
 }
 function charts(data){
  const items=data.plots.map(p=>graph(data.rows,p));
  if(data.frames)items.push(heatmap(data.frames,data.rate));
  const label=items.map(m=>m.label).join(' · ');
  const heads=items.map(({body},i)=>`<g transform="translate(0,${i*310})">${body}</g>`).join('');
  const h=310*items.length;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="630" height="${h}" viewBox="0 0 630 ${h}" role="img" aria-label="${esc(label)}" font-family="Arial,sans-serif"><title>${esc(label)}</title><rect width="630" height="${h}" fill="#fff"/>${heads}</svg>`
 }
 function defaults(def,params){
  return Object.fromEntries(def.inputs.map(([key,,,lo,hi,start,,step])=>{
   const raw=params.get(key)||'',v=Number(raw);
   return [key,numeric.test(raw)&&v>=lo&&v<=hi&&(!step||Number.isInteger(v))?v:start]
  }))
 }
 function readout(data,index){
  const {z0,rows,channels}=data.network,values=rows[index],q=impedance(values[1],values[2],z0);
  return `<strong>${fmt(values[0])} Hz</strong>
   <span>Zᵢₙ = ${q.r===null?'∞':fmt(q.r)+(q.x<0?' − j':' + j')+fmt(abs(q.x))+' Ω'}</span>
   <span>VSWR ${q.g===1?'∞':q.vswr===null?'—':fmt(q.vswr)}</span>
   ${channels.map((name,i)=>{
    const a=values[1+2*i],b=values[2+2*i];
    return `<span>${name} ${fmt(data.rows[index][1+i])} dB · ${a||b?fmt(Math.atan2(b,a)*180/PI)+'°':'—'}</span>`
   }).join('')}`
 }
 function results(data){
  const extra=data.table?`<dl class="tbFacts">${data.table.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`:'';
  const picker=data.network?`<label class="tbCursor">${t('Inspect a frequency','Frekans seçin')}
   <input type="range" id="tb-index" min="0" max="${data.rows.length-1}" value="${data.best}" aria-valuetext="${fmt(data.rows[data.best][0])} Hz"></label>
   <div id="tb-reading" aria-live="polite">${readout(data,data.best)}</div>`:'';
  return `<div class="stats" aria-live="polite">${stats(data.metrics)}</div>
   <div id="tb-plot">${charts(data)}</div>${picker}
   <div class="tools"><button type="button" id="tb-export">${ico('export',17)}${t('Data','Veri')} · CSV</button>
    <button type="button" id="tb-svg">${ico('export',17)}${t('Graph','Grafik')} · SVG</button>
    <button type="button" id="tb-zoom" aria-pressed="false" aria-controls="tb-plot">${ico('zoom',17)}${t('Zoom','Büyüt')}</button>
   </div>${extra}`
 }
 function fileControls(id){
  if(id!=='rf'&&id!=='signals')return '';
  return `<div class="tbFile"><label>${id==='rf'?'Touchstone · .s1p / .s2p':t('Local samples · CSV / TXT','Yerel örnekler · CSV / TXT')}
   <input type="file" id="tb-file" accept="${id==='rf'?'.s1p,.s2p':'.csv,.txt'}"></label>
   <p class="fine">${id==='rf'?t('Touchstone 1.x · RI, MA or DB. One frequency per line. Up to 20,000 rows, 2 MB.','Touchstone 1.x · RI, MA veya DB. Her satıra bir frekans. En fazla 20.000 satır, 2 MB.'):
   t('One value per line with a decimal point, no header. 256–16,384 samples, up to 1 MB.','Her satırda bir değer, ondalık nokta, başlık yok. 256–16.384 örnek, en fazla 1 MB.')}</p>
   <p class="fine">${t('Files stay in this tab. Export results before leaving or switching languages.','Dosyalar bu sekmede işlenir. Ayrılmadan veya dil değiştirmeden önce sonuçları indirin.')}</p></div>`
 }
 function imageForm(){
  return `<section class="tbImages">
   <h2>${t('Image quality','Görüntü kalitesi')}</h2>
   <p>${t('Compare two PNG files of equal dimensions. Each may use up to 2 MiB, 2 megapixels and 4,096 pixels per side. The browser compares 8-bit luma on white using weights 0.2126 R + 0.7152 G + 0.0722 B.',
    'Aynı boyutlarda iki PNG dosyası seçin. Dosya başına üst sınırlar 2 MiB, 2 megapiksel ve kenar başına 4.096 pikseldir. Tarayıcı beyaz zemin üzerinde 0,2126 R + 0,7152 G + 0,0722 B ile hesaplanan 8 bit parlaklık değerlerini karşılaştırır.')}</p>
   <form id="tb-images"><label>${t('Reference','Referans')}<input type="file" required accept="image/png" name="reference"></label>
   <label>${t('Test image','Sınanan görüntü')}<input type="file" required accept="image/png" name="candidate"></label>
   <button class="btn primary" type="submit">${t('Compare images','Görüntüleri karşılaştır')}</button></form>
   <div id="tb-quality" role="status"></div></section>`
 }
 const chosen=()=>field(part)||fields[wrapIndex(groupWeek(),fields.length)];
 function render(){
  const area=chosen(),id=area.id,def=tools[id];
  let values=defaults(def,query),data;
  try{data=def.compute(values)}catch{values=defaults(def,new URLSearchParams());data=def.compute(values)}
  const inputs=def.inputs.map(([key,en,tr,lo,hi,,unit,step])=>`<label>${t(en,tr)}${unit?' ('+unit+')':''}
   <input required type="number" min="${lo}" max="${hi}" step="${step||'any'}" name="${key}" value="${values[key]}"></label>`).join('');
  return `<div class="wrap inner tb">
   <div class="tbTabs">${fields.map(f=>nav('toolbox/'+f.id,ico(f.icon,21)+t(...shortAreas[f.id]),'tbTab',f===area)).join('')}</div>
   <div class="tbGrid"><section class="tbControl"><div class="kicker">${t('Educational calculator','Eğitim amaçlı hesaplayıcı')}</div>
    <h2>${t(...def.title)}</h2>
    <form id="tb-form">${fileControls(id)}<div class="tbParameters">${inputs}</div>
     <div class="tbActions"><button class="btn primary" type="submit">${t('Calculate','Hesapla')}</button>
     <button class="textlink" type="reset">${t('Reset','Sıfırla')}</button></div>
     <div id="tb-message" role="status"></div>
    </form>
   </section><section class="tbOutput" aria-label="${t('Results','Sonuçlar')}">
    <div id="tb-origin" class="kicker">${t('Model results','Model sonuçları')}</div>
    <div id="tb-results">${results(data)}</div>
   </section></div>
   ${id==='signals'?imageForm():''}
   <section class="tbMethod"><h2>${t('Calculation method','Hesaplama yöntemi')}</h2>
   <p class="tbFormula">${def.formula}</p><p>${t(...def.note)}</p>
   <div class="tools">${browse('workbench/'+id,titleFor('workbench'))}${researchLink(area)}${browse('planner?area='+id,titleFor('planner'))}</div></section>
  </div>`
 }

 const failure=error=>error instanceof RangeError?error.message:t('Unable to read this file. Check the format.','Dosya okunamadı. Biçimi kontrol edin.');
 function bindImages(form){
  const out=$('#tb-quality');
  let epoch=0;
  form.onchange=()=>{epoch++;out.replaceChildren()};
  form.onsubmit=async e=>{
   e.preventDefault();
   const ticket=++epoch;
   out.textContent=t('Comparing…','Karşılaştırılıyor…');
   try{
    const [a,b]=await Promise.all(['reference','candidate'].map(k=>loadImage(form.elements[k].files[0])));
    if(ticket!==epoch||!form.isConnected)return;
    requireValue(a.width===b.width&&a.height===b.height,'Image dimensions must match.','Görüntü boyutları aynı olmalı.');
    const values=quality(a.y,b.y);
    out.innerHTML=`<p>${a.width} × ${a.height} px</p><div class="stats">${stats([
     [fmt(values.mse),t('Mean square error','Ortalama karesel hata')],
     [fmt(values.mae),t('Mean absolute error','Ortalama mutlak hata')],
     [values.psnr===null?'∞':fmt(values.psnr)+' dB','PSNR']
    ])}</div>`
   }catch(error){if(ticket===epoch)out.textContent=failure(error)}
  }
 }
 function bind(){
  const id=chosen().id,def=tools[id],form=$('#tb-form'),file=$('#tb-file');
  const message=$('#tb-message'),out=$('#tb-results'),origin=$('#tb-origin');
  const values=()=>Object.fromEntries(def.inputs.map(([key])=>[key,form.elements[key].valueAsNumber]));
  let epoch=0,data=def.compute(values());
  const source=()=>file?.files[0];
  function syncInputs(){
   for(const [key] of def.inputs)form.elements[key].disabled=!!source()&&(id==='rf'||key!=='rate')
  }
  function dirty(){
   epoch++;syncInputs();
   out.hidden=origin.hidden=true;
   message.textContent=t('Calculate to see the new result.','Yeni sonucu görmek için Hesapla düğmesini kullanın.')
  }
  function publish(result,local){
   data=result;
   origin.textContent=local?t('Local file','Yerel dosya'):t('Model results','Model sonuçları');
   out.innerHTML=results(data);
   out.hidden=origin.hidden=false;
   message.textContent=t('Results updated.','Sonuçlar güncellendi.');
   // Only public example parameters are shareable. Never put file data or names in the URL.
   query=new URLSearchParams(local?{}:values());
   history.replaceState(null,'','#toolbox/'+id+(local?'':'?'+query))
  }
  form.oninput=dirty;
  if(file)file.onchange=dirty;
  form.onsubmit=async e=>{
   e.preventDefault();
   const ticket=++epoch,picked=source();
   try{
    let input;
    if(picked){
     requireValue(picked.size<=(id==='rf'?2000000:1000000),'File exceeds the size limit.','Dosya boyutu sınırı aşıyor.');
     message.textContent=t('Reading file…','Dosya okunuyor…');
     const text=await picked.text();
     if(ticket!==epoch||!form.isConnected)return;
     if(id==='rf'){
      const match=/\.s([12])p$/i.exec(picked.name);
      requireValue(match,'Choose .s1p or .s2p.','.s1p veya .s2p seçin.');
      input=touchstone(text,Number(match[1]))
     }else input=parseSignal(text)
    }
    publish(def.compute(values(),input),!!picked)
   }catch(error){
    if(ticket===epoch){message.textContent=failure(error);out.hidden=origin.hidden=true}
   }
  };
  form.onreset=e=>{
   e.preventDefault();epoch++;
   if(file)file.value='';
   syncInputs();
   for(const [key,,,,,initial] of def.inputs)form.elements[key].value=initial;
   publish(def.compute(values()),false)
  };
  out.onclick=e=>{
   const button=e.target.closest('button');if(!button)return;
   const name='toolbox-'+id+'-'+lang;
   if(button.id==='tb-export')downloadCSV([data.headers,...data.rows],name);
   if(button.id==='tb-svg')downloadFile(charts(data),'Harran-'+name+'.svg','image/svg+xml');
   if(button.id==='tb-zoom'){
    const plot=$('#tb-plot'),zoom=plot.classList.toggle('tbZoom');
    button.setAttribute('aria-pressed',String(zoom));plot.tabIndex=zoom?0:-1;
    if(zoom)plot.focus()
   }
  };
  out.oninput=e=>{
   if(e.target.id!=='tb-index')return;
   const index=e.target.valueAsNumber;
   $('#tb-reading').innerHTML=readout(data,index);
   e.target.setAttribute('aria-valuetext',fmt(data.rows[index][0])+' Hz')
  };
  if(id==='signals')bindImages($('#tb-images'))
 }
 return {tools,defaults,render,bind,touchstone,impedance,spectrum,parseSignal,quality,charts,envelope}
})();
function toolboxPage(){return engineeringTools.render()}
function bindToolbox(){engineeringTools.bind()}
