'use strict';
function stationControls(s){
 const settings=activeInput(s);
 const choose=(type,options,val)=>`<div class="switches">${options.map(([id,label])=>`<button data-${type}="${id}" aria-pressed="${val===id}">${label}</button>`).join('')}</div>`;
 return `${s.id==='antenna'?choose('shape',[['bend',t('Bend','Bükülme')],['twist',t('Twist','Burulma')]],shape):''}
 ${s.id==='sensor'?choose('curve',[['model',t('Model','Model')],['measured',t('Measured','Ölçüm')]],sensorMode):''}
 ${s.id==='sensor'&&sensorMode==='measured'?`<p>${t('Supercapacitor voltage in the dark, read from the labelled points of Fig. 5.','Karanlıkta ölçülen süper kapasitör gerilimi, 5. şekildeki işaretli noktalardan aktarıldı.')}</p>${outlet('https://dergipark.org.tr/tr/download/article-file/2797510#page=8',t('Original plot','Özgün grafik'))}`:s.inputs.map(([key,en,tr,min,max,step,,unit])=>`<div class="slider"><label for="ctl-${key}">${t(en,tr)}</label><span id="out-${key}">${readout(settings[key],unit)}</span><input id="ctl-${key}" data-var="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${settings[key]}" aria-valuetext="${readout(settings[key],unit)}"></div>`).join('')}
 ${s.id==='audio'?`<button id="listen" class="btn primary">${ico('wave',17)}${t('Play test noise','Deneme sesini çal')}</button><small role="status" id="audio-status"></small>`:''}
 ${s.id==='pv'?`<button class="textlink" data-peak>${ico('wave',17)}${t('Move to the best point','En yüksek güce ayarla')}</button>`:''}
 <button class="reset" id="lab-reset">${t('Reset controls','Ayarları sıfırla')}</button>`
}

function laboratory(){
 if(!part)return labDirectory();
 const s=liveStation(),p=study(s.paper),m=member(s.person);
 return `<div class="wrap labspace">
 <div class="station-row"><label for="station">${t('Experiment','Uygulama')}</label>
 <select id="station">${stations.map(st=>`<option value="${st.id}"${s===st?' selected':''}>${capLine(st)} · ${bareName(member(st.person))}</option>`).join('')}</select>${moreLab(m)}${browse('lab',t('All experiments','Tüm uygulamalar'))}</div>
 <section class="labgrid"><div class="instruments">
 <div class="kicker">${t('Experiment','Uygulama')} ${stations.indexOf(s)+1} / ${stations.length} · ${t(s.id==='cells'?'Image exercise':'Teaching model',s.id==='cells'?'Görsel alıştırma':'Öğretici model')}</div>
 <h2>${capLine(s)}</h2><p>${t(...s.prompt)}</p>
 <div id="lab-controls">${stationControls(s)}</div></div>
 <div class="plotbox"><div id="plot"></div><div id="lab-stats" class="stats" aria-live="polite" aria-atomic="true"></div>
 <div class="tools">${s.id==='cells'?`<button data-verdict="0">${t('Looks functional','Sağlam görünüyor')}</button><button data-verdict="1">${t('Looks defective','Kusurlu görünüyor')}</button><button data-next-cell>${t('Next cell','Sıradaki hücre')}${ico('arrow',16)}</button>`:`<button data-lab-export>${ico('export',16)}${t('Download values','Değerleri indir')} (.csv)</button>`}<button data-share>${ico('link',16)}${t('Copy experiment link','Deney bağlantısını kopyala')}</button></div></div>
 </section>
 <div class="labbase"><div><h3>${t('How to read the result','Sonuç nasıl yorumlanır?')}</h3><p>${t(...s.model)}</p>${s.id==='cells'?`<small>${imageCredits()}</small>`:sourceLab()}</div>
 <div><h3>${t('Related research','İlgili çalışma')}</h3><div class="credits">${personLink(m)} · ${p.date.slice(0,4)}</div><p>${ex(url(p),esc(p.title),'study')}</p></div></div>
 ${subhead(t('All experiments','Tüm uygulamalar'),'grid')}<div class="stations">${stations.map(st=>nav('lab/'+st.id,`${ico(st.icon,24)}<span>${capLine(st)}<small>${bareName(member(st.person))}</small></span>`,'station',st===s)).join('')}</div>
 </div>`
}

