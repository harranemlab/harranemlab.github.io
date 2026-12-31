'use strict';
// Each experiment is a compact pure function. The very same functions are
// exported to the user's local Node.js example, including any dependencies.
const learningStudio=(()=>{
 function sequence(count,fn){return Array.from({length:count},(_,i)=>fn(i))}
 function mosfet({gate,threshold,beta,drain}){
  const over=gate-threshold;
  function amps(v){return over<=0?0:v<over?beta*(over*v-v*v/2):beta*over*over/2}
  // The MOS current never decreases and the resistor current strictly decreases.
  let lo=0,hi=5;
  for(let i=0;i<60;i++){
   const v=(lo+hi)/2;
   if(amps(v)>(5-v)/drain)hi=v;else lo=v
  }
  const v=(lo+hi)/2;
  return {v,id:amps(v),region:over<=0?0:v<over?1:2,
   headers:['Vds_V','Id_mA','load_line_mA'],
   rows:sequence(161,i=>{const x=5*i/160;return [x,amps(x),(5-x)/drain]})}
 }
 function ota({gm,cap,rf}){
  // Parallel R and C load on an ideal voltage-to-current source.
  const gain=gm*rf,fc=1e6/(2*Math.PI*rf*cap);
  return {gain,fc,gbw:gain*fc,headers:['frequency_Hz','gain_dB','phase_deg'],
   rows:sequence(161,i=>{
    const f=10**(i*8/160),r=f/fc;
    return [f,20*Math.log10(gain/Math.hypot(1,r)),-180/Math.PI*Math.atan(r)]
   })}
 }
 function feedback({ix,vz,load,tracking}){
  // Currents point into the device. A resistive load on W draws Vw/R.
  // Ideal terminal conventions and MCFOA Eq. 1 in the linked VLF article.
  const a=tracking/100,vw=a*vz,iz=a*ix,iw=-1000*vw/load,iy=-a*iw;
  return {vw,iz,iy,headers:['Vz_V','MCFOA_Iy_uA','CFOA_Iy_uA','Iz_uA','Vw_V','Iw_uA'],
   rows:sequence(161,i=>{
    const z=(i-80)/40,w=a*z,current=-1000*w/load;
    return [z,-a*current,0,iz,w,current]
   })}
 }
 function companding({amplitude,cut,frequency}){
  // Zero-order hold and an exact one-pole recurrence in the expanded state.
  const dt=1/(100*frequency),p=Math.exp(-2*Math.PI*cut*dt);
  let logState=0,sinhState=0,maxDiff=0;
  const rows=sequence(401,i=>{
   const x=amplitude/100*Math.sin(2*Math.PI*i/100);
   const y=Math.expm1(logState),z=Math.sinh(sinhState);
   const row=[i*dt*1e3,x,logState,sinhState,y,z];
   logState=Math.log1p(p*y+(1-p)*x);
   sinhState=Math.asinh(p*z+(1-p)*x);
   maxDiff=Math.max(maxDiff,Math.abs(y-z));
   return row
  });
  return {rows,headers:['time_ms','input','log_state','sinh_state','expanded_log','expanded_sinh'],
   maxDiff,logMin:Math.min(...rows.map(r=>r[2])),sinhMin:Math.min(...rows.map(r=>r[3]))}
 }
 function cpe({alpha,q,reference}){
  function mag(f){return 1000/(q*(2*Math.PI*f)**alpha)}
  const value=mag(reference);
  return {value,phase:-90*alpha,slope:-20*alpha,headers:['f_Hz','CPE_kohm','matched_C_kohm','phase_deg'],
   rows:sequence(181,i=>{
    const f=10**(i/30);
    return [f,mag(f),value*reference/f,-90*alpha]
   })}
 }
 function stability({alpha,real,imag}){
  // The experiment supplies one complex conjugate eigenvalue pair. Neither is zero.
  const angle=Math.atan2(imag,real)*180/Math.PI,limit=90*alpha,margin=angle-limit;
  return {angle,limit,margin,headers:['order','argument_deg','boundary_deg','angle_margin_deg'],
   rows:sequence(191,i=>{const q=(i+5)/100;return [q,angle,90*q,angle-90*q]})}
 }
 function smith({resistance,reactance,z0,distance}){
  const r=resistance/z0,x=reactance/z0,d=(r+1)**2+x*x;
  const u=(r*r+x*x-1)/d,v=2*x/d,rho=Math.hypot(u,v);
  function point(l){
   const a=4*Math.PI*l,c=Math.cos(a),s=Math.sin(a);
   const re=u*c+v*s,im=v*c-u*s,den=(1-re)**2+im*im;
   return [l,re,im,z0*(1-re*re-im*im)/den,z0*2*im/den]
  }
  const here=point(distance/100);
  return {rho,vswr:(1+rho)/(1-rho),here,headers:['line_length_lambda','gamma_re','gamma_im','Zin_re_ohm','Zin_im_ohm'],
   rows:sequence(201,i=>point(i/400))}
 }
 function strip(width,h,er){
  // Quasi-static, zero conductor thickness. Practical microstrip equations.
  const u=width/h;
  const effective=(er+1)/2+(er-1)/2*(1/Math.sqrt(1+12/u)+(u<1 ? .04*(1-u)**2 : 0));
  const z=u<1?60*Math.log(8/u+u/4):120*Math.PI/(u+1.393+.667*Math.log(u+1.444));
  return {effective,z:z/Math.sqrt(effective)}
 }
 function microstrip({width,h,er,freq}){
  const {effective,z}=strip(width,h,er);
  return {effective,z,quarter:299.792458/(4*freq*Math.sqrt(effective)),headers:['width_mm','Z0_ohm','effective_er'],
   rows:sequence(181,i=>{
    const w=.2+i*.02,result=strip(w,h,er);
    return [w,result.z,result.effective]
   })}
 }
 function patch({er,h,freq}){
  // Half-wave TM10 cavity with an edge correction at each open end.
  function dimensions(f){
   const w=299.792458/(2*f)*Math.sqrt(2/(er+1)),u=w/h;
   const ee=(er+1)/2+(er-1)/(2*Math.sqrt(1+12/u));
   const dl=.412*h*(ee+.3)*(u+.264)/((ee-.258)*(u+.8));
   return [f,w,299.792458/(2*f*Math.sqrt(ee))-2*dl,dl,ee]
  }
  const [,width,length,edge]=dimensions(freq);
  return {width,length,edge,headers:['f_GHz','width_mm','length_mm','edge_extension_mm','effective_er'],
   rows:sequence(161,i=>dimensions(1+i/40))}
 }
 function network({nodes,gap,loss,retries}){
  const p=loss/100;
  function budget(minutes){
   const sends=1440/minutes,success=1-p**(retries+1),tries=success/(1-p);
   // 20 µA idle and a per-attempt extra 30 mA for 80 ms.
   const capacity=.02*24+sends*tries*30*.08/3600;
   const useful=nodes*sends*success,airtime=nodes*sends*tries*.08/86400;
   return [minutes,useful,nodes*sends*(1-p),capacity,airtime*100]
  }
  const [,useful,,capacity,airtime]=budget(gap);
  return {useful,capacity,airtime,attempts:retries+1,headers:['period_min','delivered_per_day','without_retries','mAh_per_node_day','total_airtime_pct'],
   rows:sequence(60,i=>budget(i+1))}
 }
 function irrigation({capacity,initial,demand,trigger,dose}){
  let reserve=initial*capacity/100,baseline=reserve,total=0,shortage=0,spill=0;
  const rows=sequence(30,i=>{
   const rain=i%7===4?9:0,added=reserve<=capacity*trigger/100?dose:0;
   const before=reserve+rain+added;
   spill+=Math.max(0,before-capacity);
   const balance=Math.min(capacity,before)-demand;
   shortage+=Math.max(0,-balance);total+=added;
   reserve=Math.max(0,balance);
   baseline=Math.max(0,Math.min(capacity,baseline+rain)-demand);
   return [i+1,reserve,baseline,rain,added,shortage,spill]
  });
  return {total,shortage,spill,headers:['day','reserve_mm','rain_only_mm','rain_mm','irrigation_mm','cumulative_unmet_mm','cumulative_spill_mm'],rows}
 }
 function mppt({step,initial,drop,shape}){
  const clamp=x=>Math.max(.05,Math.min(.98,x));
  // A synthetic PV family. A step at sample 40 changes photocurrent and Voc.
  const start=()=>({v:initial/100,dir:1}),po=start(),inc=start();
  const best=(1/(shape+1))**(1/shape);
  let available=0,capturedPO=0,capturedInc=0;
  const rows=sequence(90,i=>{
   const sun=i<40?1:1-drop/100,voc=1+.12*Math.log(sun);
   const current=v=>sun*Math.max(0,1-(v/voc)**shape);
   const peak=best*voc*current(best*voc);
   function track(c,slope){
    const v=c.v,amps=current(v),watts=amps*v;
    if(i){
     const dv=v-c.lastV,di=amps-c.lastI;
     // Both trackers must step down when the irradiance drop puts the operating point above Voc.
     if(amps===0)c.dir=-1;
     else if(slope)c.dir=dv===0?Math.sign(di):Math.sign(amps+v*di/dv);
     else if(watts<c.lastP)c.dir*=-1
    }
    c.lastP=watts;c.lastV=v;c.lastI=amps;
    c.v=clamp(v+step/100*c.dir);
    if(c.v===v&&c.dir!==0){c.dir*=-1;c.v=clamp(v+step/100*c.dir)}
    return [watts,v]
   }
   const [a,va]=track(po,false),[b,vb]=track(inc,true);
   available+=peak;capturedPO+=a;capturedInc+=b;
   return [i,a,b,peak,va,vb,sun]
  });
  return {ratioPO:100*capturedPO/available,ratioInc:100*capturedInc/available,optimum:best,rows,
   headers:['sample','P_po_pu','P_inc_pu','P_ideal_pu','V_po_pu','V_inc_pu','irradiance_pu']}
 }
 function pwm({voltage,depth,ratio}){
  // Natural bipolar PWM, midpoint sampling. Integer carrier ratio gives one period.
  const n=2048;
  const waveform=sequence(n,i=>{
   const t=(i+.5)/n,reference=depth/100*Math.sin(2*Math.PI*t);
   const triangle=4*Math.abs(t*ratio-Math.floor(t*ratio)-.5)-1;
   return reference>triangle?voltage:-voltage
  });
  const rows=sequence(50,j=>{
   const k=j+1;
   let a=0,b=0;
   for(let i=0;i<n;i++){
    const theta=2*Math.PI*k*(i+.5)/n;
    a+=waveform[i]*Math.cos(theta);b+=waveform[i]*Math.sin(theta)
   }
   return [k,Math.SQRT2*Math.hypot(a,b)/n]
  });
  const first=rows[0][1],thd=100*Math.hypot(...rows.slice(1).map(r=>r[1]))/first;
  return {first,thd,dominant:rows.slice(1).sort((a,b)=>b[1]-a[1])[0][0],waveform,
   headers:['harmonic','rms_V'],rows}
 }

 function tile(n,radius,square,noise,seed){
  // Fixed-seed synthetic salt-and-pepper corruption. No local images are read.
  function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const truth=sequence(n*n,i=>{
   const x=Math.abs(i%n-(n-1)/2),y=Math.abs(Math.floor(i/n)-(n-1)/2);
   return +(square?Math.max(x,y)<radius:Math.hypot(x,y)<radius)
  });
  const raw=truth.map(m=>random()<noise/100?(random()<.5?0:255):Math.round(46+140*m+44*random()));
  const filtered=raw.map((_,i)=>{
   const x=i%n,y=Math.floor(i/n),values=[];
   for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){
    const yy=Math.max(0,Math.min(n-1,y+v)),xx=Math.max(0,Math.min(n-1,x+u));
    values.push(raw[yy*n+xx])
   }
   return values.sort((a,b)=>a-b)[4]
  });
  return {truth,raw,filtered}
 }
 function segmentation({radius,noise,cut,median}){
  const n=40,{truth,raw,filtered}=tile(n,radius,false,noise,17);
  const values=median?filtered:raw;
  function score(image){
   let hits=0,extra=0,missed=0;
   image.forEach((v,i)=>{if(v>=cut){if(truth[i])hits++;else extra++}else if(truth[i])missed++});
   return 200*hits/(2*hits+extra+missed)
  }
  const mask=values.map(v=>+(v>=cut));
  const rows=truth.map((v,i)=>[i%n,Math.floor(i/n),raw[i],filtered[i],v,mask[i]]);
  return {raw,values,mask,n,dice:score(values),before:score(raw),positive:mask.reduce((a,b)=>a+b),
   headers:['x','y','raw','median','target','predicted'],rows}
 }
 function classification({noise,cut,median}){
  // Nearest clean prototype on a single feature, with a known fixed crop.
  const n=20,radius=7;
  function feature(sample){
   return (median?sample.filtered:sample.raw).filter(v=>v>=cut).length/(n*n)
  }
  const circle=feature(tile(n,radius,false,0,1)),square=feature(tile(n,radius,true,0,1));
  let falsePositive=0,falseNegative=0;
  const rows=sequence(40,i=>{
   const label=i%2,measurement=feature(tile(n,radius,label,noise,41+i));
   const guess=+(Math.abs(measurement-square)<Math.abs(measurement-circle));
   if(guess>label)falsePositive++;if(guess<label)falseNegative++;
   return [i+1,measurement,(circle+square)/2,label,guess]
  });
  return {circle,square,falsePositive,falseNegative,accuracy:100*(1-(falsePositive+falseNegative)/40),
   headers:['sample','occupied_fraction','boundary','actual_square','predicted_square'],rows}
 }
 // Input tuple: key, English, Turkish, unit, minimum, maximum, increment, initial value.
 const er=['er','Substrate εᵣ','Alttaş εᵣ','',2,6,.1,4.4];
 const height=['h','Substrate height','Alttaş kalınlığı','mm',.3,1.6,.1,.8];
 const freq=['freq','Frequency','Frekans','GHz',1,5,.05,2.45];
 const order=['alpha','Order α','Mertebe α','',.05,1,.01,.7];
 const noise=['noise','Impulse noise','Darbe gürültüsü','%',0,70,1,25];
 const median=['median','3 × 3 median','3 × 3 ortanca','',0,1,1,1];
 const cut=['cut','Threshold','Eşik','',20,235,1,130];
 const models={
  mosfet:{
   run:mosfet,title:['MOSFET load line','MOSFET yük doğrusu'],
   task:['Where do the transistor and load currents agree?','Transistör ve yük akımları hangi noktada eşit olur?'],
   controls:[['gate','Gate VGS','Kapı VGS','V',0,5,.05,2.6],['threshold','Threshold VT','Eşik VT','V',.4,2,.05,1],['beta','Factor β','β katsayısı','mA/V²',.2,4,.1,1],['drain','Drain resistor','Savak direnci','kΩ',.5,10,.1,2]],
   axes:['VDS (V)','ID (mA)'],series:[[1,'NMOS','NMOS'],[2,'Load','Yük']],marker:d=>[d.v,d.id],
   metrics:d=>[[d.v,'V','Bias VDS','Çalışma VDS'],[d.id,'mA','Current','Akım'],[t(['Off','Triode','Saturation'][d.region],['Kesim','Doğrusal','Doyum'][d.region]),'','Region','Bölge']],
   formula:'Vₒᵥ = max(VGS − VT, 0)     ID = β (Vₒᵥ VDS − VDS²/2)    →    β Vₒᵥ²/2     |     Iᵣ = (5 − VDS)/Rᴅ',
   note:['The dot is the DC operating point. Increase the drain resistance and watch VDS fall. The ideal long-channel model cuts off below threshold and saturates at VDS ≥ Vₒᵥ. Supply 5 V, grounded source, zero channel-length modulation.','Nokta doğru akım çalışma noktasını gösterir. Savak direncini artırıp VDS değerinin düşüşünü izleyin. İdeal uzun kanallı model eşik altında kesime, VDS ≥ Vₒᵥ iken doyuma girer. Besleme 5 V, kaynak topraklıdır. Kanal boyu modülasyonu ihmal edilir.']
  },
  ota:{
   run:ota,title:['OTA–RC stage','OTA–RC katı'],
   task:['Can you change the gain without moving the pole?','Kutup yerini değiştirmeden kazancı ayarlayabilir misiniz?'],
   controls:[['gm','Transconductance','Geçiş iletkenliği','mS',.1,4,.1,1],['rf','Load R','Yük R','kΩ',1,50,1,10],['cap','Capacitance','Sığa','nF',.1,20,.1,1]],
   axes:['f (Hz)', ['Gain (dB)','Kazanç (dB)']],series:[[1,'Vout / Vin','Vçıkış / Vgiriş']],log:true,marker:d=>[d.fc,20*Math.log10(d.gain/Math.SQRT2)],
   metrics:d=>[[d.gain,'V/V','DC gain','DA kazancı'],[d.fc/1000,'kHz','Pole','Kutup'],[d.gbw/1000,'kHz','Gain × bandwidth','Kazanç × bant genişliği']],
   formula:'H(s) = gₘR/(1 + sRC)     |     fₚ = 1/(2πRC)',
   note:['The ideal OTA drives a parallel RC load. The dot marks the half-power frequency. Changing gₘ scales gain, while changing R also moves the pole. Internal device poles and output resistance are omitted.','İdeal OTA paralel RC yükünü sürer. Nokta yarı güç frekansını gösterir. gₘ kazancı değiştirir. R değişirse kutup da yer değiştirir. Elemanın iç kutupları ve çıkış direnci modele katılmamıştır.']
  },
  feedback:{
   run:feedback,title:['CFOA and MCFOA','CFOA ve MCFOA'],paper:'vlf',
   task:['How does a load at W affect the input current at Y?','W ucundaki yük Y giriş akımını nasıl etkiler?'],
   controls:[['ix','Input IX','Giriş IX','µA',-200,200,5,60],['vz','Terminal VZ','Uç gerilimi VZ','V',-2,2,.05,1],['load','Load at W','W ucundaki yük','kΩ',2,40,1,10],['tracking','Tracking a','İzleme katsayısı a','%',90,100,.1,99]],
   axes:['VZ (V)','IY (µA)'],series:[[1,'MCFOA','MCFOA'],[2,'CFOA','CFOA']],marker:(d,v)=>[v.vz,d.iy],
   metrics:d=>[[d.iy,'µA','IY · MCFOA','IY · MCFOA'],[d.iz,'µA','IZ · both','IZ · her ikisi'],[d.vw,'V','VW · both','VW · her ikisi']],
   formula:'IZ = a IX     |     VW = a VZ     |     IW = −VW / R     |     IY = −a IW (MCFOA), 0 (CFOA)',
   note:['Currents enter the device. An ideal voltage source fixes VZ, independent of IX. Both current and voltage tracking factors are a. The conventional CFOA draws no Y current. This port test excludes frequency response and saturation. See Eq. 1 of the VLF study.','Akımların yönü elemana doğrudur. İdeal gerilim kaynağı VZ değerini IX akımından bağımsız tutar. Akım ve gerilim izleme katsayıları a alınmıştır. Klasik CFOA için Y akımı sıfırdır. Bu uç deneyinde frekans yanıtı ve doyum ele alınmaz. VLF çalışmasındaki 1 numaralı bağıntıyı inceleyin.']
  },
  companding:{
   run:companding,title:['Log and sinh filters','Log ve sinh süzgeçleri'],paper:'sinh',
   task:['Can two compressed states produce the same output?','İki farklı sıkıştırılmış durum aynı çıkışı verebilir mi?'],
   controls:[['amplitude','Input amplitude','Giriş genliği','%',10,99,1,90],['cut','Pole frequency','Kutup frekansı','Hz',10,5000,10,400],['frequency','Input tone','Giriş frekansı','Hz',10,2000,10,200]],
   axes:[['Time (ms)','Zaman (ms)'],['Normalised','Normalize değer']],series:[[4,'Output','Çıkış'],[2,'log','log'],[3,'asinh','asinh']],
   metrics:d=>[[d.logMin,'','Min ln(1+y)','En küçük ln(1+y)'],[d.sinhMin,'','Min asinh(y)','En küçük asinh(y)'],[d.maxDiff,'','Max |Δy|','En büyük |Δy|']],
   formula:'yₖ₊₁ = p yₖ + (1−p) xₖ     |     p = exp(−2πfₚΔt)     |     u = ln(1+y), v = asinh(y)',
   note:['Both ideal encodings expand the state before each one-pole update, with 100 samples per period and a held input. The unit bias keeps the log argument positive. The output difference reflects rounding. This exercise models equivalence at the level of state variables.','Her adımda iki kodlama da durumu geri açar ve tek kutuplu modeli günceller. Dönem başına 100 örnek alınır ve giriş örnekler arasında sabit tutulur. Birim öteleme logaritmanın içini pozitif tutar. Çıkış farkı yuvarlamadan kaynaklanır. Deney eşdeğerliği inceler, transistör davranışını içermez.']
  },
  cpe:{
   run:cpe,title:['Constant phase element','Sabit faz elemanı'],
   task:['Match a capacitor at one frequency, then compare slopes.','Bir frekansta sığaçla eşleştirip eğimleri karşılaştırın.'],
   controls:[order,['q','CPE coefficient Q','Sabit faz katsayısı Q','µS·sᵅ',1,100,1,10],['reference','Matching frequency','Eşleme frekansı','Hz',100,10000,100,1000]],
   axes:['f (Hz)','|Z| (kΩ)'],series:[[1,'CPE','CPE'],[2,'Capacitor','Sığaç']],log:true,logY:true,marker:(d,v)=>[v.reference,d.value],
   metrics:d=>[[d.value,'kΩ','At match','Eşlemede'],[d.phase,'°','Phase','Faz'],[d.slope,'dB/dec','Slope','Eğim']],
   formula:'Z = 1 / [Q (j2πf)ᵅ]     |     φ = −90° α     |     C = Q (2πf₀)ᵅ⁻¹',
   note:['Both axes are logarithmic. The reference capacitor is chosen for the same magnitude at f₀. Set α to 1 to overlay the traces. This ideal element has constant phase over the whole plotted band.','İki eksen de logaritmiktir. Karşılaştırma sığacı f₀ frekansında aynı genliği verecek şekilde seçilir. α değerini 1 yaparak eğrileri çakıştırın. Bu ideal elemanın fazı çizilen bant boyunca sabittir.']
  },
  stability:{
   run:stability,title:['Matignon stability test','Matignon kararlılık sınaması'],
   task:['Which fractional orders keep this pair of modes stable?','Hangi kesir mertebeleri bu kip çiftini kararlı tutar?'],
   controls:[[...order.slice(0,5),1.95,.01,.8],['real','Real part σ','Gerçel kısım σ','',-3,3,.05,.5],['imag','Imaginary part ω','Sanal kısım ω','',.05,3,.05,1]],
   axes:[['Order α','Mertebe α'],['Angle (°)','Açı (°)']],series:[[1,'|arg λ|','|arg λ|'],[2,'90° α','90° α']],marker:(d,v)=>[v.alpha,d.angle],
   metrics:d=>[[d.limit,'°','Sector edge','Bölge sınırı'],[d.margin,'°','Angular margin','Açısal pay'],[d.margin>1e-10?t('Stable','Kararlı'):d.margin< -1e-10?t('Unstable','Kararsız'):t('Boundary','Sınır'),'','Asymptotic test','Asimptotik sınama']],
   formula:'Dᵅx = Ax     |     λ = σ ± jω     |     |arg λ| > 90° α',
   note:['Assume a time-invariant, unforced Caputo system of one common order, with only the indicated pair. The fixed angle must be above the line for asymptotic stability. Equality is on the boundary and fails the strict test.','Tek ortak mertebeli, zamandan bağımsız ve girişsiz Caputo sisteminde yalnızca seçilen özdeğer çifti vardır. Asimptotik kararlılık için sabit açı eğik doğrunun üzerinde kalmalıdır. Eşitlik sınırdadır ve koşulu sağlamaz.']
  },
  smith:{
   run:smith,title:['Smith chart','Smith diyagramı'],
   task:['Move towards the generator. What happens to the reflection magnitude?','Üretece doğru ilerlerken yansımanın genliği nasıl değişir?'],
   controls:[['resistance','Load R','Yük direnci','Ω',5,250,1,30],['reactance','Load X','Yük reaktansı','Ω',-200,200,1,60],['z0','Line Z₀','Hat Z₀','Ω',25,100,1,50],['distance','Line length','Hat uzunluğu','λ/100',0,50,1,10]],
   metrics:d=>[[d.here[3],'Ω','Re Zin','Re Zgiriş'],[d.here[4],'Ω','Im Zin','Im Zgiriş'],[d.vswr,'','VSWR','VSWR']],
   formula:'ΓL = (ZL − Z₀)/(ZL + Z₀)     |     Γin = ΓL exp(−j4πℓ/λ)     |     Zᵢₙ = Z₀ (1+Γin)/(1−Γin)',
   note:['The impedance grid is normalised to Z₀. The input moves clockwise around the centre on a lossless line. Set the length to a quarter wavelength to see impedance inversion, or set R = Z₀ and X = 0 to match the load.','Empedans ağı Z₀ değerine göre normalize edilir. Kayıpsız hatta giriş noktası merkez çevresinde saat yönünde döner. Empedans terslenmesi için çeyrek dalga boyu, tam uyum için R = Z₀ ve X = 0 seçin.']
  },
  microstrip:{
   run:microstrip,deps:[strip],title:['Microstrip line','Mikroşerit hat'],
   task:['Tune the strip width to approach 50 Ω.','Şerit genişliğini değiştirerek 50 Ω değerine yaklaşın.'],
   controls:[['width','Strip width','Şerit genişliği','mm',.2,3.8,.01,1.5],height,er,freq],
   axes:[['Width (mm)','Genişlik (mm)'],'Z₀ (Ω)'],series:[[1,'Microstrip','Mikroşerit']],marker:(d,v)=>[v.width,d.z],
   metrics:d=>[[d.z,'Ω','Line impedance','Hat empedansı'],[d.effective,'','Effective εᵣ','Etkin εᵣ'],[d.quarter,'mm','λg / 4','λg / 4']],
   formula:'u = W/h     |     Z₀ ≈ Zair(u)/√εeff     |     λg = c/(f√εeff)',
   note:['For this quasi-static estimate, increasing width lowers impedance. Frequency only changes electrical length. The example code shows both branches of the approximation. Conductor thickness, losses and dispersion are omitted.','Bu yarı statik yaklaşımda genişlik artınca empedans düşer. Frekans yalnızca elektriksel uzunluğu etkiler. Örnek kodda yaklaşımın iki dalı da yer alır. İletken kalınlığı, kayıplar ve dağılım ihmal edilir.']
  },
  patch:{
   run:patch,title:['Rectangular patch','Dikdörtgen yama'],
   task:['How much space would a resonant patch need?','Rezonanstaki bir yama ne kadar yer kaplar?'],
   controls:[freq,er,height],
   axes:['f (GHz)',['Size (mm)','Boyut (mm)']],series:[[1,'Width W','Genişlik W'],[2,'Length L','Uzunluk L']],marker:(d,v)=>[v.freq,d.length],
   metrics:d=>[[d.width,'mm','Width W','Genişlik W'],[d.length,'mm','Length L','Uzunluk L'],[d.edge,'mm','Edge ΔL','Kenar ΔL']],
   formula:'W ≈ c √[2/(εᵣ+1)] / (2f)     |     L ≈ c/(2f√εeff) − 2ΔL',
   note:['First TM₁₀ estimate on a thin substrate. Fringing fields shorten the physical length at each end. Feed geometry, ground plane size and impedance matching require separate analysis. Verify in a full-wave model.','İnce alttaş üzerindeki TM₁₀ kipi için ilk kestirimdir. Saçak alanları her iki uçta fiziksel boyu kısaltır. Besleme, toprak düzlemi ve empedans uyumu ayrı incelenmelidir. Tam dalga modeliyle doğrulayın.']
  },
  network:{
   run:network,title:['Sensor network','Sensör ağı'],
   task:['How much charge does a second transmission cost?','İkinci iletim ne kadar ek elektrik yükü tüketir?'],
   controls:[['nodes','Nodes','Düğüm sayısı','',2,60,1,12],['gap','Period','Örnekleme aralığı','min',1,60,1,10],['loss','Loss per attempt','Deneme başına kayıp','%',0,60,1,20],['retries','Extra attempts','Ek deneme sayısı','',0,4,1,1]],
   axes:[['Period (min)','Aralık (dk)'],['Delivered / day','Ulaşan paket / gün']],series:[[1,'Selected','Seçim'],[2,'Single try','Tek deneme']],marker:(d,v)=>[v.gap,d.useful],
   metrics:d=>[[d.useful,'','Packets / day','Paket / gün'],[d.capacity,'mAh','Per node / day','Düğüm başına günlük'],[d.airtime,'%','Total airtime','Toplam yayın süresi']],
   formula:'N = 1 + r     |     P = 1 − pᴺ     |     E[n] = P/(1−p)',
   note:['Independent losses with probability p. Stop at first success. Assume a 20 µA baseline and 30 mA extra for 80 ms per attempt. Totals are expected values. Airtime sums all nodes, without collision modelling or acknowledgements.','Kayıplar bağımsızdır ve olasılıkları p alınır. İlk başarıda iletim durur. Taban akımı 20 µA, her deneme için ek akım 80 ms boyunca 30 mA alınır. Toplamlar beklenen değerlerdir. Yayın süreleri tüm düğümlerde toplanır. Çarpışma ve onay paketleri hesaba katılmaz.']
  },
  irrigation:{
   run:irrigation,title:['Irrigation balance','Sulama dengesi'],
   task:['Reduce the shortfall without increasing overflow.','Taşmayı artırmadan karşılanamayan su gereksinimini azaltın.'],
   controls:[['capacity','Storage','Depolama kapasitesi','mm',20,120,5,60],['initial','Initial level','İlk doluluk','%',10,100,5,65],['demand','Daily demand','Günlük gereksinim','mm',1,10,.5,5],['trigger','Start below or at','Başlatma eşiği','%',0,90,5,30],['dose','Water per event','Her sulamada verilen su','mm',0,40,1,15]],
   axes:[['Day','Gün'],['Stored (mm)','Depolanan (mm)']],series:[[1,'Irrigated','Sulamalı'],[2,'Rain only','Yalnız yağış']],
   metrics:d=>[[d.total,'mm','Applied','Uygulanan'],[d.shortage,'mm','Unmet','Karşılanmayan'],[d.spill,'mm','Overflow','Taşma']],
   formula:'Sₖ₊₁ = max(0, min(C, Sₖ + Rₖ + Iₖ) − D)',
   note:['Check the threshold before adding water. Rainfall is 9 mm on day 5 and every seven days thereafter. Demand follows storage overflow. The simulated 30-day totals illustrate a single bucket, without site or crop calibration.','Su eklenmeden önce eşik denetlenir. Beşinci gün ve ardından yedi günde bir 9 mm yağış varsayılır. Taşma sonrası su gereksinimi düşülür. 30 günlük benzetim tek haznelidir. Araziye veya ürüne göre ayarlanmamıştır.']
  },
  mppt:{
   run:mppt,title:['MPPT comparison','MPPT karşılaştırması'],
   task:['Which tracker recovers first after the irradiance step?','Işınımdaki basamak değişiminden sonra hangi yöntem daha erken toparlanıyor?'],
   controls:[['step','Voltage step','Gerilim adımı','%',1,8,.5,4],['initial','Initial voltage','İlk gerilim','%',10,90,1,30],['drop','Irradiance drop','Işınım azalması','%',0,75,5,55],['shape','Exponent n','Üs n','',3,15,1,8]],
   axes:[['Sample','Örnek'],['Power (p.u.)','Güç (p.u.)']],series:[[1,'P&O','P&O'],[2,'INC','INC'],[3,'Ideal','İdeal']],
   metrics:d=>[[d.ratioPO,'%','P&O','P&O'],[d.ratioInc,'%','INC','INC'],[d.optimum*100,'%','VMPP / Voc','VMPP / Voc']],
   formula:'I = G max(0, 1−(V/Voc)ⁿ)     |     Voc = 1 + 0.12 ln G     |     η = ΣP / ΣPmax',
   note:['Perturb and observe (P&O) and incremental conductance (INC) change a normalised voltage reference. G starts at 1 and falls at sample 40. Percentages compare 90 equal intervals against the analytic peak. This illustrative PV curve excludes converter losses.','Değiştir ve gözle (P&O) ve artımlı iletkenlik (INC) yöntemleri normalize gerilim referansını değiştirir. G, 1 ile başlar ve 40. örnekte azalır. Yüzdeler 90 eşit aralıkta analitik tepeye göre yakalanan enerjiyi verir. Örnek eğri dönüştürücü kayıplarını içermez.']
  },
  pwm:{
   run:pwm,title:['Bipolar PWM','İki kutuplu PWM'],
   task:['Move the largest harmonic by changing the carrier ratio.','Taşıyıcı oranını değiştirerek baskın harmoniğin yerini kaydırın.'],
   controls:[['voltage','DC bus','DA bara','V',10,300,5,100],['depth','Modulation','Modülasyon','%',20,100,1,80],['ratio','Carrier / reference','Taşıyıcı / referans','',5,45,2,15]],
   axes:[['Harmonic','Harmonik'],['RMS (V)','Etkin değer (V)']],series:[[1,'PWM','PWM']],bars:true,
   metrics:d=>[[d.first,'V','Fundamental RMS','Temel etkin değer'],[d.thd,'%','THD₂…₅₀','THD₂…₅₀'],[d.dominant,'','Largest harmonic','Baskın harmonik']],
   formula:'v = ±Vdc     |     THD₂…₅₀ = √(V₂² + … + V₅₀²) / V₁',
   note:['Compare a sine reference with a triangular carrier across one period of 2,048 samples. The upper trace shows the unfiltered output. Bars show harmonic RMS from the discrete Fourier transform. The limited sum excludes DC and orders above 50.','Bir dönem boyunca 2.048 örnekte sinüs referansı üçgen taşıyıcı ile karşılaştırılır. Üst eğri süzülmemiş çıkışı, çubuklar ayrık Fourier dönüşümüyle bulunan etkin değerleri gösterir. Sınırlı toplama doğru akım ve 50 üzerindeki harmonikler katılmaz.']
  },
  segmentation:{
   run:segmentation,deps:[tile],title:['Image segmentation','Görüntü bölütleme'],
   task:['Can the median filter recover the boundary?','Ortanca süzgeci sınırı geri kazanabilir mi?'],
   controls:[['radius','Radius','Yarıçap','px',4,18,1,12],noise,cut,median],
   metrics:d=>[[d.before,'%','Raw Dice','Ham Dice'],[d.dice,'%','Selected Dice','Seçili Dice'],[d.positive,'px','Mask area','Maske alanı']],
   formula:'M = [I ≥ T]     |     Dice = 2 |M ∩ A| / (|M| + |A|)',
   note:['The synthetic 40 × 40 target is a disk. Compare noisy input, selected image and mask. A fixed seed repeats the impulse noise. The Dice score measures overlap with the exact disk mask A. The CSV contains all pixel values and labels.','40 × 40 boyutundaki yapay hedef bir disktir. Gürültülü girdiyi, seçilen görüntüyü ve maskeyi karşılaştırın. Sabit tohum ile darbe gürültüsü aynı biçimde yinelenir. Dice değeri gerçek disk maskesi A ile örtüşmeyi ölçer. CSV her pikselin değerlerini ve etiketlerini içerir.']
  },
  classification:{
   run:classification,deps:[tile],title:['Shape classifier','Şekil sınıflandırıcı'],
   task:['Which shape is more often confused at high noise?','Yüksek gürültüde hangi şekil daha sık karıştırılıyor?'],
   controls:[[...noise.slice(0,7),50],cut,median],
   axes:[['Test image','Sınama görüntüsü'],['Filled fraction','Doluluk oranı']],series:[[1,'Feature','Öznitelik'],[2,'Boundary','Sınır']],dots:true,
   metrics:d=>[[d.accuracy,'%','Accuracy','Doğruluk'],[d.falsePositive,'','Disk → square','Disk → kare'],[d.falseNegative,'','Square → disk','Kare → disk']],
   formula:'z = |M| / 400     |     b = (z○ + z□) / 2     |     |z − z□| < |z − z○| → □',
   note:['A nearest-prototype classifier uses the occupied fraction above the threshold. Two clean 20 × 20 examples set the boundary. Test 20 disks at odd indices and 20 squares at even indices with fixed-seed corruption. Ties go to disk. If both prototypes have the same feature, the classifier cannot distinguish the shapes. Results apply only to this synthetic set.','En yakın örneğe göre sınıflandırmada eşik ve üzerindeki doluluk oranı kullanılır. Sınırı 20 × 20 boyutundaki iki temiz örnek belirler. Sabit tohumlu gürültü ile tek sıralarda 20 disk, çift sıralarda 20 kare sınanır. Eşitlikte disk seçilir. İki örneğin özniteliği aynıysa sınıflandırıcı şekilleri ayırt edemez. Sonuçlar bu yapay kümeye özgüdür.']
  }
 };
 const byArea={
  analog:['mosfet','ota','feedback','companding'],fractional:['cpe','stability'],rf:['smith','microstrip','patch'],
  agriculture:['network','irrigation'],power:['mppt','pwm'],signals:['segmentation','classification']
 };
 const fmt=v=>typeof v!=='number'?v:Math.abs(v)>0&&(Math.abs(v)<.001||Math.abs(v)>=1e5)?v.toExponential(2).replace('.',t('.',',')):num(+v.toPrecision(4),6);
 const ink='#102c46',blue='#005ea5',rust='#ad4105',green='#02715e',grid='#dae6ef';
 const label=(x,y,v,anchor='middle',size=17,color=ink)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}">${esc(v)}</text>`;
 const segment=(x,y,a,b,color=grid)=>`<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${color}"/>`;
 const curve=(path,color,width=3,dash='')=>`<path d="${path}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" stroke-linejoin="round" fill="none"/>`;
 const point=(x,y,color=ink,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
 const svg=(body,height,desc)=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(desc)}" viewBox="0 0 650 ${height}" font-family="Arial,sans-serif"><title>${esc(desc)}</title><rect width="650" height="${height}" fill="white"/>${body}</svg>`;
 function smithChart(data){
  const x=a=>319+192*a,y=b=>232-192*b;
  const location=row=>[x(row[1]),y(row[2])],pair=([a,b])=>a.toFixed(2)+' '+b.toFixed(2);
  let g=segment(x(-1),y(0),x(1),y(0),'#8ca9bf');
  for(const r of [0,.2,.5,1,2,5]){
   g+=`<circle cx="${x(r/(1+r))}" cy="232" r="${192/(1+r)}" fill="none" stroke="${r?'#acc6da':ink}"/>`
    +label(x((r-1)/(r+1)),250,fmt(r),'middle',14)
  }
  for(const b of [.2,.5,1,2,5,-.2,-.5,-1,-2,-5]){
   const at=r=>[x(1-2*(r+1)/((r+1)**2+b*b)),y(2*b/((r+1)**2+b*b))];
   g+=curve('M'+sequence(161,i=>pair(at(Math.exp(i/24)-1))).join('L'),'#b7cede',1);
   const [p,q]=at(0);if(b!==.2&&b!==-.2)g+=label(p+(p>319?24:-24),q+(b>0?-5:15),'j'+fmt(b),'middle',15)
  }
  const path=data.rows.slice(0,Math.round(data.here[0]*400)+1);
  g+=curve('M'+data.rows.map(row=>pair(location(row))).join('L'),blue,1.8,'5 5');
  g+=curve('M'+path.map(row=>pair(location(row))).join('L'),blue);
  g+=point(...location(data.rows[0]),rust,9)+point(...location(data.here),blue,5.5);
  g+=point(182,458,rust)+label(196,464,t('Load','Yük'),'start')+point(339,458,blue)+label(353,464,t('Input','Giriş'),'start');
  return svg(g,485,t('Smith chart, load and input reflection coefficients','Smith diyagramı, yük ve giriş yansıma katsayıları'))
 }
 function imageChart({n,raw,values,mask}){
  const blocks=[raw,values,mask.map(v=>v*255)];
  return svg(blocks.map((pixels,index)=>{
   const offset=index*214+11;
   const caption=[t('Input','Girdi'),t('Selected','Seçim'),t('Mask','Maske')][index];
   // Group equal intensities into a single path to keep downloads compact.
   const groups=new Map();
   pixels.forEach((v,i)=>groups.set(v,(groups.get(v)||'')+'M'+(i%n)+' '+Math.floor(i/n)+'h1v1h-1Z'));
   const paths=Array.from(groups,([v,d])=>`<path fill="rgb(${v},${v},${v})" d="${d}"/>`).join('');
   return `<g shape-rendering="crispEdges" transform="translate(${offset},12) scale(5)">${paths}</g>`+label(offset+100,239,caption)
  }).join(''),260,t('Noisy image, selected image and binary mask','Gürültülü görüntü, seçilen görüntü ve ikili maske'))
 }
 function plot(def,d,v){
  if(def.run===smith)return smithChart(d);
  if(def.run===segmentation)return imageChart(d);
  const tr=value=>Array.isArray(value)?t(...value):value;
  const {rows}=d,[a,b]=def.axes.map(tr),top=def.bars?148:66,bottom=top+240;
  const tx=x=>def.log?Math.log10(x):x,ty=y=>def.logY?Math.log10(y):y;
  const xmin=tx(rows[0][0]),xmax=tx(rows.at(-1)[0]);
  const values=rows.flatMap(row=>def.series.map(([i])=>ty(row[i])));
  if(def.bars)values.push(0);
  const span=Math.max(...values)-Math.min(...values)||1;
  const ymin=Math.min(...values)-(def.bars||(!def.logY&&Math.min(...values)===0)?0:.04*span);
  const ymax=Math.max(...values)+.04*span;
  const left=def.bars?110:105,right=606;
  const x=p=>left+(right-left)*(tx(p)-xmin)/(xmax-xmin),y=p=>bottom-(bottom-top)*(ty(p)-ymin)/(ymax-ymin);
  let g=label(28,30,b,'start',18);
  const tick=p=>Math.abs(p)<1e-11?'0':Math.abs(p)>=1e4||Math.abs(p)<.01?p.toExponential(1).replace('.0e','e').replace('.',t('.',',')):num(+p.toPrecision(3),4);
  for(let i=0;i<=4;i++){
   const y0=bottom-(bottom-top)*i/4;
   const yt=ymin+(ymax-ymin)*i/4;
   g+=segment(96,y0,620,y0)+label(85,y0+5,tick(def.logY?10**yt:yt),'end',16)
  }
  const divisions=def.log&&xmax===6?6:4;
  for(let i=0;i<=divisions;i++){
   const val=xmin+(xmax-xmin)*i/divisions;
   const discrete=['day','sample','harmonic','period_min'].includes(d.headers[0]);
   const xt=def.log?10**val:discrete?Math.round(val):val;
   g+=segment(x(xt),top,x(xt),bottom)+label(x(xt),bottom+25,tick(xt),'middle',16)
  }
  if(def.bars){
   g+=label(28,60,t('PWM · one cycle','PWM · bir dönem'),'start',16);
   const w=d.waveform;
   let path='M105 '+(w[0]>0?74:116);
   for(let i=1;i<w.length;i++)if(w[i]!==w[i-1])path+='H'+(105+501*i/w.length).toFixed(3)+'V'+(w[i]>0?74:116);
   g+=curve(path+'H606',blue,1.6)+label(90,80,'+V','end',15)+label(90,122,'−V','end',15)
  }
  def.series.forEach(([i,en,tr],j)=>{
   const color=[blue,rust,green][j],dash=['','8 4','3 4'][j];
   const off=def.series.length===3?240+j*133:278+j*172;
   g+=curve('M'+off+' 24h24',color,3,dash)+label(off+30,30,t(en,tr),'start',16);
   if(def.dots&&!j){
    g+=rows.map(r=>point(x(r[0]),y(r[i]),color,4.5)).join('')
   }else if(def.bars){
    g+=rows.map(r=>`<rect x="${x(r[0])-3}" y="${y(r[i])}" width="6" height="${Math.max(0,bottom-y(r[i]))}" fill="${color}"/>`).join('')
   }else g+=curve('M'+rows.map(r=>x(r[0]).toFixed(2)+' '+y(r[i]).toFixed(2)).join('L'),color,3,dash)
  });
  if(def.marker){
   const [h,k]=def.marker(d,v);
   g+=point(x(h),y(k))
  }
  g+=label(355,bottom+53,a);
  return svg(g,bottom+70,t(...def.title)+' · '+b+' / '+a)
 }
 function settings(def,params){
  return Object.fromEntries(def.controls.map(([key,,,unit,min,max,step,fallback])=>{
   const raw=params.get(key)?.trim(),n=Number(raw);
   const valid=raw&&Number.isFinite(n)&&n>=min&&n<=max&&Math.abs((n-min)/step-Math.round((n-min)/step))<1e-7;
   return [key,valid?+n.toFixed(6):fallback]
  }))
 }
 function example(def,v){
  return ['// Harran University · Microelectronics Research Group','// Educational model · '+def.title[0],
   '// node example.mjs > results.csv',...[sequence,...(def.deps||[]),def.run].map(f=>f.toString()),
   'const inputs = '+JSON.stringify(v,null,2)+';',
   'const {headers, rows} = '+def.run.name+'(inputs);',
   'console.log(headers.join(","));','for(const row of rows) console.log(row.join(","));',''].join('\n')
 }
 const selected=()=>field(part)||fields[wrapIndex(groupWeek(),fields.length)];
 const pick=f=>byArea[f.id].includes(query.get('model'))?query.get('model'):byArea[f.id][0];
 const setting=(key,value,unit)=>key==='median'?(value?t('On','Açık'):t('Off','Kapalı')):fmt(value)+(unit?' '+unit:'');
 const metricCards=(def,d)=>stats(def.metrics(d).map(([a,u,en,tr])=>[fmt(a)+(u?' '+u:''),t(en,tr)]))+
  (def===models.classification&&d.circle===d.square?`<p>${t('Identical prototypes at this threshold. All samples are assigned to disk.','Bu eşikte iki örneğin öznitelikleri aynı. Bütün örnekler disk olarak sınıflandırılıyor.')}</p>`:'');
 function render(){
  const f=selected(),id=f.id,key=pick(f),def=models[key],v=settings(def,query),data=def.run(v);
  const controls=def.controls.map(([name,en,tr,unit,min,max,step])=>`<div class="stParameter">
   <label for="st-${name}">${t(en,tr)}</label><span aria-hidden="true" id="st-out-${name}">${setting(name,v[name],unit)}</span>
   <input id="st-${name}" type="range" name="${name}" value="${v[name]}" min="${min}" max="${max}" step="${step}" aria-valuetext="${setting(name,v[name],unit)}">
  </div>`).join('');
  return `<div class="wrap inner stLab">
   <div class="stFields">${fields.map(item=>nav('studio/'+item.id,ico(item.icon,20)+t(...shortAreas[item.id]),'stField',item===f)).join('')}</div>
   <div class="stModels">${byArea[id].map(k=>nav('studio/'+id+'?model='+k,t(...models[k].title),'stModel',k===key)).join('')}</div>
   <div class="stPanel"><section class="stInputs">
    <div class="kicker">${t('Teaching model','Eğitim modeli')}</div>
    <h2>${t(...def.title)}</h2>
    <p>${t(...def.task)}</p>
    <form id="st-form">${controls}<button type="reset" class="textlink">${t('Reset settings','Ayarları sıfırla')}</button></form>
   </section>
   <section class="stOutput" aria-label="${t('Simulation results','Benzetim sonuçları')}">
    <div class="stats" id="st-metrics" aria-live="polite" aria-atomic="true">${metricCards(def,data)}</div>
    <div id="st-plot" role="group" aria-label="${t('Chart','Grafik')}">${plot(def,data,v)}</div>
    <div class="tools">
     <button type="button" id="st-zoom" aria-pressed="false">${ico('zoom',16)}${t('Enlarge','Büyüt')}</button>
     <button type="button" id="st-csv">${ico('export',16)}CSV</button>
     <button type="button" id="st-svg">${ico('export',16)}SVG</button>
     <button type="button" id="st-code">${ico('export',16)}${t('Example code · JS','Örnek kod · JS')}</button>
     <button type="button" data-share>${ico('link',16)}${t('Copy link','Bağlantıyı kopyala')}</button>
    </div>
   </section></div>
   <section class="stGuide"><h2>${t('How to read the result','Sonucu yorumlama')}</h2>
    <p class="stFormula">${esc(def.formula)}</p>
    <p>${t(...def.note)}</p>
    <p class="fine">${t('All results use a teaching model with synthetic inputs. Run the downloaded example with Node.js to regenerate the CSV.','Sonuçlar yapay girdilerle çalışan bir eğitim modeline aittir. CSV dosyasını yeniden oluşturmak için indirdiğiniz örneği Node.js ile çalıştırın.')}</p>
    <div class="tools">${def.paper?recordLink(study(def.paper),t('Related publication','İlgili yayın'),'textlink'):''}${browse('workbench/'+id,titleFor('workbench'))}${browse('toolbox/'+id,titleFor('toolbox'))}${researchLink(f)}</div>
   </section></div>`
 }
 function bind(){
  const f=selected(),key=pick(f),def=models[key],form=$('#st-form'),plotBox=$('#st-plot'),zoom=$('#st-zoom');
  let v=settings(def,query),d=def.run(v);
  function update(){
   query=new URLSearchParams({model:key,...v});
   history.replaceState(null,'','#studio/'+f.id+'?'+query);
   d=def.run(v);
   $('#st-metrics').innerHTML=metricCards(def,d);
   plotBox.innerHTML=plot(def,d,v);
   for(const [name,,,unit] of def.controls){
    const label=setting(name,v[name],unit);
    const el=form.elements.namedItem(name);
    el.value=v[name];el.setAttribute('aria-valuetext',label);
    $('#st-out-'+name).textContent=label
   }
  }
  form.oninput=e=>{v[e.target.name]=e.target.valueAsNumber;update()};
  form.onreset=e=>{e.preventDefault();v=settings(def,new URLSearchParams());update()};
  zoom.onclick=()=>{
   const large=plotBox.classList.toggle('stLarge');
   zoom.setAttribute('aria-pressed',String(large));
   if(large)plotBox.tabIndex=0;else plotBox.removeAttribute('tabindex')
  };
  const name='Harran-'+key;
  $('#st-csv').onclick=()=>downloadFile([d.headers,...d.rows].map(row=>row.join(',')).join('\n')+'\n',name+'.csv','text/csv');
  $('#st-svg').onclick=()=>downloadFile(plot(def,d,v),name+'.svg','image/svg+xml');
  $('#st-code').onclick=()=>downloadFile(example(def,v),name+'.mjs','text/javascript')
 }
 return {render,bind,byArea,models,settings,plot,example}
})();
function studioPage(){return learningStudio.render()}
function bindStudio(){learningStudio.bind()}
