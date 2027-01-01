'use strict';
// Orthographic projection. Rotate and project geometry in camera space.
const scenesKit=(()=>{
 const scenes={
  analog:[['MOSFET cross-section','MOSFET kesiti'],['Gate bias','Kapı gerilimi'],0,3,.05,2,'V','mosfet',
   ['The two contacts flank the gate oxide. With a positive drain bias, electrons move from source to drain in the channel above a 1 V threshold. Marker speed is illustrative.','İki bağlantı kapı oksidinin iki yanındadır. Pozitif savak geriliminde 1 V eşik aşıldığında elektronlar kanalda kaynaktan savağa ilerler. Noktaların hızı temsilidir.']],
  fractional:[['CMOS layers','CMOS katmanları'],['Layer separation','Katman aralığı'],0,1,.05,.55,'','cpe',
   ['Separate the silicon, oxide, gate, contacts and two metal levels of a conceptual passive network above CMOS. Vertical links show how routing connects levels. Geometry does not specify a fabrication process.','CMOS üzerinde örnek bir pasif ağın silisyum, oksit, kapı, kontak ve iki metal düzeyini ayırın. Düşey bağlantılar katmanlar arası yolları gösterir. Boyutlar üretim sürecini tanımlamaz.']],
  rf:[['3D array pattern','3B dizi örüntüsü'],['Element spacing','Eleman aralığı'],.1,1.4,.05,.5,'λ','array',
   ['Four equal in-phase isotropic elements lie on the horizontal axis. Radius is the normalised magnitude of the array factor. A moving highlight traces one meridian. Inspect secondary lobes as spacing increases.','Yatay eksende eş fazlı ve eş genlikli dört yönsüz eleman vardır. Yarıçap normalleştirilmiş dizi çarpanı genliğidir. Hareketli çizgi bir meridyeni izler. Aralık arttıkça ikincil hüzmeleri inceleyin.']],
  agriculture:[['PCB current paths','Baskı devrede akım yolları'],['Current','Akım'],0,50,1,18,'mA','solar',
   ['Trace the supply and return paths between a source and a sensor on a two-layer board. Dots represent conventional current and scale with its magnitude. This is a path diagram without a field solution.','İki katmanlı kartta kaynak ile algılayıcı arasındaki besleme ve dönüş yollarını izleyin. Noktalar geleneksel akım yönünü gösterir ve sayıları akımla değişir. Görsel bir yol çizimidir, alan çözümü içermez.']],
  power:[['Photovoltaic cell','Fotovoltaik hücre'],['Irradiance','Işınım şiddeti'],0,1000,25,750,'W/m²','mppt',
   ['Photon arrivals scale with irradiance. The junction separates charge carriers toward opposite contacts. This illustration omits recombination, electrical loading and temperature effects.','Foton sayısı ışınım şiddetiyle değişir. Eklem yük taşıyıcılarını karşıt kontaklara ayırır. Yeniden birleşme, elektriksel yük ve sıcaklık etkileri gösterilmez.']],
  signals:[['Time and frequency','Zaman ve frekans'],['Third harmonic','Üçüncü harmonik'],0,1,.05,.45,'V','haar',
   ['The front trace adds two sinusoids. The back bars show their peak amplitudes in bins 1 and 3 of a single-sided spectrum over a complete period. Phase shifts the trace while preserving amplitudes.','Öndeki eğri iki sinüsün toplamıdır. Arkadaki sütunlar tam bir dönem için tek taraflı spektrumun 1. ve 3. bileşenlerinin tepe genliklerini gösterir. Faz değişirken genlikler korunur.']]
 };
 const currentScene=()=>Object.hasOwn(scenes,part)?part:'analog';
 function render(){
  const key=currentScene(),[name,parameter,min,max,step,val,unit,model,note]=scenes[key];
  const range=(id,text,a,b,s,v,u='')=>`<label>${text}<span id="sc-${id}-o">${num(v,2)} ${u}</span><input type="range" data-unit="${u}" id="sc-${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`;
  return `<div class="wrap inner kit">
   <div class="kitLine kitTabs">${fields.map(f=>nav('scenes/'+f.id,t(...scenes[f.id][0]),'kitChoice',key===f.id)).join('')}</div>
   <div class="kitSplit">
   <section class="scDisplay"><div class="scKeys">${keysByScene[key].map(v=>'<span>'+t(...v)+'</span>').join('')}</div><canvas id="sc-board" width="920" height="630" role="img" aria-label="${t(...name)}">${t(...note)}</canvas>
   <div class="kitLine"><button id="sc-go" aria-pressed="false">${t('Play','Oynat')}</button>
   <button id="sc-reset">${t('Reset','Sıfırla')}</button><span>${t('Drag to rotate','Döndürmek için sürükleyin')}</span></div></section>
   <section class="kitPanel"><div class="kicker">${t(...shortAreas[key])}</div><h2>${t(...name)}</h2>
   <div id="sc-ranges">${range('value',t(...parameter),min,max,step,val,unit)}${range('speed',t('Speed','Hız'),.25,2,.25,1,'×')}${range('zoom',t('Zoom','Yakınlaştırma'),.6,1.5,.05,1,'×')}${range('yaw',t('Rotation','Dönüş'),-180,180,1,-26,'°')}${range('tilt',t('Elevation','Yükseliş'),-75,85,1,24,'°')}</div>
   <p>${t(...note)}</p><div class="tools">${browse('studio/'+key+'?model='+model,t('Run experiment','Deneyi aç'))}${browse('campus/'+key,titleFor('campus'))}</div>
   </section></div></div>`
 }
 // A mean face depth is insufficient where contacts meet a large silicon surface.
 // Rasterise the planar layers to a depth buffer shared with the moving markers.
 const buffers=new WeakMap();
 function solidView(ctx,list,w,h){
  if(!buffers.has(ctx))buffers.set(ctx,{image:ctx.createImageData(w,h),depth:new Float32Array(w*h)});
  const {image,depth}=buffers.get(ctx),rgba=image.data;
  rgba.fill(0);depth.fill(-Infinity);
  let red,green,blue;
  function pixel(x,y,z){
   const i=y*w+x;
   if(z<depth[i])return;
   depth[i]=z;
   rgba[4*i]=red;rgba[4*i+1]=green;rgba[4*i+2]=blue;rgba[4*i+3]=255
  }
  function triangle([x,y,z],[u,v,r],[s,t,q]){
   const a=u-x,b=v-y,c=s-x,d=t-y,det=a*d-b*c;
   if(Math.abs(det)<1e-6)return;
   const x0=Math.max(0,Math.ceil(Math.min(x,u,s))),x1=Math.min(w-1,Math.floor(Math.max(x,u,s)));
   const y0=Math.max(0,Math.ceil(Math.min(y,v,t))),y1=Math.min(h-1,Math.floor(Math.max(y,v,t)));
   for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
    const f=((i-x)*d-(j-y)*c)/det,g=((j-y)*a-(i-x)*b)/det;
    if(f>=-1e-7&&g>=-1e-7&&f+g<=1.0000001)pixel(i,j,z+f*(r-z)+g*(q-z))
   }
  }
  function disk([x,y,z],r){
   for(let j=Math.max(0,Math.ceil(y-r));j<=Math.min(h-1,y+r);j++){
    const dx=Math.sqrt(Math.max(0,r*r-(j-y)**2));
    for(let i=Math.max(0,Math.ceil(x-dx));i<=Math.min(w-1,x+dx);i++)pixel(i,j,z)
   }
  }
  for(const [,pts,color,stroke,size,radius] of list){
   const hex=(color||stroke).slice(1),value=Number.parseInt(hex.length===3?[...hex].map(a=>a+a).join(''):hex,16);
   red=value>>16;green=value>>8&255;blue=value&255;
   if(pts.length===4){
    triangle(pts[0],pts[1],pts[2]);triangle(pts[0],pts[2],pts[3])
   }else if(radius)disk(pts[0],radius);
   else{
    const [a,b]=pts,count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))||1;
    for(let n=0;n<=count;n++)disk(a.map((v,j)=>v+(b[j]-v)*n/count),size/2)
   }
  }
  ctx.putImageData(image,0,0)
 }
 const keysByScene={
  analog:[['Substrate','Alttaş'],['Source & drain','Kaynak ve savak'],['Metal','Metal']],
  fractional:[['Silicon','Silisyum'],['Gate','Kapı'],['Interconnect','Ara bağlantı']],
  rf:[['Array factor','Dizi çarpanı'],['Lobes','Hüzmeler'],['Meridian','Meridyen']],
  agriculture:[['Supply','Besleme'],['Board','Kart'],['Current path','Akım yolu']],
  power:[['Lower layer','Alt katman'],['Upper layer','Üst katman'],['Contact','Kontak']],
  signals:[['Reference','Referans'],['Time','Zaman'],['Frequency','Frekans']]
 };


 const pi=Math.PI;
 function draw(ctx,key,k,rot,tilt,zoom,time){
  const a=rot*pi/180,b=tilt*pi/180,w=ctx.canvas.width,h=ctx.canvas.height,scale=zoom*w/8.9;
  const project=([x,y,z])=>{
   const depth=x*Math.sin(a)+z*Math.cos(a);
   return [w/2+scale*(x*Math.cos(a)-z*Math.sin(a)),h/2-scale*(y*Math.cos(b)-depth*Math.sin(b)),depth*Math.cos(b)+y*Math.sin(b)]
  };
  const list=[];
  function face(vertices,color,stroke='#061e3966',width=1,r=0){
   const pts=vertices.map(project);
   list.push([pts.reduce((s,p)=>s+p[2],0)/pts.length,pts,color,stroke,width,r])
  }
  function box(x,y,z,dx,dy,dz,shades){
   const pts=Array.from({length:8},(_,i)=>[x+(i&1?.5:-.5)*dx,y+(i&2?.5:-.5)*dy,z+(i&4?.5:-.5)*dz]);
   [[0,1,3,2],[4,5,7,6],[0,4,6,2],[1,5,7,3],[0,1,5,4],[2,3,7,6]].forEach((ids,i)=>face(ids.map(j=>pts[j]),shades[i>>1]))
  }
  const teal=['#088983','#006365','#45cec0'],blue=['#19609d','#154271','#63b9f6'],gold=['#c47e31','#875020','#ffce70'],ice=['#7595ad','#506d88','#cee3ea'];
  const dot=(v,c,r=6)=>face([v],c,c,1,r*zoom);
  const line=(u,v,c,s=4)=>face([u,v],null,c,s*zoom);
  const phase=time%1;
  if(key==='analog'){
   box(0,-.56,0,5.6,1.3,2.3,blue);
   for(const x of [-1.92,1.92]){
    box(x,.06,0,1.4,.35,2.32,teal);box(x,.45,0,.63,.45,1.75,gold)
   }
   box(0,.23,0,2.48,.18,2.3,ice);box(0,.55,0,2.2,.48,2,gold);
   if(k>1){
    box(0,.08,0,2.5,.08+(k-1)*.06,2.34,teal);
    for(let i=0;i<10;i++)dot([3.7*((phase+i/10)%1-.5),.12,1.23],'#fff2a4',3+k)
   }
  }else if(key==='fractional'){
   const y=-.65-k;
   box(0,y,0,4.4,.6,2.5,blue);box(0,y+.42+k*.4,0,4.35,.14,2.5,ice);
   for(const x of [-1.35,0,1.35]){
    box(x,y+.64+k*.7,0,.6,.24,2,teal);
    box(x,y+.96+k*1.05,0,.23,.55+k*.7,.23,gold)
   }
   const top=y+1.23+k*1.4;
   box(0,top,0,4.1,.14,.68,gold);
   for(const x of [-1.35,1.35]){
    box(x,top+.25+k*.25,0,.2,.48+k*.5,.2,ice);
    box(x,top+.52+k*.5,0,.58,.14,2.3,gold)
   }
   dot([-2+4*phase,top+.13,.28],'#fff')
  }else if(key==='rf'){
   function surface(i,j){
    const theta=pi*i/56,phi=2*pi*j/40,u=pi*k*Math.cos(theta);
    const r=2.45*Math.abs(Math.cos(u)*Math.cos(2*u));
    return [r*Math.cos(theta),r*Math.sin(theta)*Math.cos(phi),r*Math.sin(theta)*Math.sin(phi)]
   }
   for(let i=0;i<56;i++)for(let j=0;j<40;j++){
    const c=j===Math.floor(phase*40)?'#ffcb60':`hsl(${170+42*i/56},70%,${43+14*Math.cos((j-6)*pi/20)}%)`;
    face([surface(i,j),surface(i+1,j),surface(i+1,j+1),surface(i,j+1)],c,'#102f4655',.8)
   }
   for(let j=0;j<4;j++)dot([(j-1.5)*k,0,0],'#ffdc87',7)
  }else if(key==='agriculture'){
   box(0,-.25,0,5.7,.34,3.1,teal);
   for(const x of [-2,2])box(x,.23,0,.9,.62,2,x<0?blue:ice);
   for(const z of [-.66,.66]){
    box(0,.01,z,3.2,.08,.21,gold);
    const n=Math.ceil(k/4);
    for(let i=0;i<n;i++)dot([Math.sign(z)*3*((phase+i/n)%1-.5),.16,z],'#fff4a2',5)
   }
  }else if(key==='power'){
   box(0,-.69,0,4.9,.18,2.7,ice);box(0,-.31,0,4.9,.6,2.7,blue);
   box(0,.15,0,4.9,.31,2.7,teal);
   for(let i=-2;i<=2;i++)box(i,.36,0,.1,.11,2.7,gold);
   for(let i=0;i<Math.ceil(k/80);i++){
    const s=(phase+i*.363)%1,x=4.5*((i*.618)%1-.5);
    if(s<.55)dot([x,2.5-4.2*s,(i%3-1)*.72],'#ffda6c',7);
    else for(const sign of [-1,1])dot([x,sign*(s-.55)*1.14,1.38],sign<0?'#ffb684':'#c9faff',5)
   }
  }else{
   box(0,-1.36,0,5.8,.1,3.1,blue);
   const point=i=>{const x=i*2*pi/120+phase*2*pi;return [(i-60)/22,Math.sin(x)+k*Math.sin(3*x),1.28]};
   for(let i=0;i<120;i++)line(point(i),point(i+1),'#60f0d6',5);
   for(let i=0;i<5;i++){
    const v=i===1?1:i===3?k:0;
    box(i-2,v-1.28,-1,.38,Math.max(.035,v*2),.45,gold)
   }
  }
  if(key!=='rf')return solidView(ctx,list,w,h);
  ctx.clearRect(0,0,w,h);ctx.lineJoin='round';
  for(const [,pts,color,stroke,width,r] of list.sort((left,right)=>left[0]-right[0])){
   ctx.beginPath();ctx.lineWidth=width;
   if(r)ctx.arc(pts[0][0],pts[0][1],r,0,2*pi);
   else{
    pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(pts.length>2)ctx.closePath()
   }
   if(color){ctx.fillStyle=color;ctx.fill()}
   ctx.strokeStyle=stroke;ctx.stroke()
  }
 }
 function bind(){
  const canvas=$('#sc-board'),ctx=canvas.getContext('2d'),key=currentScene(),go=$('#sc-go'),controls=$$('#sc-ranges input');
  const value=id=>$('#sc-'+id).valueAsNumber;
  let time=.15,raf=0,previous=0,drag=null;
  const paint=()=>draw(ctx,key,value('value'),value('yaw'),value('tilt'),value('zoom'),time);
  function update(){
   for(const el of controls)$('#'+el.id+'-o').textContent=num(el.valueAsNumber,2)+' '+el.dataset.unit;
   paint()
  }
  function tick(now){
   if(!canvas.isConnected||!raf)return;
   if(document.hidden){play(false);return}
   if(!previous||now-previous>=32){
    if(previous)time+=Math.min(75,now-previous)*value('speed')/3500;
    previous=now;paint()
   }
   raf=requestAnimationFrame(tick)
  }
  function play(on){
   cancelAnimationFrame(raf);previous=0;raf=on?requestAnimationFrame(tick):0;
   go.textContent=on?t('Pause','Duraklat'):t('Play','Oynat');go.setAttribute('aria-pressed',String(on))
  }
  controls.forEach(el=>el.oninput=update);go.onclick=()=>play(!raf);
  $('#sc-reset').onclick=()=>{play(false);controls.forEach(el=>el.value=el.defaultValue);time=.15;update()};
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,value('yaw'),value('tilt')]};
  canvas.onpointermove=e=>{
   if(!drag)return;
   $('#sc-yaw').value=drag[2]+(e.clientX-drag[0])*.6;
   $('#sc-tilt').value=drag[3]+(e.clientY-drag[1])*.45;update()
  };
  canvas.onlostpointercapture=()=>{drag=null};update()
 }
 return {render,bind,scenes,draw}
})();
