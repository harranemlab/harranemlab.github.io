'use strict';
// The upload and all derived data exist only in the current view.
const traceLab=(()=>{
 const cases={
  analog:[['Frequency (Hz)','Frekans (Hz)'],['Single pole','Tek kutup'],['Two poles','İki kutup'],['Gain (dB) · poles at 1 and 5 kHz','Kazanç (dB) · 1 ve 5 kHz kutupları']],
  fractional:[['Frequency (Hz)','Frekans (Hz)'],['Order 1','Mertebe 1'],['Order 0.75','Mertebe 0,75'],['Gain (dB) · H = 1 / (1 + (jf/1000)ᵅ)','Kazanç (dB) · H = 1 / (1 + (jf/1000)ᵅ)']],
  rf:[['Reactance (Ω)','Reaktans (Ω)'],['R = 50 Ω','R = 50 Ω'],['R = 100 Ω','R = 100 Ω'],['Reflection magnitude · 50 Ω reference','Yansıma katsayısının genliği · 50 Ω referans']],
  agriculture:[['Time (h)','Zaman (sa)'],['Figure 5 (V)','Şekil 5 (V)'],['Endpoint line (V)','Uç noktalar arası doğru (V)'],['Eight published points and a straight reference line, not a device model.','Yayımlanmış sekiz nokta ve uç noktaları birleştiren referans doğrusu. Doğru, cihaz davranışını modellemez.']],
  power:[['Duty ratio','Görev oranı'],['Buck (V)','Düşürücü (V)'],['Boost (V)','Yükseltici (V)'],['Ideal continuous-conduction converters · 12 V input','Sürekli iletimde ideal dönüştürücüler · 12 V giriş']],
  signals:[['Sample','Örnek'],['Input','Giriş'],['Five-point mean','Beş noktalı ortalama'],['Synthetic signal · moving average with replicated endpoints','Yapay işaret · uç değerleri tekrarlayan hareketli ortalama']]
 };
 const active=()=>field(part)||fields[wrapIndex(groupWeek(),fields.length)];
 function sample(id){
  const {sin,cos,PI,hypot,log10}=Math;
  const values=Array.from({length:101},(_,i)=>sin(2*PI*i/25)+.3*cos(2*PI*i/5));
  const rows=id==='agriculture'?measured.map(([h,v])=>[h,v,5-4.5*h/38]):values.map((s,i)=>{
   const x=10**(1+.04*i),u=x/1000;
   const gain=a=>-20*log10(hypot(1+u**a*cos(PI*a/2),u**a*sin(PI*a/2)));
   if(id==='analog')return [x,gain(1),gain(1)-20*log10(hypot(1,u/5))];
   if(id==='fractional')return [x,gain(1),gain(.75)];
   if(id==='rf'){
    const r=2*i-100,g=R=>hypot(R-50,r)/hypot(R+50,r);return [r,g(50),g(100)]
   }
   if(id==='power'){const d=.008*i;return [d,12*d,12/(1-d)]}
   return [i,s,[-2,-1,0,1,2].reduce((v,k)=>v+values[Math.max(0,Math.min(i+k,100))],0)/5]
  });
  return {rows,labels:cases[id].slice(0,3).map(pair=>t(...pair)),numeric:[0,1,2],note:t(...cases[id][3]),log:['analog','fractional'].includes(id)}
 }
 function split(line,sep){
  const items=[];let text='',quoted=false,closed=false;
  const malformed=()=>Error(t('Use one line per record and quote whole fields.','Her kaydı tek satıra yazın. Tırnakları alanın tamamını kapsayacak şekilde kullanın.'));
  const tooWide=()=>Error(t('Use 2–48 columns of equal length.','Aynı uzunlukta 2–48 sütun kullanın.'));
  for(let i=0;i<line.length;i++){
   const c=line[i];
   if(c==='"'){
    if(quoted&&line[i+1]==='"'){text+='"';i++}
    else if(quoted){quoted=false;closed=true}
    else if(!closed&&!text.trim())quoted=true;
    else throw malformed()
   }else if(c===sep&&!quoted){
    if(items.length===47)throw tooWide();
    items.push(text.trim());text='';closed=false
   }else if(closed&&c.trim())throw malformed();
   else text+=c
  }
  if(quoted)throw malformed();
  items.push(text.trim());return items
 }
 function parse(raw){
  if(raw.length>2097152||new TextEncoder().encode(raw).length>2097152)throw Error(t('File exceeds 2 MiB.','Dosya 2 MiB sınırını aşıyor.'));
  if(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/.test(raw))throw Error(t('Use a plain text CSV file.','Düz metin biçiminde bir CSV dosyası kullanın.'));
  const lines=raw.replace(/^\uFEFF/,'').split(/\r\n?|\n/).filter(s=>s.trim());
  if(lines.length<2||lines.length>20001)throw Error(t('Use 2–20,000 rows.','2–20.000 satır kullanın.'));
  // Ignore separators inside quoted headers, including escaped double quotes.
  const first=lines[0].replace(/"[^"]*"/g,'');
  const sep=[';','\t',','].find(c=>first.includes(c));
  if(!sep)throw Error(t('Separate columns with commas, semicolons or tabs.','Sütunları virgül, noktalı virgül veya sekmeyle ayırın.'));
  const matrix=lines.map(s=>split(s,sep)),width=matrix[0].length;
  if(width>48||matrix.some(row=>row.length!==width))throw Error(t('Use 2–48 columns of equal length.','Aynı uzunlukta 2–48 sütun kullanın.'));
  function numeric(s){
   const str=sep===','?s:s.replace(',','.');
   if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(str))return NaN;
   const v=Number(str);
   if(v===0&&/[1-9]/.test(str.split(/[eE]/)[0]))return NaN;
   return Math.abs(v)<=1e100?v:NaN
  }
  const header=matrix[0].filter(s=>Number.isFinite(numeric(s))).length<2;
  const labels=(header?matrix.shift():Array(width).fill('')).map((l,i)=>l.slice(0,65).replace(/[\ud800-\udbff]$/,'')||t('Column ','Sütun ')+(i+1));
  const rows=matrix.map(row=>row.map(numeric));
  const cols=labels.map((_,i)=>i).filter(i=>rows.every(r=>Number.isFinite(r[i])));
  if(rows.length<2||rows.length>20000||cols.length<2)throw Error(t('Provide at least two complete numeric columns and 2–20,000 data rows.','En az iki tam sayısal sütun ve 2–20.000 veri satırı gerekli.'));
  return {rows,labels,numeric:cols,log:false,note:t('Local CSV · only complete numeric columns are selectable.','Yerel CSV · yalnızca eksiksiz sayısal sütunlar seçilebilir.')}
 }
 function exportCSV(data,cols){
  // Escape untrusted headings, but keep every significant digit of the numeric samples.
  const heading=csvRows([cols.map(i=>data.labels[i])]);
  return '\ufeff'+heading+data.rows.map(row=>cols.map(i=>row[i]).join(',')).join('\r\n')+'\r\n'
 }
 const canLog=(rows,x)=>rows.every(row=>row[x]>0)&&rows.some(row=>Math.log10(row[x])!==Math.log10(rows[0][x]));
 const format=n=>n===0?'0':Math.abs(n)<.001||Math.abs(n)>=1e5?n.toExponential(2):num(n,4);
 function plot(data,x,y,z,log){
  const sets=z<0?[y]:[y,z],rows=data.rows;
  const extent=indices=>{
   let lo=Infinity,hi=-Infinity;
   for(const row of rows)for(const k of indices){lo=Math.min(lo,row[k]);hi=Math.max(hi,row[k])}
   if(lo===hi){const pad=Math.max(1,Math.abs(lo)*.05);return [lo-pad,hi+pad]}
   return [lo,hi]
  };
  let [l,r]=extent([x]);const [a,b]=extent(sets);
  log=log&&canLog(rows,x);
  if(log){l=Math.log10(l);r=Math.log10(r)}
  const X=v=>168+900*((log?Math.log10(v):v)-l)/(r-l),Y=v=>510-420*(v-a)/(b-a);
  const label=i=>esc(data.labels[i]);
  const legend=i=>{
   const text=Array.from(data.labels[i]);
   return text.length>27?esc(text.slice(0,26).join(''))+'…':label(i)
  };
  const grid=Array.from({length:6},(_,i)=>{
   const v=l+(r-l)*i/5;
   return `<path stroke="#d9e6ef" d="M168 ${510-i*84}h900 M${168+i*180} 90v420"/>
    <text x="156" y="${518-i*84}" text-anchor="end">${format(a+(b-a)*i/5)}</text>
    <text x="${168+i*180}" y="546">${format(log?10**v:v)}</text>`
  }).join('');
  const traces=sets.map((k,i)=>{
   const color=i?'#b74a10':'#0066ac';
   const path=rows.map((row,j)=>`${j?'L':'M'}${X(row[x]).toFixed(2)} ${Y(row[k]).toFixed(2)}`).join('');
   const circles=rows.length<=35?rows.map(row=>`<circle cx="${X(row[x])}" cy="${Y(row[k])}" r="6" fill="${color}"/>`).join(''):'';
   return `<g stroke="${color}" stroke-width="4" fill="none" ${i?'stroke-dasharray="12 8"':''}><path d="${path}"/><path d="M${128+i*500} 42h48"/></g>
    ${circles}<text x="${192+i*500}" text-anchor="start" y="50"><title>${label(k)}</title>${legend(k)}</text>`
  }).join('');
  return `<svg role="img" xmlns="http://www.w3.org/2000/svg" aria-label="${sets.map(label).join(', ')} / ${label(x)}" viewBox="0 0 1152 624" width="1152" height="624"><rect width="1152" height="624" fill="white" rx="15"/>
   <g font-family="Arial,sans-serif" fill="#102f50" text-anchor="middle" font-size="18pt">${grid}${traces}<text x="618" y="598">${legend(x)}${log?' · log₁₀':''}</text></g></svg>`
 }
 function render(){
  const currentField=active(),id=currentField.id;
  return `<div class="wrap inner traces">
  <div class="traceFields">${fields.map(f=>nav('analysis/'+f.id,ico(f.icon,18)+t(...shortAreas[f.id]),'traceField',f.id===id)).join('')}</div>
  <div class="traceLayout">
   <section class="traceControls"><h2>${t('Plot your data','Verilerinizi çizin')}</h2>
   <p>${t('Choose a CSV or explore the example. Files are processed in this tab only.','CSV seçin veya örneği inceleyin. Dosyanız yalnızca bu sekmede işlenir.')}</p>
   <label for="trace-file">CSV · 2 MiB · 20 000 ${t('rows','satır')}</label>
   <input type="file" id="trace-file" accept=".csv,.tsv,.txt">
   <small>${t('Comma, semicolon or tab. For decimal commas use a semicolon or tab.','Virgül, noktalı virgül veya sekme. Ondalık virgül için noktalı virgül veya sekme kullanın.')}</small>
   <p id="trace-error" role="alert"></p>
   <button type="button" class="textlink" id="trace-sample">${t('Clear file and restore example','Dosyayı temizle ve örneğe dön')}</button>
   ${[['x',t('Horizontal axis','Yatay eksen')],['y',t('First series','Birinci seri')],['z',t('Second series','İkinci seri')]].map(([key,label])=>`<label>${label}<select id="trace-${key}"></select></label>`).join('')}
   <label><input type="checkbox" id="trace-log"> ${t('Logarithmic x-axis','Logaritmik x ekseni')}</label>
   </section>
   <section class="traceResults"><div class="kicker" id="trace-kind"></div>
   <h2 id="trace-caption">${t(...currentField.name)}</h2>
   <div id="trace-plot">${plot(sample(id),0,1,2,sample(id).log)}</div>
   <div id="trace-stats" aria-live="polite"></div>
   <div class="tools"><button class="textlink" id="trace-svg">${ico('export',17)} SVG</button>
   <button class="textlink" id="trace-csv">${ico('export',17)} CSV</button>
   <button class="textlink" id="trace-full">${ico('zoom',17)} ${t('Enlarge plot','Grafiği büyüt')}</button></div>
   </section>
  </div>
  <section class="traceCode"><h2>${t('Recreate all six examples','Altı örneği yeniden üretin')}</h2>
  <p>${t('The scripts use the built-in data. For Python install NumPy and Matplotlib, then run','Betikler yerleşik örnekleri kullanır. Python için NumPy ve Matplotlib kurup şu komutu çalıştırın')} <code>python trace_examples.py ${id}</code>. ${t('In MATLAB run','MATLAB komutu')} <code>trace_examples('${id}')</code>.</p>
  <p>${t('The agriculture example uses eight readings from Figure 5. The other examples are teaching models.','Tarım örneği Şekil 5’teki sekiz değeri kullanır. Diğer örnekler eğitim modelleridir.')} ${recordLink(study('soil'),t('Original source','Özgün kaynak'))}</p>
  <div class="tools">${downloadLink('examples/trace_examples.py','Python · SVG / PNG / CSV')}${downloadLink('examples/trace_examples.m','MATLAB · FIG / CSV')}${browse('workbench/'+id,titleFor('workbench'))}${browse('toolbox/'+id,titleFor('toolbox'))}</div></section>
  </div>`
 }
 function bind(){
  const id=active().id,input=$('#trace-file'),controls=['x','y','z'].map(k=>$('#trace-'+k)),log=$('#trace-log');
  let current,figure,sequence=0;
  const selected=()=>controls.map(el=>Number(el.value));
  function draw(){
   const [x,y,z]=selected(),rows=current.rows,n=rows.length;
   log.disabled=!canLog(rows,x);
   if(log.disabled)log.checked=false;
   figure=plot(current,x,y,z,log.checked);$('#trace-plot').innerHTML=figure;
   const mean=rows.reduce((s,r)=>s+r[y]/n,0);
   const detail=[[t('Rows','Satır'),n],[t('Mean of first series','İlk serinin ortalaması'),format(mean)]];
   if(z>=0)detail.push([t('RMS difference','Farkın etkin değeri'),format(Math.hypot(...rows.map(r=>r[y]-r[z]))/Math.sqrt(n))]);
   $('#trace-stats').innerHTML=detail.map(([k,v])=>`<span>${k}<strong>${v}</strong></span>`).join('')
  }
  function set(data,local){
   current=data;log.checked=data.log;
   $('#trace-kind').textContent=local?t('Local file','Yerel dosya'):id==='agriculture'?t('Published readings and reference','Yayımlanmış değerler ve referans'):t('Teaching example','Eğitim örneği');
   $('#trace-caption').textContent=data.note;
   controls.forEach((select,k)=>{
    select.innerHTML=(k===2?`<option value="-1">${t('None','Yok')}</option>`:'')+data.numeric.map(i=>`<option value="${i}">${i+1} · ${esc(data.labels[i])}</option>`).join('');
    select.value=data.numeric[k]??-1
   });
   draw()
  }
  input.onchange=async()=>{
   const file=input.files[0],token=++sequence;
   if(!file)return;
   $('#trace-error').textContent='';
   try{
    if(file.size>2097152)throw Error(t('File exceeds 2 MiB.','Dosya 2 MiB sınırını aşıyor.'));
    const data=parse(await file.text());if(input.isConnected&&token===sequence)set(data,true)
   }catch(e){
    if(input.isConnected&&token===sequence){input.value='';set(sample(id),false);$('#trace-error').textContent=e.message}
   }
  };
  $('#trace-sample').onclick=()=>{sequence++;input.value='';$('#trace-error').textContent='';set(sample(id),false)};
  for(const el of [...controls,log])el.onchange=draw;
  $('#trace-svg').onclick=()=>downloadFile(figure,'trace.svg','image/svg+xml');
  $('#trace-csv').onclick=()=>{
   const cols=selected().filter(i=>i>=0);
   downloadFile(exportCSV(current,cols),'Harran-trace.csv','text/csv')
  };
  $('#trace-full').onclick=()=>{
   const modal=$('#viewer');
   modal.innerHTML=`<div class="traceModal"><button type="button" class="textlink" data-dismiss>${ico('close')}${t('Close','Kapat')}</button>${figure}</div>`;
   modal.setAttribute('aria-label',t('Graph','Grafik'));modal.showModal()
  };
  set(sample(id),false)
 }
 return {render,bind,parse,sample,plot,exportCSV}
})();
function analysisPage(){return traceLab.render()}
function bindAnalysis(){traceLab.bind()}