function plotCurves({lines,xDomain,yDomain,xLabel,yLabel,xTicks,yTicks,log=false,markers=[],short=false}){
 const w=620,h=short?224:343,top=21,l=Math.max(...yTicks.map(Math.abs))>=1000?90:72,b=h-57,r=w-(xDomain[1]>=100000?44:32);
 const fx=v=>log?Math.log10(v):v;
 const X=v=>l+(fx(v)-fx(xDomain[0]))/(fx(xDomain[1])-fx(xDomain[0]))*(r-l);
 const Y=v=>b-(v-yDomain[0])/(yDomain[1]-yDomain[0])*(b-top);
 const path=points=>points.map(([x,y],j)=>`${j?'L':'M'}${X(x).toFixed(2)} ${Y(y).toFixed(2)}`).join('');
 const axis=(s,x,y,align='middle')=>`<text x="${x}" y="${y}" fill="#425c76" text-anchor="${align}" font-size="15">${s}</text>`;
 const legend=`<div class="legend">${lines.map((line,i)=>`<span><i style="border-color:${labColors[i]};border-top-style:${i?'dashed':'solid'}"></i>${line.label}</span>`).join('')}</div>`;
 const g=`<defs><clipPath id="clip-lab"><rect x="${l-1}" y="${top-1}" width="${r-l+2}" height="${b-top+2}"/></clipPath></defs>
 ${xTicks.map(x=>`<path d="M${X(x)} ${top} V${b}" stroke="#dce8f2"/>${axis(num(x),X(x),b+23)}`).join('')}
 ${yTicks.map(y=>`<path d="M${l} ${Y(y)} H${r}" stroke="${y===0?'#99b2c6':'#dce8f2'}"/>${axis(num(y),l-10,Y(y)+5,'end')}`).join('')}
 <path d="M${l} ${top}V${b}H${r}" fill="none" stroke="#86a5c2"/>
 ${axis(xLabel,(r+l)/2,h-6)}<g transform="translate(15 ${(top+b)/2}) rotate(-90)">${axis(yLabel,0,0)}</g>
 <g clip-path="url(#clip-lab)">${lines.map((line,i)=>`<path d="${path(line.points)}" fill="none" stroke="${labColors[i]}" stroke-width="${i?2.5:3.4}" ${i?'stroke-dasharray="7 6"':''} stroke-linejoin="round"/>`).reverse().join('')}</g>
 ${markers.map(([x,y,c=0])=>`<circle cx="${X(x)}" cy="${Y(Math.max(yDomain[0],Math.min(yDomain[1],y)))}" r="6" stroke="white" stroke-width="2.4" fill="${labColors[c]}"/>`).join('')}`;
 return legend+diagram(g,lines.map(l=>l.label).join(', ')+` · ${xLabel} / ${yLabel}`,w,h)
}

function flowGraph(x,p){
 const box=(x,y,name,v,color='#055ca5')=>`<rect x="${x}" y="${y-37}" width="154" height="74" rx="9" fill="#fff" stroke="#bdd6eb"/><text x="${x+77}" y="${y-7}" text-anchor="middle" font-size="15" fill="#395571">${name}</text><text x="${x+77}" y="${y+20}" text-anchor="middle" font-size="20" font-weight="700" fill="${color}">${num(v,0)} W</text>`;
 const wire=(x,y,u,v,m,c='#0a7cca')=>`<path d="M${x} ${y} C${x+50} ${y} ${u-50} ${v} ${u} ${v}" stroke="${m?c:'#c1d3e2'}" stroke-width="${Math.max(1,Math.sqrt(m)*.38)}" fill="none" stroke-opacity=".8"/>`;
 return diagram(`<rect x="0" y="0" width="656" height="355" rx="12" fill="#f1f7fd"/>${wire(168,56,251,127,x.sun)}${wire(168,176,251,145,x.wind)}${wire(168,296,251,163,x.fuel)}
 ${wire(405,135,488,80,p.load,'#008170')}${wire(405,163,488,268,p.loss,'#bc601e')}
 <path d="M328 183V246" stroke="${p.battery===0?'#b6c3d0':'#087e72'}" stroke-width="6"/>
 ${Math.abs(p.battery)>.001?`<path fill="#087e72" d="${p.battery>0?'M314 211L328 193L342 211Z':'M314 219L328 237L342 219Z'}"/>`:''}
 ${box(14,56,t('Solar','Güneş'),x.sun)}${box(14,176,t('Wind','Rüzgâr'),x.wind)}${box(14,296,t('Fuel cell','Yakıt hücresi'),x.fuel)}
 ${box(251,145,t('Inverter input','Evirici girişi'),p.input)}
 ${box(251,283,p.battery>.001?t('Discharging','Deşarj'):p.battery<-.001?t('Charging','Şarj'):t('Battery idle','Batarya bekliyor'),Math.abs(p.battery),'#05756c')}
 ${box(488,80,t('Load served','Yüke aktarılan'),p.load,'#05756c')}${box(488,268,t('Inverter loss','Evirici kaybı'),p.loss,'#a84610')}`,t('Instantaneous power flow in watts','Watt cinsinden anlık güç akışı'),656,355)
}

function patchView(x){
 const a=x.view*Math.PI/180,C=Math.cos(a),S=Math.sin(a),twist=shape==='twist';
 function project(u,v,z=0){
  const [X,Y,Z]=model.surface(u,v,x.bend,twist);
  const d=X*S+Y*C;
  const scale=5.45;
  return [310+scale*(X*C-Y*S),134+scale*(.49*d-.87*(Z+z))+(!twist?x.bend*.19:0),.87*d+.49*(Z+z)]
 }
 const facets=[];
 let topY=Infinity,bottomY=-Infinity;
 // Construct the actual curved surface in local material coordinates. A feed joins a rectangular conducting patch.
 for(let i=-30;i<30;i+=2)for(let j=-21;j<21;j+=2){
  const pts=[[i,j],[i+2,j],[i+2,j+2],[i,j+2]].map(([u,v])=>project(u,v));
  for(const [,y] of pts){topY=Math.min(topY,y);bottomY=Math.max(bottomY,y)}
  const copper=(i>=-14&&i<18&&j>=-13&&j<13)||(i< -14&&j>=-1&&j<1);
  const light=Math.round(6*Math.sin((i+1)*x.bend*Math.PI/10800)+3*(j+21)/42);
  const fill=copper?`hsl(31 84% ${59+light}%)`:`hsl(201 71% ${31+light}%)`;
  const point=p=>p.slice(0,2).map(v=>v.toFixed(1)).join(',');
  const path=`M${pts.map(point).join('L')}Z`;
  const grid=(i%10===0?`M${point(pts[0])}L${point(pts[3])}`:'')+((j+21)%10===0?`M${point(pts[0])}L${point(pts[1])}`:'');
  facets.push([pts.reduce((n,p)=>n+p[2],0),`<path d="${path}" fill="${fill}" stroke="${fill}" stroke-width=".9"/>${grid?`<path d="${grid}" fill="none" stroke="#fff" opacity=".22"/>`:''}`])
 }
 const fit=Math.min(.95,222/(bottomY-topY)),centre=(topY+bottomY)/2;
 return diagram(`<rect width="620" height="264" rx="10" fill="#eff6fe"/><g transform="translate(310,132) scale(${fit}) translate(-310,${-centre})">${facets.sort((a,b)=>a[0]-b[0]).map(f=>f[1]).join('')}</g><text x="15" y="26" fill="#284d74" font-size="14">60 × 42 mm</text><text x="604" y="244" text-anchor="end" fill="#284d74" font-size="14">${twist?t('Twist','Burulma'):t('Bend','Bükülme')} · ${x.bend}°</text>`,t('3D model of an antenna patch and feed','Yama anten ve beslemesinin üç boyutlu modeli'),620,264)
}

