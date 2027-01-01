'use strict';
// Work backwards from a unit load voltage. The resulting voltage and current are
// the two components of the input state with a matched, resistive termination.
const instrumentsKit=(()=>{
 const scale={R:1,L:1e-6,C:1e-9},units={R:'Ω',L:'µH',C:'nF'};
 const presets={RC:[['R',100,0],['C',10,1]],LC:[['L',100,0],['C',10,1]],HP:[['C',10,0],['R',100,1]]};
 const modes=[['Oscilloscope','Osiloskop'],['Spectrum','Spektrum'],['Bode'],['Phase','Faz'],['Nyquist'],['VNA'],['Poles & zero','Kutuplar ve sıfır']];
 const word=pair=>t(pair[0],pair[1]||pair[0]);
 const show=x=>x===0?'0':Math.abs(x)<.001||Math.abs(x)>=1e5?x.toExponential(2):num(+x.toPrecision(4),6);
 const logGain=a=>20*Math.log10(Math.max(1e-10,Math.hypot(...a)));
 const mul=([x,y],[u,v])=>[x*u-y*v,x*v+y*u],add=([x,y],[u,v])=>[x+u,y+v];
 const inverse=([a,b])=>[a/(a*a+b*b),-b/(a*a+b*b)];
 function response(parts,f,z){
  const w=2*Math.PI*f;
  let v=[1,0],i=[1/z,0];
  for(const [type,value,parallel] of [...parts].reverse()){
   const k=value*scale[type];
   const Z=type==='R'?[k,0]:[0,type==='L'?w*k:-1/(w*k)];
   if(parallel)i=add(i,mul(v,inverse(Z)));
   else v=add(v,mul(i,Z))
  }
  const norm=mul([z,0],i),a=inverse(add(v,norm));
  return {h:a,s21:mul([2,0],a),s11:mul(add(v,mul([-1,0],norm)),a)}
 }
 function scan(parts,f,z){
  return Array.from({length:161},(_,k)=>{
   const hz=f*10**(k/40-2),{h,s11,s21}=response(parts,hz,z);
   return [hz,logGain(h),Math.atan2(h[1],h[0])*180/Math.PI,...h,logGain(s11),logGain(s21)]
  })
 }
 function scope(parts,f,z,square){
  const spectrum=Array.from({length:15},(_,j)=>{
   const k=j+1,amp=square?(k%2?4/(k*Math.PI):0):+(k===1);
   return [k,amp,...mul([amp,0],response(parts,f*k,z).h)]
  });
  const rows=Array.from({length:401},(_,n)=>{
   let a=0,b=0;
   for(const [k,u,x,y] of spectrum){
    const p=k*n*Math.PI/100;
    a+=u*Math.sin(p);b+=x*Math.sin(p)+y*Math.cos(p)
   }
   return [n*5000/f,a,b]
  });
  return [rows,spectrum.map(([k,u,x,y])=>[k,u,Math.hypot(x,y)])]
 }
 // Independent conjugate pair and one real zero, normalised for H(0)=1.
 function plane(a,b,z){
  const X=x=>200+x*12,Y=y=>150-y*12;
  const cross=y=>`<path d="M${X(a)-6} ${Y(y)-6}l12 12m-12 0l12 -12" stroke="#a93212" stroke-width="3"/>`;
  return `<svg viewBox="0 0 400 300" font-size="14" font-family="Arial,sans-serif" role="img" aria-label="${t('Pole-zero plane','Kutup ve sıfır düzlemi')}">
   <rect width="400" height="300" fill="#fff"/><rect x="68" y="18" width="132" height="264" fill="#e2f4f0"/>
   <path d="M68 150h264M200 18v264" stroke="#456077"/>
   <g fill="#17304a"><text x="340" y="155">Re</text><text x="209" y="21">Im</text>
   ${[-10,-5,5,10].map(i=>`<text x="${X(i)}" y="171" text-anchor="middle">${i}</text><text x="191" y="${Y(i)+5}" text-anchor="end">${i}</text>`).join('')}</g>
   ${cross(b)}${cross(-b)}<circle cx="${X(z)}" cy="150" r="6" stroke="#0067b5" stroke-width="3" fill="none"/>
  </svg>`
 }


 function poleData(real,imag,zero){
  const k=(real*real+imag*imag)/-zero;
  return Array.from({length:201},(_,j)=>{
   const w=10**(j/50-2);
   const d=mul([-real,w-imag],[-real,w+imag]);
   return [w,d[0]===0&&d[1]===0?null:logGain(mul(mul([k,0],[-zero,w]),inverse(d)))]
  })
 }
 function chart(rows,xlabel,ylabel,legends,log=false,stems=false){
  const X=rows.map(r=>log?Math.log10(r[0]):r[0]),Y=rows.flatMap(r=>r.slice(1));
  if(stems)Y.push(0);
  const limits=values=>{
   const a=Math.min(...values),b=Math.max(...values),pad=a===b?Math.max(1,Math.abs(a)*.05):0;
   return [a-pad,b-a+2*pad]
  };
  const [xmin,dx]=limits(X),[ymin,dy]=limits(Y);
  const x=u=>100+540*(u-xmin)/dx,y=u=>270-210*(u-ymin)/dy;
  const txt=(a,b,s,anchor='middle')=>`<text x="${a}" y="${b}" text-anchor="${anchor}" fill="#163550">${esc(s)}</text>`;
  let html=txt(16,29,ylabel,'start')+txt(370,337,xlabel);
  for(let k=0;k<=4;k++){
   const a=xmin+dx*k/4,b=ymin+dy*k/4;
   html+=`<path d="M100 ${y(b)}h540M${x(a)} 60v210" stroke="#d1dfea"/>`+txt(90,y(b)+6,show(b),'end')+txt(x(a),298,show(log?10**a:a))
  }
  legends.forEach((name,index)=>{
   const color=['#006f9a','#b34712'][index],left=285+index*172;
   const path=rows.map((r,j)=>(stems?'M':j?'L':'M')+x(X[j]).toFixed(2)+' '+y(r[index+1]).toFixed(2)+(stems?'V'+y(0):'')).join('');
   html+=`<path d="M${left} 23h26 ${path}" stroke="${color}" stroke-width="${stems?7-index*4:3}" fill="none" stroke-linejoin="round" ${index&&!stems?'stroke-dasharray="8 4"':''}/>`+txt(left+32,29,name,'start')
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 355" role="img" aria-label="${esc(ylabel+' / '+xlabel+' · '+legends.join(', '))}" font-family="Arial,sans-serif" font-size="17"><rect width="690" height="355" fill="white"/>${html}</svg>`
 }
 const header='frequency_Hz,H_dB,phase_deg,H_re,H_im,S11_dB,S21_dB';
 function program(kind,parts,f,z){
  if(kind==='cir'){
   let node=1;
   const lines=['Harran passive ladder - AC sweep','V1 src 0 AC 1','Rsrc src 1 '+z];
   parts.forEach(([c,v,p],n)=>{
    const from=node,to=p?0:++node;
    lines.push(c+(n+1)+' '+from+' '+to+' '+(v*scale[c]).toExponential(10))
   });
   return [...lines,'Rload '+node+' 0 '+z,'.ac dec 40 '+f/100+' '+f*100,'.print ac vdb('+node+') vp('+node+')','.end',''].join('\n')
  }
  const py=kind==='py';
  const body=parts.slice().reverse().map(([c,v,p])=>{
   const k=(v*scale[c]).toExponential(10);
   const imp=c==='R'?k:c==='L'?'(s * '+k+')':'(1 / (s * '+k+'))';
   return '    '+(p?'i = i + v / ':'v = v + i * ')+imp+(py?'':';')
  }).join('\n');
  if(py)return `"""Passive ladder. Run python circuit.py > sweep.csv."""
import math

z = ${z}
print("${header}")
for n in range(161):
    f = ${f} * 10 ** (n / 40 - 2)
    s = 2j * math.pi * f
    v, i = 1, 1 / z
${body}
    h = 1 / (v + z * i)
    r = (v - z * i) * h
    db = 20 * math.log10(max(1e-10, abs(h)))
    phase = math.degrees(math.atan2(h.imag, h.real))
    print(f, db, phase, h.real, h.imag, 20 * math.log10(max(1e-10, abs(r))),
          20 * math.log10(max(1e-10, abs(2 * h))), sep=",")
`;
  return `% Passive ladder. Run circuit to create sweep.csv in the working folder.
z = ${z};
rows = zeros(161,7);
for n = 0:160
    f = ${f} * 10^(n / 40 - 2);
    s = 2i * pi * f;
    v = 1;
    i = 1/z;
${body}
    h = 1 / (v + z*i);
    r = (v - z*i) * h;
    db = 20*log10(max(1e-10, abs([h r 2*h])));
    rows(n+1,:) = [f db(1) angle(h)*180/pi real(h) imag(h) db(2:3)];
end
T = array2table(rows,'VariableNames',strsplit('${header}',','));
writetable(T,'sweep.csv');
`
 }
 const input=(id,name,min,max,step,val)=>`<label>${name}<input id="ik-${id}" type="number" min="${min}" max="${max}" step="${step}" value="${val}" required></label>`;
 const guide=()=>t('The source and load both use Z₀. H is the loaded output divided by the open-circuit source voltage. The two-port uses equal real references. S₂₁ = 2H. Display floor −200 dB. Ideal components, steady state, no parasitics.','Kaynak ve yük dirençleri Z₀ değerindedir. H, yük geriliminin açık devre kaynak gerilimine oranıdır. İki kapının referans dirençleri eşittir. S₂₁ = 2H. Gösterim alt sınırı −200 dB’dir. İdeal elemanlarla sürekli durum hesaplanır. Parazitik etkiler ihmal edilir.');
 function render(){
  return `<div class="wrap inner kit">
   <div class="kitHead"><div><div class="kicker">${t('Virtual laboratory','Sanal laboratuvar')}</div>
   <h2>${t('Build a passive ladder','Pasif merdiven devresi kurun')}</h2></div>
   <div class="tools">${topicLinks(['studio','scenes','desk'])}</div></div>
   <div class="kitPanel">
   <div class="kitLine"><strong>${t('Start from','Örnek devre')}</strong>${Object.keys(presets).map(k=>`<button data-preset="${k}">${k==='HP'?t('High pass','Yüksek geçiren'):k}</button>`).join('')}
   <button id="ik-clear">${t('Clear','Temizle')}</button></div>
   <p>${t('Drag a part to a position or press it to append. Move parts with the arrows. Up to eight parts.','Elemanı istediğiniz konuma sürükleyin veya sona eklemek için üzerine basın. Oklarla sıralamayı değiştirin. En çok sekiz eleman ekleyebilirsiniz.')}</p>
   <div class="kitLine" id="ik-parts">${[0,1].flatMap(p=>['R','L','C'].map(c=>`<button draggable="true" data-component="${c+p}">+ ${p?t('Shunt','Paralel'):t('Series','Seri')} ${c}</button>`)).join('')}</div>
   <div id="ik-chain"></div><div id="ik-net" role="group" tabindex="0" aria-label="${t('Circuit schematic','Devre şeması')}"></div><div class="kitFields">
   ${input('freq',t('Frequency (Hz)','Frekans (Hz)'),1,1e7,'any',100000)}
   ${input('z','Z₀ (Ω)',1,1000,'any',50)}
   <label>${t('Source · 1 V peak','Kaynak · 1 V tepe')}<select id="ik-wave"><option>${t('Sine','Sinüs')}</option><option>${t('Square · through 15th harmonic','Kare · 15. harmoniğe kadar')}</option></select></label></div>
   </div>
   <div class="kitLine kitTabs">${modes.map((v,k)=>`<button data-meter="${k}" aria-pressed="${k===0}">${word(v)}</button>`).join('')}</div>
   <div class="kitSplit"><section class="kitPanel"><h2 id="ik-heading"></h2>
   <div id="ik-pole" hidden><p>${t('Independent model · H(s) = K(s − z) / ((s − a)² + b²), H(0) = 1. The pair a ± jb must lie in the left half-plane for stability.','Bağımsız model · H(s) = K(s − z) / ((s − a)² + b²), H(0) = 1. Kararlılık için a ± jb çifti sol yarı düzlemde olmalıdır.')}</p><div class="kitFields">${input('re','a',-10,10,'any',-1)}${input('im','b',.01,10,'any',2)}${input('zero','z',-10,-.01,'any',-3)}</div></div>
   <div id="ik-chart" role="group" aria-label="${t('Instrument plot','Ölçü aleti grafiği')}"></div>
   <button type="button" id="ik-zoom" aria-controls="ik-chart" aria-pressed="false">${ico('zoom',16)} ${t('Enlarge plot','Grafiği büyüt')}</button><p id="ik-state" role="status"></p>
   </section><section class="kitPanel"><h2>${t('Tune the ladder','Devreyi ayarlayın')}</h2>
   <p id="ik-read"></p>
   <div class="kitFields"><label>${t('Part','Eleman')}<select id="ik-choose"></select></label>${input('target','H (dB)',-160,-6.02,'any',-12)}</div>
   <p id="ik-sensitivity"></p><button id="ik-fit">${t('Find closest gain','En yakın kazancı bul')}</button>
   <p class="fine">${t('At the source frequency, vary one value by +1% for sensitivity. Search 81 logarithmic points within ×0.1 to ×10 and component limits.','Duyarlılık için kaynak frekansında bir değeri %1 artırın. Başlangıç değerinin 0,1 ile 10 katı arasında, eleman sınırları içinde 81 logaritmik nokta taranır.')}</p>
   </section></div>
   <section class="kitPanel"><h2>${t('Ladder · AC sweep and report','Merdiven devresi · Frekans taraması ve rapor')}</h2><p>${guide()}</p>
   <div class="kitLine">${['csv','py','m','cir','html'].map((k,i)=>`<button data-save-circuit="${k}">${['CSV','Python','MATLAB','SPICE',t('Report','Rapor')][i]}</button>`).join('')}</div>
   </section></div>`
 }

 function schematic(parts){
  // Use one column per editable part even when several shunts share a node.
  const right=214+parts.length*98,width=right+72;
  const lead=(x,y,u,v)=>`<path d="M${x} ${y}L${u} ${v}"/>`;
  const node=(x,y)=>`<circle fill="#0c628b" cx="${x}" cy="${y}" r="3.4"/>`;
  const label=(x,y,text)=>`<text fill="#0b3853" stroke="none" x="${x}" y="${y}">${text}</text>`;
  function symbol(c,x,y,vertical){
   const glyph={
    R:'M-49 0h25l4 -8 8 16 8 -16 8 16 8 -16 8 16 4 -8h25',
    L:'M-49 0h25a6 8 0 0 1 12 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0h25',
    C:'M-49 0h44m0 -14v28M5 -14v28M5 0h44'
   };
   return `<path d="${glyph[c]}" transform="translate(${x} ${y}) rotate(${vertical?90:0})"/>`
  }
  let net=lead(38,44,67,44)+symbol('R',116,44,false)+label(116,22,'Z₀')+label(17,99,'Vs');
  net+=lead(38,44,38,78)+lead(38,108,38,142)+'<circle cx="38" cy="93" r="15"/><path d="M28 93q5 -12 10 0t10 0"/>';
  parts.forEach(([c,,shunt],j)=>{
   const x=214+j*98;
   net+=symbol(c,x,shunt?93:44,shunt)+label(x,22,c+(j+1));
   if(shunt)net+=lead(x-49,44,x+49,44)+node(x,44)+node(x,142)
  });
  net+=lead(right-49,44,right,44)+symbol('R',right,93,true)+label(right+31,99,'Z₀')+label(right,22,'Vout')+node(right,44);
  net+=lead(38,142,right,142)+lead(38,142,38,154)+lead(26,154,50,154)+lead(30,159,46,159)+lead(35,164,41,164);
  return `<svg viewBox="0 0 ${width} 176" style="width:${width}px;min-width:${parts.length<=2?'0':width*.73+'px'}" font-family="system-ui" font-size="16" text-anchor="middle" fill="none" stroke="#0c628b" stroke-width="2.3" stroke-linejoin="round" aria-label="${t('Circuit schematic','Devre şeması')}" role="img">${net}</svg>`
 }


 function bind(){
  let parts=presets.RC.map(a=>a.slice()),mode=0,drag='';
  const chain=$('#ik-chain'),choices=$('#ik-choose'),status=$('#ik-state');
  const value=key=>$('#ik-'+key).valueAsNumber;
  const names=()=>parts.map(([c,,p],j)=>c+(j+1)+' · '+(p?t('Shunt','Paralel'):t('Series','Seri')));
  function arrange(which=0){
   const labels=names();
   $('#ik-net').innerHTML=schematic(parts);
   chain.innerHTML=`<strong>∿ → Z₀</strong>`+parts.map(([c,v,p],j)=>`<div class="ikBlock" data-slot="${j}">
    <label draggable="true" data-index="${j}">${p?'↧':'→'} ${labels[j]} (${units[c]})<input type="number" value="${v}" required min="0.01" max="100000" step="any" data-val="${j}"></label>
    <div>${['←','→','×'].map((a,k)=>`<button aria-label="${labels[j]+' '+[t('Left','Sola'),t('Right','Sağa'),t('Remove','Sil')][k]}" data-pos="${j}" data-action="${k}" ${(!k&&!j||k===1&&j===parts.length-1)?'disabled':''}>${a}</button>`).join('')}</div></div>`).join('')+'<strong>→ Z₀ ↧</strong>';
   choices.innerHTML=labels.map((s,j)=>`<option value="${j}">${s}</option>`).join('');
   choices.selectedIndex=Math.min(which,parts.length-1);
   choices.disabled=$('#ik-fit').disabled=!parts.length;
   $$('[data-component]').forEach(b=>b.disabled=parts.length>=8);
   update()
  }
  function valid(){
   const ok=$$('.kit input').every(el=>el.closest('[hidden]')||el.validity.valid);
   if(!ok){
    status.textContent=t('Check the highlighted input limits.','İşaretlenen girişin sınırlarını kontrol edin.');
    $('#ik-chart').innerHTML='';$('#ik-read').textContent='';$('#ik-sensitivity').textContent=''
   }
   $$('[data-save-circuit]').forEach(b=>b.disabled=!ok);$('#ik-fit').disabled=!ok||!parts.length;
   return ok
  }
  function update(){
   $('#ik-pole').hidden=mode!==6;
   $('#ik-heading').textContent=word(modes[mode]);
   if(!valid())return;
   const f=value('freq'),z=value('z'),square=$('#ik-wave').selectedIndex;
   const sweep=scan(parts,f,z),row=sweep[80],amp=logGain(response(parts,f,z).h);
   const graph=$('#ik-chart');
   status.textContent='';
   if(mode<2){
    graph.innerHTML=chart(scope(parts,f,z,square)[mode],mode?t('Harmonic','Harmonik'):'t (µs)',mode?t('Peak (V)','Tepe (V)'):'V',[t('Source','Kaynak'),t('Output','Çıkış')],false,!!mode)
   }else if(mode<4)graph.innerHTML=chart(sweep.map(r=>[r[0],r[mode-1]]),'f (Hz)',mode===2?'dB':'°',[mode===2?'|H|':'∠H'],true);
   else if(mode===4)graph.innerHTML=chart(sweep.map(r=>r.slice(3,5)),'Re H','Im H',['H (+f)']);
   else if(mode===5)graph.innerHTML=chart(sweep.map(r=>[r[0],r[5],r[6]]),'f (Hz)','dB',['S₁₁','S₂₁'],true);
   else{
    const args=[value('re'),value('im'),value('zero')];
    graph.innerHTML=plane(...args)+(args[0]===0?'':chart(poleData(...args),'ω (rad/s)','dB',['|H|'],true));
    status.textContent=value('re')<0?t('Stable','Kararlı'):value('re')===0?t('Imaginary-axis poles, unbounded at resonance.','Kutuplar sanal eksende, rezonansta kazanç sınırsız.'):t('Unstable','Kararsız')
   }
   $('#ik-read').textContent='H = '+show(amp)+' dB · '+show(row[2])+'°  |  S₁₁ = '+show(row[5])+' dB · S₂₁ = '+show(row[6])+' dB';
   const j=choices.selectedIndex;
   const trial=parts.map(c=>c.slice());
   if(j>=0)trial[j][1]*=1.01;
   $('#ik-sensitivity').textContent=j<0?t('Add a part.','Bir eleman ekleyin.'):'+1% → ΔH = '+show(logGain(response(trial,f,z).h)-amp)+' dB'
  }
  function insert(data,before){
   if(!valid())return;
   let row;
   if(/^[RLC][01]$/.test(data)&&parts.length<8)row=[data[0],data[0]==='C'?10:100,+data[1]];
   else if(/^\d$/.test(data)&&parts[+data]){
    [row]=parts.splice(+data,1);
    if(+data<before)before--
   }else return;
   parts.splice(before,0,row);arrange(before)
  }
  $('#ik-zoom').onclick=e=>{
   const graph=$('#ik-chart'),on=graph.classList.toggle('ikExpanded');
   e.currentTarget.setAttribute('aria-pressed',String(on));
   if(on)graph.tabIndex=0;else graph.removeAttribute('tabindex')
  };
  const panel=chain.parentElement;
  panel.ondragstart=e=>{
   const el=e.target.closest('[draggable="true"]');
   drag=el?.dataset.component??el?.dataset.index??'';
   if(drag)e.dataTransfer.setData('text/plain',drag)
  };
  panel.ondragend=()=>{drag=''};
  chain.ondragover=e=>{if(drag)e.preventDefault()};
  chain.ondrop=e=>{
   e.preventDefault();const el=e.target.closest('[data-slot]');
   insert(drag,el?+el.dataset.slot+(e.clientX>el.getBoundingClientRect().left+el.offsetWidth/2?1:0):parts.length);drag=''
  };
  chain.onclick=e=>{
   const {pos,action}=e.target.dataset;
   if(pos===undefined)return;
   const j=+pos,k=j+(action==='0'?-1:1);
   if(action==='2')parts.splice(j,1);else [parts[j],parts[k]]=[parts[k],parts[j]];
   arrange(action==='2'?j:k);
   chain.querySelector('[data-val="'+choices.selectedIndex+'"]')?.focus()
  };
  $$('[data-component]').forEach(b=>b.onclick=()=>insert(b.dataset.component,parts.length));
  $$('[data-preset],#ik-clear').forEach(b=>b.onclick=()=>{parts=(presets[b.dataset.preset]||[]).map(a=>a.slice());arrange()});
  $$('.kitTabs button').forEach((b,i)=>b.onclick=()=>{
   mode=i;$$('.kitTabs button').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));update()
  });
  $('.kit').oninput=e=>{
   if(e.target.dataset.val!==undefined&&e.target.validity.valid)parts[+e.target.dataset.val][1]=e.target.valueAsNumber;
   update()
  };
  $('#ik-fit').onclick=()=>{
   if(!valid())return;
   const f=value('freq'),z=value('z'),j=choices.selectedIndex,initial=parts[j][1];
   const err=()=>Math.abs(logGain(response(parts,f,z).h)-value('target'));
   let best=initial,min=err();
   for(let k=-40;k<=40;k++){
    parts[j][1]=Math.max(.01,Math.min(100000,+(initial*10**(k/40)).toPrecision(8)));
    const error=err();if(error<min){min=error;best=parts[j][1]}
   }
   parts[j][1]=best;arrange(j);status.textContent=show(initial)+' → '+show(best)+' '+units[parts[j][0]]+' · |Δ| = '+show(min)+' dB'
  };
  $$('[data-save-circuit]').forEach(b=>b.onclick=()=>{
   if(!valid())return;
   const f=value('freq'),z=value('z'),kind=b.dataset.saveCircuit,rows=scan(parts,f,z);
   const data=kind==='csv'?[header,...rows.map(r=>r.join(','))].join('\n')+'\n':kind==='html'?
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Harran · AC</title><body style="max-width:50rem;font:17px system-ui;margin:auto"><h1>${titleFor('instruments')}</h1><p>${guide()}</p><p>Z₀ = ${z} Ω · ${f} Hz</p><ol>${names().map((name,k)=>'<li>'+name+' · '+parts[k][1]+' '+units[parts[k][0]]+'</li>').join('')}</ol>${schematic(parts)}<p>${$('#ik-read').textContent}</p>${chart(rows.map(r=>r.slice(0,2)),'f (Hz)','dB',['|H|'],true)}${chart(rows.map(r=>[r[0],r[5],r[6]]),'f (Hz)','dB',['S₁₁','S₂₁'],true)}</body></html>`:program(kind,parts,f,z);
   downloadFile(data,'circuit.'+kind,kind==='html'?'text/html':kind==='csv'?'text/csv':'text/plain')
  });
  arrange()
 }
 return {render,bind,response,scan,scope,poleData,program,presets}
})();
