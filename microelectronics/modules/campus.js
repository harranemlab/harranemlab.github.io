'use strict';
// Orthographic projection of a teaching board. Coordinates are in model units.
const campusLab=(()=>{
 const paths={
  analog:['Analogue front end','Analog giriş katı','Set the bias, then compare gain and bandwidth as the input changes.','Kutuplamayı seçin, giriş değiştikçe kazanç ve bant genişliğini karşılaştırın.','mosfet'],
  fractional:['Impedance network','Empedans ağı','Compare the magnitude and phase of a constant phase element at two frequencies.','Sabit faz elemanının genlik ve fazını iki frekansta karşılaştırın.','cpe'],
  rf:['Transmission line','İletim hattı','Match a complex load, then test how a mismatch changes the reflected wave.','Karmaşık yükü uyumlayın ve uyumsuzluğun yansıyan dalgayı nasıl değiştirdiğini inceleyin.','smith'],
  agriculture:['Sensor interface','Sensör arayüzü','Change the reporting interval and estimate the daily charge demand.','Veri iletim aralığını değiştirerek günlük yük gereksinimini hesaplayın.','network'],
  power:['Power converter','Güç dönüştürücü','Change the duty ratio and inspect the harmonic spectrum.','Görev oranını değiştirin ve harmonik spektrumunu inceleyin.','pwm'],
  signals:['Image processor','Görüntü işlemcisi','Change the segmentation threshold and compare missed regions with false detections.','Bölütleme eşiğini değiştirin. Gözden kaçan bölgeleri yanlış saptamalarla karşılaştırın.','segmentation']
 };
 const modes=[['Assembly','Montaj'],['PCB layers','Kart katmanları'],['Electric field','Elektrik alanı']];
 const layers=[['Ground plane','Toprak düzlemi'],['Dielectric','Dielektrik'],['Copper traces','Bakır yollar'],['Package and die','Kılıf ve yonga']];
 const pick=()=>field(part)||fields[wrapIndex(groupWeek(),fields.length)];
 const wave=(x,phase,rho)=>Math.cos(phase-2*Math.PI*x)+rho*Math.cos(phase+2*Math.PI*x);
 function render(){
  const f=pick(),a=paths[f.id],m=param('mode')==='field'?2:param('mode')==='layers'?1:0;
  return `<div class="wrap inner campusShell">
   <div class="campusTabs">${fields.map((item,i)=>nav('campus/'+item.id,'<small>0'+(i+1)+'</small>'+t(...shortAreas[item.id]),'campusTab',item===f)).join('')}</div>
   <div class="campusGrid"><div class="campusScene">
    <div class="campusModes">${modes.map(([en,tr],i)=>`<button type="button" data-scene="${i}" aria-pressed="${i===m}">${t(en,tr)}</button>`).join('')}</div>
    <canvas id="campusModel" width="800" height="530" role="img" aria-describedby="sceneInfo" aria-label="${t('Teaching model of a layered circuit board','Çok katmanlı devre kartının eğitim modeli')}"></canvas>
    <div class="campusControl">
     <label for="orbit">${t('Rotation','Dönüş açısı')} <output id="orbitText">32°</output><input type="range" id="orbit" min="-180" max="180" value="32"></label>
     <label id="layerLabel" for="spread">${t('Layer spacing','Katman aralığı')} <output id="spreadText"></output><input type="range" id="spread" min="0" max="100" value="${m===1?85:0}"></label>
     <label id="fieldLabel" for="rho" hidden>${t('Reflection','Yansıma')} Γ <output id="rhoText"></output><input type="range" id="rho" min="-1" max="1" step=".05" value=".65"></label>
     <button type="button" id="scenePlay">${t('Play','Oynat')}</button>
    </div>
   </div>
   <aside class="campusDetail"><div class="kicker">${t('Teaching model','Eğitim modeli')} · ${t(...shortAreas[f.id])}</div>
    <h2>${t(a[0],a[1])}</h2><p>${t(a[2],a[3])}</p>
    ${nav('studio/'+f.id+'?model='+a[4],t('Open experiment','Deneyi aç')+ico('arrow',16),'btn primary')}
    <h3>${t('From the group catalogue','Grup kataloğundan')}</h3>
    ${recordLink(study(f.study))}
    <div class="tools">${browse('reproduction/'+f.study,t('Check the evidence','Bulguları incele'))}${browse('academy/'+f.id,titleFor('academy'))}${browse('pathways/'+f.id,t('Build a question','Soru oluştur'))}</div>
   </aside></div>
   <section class="campusNotes"><h2>${t('Reading the model','Modeli yorumlama')}</h2>
    <p id="sceneInfo">${t('Rotate the schematic board and separate the layers. The highlighted block marks the selected topic. This is a teaching layout, independent of the cited devices.','Şematik baskı devre kartını (printed circuit board, PCB) döndürün ve katmanlarını ayırın. Vurgulanan blok seçtiğiniz konuyu gösterir. Kart, eğitim için tasarlanmış bir örnektir.')}</p>
    <ol id="stackKey">${layers.map(l=>'<li>'+t(...l)+'</li>').join('')}</ol>
    <div id="waveKey" hidden><strong>E/E₀ = cos(ωt − βx) + Γ cos(ωt + βx)</strong>
    <p>${t('The line spans two wavelengths. Blue and amber show opposite signs of the instantaneous electric field in a lossless line with real reflection coefficient. Height shows the signed value. The vertical arrows sample the field.','Hat iki dalga boyu uzunluğundadır. Kayıpsız hattın yansıma katsayısı gerçektir. Mavi ve kehribar, anlık elektrik alanın zıt işaretlerini gösterir. Yükseklik işaretli değeri, düşey oklar örnekleri gösterir.')}</p>
    <label for="timePhase">${t('Time phase','Zaman fazı')} <input id="timePhase" type="range" min="0" max="359" value="40"><output id="phaseText">40°</output></label>
    <span id="standingRatio"></span></div>
   </section></div>`
 }
 function draw(canvas,angle,spacing,index,fieldMode,rho,phase){
  const g=canvas.getContext('2d');if(!g)return;
  const px=canvas.width/800;
  g.setTransform(px,0,0,px,0,0);
  g.clearRect(0,0,800,530);
  const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),gap=spacing*.48;
  const scale=fieldMode?1.02:1.13-.0014*spacing;
  const point=([x,y,z])=>[400+(x*c-y*s)*scale,266+(x*s+y*c)*.56*scale-(z-(fieldMode?0:30+gap*1.6))*.83*scale];
  function path(ps,fill,border,l=1){
   g.beginPath();ps.forEach((p,i)=>g[i?'lineTo':'moveTo'](...point(p)));
   if(fill){g.closePath();g.fillStyle=fill;g.fill()}
   if(border){g.strokeStyle=border;g.lineWidth=l;g.stroke()}
  }
  function plane(x,y,z,w,d,col,stroke){
   path([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],col,stroke)
  }
  function solid(x,y,z,w,d,h,top,side,rim){
   const l=s>0?x+w:x,b=c>0?y+d:y;
   path([[x,b,z],[x+w,b,z],[x+w,b,z+h],[x,b,z+h]],side,rim);
   path([[l,y,z],[l,y+d,z],[l,y+d,z+h],[l,y,z+h]],side,rim);
   plane(x,y,z+h,w,d,top,rim)
  }
  function disk(p,r,color){
   g.beginPath();g.ellipse(...point(p),r,r*.56,0,0,2*Math.PI);g.fillStyle=color;g.fill()
  }
  if(fieldMode){
   solid(-244,-48,-98,488,96,6,'#144766','#083453','#44bbec');
   solid(-244,-18,0,488,36,4,'#bf8a43','#92551a','#fcd696');
   const samples=[];
   for(let i=0;i<=128;i++){
    const x=480*i/128-240,v=wave(i/64,phase,rho),h=64*v;
    samples.push([x,0,h]);
    const tint=v>=0?'#70efff':'#ffbc59';
    if(i%4===0){
     path([[x,0,0],[x,0,h]],null,tint,2.4);
     if(Math.abs(h)>10)path([[x-3,0,h-7*Math.sign(h)],[x,0,h],[x+3,0,h-7*Math.sign(h)]],tint)
    }
   }
   path(samples,null,'#ffffff',2.8);return
  }
  const planeZ=10+gap,wireZ=22+2*gap,z=wireZ+gap+5;
  solid(-205,-151,0,410,302,8,'#75492e','#5c351e','#db9950');
  for(let i=0;i<4;i++)disk([i%2?190:-190,i<2?-136:136,9],7,'#08243e');
  solid(-205,-151,planeZ,410,302,10,'#16616a','#123f50','#71d4d3');
  solid(-205,-151,wireZ-2,410,302,3,'#073d50','#0b2a3f','#3bb8c0');
  for(let i=0;i<4;i++){
   const x=i%2?190:-190,y=i<2?-136:136;
   if(gap)path([[x,y,0],[x,y,z]],null,'#b5ecff65');
   disk([x,y,wireZ+2],8,'#d9ac61');disk([x,y,wireZ+2],5,'#03162b')
  }
  const stations=[[-147,-87],[0,-106],[147,-87],[147,87],[0,106],[-147,87]];
  for(const [k,[x,y]] of stations.entries()){
   const X=Math.sign(x),Y=Math.sign(y);
   for(let j=-5;j<=5;j++){
    const sx=X?X*48:j*4,sy=X?j*4+Y*19:Y*48;
    const tx=x+j*4,ty=y-Y*22;
    const p=X?[[sx,sy],[X*67,sy],[tx,ty],[tx,y]]:[[sx,sy],[tx,y]];
    path(p.map(([u,v])=>[u,v,wireZ+2]),null,k===index?'#72efff':'#cd934e',1.9);
    disk([tx,y,wireZ+2],2.5,'#ffe3a1')
   }
  }
  for(let j=-17;j<=17;j++){
   plane(177,j*4-2,wireZ+2,26,2.9,'#ebb866');plane(-203,j*4-2,wireZ+2,26,2.9,'#ebb866')
  }
  for(const [k,[x,y]] of stations.entries()){
   const active=k===index;
   for(let i=-3;i<=3;i++)for(const dir of [-1,1])solid(x+7*i-2,y+dir*19-5,z,4,10,3,'#d7e7e7','#7c99b2');
   solid(x-30,y-18,z,60,36,12,active?'#0875a2':'#122637','#0c1929',active?'#72faff':'#53819b');
   for(let i=0;i<3;i++)plane(x-17,y-8+i*7,z+13,33-i*5,2,active?'#c1fbff':'#517088');
   if(active){
    const [u,v]=point([x,y,z+18]);
    g.fillStyle='#68f1ff';g.beginPath();g.arc(u,v-22,17,0,Math.PI*2);g.fill();
    g.fillStyle='#061d36';g.font='bold 18px Arial';g.textAlign='center';g.fillText('0'+(index+1),u,v-16)
   }
  }
  for(let j=-9;j<=9;j++)for(const d of [-1,1]){
   solid(j*5-1.6,d*54-8,z,3.2,16,6,'#c7e4ed','#6687ac');
   solid(d*54-8,j*5-1.6,z,16,3.2,6,'#c7e4ed','#6687ac')
  }
  solid(-53,-53,z,106,106,14,'#182f48','#071528','#809db4');
  solid(-44,-44,z+14,88,88,6,'#154b73','#0c3559','#36d7ee');
  for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){
   plane(i*11-4,j*11-4,z+21,9,9,['#29649d','#3b9cbd','#135389','#73c4d7'][(i*i+2*j*j+2)%4])
  }
  for(let i=-6;i<7;i++)for(const d of [-1,1]){
   path([[i*6,d*39,z+22],[i*6,d*47,z+29],[i*6,d*52,z+15]],null,'#f5c476',1.1)
  }
 }

 function bind(){
  const board=$('#campusModel'),angle=$('#orbit'),gap=$('#spread'),phase=$('#timePhase'),rho=$('#rho'),play=$('#scenePlay');
  const f=pick(),index=fields.indexOf(f);
  let mode=$$('[data-scene]').findIndex(b=>b.getAttribute('aria-pressed')==='true'),frame=0,last=0;
  function show(){
   const a=+angle.value,reflection=+rho.value;
   $('#orbitText').textContent=a+'°';
   $('#spreadText').textContent=gap.value+'%';
   $('#rhoText').textContent=num(reflection);
   $('#phaseText').textContent=phase.value+'°';
   $('#standingRatio').textContent=t('Standing wave ratio','Duran dalga oranı')+' · '+(Math.abs(reflection)===1?'∞':num((1+Math.abs(reflection))/(1-Math.abs(reflection))));
   draw(board,a,+gap.value,index,mode===2,reflection,Math.PI*phase.value/180)
  }
  function stop(){
   cancelAnimationFrame(frame);frame=0;play.textContent=t('Play','Oynat')
  }
  function tick(time){
   if(!board.isConnected||document.hidden||document.documentElement.dataset.motion==='off'){stop();return}
   if(time-last>=42){
    const d=Math.min(80,time-last);last=time;
    if(mode===2)phase.value=(+phase.value+d*.15)%360;
    else angle.value=(+angle.value+180+d*.029)%360-180;
    show()
   }
   frame=requestAnimationFrame(tick)
  }
  function setMode(i){
   stop();mode=i;
   $$('[data-scene]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===mode)));
   gap.value=i===1?85:0;
   $('#layerLabel').hidden=$('#stackKey').hidden=i===2;
   $('#fieldLabel').hidden=$('#waveKey').hidden=i!==2;
   board.setAttribute('aria-label',i===2?t('Electric field along a transmission line','İletim hattı boyunca elektrik alanı'):t('Layered board','Katmanlı kart')+' · '+t(...shortAreas[f.id]));
   board.setAttribute('aria-describedby',i===2?'waveKey':'sceneInfo');
   show()
  }
  $$('[data-scene]').forEach((b,i)=>b.onclick=()=>setMode(i));
  for(const control of [angle,gap,rho,phase])control.oninput=()=>{
   if(control===gap){
    mode=+gap.value?1:0;
    $$('[data-scene]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===mode)))
   }
   show()
  };
  board.onpointerdown=e=>{stop();board.setPointerCapture(e.pointerId)};
  board.onpointermove=e=>{
   if(board.hasPointerCapture(e.pointerId)){angle.value=(+angle.value+540+e.movementX*.7)%360-180;show()}
  };
  play.onclick=()=>{
   if(frame){stop();return}
   if(document.documentElement.dataset.motion==='off'){play.textContent=t('Enable motion below','Aşağıdan hareketi açın');return}
   play.textContent=t('Pause','Duraklat');last=performance.now();frame=requestAnimationFrame(tick)
  };
  setMode(mode)
 }
 return {render,bind,paths,wave}
})();
function campusPage(){return campusLab.render()}
function bindCampus(){campusLab.bind()}