function computeStation(s,x){
 const m=model;
 let visual='',values=[],rows=[];
 const v=(amount,u,n=2)=>num(amount,n)+' '+u;
 const gain=t('Gain','Kazanç')+' (dB)',freq=t('Frequency','Frekans');
 const spectrum=(series,labels,markers,yTicks,xTicks=[.1,1,10,100,1000])=>plotCurves({lines:labels.map((label,k)=>({label,points:series.map(r=>[r[0],r[k+1]])})),xDomain:[xTicks[0],xTicks.at(-1)],yDomain:[yTicks[0],yTicks.at(-1)],xLabel:freq+(s.id==='audio'?' (Hz)':' (kHz)'),yLabel:gain,xTicks,yTicks,markers,log:true});
 if(s.id==='power'){
  const p=m.power(x);
  visual=flowGraph(x,p);
  values=[[v(p.generation,'W',0),t('Generation','Üretim')],[v(p.unserved,'W',0),t('Unmet demand','Karşılanamayan talep')],[v(p.curtailed,'W',0),t('Curtailed','Kısılan güç')]];
  rows=[['solar_W','wind_W','fuel_W','demand_W','efficiency_pct','battery_out_W','load_W','inverter_loss_W','unmet_W','curtailed_W'],[x.sun,x.wind,x.fuel,x.demand,x.eta,p.battery,p.load,p.loss,p.unserved,p.curtailed]]
 }else if(s.id==='fractional'){
  const data=m.decades(.1,1000,f=>[f,m.fractional(f,x.scale,x.order).db,m.fractional(f,x.scale,1).db,m.fractional(f,x.scale,x.order).phase]);
  const y=m.fractional(x.probe,x.scale,x.order);
  visual=spectrum(data,['α = '+num(x.order),'α = 1'],[[x.probe,y.db]],[-100,-80,-60,-40,-20,0,10]);
  values=[[v(y.db,'dB'),t('Gain at probe','Seçili kazanç')],[v(y.phase,'°',1),t('Phase','Faz')],[v(-20*x.order,'dB/dec',1),t('Asymptotic slope','Asimptotik eğim')]];
  rows=[['frequency_kHz','gain_dB','order1_dB','phase_deg','alpha','f0_kHz','probe_kHz'],...data.map(r=>[...r,x.order,x.scale,x.probe])]
 }else if(s.id==='biomedical'){
  const data=m.decades(.1,1000,f=>[f,m.butterworth(f,x.cutoff)]);
  const sig=m.butterworth(x.signal,x.cutoff),inter=m.butterworth(x.noise,x.cutoff);
  visual=spectrum(data,[t('Low-pass','Alçak geçiren')+` · ${x.cutoff} kHz`],[[x.signal,sig,2],[x.noise,inter,1]],[-120,-100,-80,-60,-40,-20,0]);
  values=[[v(sig,'dB'),t('Signal gain','İşaret kazancı')],[v(inter,'dB'),t('Interference gain','Girişim kazancı')],[v(sig-inter,'dB'),t('Gain difference','Kazanç farkı')]];
  rows=[['frequency_kHz','gain_dB','cutoff_kHz','signal_kHz','interference_kHz'],...data.map(r=>[...r,x.cutoff,x.signal,x.noise])]
 }else if(s.id==='audio'){
  const low=m.shelf(false,250,x.bass),high=m.shelf(true,4000,x.treble);
  const response=f=>m.response(low,f)+m.response(high,f);
  const data=m.decades(20,20000,f=>[f,response(f),0]);
  visual=spectrum(data,[t('Adjusted','Ayarlanmış'),t('Flat','Düz')],[],[-15,-10,-5,0,5,10,15],[20,100,500,2000,10000,20000]);
  values=[100,1000,10000].map(f=>[v(response(f),'dB'),v(f,'Hz')]);
  rows=[['frequency_Hz','gain_dB','flat_dB','bass_dB','treble_dB'],...data.map(r=>[...r,x.bass,x.treble])]
 }else if(s.id==='cells'){
  const [id,flag,kind]=exampleImages[x.sample-1],name='cell'+String(id).padStart(4,'0')+'.png',chosen=labAnswers[id];
  const reply=chosen===undefined?t('Select a label below.','Aşağıdan bir etiket seçin.'):t('Your choice','Seçiminiz')+' · '+(chosen?t('Defective','Kusurlu'):t('Functional','Sağlam'))+' — '+(chosen===flag?t('Matches the label','Etiketle eşleşiyor'):t('Different from the label','Etiketten farklı'));
  visual=`<div class="inspection"><img src="${base}elpv/${name}" width="300" height="300" style="filter:contrast(${x.contrast}%)" alt="${t('Solar cell','Güneş hücresi')} ${x.sample}"><div><div class="kicker">ELPV · ${name}</div><p>${reply}</p></div></div>`;
  values=[[kind==='poly'?t('Poly','Çok kristalli'):t('Mono','Tek kristalli'),t('Cell type','Hücre tipi')],[chosen===undefined?'—':flag?t('Defective','Kusurlu'):t('Functional','Sağlam'),t('Reference label','Kaynak etiketi')],[Object.keys(labAnswers).length+' / 6',t('Reviewed','İncelenen')]]
 }else if(s.id==='antenna'){
  const f0=m.reflection(5.5,x.stretch).f0;
  const points=m.samples(260,4,7,f=>[f,m.reflection(f,x.stretch).db,m.reflection(f,0).db]);
  points.push([f0,m.reflection(f0,x.stretch).db,m.reflection(f0,0).db]);points.sort((a,b)=>a[0]-b[0]);
  visual=patchView(x)+plotCurves({lines:[{label:t('Assumed length','Varsayılan uzunluk'),points},{label:t('Reference','Referans'),points:points.map(([f,,d])=>[f,d])}],xDomain:[4,7],yDomain:[-40,0],yLabel:'S₁₁ (dB)',xLabel:freq+' (GHz)',xTicks:[4,4.5,5,5.5,6,6.5,7],yTicks:[-40,-30,-20,-10,0],short:true});
  values=[[v(f0,'GHz',3),t('Model resonance','Model rezonansı')],[v((f0-5.5)*1000,'MHz',1),t('Shift','Kayma')],['−40 dB',t('Display floor','Grafik alt sınırı')]];
  rows=[['frequency_GHz','S11_dB_floor_minus120','reference_dB','length_change_pct','geometry','angle_deg','view_deg'],...points.map(a=>[...a,x.stretch,shape,x.bend,x.view])]
 }else if(s.id==='sensor'){
  const obs=sensorMode==='measured',p=m.storeEnergy(x),points=obs?measured:p.points;
  const lowest=Math.min(...points.map(r=>r[1]));
  visual=plotCurves({lines:[{label:obs?t('Measured · Fig. 5','Ölçüm · Şekil 5'):t('Model voltage','Model gerilimi'),points},{label:t('Operating limit','Çalışma sınırı'),points:[[0,.5],[obs?40:48,.5]]}],xDomain:[0,obs?40:48],yDomain:[0,5.3],xTicks:obs?[0,6,12,18,24,30,36,40]:[0,6,12,18,24,30,36,42,48],yTicks:[0,1,2,3,4,5],yLabel:t('Voltage (V)','Gerilim (V)'),xLabel:t('Time (h)','Zaman (sa)'),markers:obs?points:[]});
  values=obs?[[t('38 h','38 sa'),t('Observed duration','Ölçülen süre')],['5 V',t('Initial voltage','Başlangıç')],[v(.5,'V'),t('Last reading','Son ölçüm')]]:[[v(p.hours,t('h','sa'),1),t('Dark runtime','Karanlıkta süre')],[v(lowest,'V'),t('Minimum voltage','En düşük gerilim')],[p.hours>=x.night?t('Yes','Evet'):t('No','Hayır'),t('First night covered','İlk geceye yeterli')]];
  rows=obs?[['time_h','voltage_V','source'],...points.map(a=>[...a,'M. H. Suzer (2023), Fig. 5, doi:10.46578/humder.1210812'])]:[['time_h','voltage_V','daylight','energy_available_J','cap_F','load_mW','daylight_power_mW','night_h'],...points.map(a=>[...a,x.cap,x.load,x.harvest,x.night])]
 }else if(s.id==='pv'){
  const {points,best,peaks}=m.pv(x.shade);
  let i=points.findIndex(p=>p[0]>=x.voltage);
  const a=points[Math.max(0,i-1)],b=points[Math.max(i,0)];
  const watts=i<=0?0:a[1]+(b[1]-a[1])*(x.voltage-a[0])/(b[0]-a[0]||1);
  visual=plotCurves({lines:[{label:t('Array','Dizi'),points},{label:t('Selected voltage','Seçilen gerilim'),points:[[x.voltage,0],[x.voltage,watts]]}],xDomain:[0,40],yDomain:[0,170],xTicks:[0,5,10,15,20,25,30,35,40],yTicks:[0,40,80,120,160],yLabel:t('Power (W)','Güç (W)'),xLabel:t('Voltage (V)','Gerilim (V)'),markers:[...peaks.map(([u,p])=>[u,p,2]),[x.voltage,watts,1]]});
  values=[[v(watts,'W',1),t('Operating point','Çalışma noktası')],[v(best[1],'W',1),t('Maximum power','En yüksek güç')],[v(best[0],'V',1),t('Optimal voltage','En iyi gerilim')]];
  rows=[['voltage_V','power_W','current_A','shade_pct','operating_voltage_V','operating_power_W'],...points.map(a=>[...a,x.shade,x.voltage,watts])]
 }
 return {visual,values,rows}
}

