'use strict';
const deskKit=(()=>{
 const tabs={literature:['Literature & citations','Yayın ve kaynakça'],gaps:['Research questions','Araştırma boşlukları'],data:['Datasets & benchmarks','Veri ve karşılaştırma'],math:['Equations & units','Denklemler ve birimler'],uncertainty:['Uncertainty','Belirsizlik']};
 const active=()=>Object.hasOwn(tabs,part)?part:'literature';
 function ieee(p,j){
  const names=p.authors.split(', ').map(a=>{
   const [last,first]=nameForExport(a).split(', ');
   return (first?first.split(' ').map(s=>s[0]+'.').join(' ')+' ':'')+last
  });
  const who=names.length>6?names[0]+' et al.':names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0];
  const {volume,number,first,last}=metadata(p);
  const info=p.degree?[p.degree==='phd'?'Ph.D. dissertation':'M.S. thesis',p.journal]:[p.journal,volume&&'vol. '+volume,number&&'no. '+number,first&&(last?'pp. '+first+'–'+last:'p. '+first)];
  return '['+(j+1)+'] '+who+', “'+p.title+',” '+info.filter(Boolean).join(', ')+', '+p.date.slice(0,4)+(p.doi?', doi: '+p.doi:'. '+url(p))+'.'
 }
 function endnote(p){
  const {volume,number,first,last}=metadata(p);
  return ['%0 '+(p.degree?'Thesis':'Journal Article'),'%T '+p.title,...p.authors.split(', ').map(n=>'%A '+nameForExport(n)),
   '%D '+p.date.slice(0,4),(p.degree?'%I ':'%J ')+p.journal,volume&&'%V '+volume,number&&'%N '+number,
   first&&'%P '+first+(last?'-'+last:''),p.doi&&'%R '+p.doi,'%U '+url(p)].filter(Boolean).join('\r\n')+'\r\n'
 }
 const options=index=>papers.map((p,j)=>`<option value="${p.id}" ${index===j?'selected':''}>${p.date.slice(0,4)} · ${esc(p.title)}</option>`).join('');
 function record(p){
  const result=dossierNotes[p.id]||Object.values(examples).find(o=>o.paper===p.id).result;
  return `<article class="kitPanel">${methodBadge(p)}<h3>${recordLink(p,esc(p.title),'')}</h3>
   <p>${esc(p.authors)} · ${esc(p.date)}</p><div class="kicker">${p.topics.map(k=>t(...shortAreas[k])).join(' · ')}</div>
   <p>${esc(t(...result))}</p><div class="tools">${outlet(url(p),t('Source','Kaynak'))}${browse('reproduction/'+p.id,t('Test protocol','Deney planı'))}</div></article>`
 }
 function literature(){
  return `<h2>${t('Compare two studies','İki çalışmayı karşılaştırın')}</h2>
   <p>${t('Select from the group catalogue. Compare performance only if the metric, sample and test conditions agree.','Grup kataloğundan seçim yapın. Başarımı yalnızca ölçüt, örnek ve deney koşulları uyumluysa karşılaştırın.')}</p>
   <div class="kitPair">${[0,1].map(j=>`<label>${t('Record','Kayıt')} ${j+1}<select id="dk-${j}">${options(j)}</select></label>`).join('')}</div>
   <div class="kitPair" id="dk-pair">${papers.slice(0,2).map(record).join('')}</div>
   <div class="kitPanel"><h2>${t('Reference assistant','Kaynakça yardımcısı')}</h2>
   <p>${t('Inspect the IEEE draft and verify any missing bibliographic fields against the source. Downloads include both distinct records.','IEEE taslağını inceleyin ve eksik künye bilgilerini kaynaktan doğrulayın. İndirilen dosyalar iki farklı kaydı içerir.')}</p>
   <output id="dk-references"></output><div class="kitLine">${['BibTeX','RIS','EndNote','IEEE'].map((a,i)=>`<button data-cite-type="${i}">${a}</button>`).join('')}</div></div>`
 }
 function gaps(){
  return `<h2>${t('What remains to be tested?','Hangi sorular sınanabilir?')}</h2>
   <p>${t('These questions build on pairs of group records. Check the wider literature before claiming novelty.','Aşağıdaki sorular iki grup kaydına dayanır. Özgünlük iddiasından önce daha geniş bir kaynak taraması yapın.')}</p>
   <div class="kitPair">${groupChallenges.map(c=>`<article class="kitPanel"><div class="kicker">${t(...c.title)}</div>
    <h3>${t(...c.question)}</h3><p>${t(...c.test)}</p><strong>${t('Evidence needed','Gerekli kanıt')}</strong><p>${t(...c.result)}</p>
    ${c.refs.map(k=>recordLink(study(k),esc(study(k).title),'textlink')).join('<br>')}
    <div class="tools">${browse('challenges/'+c.id,t('Study design','Çalışma tasarımı'))}</div></article>`).join('')}</div>`
 }
 // Use a time split. Both two-parameter regressions see exactly the same prefix.
 function benchmark(n){
  const train=measured.slice(0,n);
  function fit(log){
   const mean=train.reduce((s,[x])=>s+x,0)/n;
   const trans=y=>log?Math.log(y):y;
   const avg=train.reduce((s,[,y])=>s+trans(y),0)/n;
   const slope=train.reduce((s,[x,y])=>s+(x-mean)*(trans(y)-avg),0)/train.reduce((s,[x])=>s+(x-mean)**2,0);
   return x=>{const u=avg+slope*(x-mean);return log?Math.exp(u):u}
  }
  const line=fit(false),exp=fit(true);
  const rows=measured.map(([x,y])=>[x,y,line(x),exp(x)]);
  const test=rows.slice(n),errors=[2,3].map(j=>Math.sqrt(test.reduce((s,row)=>s+(row[1]-row[j])**2,0)/test.length));
  return {errors,rows}
 }
 function score(n){
  const {rows,errors}=benchmark(n);
  return `<div class="kitPair">${errors.map((a,i)=>`<div class="dkScore">${i?t('Exponential','Üstel'):t('Linear','Doğrusal')} · RMSE <strong>${num(a,4)} V</strong></div>`).join('')}</div>
   <table><caption>${t('Figure 5 · Reading and estimates (V)','Şekil 5 · Okuma ve kestirimler (V)')}</caption>
   <thead><tr><th>h</th><th>${t('Read','Okuma')}</th><th>${t('Linear','Doğrusal')}</th><th>${t('Exp.','Üstel')}</th><th>${t('Set','Küme')}</th></tr></thead>
   <tbody>${rows.map((r,i)=>`<tr>${r.map(x=>'<td>'+num(x,3)+'</td>').join('')}<td>${i<n?t('Fit','Uyum'):t('Test','Test')}</td></tr>`).join('')}</tbody></table>`
 }
 function data(){
  return `<div class="kitSplit"><div class="kitPanel">
   <h2>${t('Discharge · Prediction on held-out points','Deşarj · Ayrılan noktalarda kestirim')}</h2>
   <p>${t('Eight readings transcribed from Figure 5. Fit V = a + bt and ln V = c + dt by least squares on the first n points. Compare voltage errors on the remaining times. Extrapolation may produce unphysical values. This small comparison is illustrative.','Şekil 5’ten aktarılmış sekiz okuma. İlk n noktada V = a + bt ve ln V = c + dt için en küçük kareler yöntemi kullanılır. Kalan zamanlardaki gerilim hataları karşılaştırılır. Aralık dışındaki kestirimler fiziksel sınırları aşabilir. Bu küçük örnek öğretim amaçlıdır.')}</p>
   <label>${t('Fit count','Uyum için nokta sayısı')}<select id="dk-n"><option>3</option><option>4</option><option selected>5</option><option>6</option></select></label>
   <div id="dk-score" aria-live="polite">${score(5)}</div>
   <div class="kitLine"><button id="dk-output">CSV</button>${outlet(url(study('soil')),'DOI · 10.46578/humder.1210812')}${browse('reproduction/soil',t('Compare your data','Verinizi karşılaştırın'))}</div>
   </div><section class="kitPanel"><h2>${t('Datasets','Veri kümeleri')}</h2>
   ${datasetEntries.map(([id,title,rights])=>`<details ${id==='discharge'?'open':''}><summary>${t(...title)}</summary><p>${t(...rights)}</p>${downloadLink('data/'+id+'.csv',id+'.csv')}</details>`).join('')}
   <div class="tools">${topicLinks(['data','science','analysis'])}</div></section></div>`
 }
 const eqs=[
  ['f₀ = 10⁶ / (2π RC)','R (kΩ)','C (nF)','Hz',(r,c)=>1e6/(2*Math.PI*r*c),10,1,'studio/analog?model=quadrature'],
  ['f₀ = 1000 / (2π √(LC))','L (µH)','C (pF)','MHz',(l,c)=>1000/(2*Math.PI*Math.sqrt(l*c)),1,25,'studio/rf?model=resonance'],
  ['λ = c / (f √εᵣ)','f (GHz)','εᵣ','mm',(f,e)=>299.792458/f/Math.sqrt(e),2.45,1,'studio/rf?model=array'],
  ['A = 20 log₁₀(V₂/V₁)','V₂ (V)','V₁ (V)','dB',(v,w)=>20*Math.log10(v/w),.5,1,'instruments'],
  ['P = V I','V (V)','I (mA)','mW',(v,i)=>v*i,3.3,15,'studio/agriculture?model=solar'],
  ['E = ½ CV²','C (F)','V (V)','J',(c,v)=>c*v*v/2,25,5,'reproduction/soil']
 ];
 const units=['p','n','µ','m','1','k','M','G'];
 const numberBox=(id,name,value,min=1e-12,max=1e12)=>`<label>${name}<input required type="number" id="dk-${id}" step="any" min="${min}" max="${max}" value="${value}"></label>`;
 const pair=(i)=>`<div class="kitFields">${numberBox('a',eqs[i][1],eqs[i][5])}${numberBox('b',eqs[i][2],eqs[i][6])}</div><p>${browse(eqs[i][7],t('Apply in the lab','Laboratuvarda uygulayın'))}</p>`;
 function math(){
  const prefix=(id,label,index)=>`<label>${label}<select id="dk-${id}">${units.map((u,k)=>`<option ${index===k?'selected':''}>${u}</option>`).join('')}</select></label>`;
  return `<div class="kitPair"><div class="kitPanel"><h2>${t('Equation library','Denklem kitaplığı')}</h2>
   <label>${t('Equation','Denklem')}<select id="dk-eq">${eqs.map(r=>'<option>'+r[0]+'</option>').join('')}</select></label>
   <div id="dk-args">${pair(0)}</div><output id="dk-result"></output></div>
   <div class="kitPanel"><h2>${t('SI prefix conversion','SI ön ek dönüşümü')}</h2><p>${t('Keep the same base unit. Choose 1 for no prefix.','Temel birimi koruyun. Ön eksiz değer için 1 seçin.')}</p>
   ${numberBox('input',t('Value','Değer'),1,-1e12)}<div class="kitFields">${prefix('from',t('From','Giriş'),2)}${prefix('to',t('To','Çıkış'),1)}</div><output id="dk-conv"></output></div></div>`
 }
 function propagation(x,y,u,v,rho,ratio){
  const a=ratio?1/y:y,b=ratio?-x/(y*y):x;
  return [ratio?x/y:x*y,Math.hypot(a*u+b*v*rho,b*v*Math.sqrt(1-rho*rho))]
 }
 function uncertainty(){
  return `<div class="kitPair"><div class="kitPanel"><h2>${t('Standard uncertainties','Standart belirsizlikler')}</h2>
   <label>${t('Model','Model')}<select id="dk-op"><option>P = VI</option><option>R = V/I</option></select></label>
   <div class="kitFields">${numberBox('x','V (V)',5,0)}${numberBox('u','u(V) (V)',.02,0)}${numberBox('y','I (A)',.2)}${numberBox('v','u(I) (A)',.005,0)}${numberBox('rho','ρ',0,-1,1)}${numberBox('k',t('Coverage factor k','Kapsama çarpanı k'),2,.1,10)}</div></div>
   <section class="kitPanel"><h2>${t('First-order propagation','Birinci mertebeden belirsizlik yayılımı')}</h2>
   <output id="dk-uout"></output><p>u² = a²u²(V) + b²u²(I) + 2ρab u(V)u(I)</p>
   <p>${t('a and b are partial derivatives with respect to voltage and current. Enter standard uncertainties and their correlation ρ. Use small uncertainties, especially relative to the divisor. U = ku. The coverage factor alone does not specify a probability.','a ve b gerilime ve akıma göre kısmi türevlerdir. Standart belirsizlikleri ve aralarındaki ρ ilişki katsayısını girin. Belirsizlikler özellikle bölene göre küçük olmalıdır. U = ku. Kapsama çarpanı tek başına olasılık belirtmez.')}</p></section></div>`
 }
 function render(){
  const key=active();
  return `<div class="wrap inner kit">
   <div class="kitLine kitTabs">${Object.entries(tabs).map(([k,label])=>nav('desk/'+k,t(...label),'kitChoice',key===k)).join('')}</div>
   <div id="dk-content">${({literature,gaps,data,math,uncertainty})[key]()}</div>
   <div class="tools">${topicLinks(['publications','methods','toolbox','analysis','workbench','glossary'])}</div></div>`
 }
 function bind(){
  const el=id=>$('#dk-'+id),val=id=>el(id).valueAsNumber,pos=id=>el(id).selectedIndex;
  const format=x=>Math.abs(x)>1e6||x!==0&&Math.abs(x)<.001?x.toExponential(4):num(x,6);
  const warning=t('Check input limits.','Giriş sınırlarını kontrol edin.');
  if(active()==='literature'){
   const list=()=>[...new Set([study(el(0).value),study(el(1).value)])];
   function update(){
    el('pair').innerHTML=list().map(record).join('');
    el('references').textContent=list().map(ieee).join('\n\n')
   }
   el(0).onchange=el(1).onchange=update;update();
   $$('[data-cite-type]').forEach((button,i)=>button.onclick=()=>{
    if(i<2)exportPapers(list(),i?'ris':'bib');
    else downloadFile(list().map(i===2?endnote:ieee).join('\r\n'),'references.'+(i===2?'enw':'txt'),'text/plain')
   })
  }
  if(active()==='data'){
   el('n').onchange=()=>el('score').innerHTML=score(+el('n').value);
   el('output').onclick=()=>{
    const n=+el('n').value;
    downloadCSV([['hour','transcribed_V','linear_V','exponential_V','subset'],...benchmark(n).rows.map((r,i)=>[...r,i<n?'fit':'test'])],'benchmark')
   }
  }
  if(['math','uncertainty'].includes(active())){
   const update=e=>{
    if(e?.target===el('eq'))el('args').innerHTML=pair(pos('eq'));
    if(active()==='math'){
     const eq=eqs[pos('eq')];
     el('result').textContent=el('a').validity.valid&&el('b').validity.valid?format(eq[4](val('a'),val('b')))+' '+eq[3]:warning;
     el('conv').textContent=el('input').validity.valid?format(val('input')*10**(3*(pos('from')-pos('to')))):warning
    }else{
     const ratio=pos('op'),[z,u]=propagation(...['x','y','u','v','rho'].map(val),ratio);
     el('uout').textContent=$$('#dk-content input').every(i=>i.validity.valid)?(ratio?'R':'P')+' = '+format(z)+' '+(ratio?'Ω':'W')+'\nu = '+format(u)+'\nU = '+format(u*val('k')):warning
    }
   };
   el('content').oninput=update;update()
  }
 }
 return {render,bind,propagation,benchmark,ieee,endnote,eqs}
})();