async function playNoise(){
 if(activeAudio){stopSound();return}
 try{
  const ctx=new AudioContext();activeAudio=ctx;
  await ctx.resume();if(ctx!==activeAudio)return;
  const rate=ctx.sampleRate,buf=ctx.createBuffer(1,2*rate,rate),a=buf.getChannelData(0);
  for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  const {bass,treble}=activeInput(liveStation());
  const section=(high,hz,g)=>{const c=model.shelf(high,hz,g,rate);return ctx.createIIRFilter(c.slice(0,3),[1,...c.slice(3)])};
  const node=ctx.createBufferSource();node.buffer=buf;
  const out=ctx.createGain(),now=ctx.currentTime;
  out.gain.setValueAtTime(0,now);out.gain.linearRampToValueAtTime(.035,now+.04);out.gain.setValueAtTime(.035,now+1.95);out.gain.linearRampToValueAtTime(0,now+2);
  node.connect(section(false,250,bass)).connect(section(true,4000,treble)).connect(out).connect(ctx.destination);
  node.onended=()=>{if(ctx===activeAudio)stopSound()};
  $('#listen').textContent=t('Stop','Durdur');node.start()
 }catch{stopSound();if($('#audio-status'))$('#audio-status').textContent=t('Audio unavailable. The graph still works.','Ses açılamadı. Grafik kullanılabilir.')}
}

function bindLab(){
 const s=liveStation(),box=$('#lab-controls');
 if(!box)return;
 const draw=()=>{
  labData=computeStation(s,activeInput(s));
  $('#plot').innerHTML=labData.visual;$('#lab-stats').innerHTML=stats(labData.values);
 };
 const change=(key,value)=>{
  cachedInput[s.id]={...activeInput(s),[key]:value};
  const input=$('#ctl-'+key),str=readout(value,s.inputs.find(i=>i[0]===key).at(-1));
  input.value=value;input.setAttribute('aria-valuetext',str);$('#out-'+key).textContent=str;draw()
 };
 $('#station').onchange=e=>{location.hash='lab/'+e.target.value};
 box.oninput=e=>{if(e.target.dataset.var){stopSound();change(e.target.dataset.var,+e.target.value)}};
 $('.labgrid').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if('labExport' in d)downloadCSV(labData.rows,s.id+(s.id==='sensor'?'-'+sensorMode:''));
  if('verdict' in d){labAnswers[exampleImages[activeInput(s).sample-1][0]]=+d.verdict;draw()}
  if('nextCell' in d)change('sample',activeInput(s).sample%6+1);
  if('peak' in d)change('voltage',round(model.pv(activeInput(s).shade).best[0],1));
  if(b.id==='listen')playNoise();
  if(d.curve||d.shape||b.id==='lab-reset'){
   stopSound();
   if(d.shape)shape=d.shape;
   if(d.curve)sensorMode=d.curve;
   if(b.id==='lab-reset'){
    delete cachedInput[s.id];if(s.id==='cells')labAnswers={};if(s.id==='sensor')sensorMode='model';if(s.id==='antenna')shape='bend'
   }
   box.innerHTML=stationControls(s);draw();
   box.querySelector(b.id?'#lab-reset':d.curve?'[data-curve][aria-pressed=true]':'[data-shape][aria-pressed=true]')?.focus({preventScroll:true})
  }
 };
 draw()
}

function labDirectory(){
 return `<div class="wrap inner">${upLink()}<div class="tools">${topicLinks(['workbench','planner'])}</div>${intro(t('Eight researchers, sixteen activities. Start with a guided example or compare models, inspect images and export numerical results.','Sekiz araştırmacıdan on altı uygulama. Temel bir örnekle başlayın veya modelleri karşılaştırıp görüntüleri işleyin ve sayısal sonuçları indirin.'))}
 <div class="focuses dirlist">${stations.map((s,i)=>`<article><div class="kicker">${ico(s.icon,20)} ${personLink(member(s.person))}</div><h2>${capLine(s)}</h2>
 <div class="pairs">${nav('lab/'+s.id,`<small>${t('Basic','Temel')}</small><span>${capLine(s)}</span>${ico('arrow',17)}`)}${nav('bench/'+s.id,`<small>${t('Advanced','İleri')}</small><span>${capLine(benches[i])}</span>${ico('arrow',17)}`)}</div></article>`).join('')}</div></div>`
}

function benchPage(){
 const s=advancedFor(part),p=study(s.paper),m=member(s.person);
 return `<div class="wrap labspace"><div class="station-row"><label for="choose-plus">${t('Experiment','Uygulama')}</label>
 <select id="choose-plus">${benches.map(b=>`<option value="${b.parent}"${s===b?' selected':''}>${capLine(b)} · ${bareName(member(b.person))}</option>`).join('')}</select>${browse('lab',t('All experiments','Tüm uygulamalar'))}</div>
 <section class="labgrid"><div class="instruments"><div class="kicker">${personLink(m)}</div><h2>${capLine(s)}</h2><p>${t(...s.prompt)}</p>
 <div id="lab-controls">${stationControls(s)}</div>
 ${s.parent==='cells'?`<button type="button" id="otsu" class="textlink">${t('Use Otsu threshold','Otsu eşiğini uygula')}</button>`:''}
 </div><div class="plotbox"><div id="plot"></div><div class="stats" id="lab-stats" aria-live="polite"></div>
 <div class="tools"><button data-plus-csv disabled>${ico('export',17)}CSV</button><button data-share>${ico('link',16)}${t('Copy experiment link','Deney bağlantısını kopyala')}</button>
 ${browse('lab/'+s.parent,t('Basic experiment','Temel uygulama'))}</div></div></section>
 <div class="labbase"><div><h3>${t('Model assumptions','Model varsayımları')}</h3><p>${t(...s.model)}</p><div class="tools">${sourceLab()} <a class="textlink" href="${base}advanced.js" download="advanced.js">${ico('export',16)}advanced.js</a></div>
 ${s.parent==='cells'?`<small>${imageCredits()}</small>`:''}</div><div><h3>${t('Related research','İlgili çalışma')}</h3><p>${ex(url(p),esc(p.title),'study')}</p>
 ${browse('students/'+projectIdeas.find(x=>x[0]===s.parent)[1],t('Student projects','Öğrenci projeleri'))}
 ${s.parent==='sensor'?browse('lab/sensor?curve=measured',t('See the measurements','Ölçümleri incele')):''}</div></div></div>`
}

function drawRadiation(s,x){
 const c=$('#radiation'),g=c.getContext('2d'),a=x.view*Math.PI/180;
 g.setTransform(2,0,0,2,0,0);g.fillStyle='#071c35';g.fillRect(0,0,600,322);
 const project=(X,Y,Z)=>{
  const u=X*Math.cos(a)-Y*Math.sin(a),v=X*Math.sin(a)+Y*Math.cos(a);
  return [300+145*u,163+145*(.46*v-.888*Z),.888*v+.46*Z]
 };
 const vertex=(i,j)=>{
  const theta=i*Math.PI/72,phi=j*Math.PI/36,u=Math.cos(theta);
  const r=s.field(u);
  return [...project(r*u,r*Math.sin(theta)*Math.cos(phi),r*Math.sin(theta)*Math.sin(phi)),r]
 };
 g.lineWidth=1;g.font='15px system-ui';g.fillStyle='#b4d8f4';g.strokeStyle='#597694';
 for(const [i,k] of ['x','y','z'].entries()){
  const end=d=>project(...[0,1,2].map(j=>j===i?1.1*d:0));
  const p=end(-1),q=end(1);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();g.fillText(k,q[0]+6,q[1]+4)
 }
 const parts=[];
 let left=Array.from({length:73},(_,j)=>vertex(0,j));
 for(let i=1;i<=72;i++){
  const right=Array.from({length:73},(_,j)=>vertex(i,j));
  for(let j=0;j<72;j++){
   const quad=[left[j],right[j],right[j+1],left[j+1]];
   parts.push([quad.reduce((sum,p)=>sum+p[2],0),quad,j%6===0||i%6===0])
  }
  left=right
 }
 for(const [z,quad,grid] of parts.sort((l,r)=>l[0]-r[0])){
  const mag=(quad[0][3]+quad[1][3])*.5;
  g.beginPath();for(const p of quad)g.lineTo(p[0],p[1]);g.closePath();
  g.fillStyle=`hsl(${213-183*mag**2} 86% ${45+2.8*z+6*mag}%)`;
  g.fill();g.lineWidth=grid?.42:.85;g.strokeStyle=grid?'rgba(3,27,59,.55)':g.fillStyle;g.stroke()
 }
 g.fillStyle='#d7eeff';g.fillText(t('Normalised field','Bağıl alan'),14,23);g.fillText('0',14,305);
 for(let i=0;i<=99;i++){g.fillStyle=`hsl(${213-183*(i/100)**2} 86% 54%)`;g.fillRect(28+i,294,1.2,10)}
 g.fillStyle='#d7eeff';g.fillText('1',133,305);
 const plane=$('#fieldcut'),p=plane.getContext('2d'),w=plane.width,h=plane.height,img=p.createImageData(w,h);
 for(let y=0;y<h;y++)for(let j=0;j<w;j++){
  const v=Math.tanh(6*s.wave(20*(j/w-.5),10*(1-y/h),x.phase/360)),d=(y*w+j)*4;
  img.data[d]=8+243*Math.max(0,v);img.data[d+1]=28+148*Math.abs(v);img.data[d+2]=50+205*Math.max(0,-v);img.data[d+3]=255
 }
 p.putImageData(img,0,0);
 for(let i=0;i<x.elements;i++){p.fillStyle='#fff';p.fillRect((.5+(i-(x.elements-1)/2)*x.spacing/20)*w-2,h-7,4,7)}
}

function compareBench(s,x){
 let visual='',values=[],rows=[],render;
 const A=advancedLab;
 let chartId=0;
 const chart=(data,names,xt,yt,xLabel,yLabel,log=false,short=false,markers=[])=>{
  const chart=plotCurves({lines:names.map((label,i)=>({label,points:data.map(row=>[row[0],row[i+1]])})),xDomain:[xt[0],xt.at(-1)],yDomain:[yt[0],yt.at(-1)],xTicks:xt,yTicks:yt,xLabel,yLabel,short,markers,log});
  return chart.replaceAll('clip-lab','plot-frame-'+(++chartId))
 };
 const f=t('Frequency','Frekans'),g=t('Gain (dB)','Kazanç (dB)'),u=t('Voltage (V)','Gerilim (V)'),v=t('Time','Zaman'),w=t('Power (W)','Güç (W)');
 const ticks=(a,b)=>Array.from({length:5},(_,i)=>round(a+(b-a)*i/4,2));
 const val=(x,unit='',n=2)=>num(x,n)+' '+unit;
 switch(s.parent){
 case 'power':{
  const d=A.amplifier(x),vmax=Math.ceil(10**(x.gain/20));
  visual=chart(d.sweep,['RC'],[1,10,100,1000,10000,100000,1e6],[-100,-80,-60,-40,-20,0,20],f+' (Hz)',g,true,true,[[x.freq,d.at]])+
   chart(d.step,[t('Step response','Basamak yanıtı')],ticks(0,6*d.tau*1e6),ticks(0,vmax),v+' (µs)',u,false,true);
  values=[[val(d.fc,'Hz'),t('Cut-off','Kesim')],[val(d.tau*1e6,'µs'),t('Time constant','Zaman sabiti')],[val(d.at,'dB'),t('At test frequency','Sınama kazancı')]];
  rows=[['frequency_Hz','gain_dB','phase_deg','step_time_us','step_V'],...d.sweep.map((r,i)=>[...r,...(d.step[i]||['',''])])];break
 }
 case 'fractional':{
  const d=A.bode(x),lab=['α₁ = '+num(x.a),'α₂ = '+num(x.b)],xt=[.1,1,10,100,1000];
  visual=chart(d,lab,xt,[-100,-75,-50,-25,0,10],f+' (kHz)',g,true,true)+chart(d.map(([f,,,a,b])=>[f,a,b]),lab,xt,[-150,-120,-90,-60,-30,0],f+' (kHz)',t('Phase (°)','Faz (°)'),true,true);
  values=[[val(-45*x.a,'°'),'φ₁(f₀)'],[val(-45*x.b,'°'),'φ₂(f₀)'],[val(45*Math.abs(x.a-x.b),'°'),'|Δφ(f₀)|']];
  rows=[['frequency_kHz','gain_1_dB','gain_2_dB','phase_1_deg','phase_2_deg'],...d];break
 }
 case 'biomedical':{
  const d=A.signal(x);
  visual=chart(d.rows,[t('Noisy','Gürültülü'),t('Filtered','Süzülmüş'),t('Clean','Temiz')],ticks(0,2),[-1,-.5,0,.5,1,1.5,2],v+' (s)',t('Relative amplitude','Bağıl genlik'));
  values=[[val(d.before,'',3),t('Raw error','Giriş hatası')],[val(d.after,'',3),t('Filtered error','Çıkış hatası')],[val(d.before-d.after,'',3),t('Error reduction','Hata azalması')]];
  rows=[['time_s','raw','filtered','clean'],...d.rows];break
 }
 case 'audio':{
  const d=A.evolve(x);
  visual=chart(d.track,[t('Best error','En düşük hata')],[...new Set(ticks(0,x.generations).map(Math.round))],ticks(0,Math.max(1,Math.ceil(d.track[0][1]))),t('Generation','Nesil'),t('Relative error (%)','Bağıl hata (%)'));
  values=[[val(d.r,'kΩ'),'R'],[val(d.c,'nF'),'C'],[val(d.fc,'Hz',1),t('Error','Hata')+' · '+val(d.error,'%')]];
  rows=[['generation','best_error_pct','R_kohm','C_nF','cutoff_Hz','middle_error_pct'],...d.track];break
 }
 case 'cells':{
  const [id]=exampleImages[x.sample-1],file='cell'+String(id).padStart(4,'0')+'.png';
  visual=`<div class="benchimg"><figure><img id="original-cell" src="${base}elpv/${file}" width="300" height="300" alt="ELPV ${file}"><figcaption>ELPV · ${file}</figcaption></figure>
   <figure><canvas id="cell-mask" width="300" height="300" role="img" aria-label="${t('Dark pixel mask','Koyu piksel maskesi')}"></canvas><figcaption>${t('Pixels at or below','Eşik ve altı')} ${x.threshold}</figcaption></figure></div><div id="histogram"></div>`;
  values=[[t('Loading','Yükleniyor'),'ELPV']];
  render=()=>{
   const image=$('#original-cell'),canvas=$('#cell-mask');
   const process=()=>{
    if(!image.isConnected)return;
    const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,300,300);
    const data=ctx.getImageData(0,0,300,300),bytes=data.data;
    const pixels=Uint8Array.from({length:90000},(_,i)=>bytes[i*4]);
    const result=A.segment(pixels,x.threshold);
    result.mask.forEach((flag,i)=>{if(flag){bytes[4*i]=255;bytes[4*i+1]=133;bytes[4*i+2]=33}});
    ctx.putImageData(data,0,0);
    const hist=Array.from(result.hist,(n,i)=>[i,n]);
    $('#histogram').innerHTML=chart(hist,[t('Histogram','Histogram')],[0,64,128,192,255],ticks(0,Math.max(...result.hist)),t('Intensity','Parlaklık'),t('Pixels','Piksel'),false,true,[[x.threshold,result.hist[x.threshold],1]]);
    Object.assign(payload,{rows:[['image','intensity','pixels','in_mask','otsu'],...hist.map(([i,n])=>[file,i,n,+(i<=x.threshold),result.otsu])],otsu:result.otsu});
    $('#lab-stats').innerHTML=stats([[num(result.dark),t('Selected pixels','Seçili piksel')],[val(result.share,'%'),t('Area fraction','Alan oranı')],[result.otsu,t('Otsu threshold','Otsu eşiği')]]);
    $('#otsu').disabled=false;$('[data-plus-csv]').disabled=false
   };
   const failure=()=>{if(image.isConnected)$('#lab-stats').textContent=t('Image unavailable. Choose another cell.','Görüntü açılamadı. Başka bir hücre seçin.')};
   if(image.complete){if(image.naturalWidth)process();else failure()}else{image.onload=process;image.onerror=failure}
  };break
 }
 case 'antenna':{
  const ant=A.array(x),spacing=(x.elements-1)*x.spacing;
  visual=`<div class="radfield"><canvas role="img" aria-label="${t('3D array pattern','Üç boyutlu dizi ışıması')}" id="radiation" width="1200" height="644"></canvas>
   <canvas id="fieldcut" role="img" aria-label="${t('Field section','Alan kesiti')}" width="360" height="180"></canvas></div>
   <p class="fine">${t('Top · 3D magnitude. Below · x–z field over 20λ × 10λ. Blue is negative, amber positive. White ticks locate the sources.','Üstte üç boyutlu alan genliği, altta 20λ × 10λ boyutundaki x–z kesiti. Mavi negatif, turuncu pozitif alanı, beyaz işaretler kaynakları gösterir.')}</p>`;
  values=[[val(spacing,'λ'),t('Aperture','Açıklık')],[val(x.steer,'°'),t('Steering angle','Yönlendirme açısı')],[val(-360*x.spacing*Math.sin(x.steer*Math.PI/180),'°',1),t('Phase increment','Faz farkı')]];
  rows=[['angle_deg_from_z','field_norm','power_norm','field_dB_floor_minus180'],...ant.pattern];render=()=>drawRadiation(ant,x);break
 }
 case 'sensor':{
  const e=A.lifetime(x);
  visual=chart(e.rows,[t('Supply voltage','Besleme gerilimi')],[0,24,48,72,96,120,144,168],[0,1,2,3,4,5],v+t(' (h)',' (sa)'),u);
  values=[[val(e.draw,'mW',3),t('Mean demand','Ortalama tüketim')],[e.first===null?t('None','Yok'):val(e.first,t('h','sa'),1),t('First shortfall','İlk güç açığı')],[val(e.lost/60,t('h','sa'),1),t('Time underpowered','Yetersiz besleme süresi')]];
  rows=[['time_h','voltage_V','input_mW','load_mW','unserved_J'],...e.rows];break
 }
 case 'pv':{
  const d=A.track(x),names=[t('Perturb and observe','Değiştir ve gözle'),t('Full sweep','Tam tarama'),t('Two-stage sweep','İki aşamalı tarama')];
  visual=chart(d.points,[t('Array response','Dizi yanıtı')],[0,5,10,15,20,25,30,35,40],[0,40,80,120,160],u,w,false,true,d.runs.map((r,i)=>[...r.peak,i+1]))+
  `<div class="benchresults">${d.runs.map(({data,peak,loss},i)=>`<div><span style="border-color:${labColors[i+1]}">${names[i]}</span><b>${val(peak[0],'V')} · ${val(peak[1],'W')}</b><small>${data.length} ${t('samples','örnek')} · ${t('loss','kayıp')} ${val(loss,'%')}</small></div>`).join('')}</div>`;
  values=[[val(d.best[1],'W'),t('Reference peak','Referans tepe')],[val(d.best[0],'V'),t('Peak voltage','Tepe gerilimi')],[val(d.runs[0].loss,'%'),t('Local search loss','Yerel arama kaybı')]];
  rows=[['method','sample','voltage_V','power_W','best_W','loss_pct'],...d.runs.flatMap(({data,peak,loss},k)=>data.map(([v,p],i)=>[['PO','scan','two_stage'][k],i+1,v,p,peak[1],loss]))];break
 }}
 const payload={visual,values,rows,render};return payload
}

function mountBench(){
 const s=advancedFor(part),box=$('#lab-controls'),csv=$('[data-plus-csv]');
 let data;
 const draw=()=>{
  data=compareBench(s,activeInput(s));
  $('#plot').innerHTML=data.visual;$('#lab-stats').innerHTML=stats(data.values);csv.disabled=!data.rows.length;
  if($('#otsu'))$('#otsu').disabled=true;
  data.render?.()
 };
 $('#choose-plus').onchange=e=>{location.hash='bench/'+e.target.value};
 box.oninput=({target})=>{
  if(!target.dataset.var)return;
  const key=target.dataset.var,value=+target.value;
  cachedInput[s.id]={...activeInput(s),[key]:value};
  const txt=readout(value,s.inputs.find(row=>row[0]===key).at(-1));
  $('#out-'+key).textContent=txt;target.setAttribute('aria-valuetext',txt);draw()
 };
 box.onclick=e=>{
  if(e.target.closest('#lab-reset')){delete cachedInput[s.id];box.innerHTML=stationControls(s);draw();$('#lab-reset').focus({preventScroll:true})}
 };
 if($('#otsu'))$('#otsu').onclick=()=>{const r=$('#ctl-threshold');r.value=data.otsu;r.dispatchEvent(new Event('input',{bubbles:true}))};
 csv.onclick=()=>{
  const x=activeInput(s),rows=data.rows.map((row,i)=>[...row,...(i?Object.values(x):Object.keys(x).map(k=>'input_'+k))]);
  if(s.parent==='cells')rows.forEach((row,i)=>row.push(...(i?['ZAE Bayern & Sergiu Deitsch 2018','CC BY-NC-SA 4.0','https://github.com/zae-bayern/elpv-dataset']:['source','license','link'])));
  downloadCSV(rows,s.id)
 };
 draw()
}
