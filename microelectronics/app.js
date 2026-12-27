'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',
 chip:'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3ZM8.5 8.5h7v7h-7zM8 1v3M16 1v3M8 20v3M16 20v3M1 8h3M1 16h3M20 8h3M20 16h3',
 users:'M15.5 21v-2A4 4 0 0 0 11.5 15h-6a4 4 0 0 0-4 4v2M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 3.3a4 4 0 0 1 0 7.5M18.5 15a4.8 4.8 0 0 1 4 4.6V21',
 book:'M12 6c-3-2-7-2.6-10-1.4v14c3-1.2 7-.6 10 1.4 3-2 7-2.6 10-1.4v-14C19 3.4 15 4 12 6v14',
 news:'M3 9h5c4 0 9-2.8 11-5v15c-2-2-7-5-11-5H3A2 2 0 0 1 1 12v-1a2 2 0 0 1 2-2zM8 9v5M4 14l2 7h3l-1-7M22 9v5',
 mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2.5 6l9.5 7 9.5-7',
 link:'M10 13a5 5 0 0 0 7.5.5l3.1-3.1a5 5 0 0 0-7-7.1l-1.8 1.8M14 11a5 5 0 0 0-7.5-.5l-3.1 3.1a5 5 0 0 0 7 7.1l1.8-1.8',
 copy:'M10 8h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2ZM15.5 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.5',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 cap:'M1 9l11-5 11 5-11 5zM5 11v6c4 3 10 3 14 0v-6M22 10v7',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',
 plus:'M4 12h16M12 4v16',wave:'M1 12h4l3-8 5 16 3-12 3 4h4',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
const ico=(n,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ex=(url,label,cl='')=>`<a target="_blank" rel="noopener noreferrer" class="${cl}" href="${esc(/^https:\/\//.test(url)?url:'#')}">${label}</a>`;
const dep='https://www.harran.edu.tr/akademik/lisans-programlarimiz/elektrik-elektronik-muhendisligi';
const hu='https://www.harran.edu.tr';
const dept='elektronik@harran.edu.tr',lead='kircay@harran.edu.tr';
const t=(a,b)=>lang==='en'?a:b, uni=()=>t('Harran University','Harran Üniversitesi');
const faculty=()=>t('Faculty of Engineering','Mühendislik Fakültesi');
const department=()=>t('Department of Electrical and Electronics Engineering','Elektrik-Elektronik Mühendisliği Bölümü');
const group=()=>t('Microelectronics Research Group','Mikroelektronik Araştırma Grubu');
const fullDate=d=>new Intl.DateTimeFormat(t('en-GB','tr-TR'),{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
function dateBox(d){
 const mo=new Intl.DateTimeFormat(t('en-GB','tr-TR'),{month:'short',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z')).slice(0,3);
 return `<time class="date" datetime="${esc(d)}" aria-label="${fullDate(d)}"><b>${d.slice(8)}</b><span>${mo.toLocaleUpperCase(lang)}</span></time>`
}
function heading(id,name,icon){
 return `<div class="sectionhead"><h2>${ico(icon,26)}${name}</h2>${nav(id,t('View all','Tümü'),'more')}</div>`
}
function banner(title){
 return `<div class="banner"><div class="wrap">${crumbs()}<h1>${title}</h1></div></div>`
}
const email=addr=>`<a class="textlink" href="mailto:${esc(addr)}">${ico('mail',17)}${esc(addr)}</a>`;
const normalize=q=>q.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function contact(){
 const addr=[uni(),faculty(),department(),t('Block F, 3rd floor, Osmanbey Campus','Osmanbey Yerleşkesi, F Blok, 3. kat'),t('P.O. Box 153, 63000 Şanlıurfa, Türkiye','PK 153, 63000 Şanlıurfa, Türkiye')];
 return `<div class="wrap inner duo contact"><div>
 <h2>${t('Research enquiries','Araştırma ve iş birliği')}</h2><p class="strong">Prof. Dr. Ali Kırçay</p><p>${t('Group Leader','Grup Yürütücüsü')}</p>${email(lead)}
 <div class="call"><a href="tel:+904143183000;ext=1040">+90 414 318 30 00</a> · ${t('Ext.','Dahili')} 1040</div>
 <h2>${t('Department office','Bölüm sekreterliği')}</h2>${email(dept)}<div class="call"><a href="tel:+904143183000">+90 414 318 30 00</a></div></div>
 <div class="address"><h2>${ico('pin',26)}${t('Visit us','Adresimiz')}</h2><address id="address">${addr.join('<br>')}</address>
 <button data-address="true" class="textlink">${ico('copy',17)}${t('Copy address','Adresi kopyala')}</button><div class="actions">${ex('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Harran Üniversitesi Mühendislik Fakültesi Osmanbey Yerleşkesi Şanlıurfa'),ico('pin',18)+t('Open in Maps','Haritada göster'),'btn primary')}</div></div></div>`
}
let timer;
async function copy(value){
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
 const box=document.createElement('textarea');box.value=value;box.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(box);box.select();
 try{ok=document.execCommand('copy')}catch{} box.remove()
 }
 const el=$('#toast');el.textContent=ok?t('Copied to clipboard','Panoya kopyalandı'):t('Select and copy the text below','Aşağıdaki metni seçip kopyalayın');
 if(!ok){const box=document.createElement('textarea');box.readOnly=true;box.value=value;el.append(box);el.classList.add("show");box.select()}
 el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),ok?2100:14500)
}
function menu(open=false){
 const b=$('#menubtn');b.setAttribute('aria-expanded',open);b.innerHTML=ico(open?'close':'menu',25);
 b.setAttribute('aria-label',open?t('Close menu','Menüyü kapat'):t('Open menu','Menüyü aç'));$('#links').classList.toggle('opened',open)
}

const byID=(list,id)=>list.find(x=>x.id===id);
const member=id=>byID(people,id),study=id=>byID(papers,id),field=id=>byID(fields,id);
const current=member(document.body.dataset.member),base=document.body.dataset.root??(current?'../../':document.body.dataset.entry?'../':'');
const bareName=m=>m.name.replace(/^(?:Prof\. |Dr\. )+/,'');
const findAuthor=author=>people.find(m=>normalize(bareName(m))===normalize(author));
const display=m=>t(m.name,m.nameTR||m.name);
const url=p=>p.doi?'https://doi.org/'+p.doi:p.url;
for(const p of papers) p.members=p.authors.split(', ').map(n=>findAuthor(n)?.id).filter(Boolean);
for(const p of projects) if(!p.members)p.members=study(p.paper).members;
let lang='en',page,part,query,graphic;
const pref='hu.microelectronics.language';
const forcedLang=new URLSearchParams(location.search||'').get('lang');
lang=['tr','en'].includes(forcedLang)?forcedLang:document.body.dataset.language||(getStored(pref)==='tr'?'tr':'en');
let keepLanguage=!!document.body.dataset.language||['tr','en'].includes(forcedLang);
const pageRoot=()=>!base||document.body.dataset.app==='entry'?'':base+(keepLanguage?lang+'/':'');
const languageUrl=route=>new URL(base+lang+'/#'+route,location.href).href;
const menus={home:['Home','Ana Sayfa'],research:['Research','Araştırma'],members:['People','Ekip'],publications:['Publications','Yayınlar'],projects:['Projects','Projeler'],facilities:['Facilities','Altyapı'],news:['News','Haberler'],join:['Join Us','Bize Katılın'],contact:['Contact','İletişim']};
Object.assign(icons,{
 arrow:'M4 12h16m-6-6 6 6-6 6',radio:'M12 22V11m-4 11h8M8 7a6 6 0 0 0 0 8M16 7a6 6 0 0 1 0 8M5 4a10 10 0 0 0 0 14M19 4a10 10 0 0 1 0 14M13 11a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 leaf:'M3 22 15 10M6 19C0 7 10 6 20 3c2 14-6 19-14 16Z',bolt:'M14 2 4 14h7l-1 8 10-13h-8l2-7Z',
 zoom:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
 export:'M5 13v6h14v-6M12 3v12m-5-5 5 5 5-5',network:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M23 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M10 8l-5 7m9-7 5 7M7 18h10'
});
const nav=(route,label,cl='',active=false)=>`<a href="${pageRoot()}#${esc(route)}" class="${cl}"${active?' aria-current="page"':''}>${label||t(...menus[route])}</a>`;
const personLink=(m,label,cl='study')=>`<a class="${cl}" href="${base}people/${m.id}/${keepLanguage?'?lang='+lang:''}">${label||display(m)}</a>`;
const lineUp=list=>list.map(id=>personLink(member(id))).join(' · ');
const researchLink=(f,label,cl='textlink')=>nav('research/'+f.id,label||t(...f.name),cl);
const listLink=(params,label,cl='textlink')=>nav('publications?'+new URLSearchParams(params),label,cl);
const browse=(route,label)=>nav(route,label+ico('arrow',17),'textlink');
const outlet=(uri,label)=>ex(uri,label+ico('link',15),'textlink');
const degreeLabel=degree=>degree==='phd'?t('Doctoral thesis','Doktora tezi'):t('Master’s thesis','Yüksek lisans tezi');
const authorLine=p=>p.authors.split(', ').map(a=>{const m=findAuthor(a);return m?personLink(m,esc(a)):esc(a)}).join(', ');
function bio(m){
 let text=esc(m[lang]).replace(/\[([^\]]+)\]/,(_,label)=>ex(m.work,label,'study'));
 for(const id of m.phdSupervisors||[]){
  const mentor=member(id),name=bareName(mentor);
  text=text.replace(name,()=>personLink(mentor,name))
 }
 return text
}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
const dateRange=(a,b)=>a===b?fullDate(a):a.slice(0,7)===b.slice(0,7)?Number(a.slice(-2))+'–'+fullDate(b):fullDate(a)+' – '+fullDate(b);
const intro=words=>`<p class="intro">${words}</p>`;
const panel=(title,text,links='')=>`<section class="panel"><h3>${title}</h3><p>${text}</p>${links?`<div class="tools">${links}</div>`:''}</section>`;
const subhead=(title,icon='')=>`<h2 class="subhead">${icon?ico(icon,25):''}${title}</h2>`;
const tags=list=>`<div class="tags">${list.map(id=>researchLink(field(id),null,'tag')).join('')}</div>`;
function figure(id,full=false){
 const [work,no,file,pg,w,h,en,tr]=figures[id], p=study(work), cb=file==='5597136'||file==='4452579';
 const credit={vlf:'F. Şen, A. Kırçay & B. Sonbaş Cobb',soil:'M. H. Suzer',biomedical:'F. Z. Adalar & A. Kırçay',resonator:'E. Altınözen'}[work];
 const pdf=`https://dergipark.org.tr/${cb?'en':'tr'}/download/article-file/${file}#page=${pg}`;
 const policy=cb?'https://dergipark.org.tr/en/pub/cbayarfbe/page/22427':'https://dergipark.org.tr/tr/pub/humder/about-journal';
 const img=`<img loading="${full?'eager':'lazy'}" src="${base}figures/${id}.webp" width="${w}" height="${h}" alt="${esc(t(en,tr))}">`;
 const src=`${ex(pdf,esc(credit)+` (${p.date.slice(0,4)}) · `+t('Fig. ','Şekil ')+no)} · ${ex(policy,t('Licence','Lisans'))}`;
 return `<figure class="illustration">${full?img:`<button class="enlarge" data-zoom="${id}" aria-label="${esc(t('Enlarge','Büyüt')+' — '+t(en,tr))}">${img}${ico('zoom',16)}</button>`}
 <figcaption>${full?`<strong>${t(en,tr)}</strong>${ex(url(p),esc(p.title),'study')}<br>${t('Cropped figure','Şekilden kesit')} · `:''}${src}${full&&work!=='soil'?` · ${ex('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}`:''}</figcaption></figure>`
}
function feature(f){
 const p=study(figures[f.figs[0]][0]);
 const title=f.id==='rf'?t('Microwave sensing on flexible surfaces','Esnek yüzeylerde mikrodalga ile algılama'):t(...f.title);
 const summary=f.id==='rf'?t('Bending a split-ring resonator changes its frequency response. Simulations show how the direction and angle of the bend affect reflection and transmission.','Yarık halka rezonatörün bükülmesi frekans yanıtını değiştiriyor. Benzetimler, bükülme yönü ve açısının yansıma ve iletimi nasıl etkilediğini gösteriyor.'):t(...f.highlight);
 return `<article class="feature">${figure(f.figs[0])}<h3>${researchLink(f,title+ico('arrow',19),'featurelink')}</h3><p>${summary}</p><div class="credits">${lineUp(p.members)}</div>${outlet(url(p),t('Read the study','Çalışmayı incele'))}</article>`
}
function areas(){
 return `<div class="areas">${fields.map(f=>researchLink(f,`${ico(f.icon,26)}<strong>${t(...f.name)}</strong>${ico('arrow',18)}`,'area')).join('')}</div>`
}
function joinBand(){
 return `<section class="joinband"><div class="wrap"><div><h2>${t('Interested in working with us?','Birlikte çalışalım')}</h2><p>${t('Explore ideas for a thesis or discuss a research collaboration.','Tez konularına göz atın veya bir araştırma fikrini ekibimizle paylaşın.')}</p></div>${nav('join',t(...menus.join)+ico('arrow',19),'btn primary')}</div></section>`
}
function home(){return portalHome()}
function projectCard(a){
 const types={funded:['Funded study','Destekli çalışma'],transfer:['Technology transfer','Teknoloji transferi'],lab:['Laboratory research','Laboratuvar araştırması']};
 return `<article class="project"><div class="kicker">${t(...types[a.type])}${a.grant?' · '+a.grant:''}</div><h3>${t(...a.title)}</h3><p>${t(...a.text)}</p><div class="credits">${lineUp(a.members)}</div>
 <div class="tools">${browse('projects/'+a.id,t('Project details','Proje ayrıntıları'))}${outlet(a.url,a.grant?t('Funding record','Destek kaydı'):a.demo?t('University report','Üniversite haberi'):t('Laboratory page','Laboratuvar sayfası'))}${a.paper?ex(url(study(a.paper)),t('Article','Makale')):ex(a.demo,t('Field demonstration','Tarla uygulaması'))}${page==='research'?'':researchLink(field(a.area),t('Research area','Araştırma alanı'))}</div></article>`
}
function highlight(f){
 const p=study(f.study);
 return `<div class="focus"><div class="kicker">${p.degree?degreeLabel(p.degree):t('Featured study','Öne çıkan çalışma')} · ${p.date.slice(0,4)}</div><h3>${t(...f.title)}</h3><p>${t(...f.highlight)}</p><div class="credits">${lineUp(p.members)}</div>${outlet(url(p),t('Read the study','Çalışmayı incele'))}</div>`
}
function research(){
 if(part==='studies')return studyCollection();
 const f=field(part);
 if(!f)return `<div class="wrap inner">${subhead(t('Research Areas','Araştırma Alanları'),'grid')}${areas()}
 <div class="tools">${browse('research/studies',t('One study from each researcher','Her araştırmacıdan bir çalışma'))}${guide('highlights')}${guide('national')}${guide('lab')}${guide('world')}${guide('timeline')}${guide('ideas')}${guide('partners')}</div>
 ${subhead(t('Six studies from the group','Gruptan altı çalışma'),'wave')}
 <div class="focuses">${fields.map(a=>`<article>${highlight(a)}${researchLink(a,t('Explore this area','Alanı incele')+ico('arrow',16))}</article>`).join('')}</div>
 ${network()}</div>${joinBand()}`;
 const list=papers.filter(p=>p.topics.includes(f.id)),related=projects.filter(a=>a.area===f.id);
 return `<div class="wrap inner">${browse('research',t('All research areas','Tüm araştırma alanları'))}${intro(t(...f.intro))}
 <div class="credits">${lineUp(f.members)}</div><div class="detail${f.figs.length?'':' single'}">${highlight(f)}${f.figs.length?`<div>${figures[f.figs[0]][0]!==f.study?`<p class="related">${t('From a related paper','İlgili başka bir makaleden')} · ${ex(url(study(figures[f.figs[0]][0])),esc(t(figures[f.figs[0]][6],figures[f.figs[0]][7])),'study')}</p>`:''}${figure(f.figs[0])}</div>`:''}</div>
 ${f.figs.length>1?`<div class="trio extra">${f.figs.slice(1).map(id=>figure(id)).join('')}</div>`:''}
 ${subhead(t('Selected work','Seçili çalışmalar'),'book')}${list.slice(0,3).map(p=>paper(p,true)).join('')}
 ${listLink({area:f.id},t('Browse and export all','Tümünü incele ve dışa aktar')+` (${list.length}) `+ico('arrow',17))}
 ${subhead(t('Projects and applications','Projeler ve uygulamalar'),'chip')}
 ${related.length?related.map(projectCard).join(''):outputCard(f)}
 ${subhead(t('A question for prospective students','Öğrenciler için araştırma sorusu'),'cap')}<p>${t(...f.proposal)}</p><div class="tools">${browse('join',t('Discuss a thesis idea','Tez fikrini paylaş'))}${guide('ideas')}</div></div>`
}

// Each entry refers to a work by the featured researcher. Full author lists appear with the links.
const examples={
 kircay:{
  paper:'inverters',
  question:['How can solar, wind and fuel cells supply the same system?','Güneş paneli, rüzgâr türbini ve yakıt hücresi aynı sistemi nasıl besleyebilir?'],
  result:['The team designed single-phase and three-phase inverters and studied how to manage power from multiple sources while charging a backup battery.','Ekip, tek fazlı ve üç fazlı eviriciler tasarladı. Farklı kaynaklardan gelen gücü yönetirken yedek bataryanın nasıl şarj edilebileceğini inceledi.']},
 fadilesen:{
  paper:'vlf',
  question:['Can a single input produce three filter responses at once?','Tek bir girişten aynı anda üç süzgeç yanıtı alınabilir mi?'],
  result:['For remote sensing in the 3–30 kHz band, the researchers designed a circuit that produces low-pass, high-pass and all-pass outputs simultaneously.','Araştırmacılar 3–30 kHz bandında uzaktan algılama için bir devre tasarladı. Devre aynı giriş işaretinden alçak geçiren, yüksek geçiren ve tüm geçiren çıkışlar üretiyor.']},
 fzadalar:{
  paper:'biomedical',
  question:['How far can a biomedical filter be tuned electronically?','Biyomedikal bir süzgecin frekansı elektronik olarak ne kadar değiştirilebilir?'],
  result:['In circuit simulations, the researchers tuned a low-pass filter from 1 to 120 kHz using a 3 V supply.','Araştırmacılar, devre benzetimlerinde 3 V besleme gerilimiyle çalışan alçak geçiren süzgecin frekansını 1 kHz ile 120 kHz arasında ayarladı.']},
 hasarikarci:{
  paper:'audio',
  question:['How can an audio circuit adjust bass and treble?','Bir ses devresi bas ve tiz düzeylerini nasıl ayarlar?'],
  result:['The team designed fractional-order filters that change the gain at the low or high end of the audio spectrum. The circuits operate in current mode.','Ekip, ses işaretinin düşük veya yüksek frekanslarındaki kazancını değiştirmek için kesir mertebeli süzgeçler tasarladı. Devreler akım modunda çalışıyor.']},
 nbesli:{
  paper:'solar',
  question:['Which cells in a solar panel are defective?','Güneş panelinin hangi hücreleri kusurlu?'],
  result:['SolarELTester first locates individual cells in electroluminescence images. It classified five types of defect with 98.71% accuracy on the study’s validation set.','SolarELTester önce elektrolüminesans (electroluminescence, EL) görüntülerindeki hücreleri tek tek belirliyor. Sistem, çalışmanın doğrulama veri kümesinde beş kusur türünü %98,71 doğrulukla sınıflandırdı.']},
 ekremaltinozen:{
  paper:'flexible',
  question:['What happens to a wearable antenna when it twists?','Giyilebilir bir anten burulduğunda performansı nasıl değişir?'],
  result:['The researchers modelled a flexible antenna operating at 5–6 GHz. They compared its response to twisting, spherical bending and saddle-shaped deformation.','Araştırmacılar 5–6 GHz bandında çalışan esnek bir anteni modelledi. Antenin burulma, küresel bükülme ve eyer biçiminde şekil değiştirmeye verdiği yanıtları karşılaştırdı.']},
 mhsuzer:{
  paper:'soil',
  question:['How long can a soil sensor run without sunlight?','Toprak nem sensörü güneş ışığı olmadan ne kadar çalışabilir?'],
  result:['The prototype measures soil moisture every minute and sends the average every ten minutes. With the solar panel disconnected, a fully charged supercapacitor powered the circuit for up to 38 hours in the test.','Prototip dakikada bir ölçüm yapıyor ve on dakikada bir ortalama değeri gönderiyor. Deneyde güneş paneli devreden çıkarıldığında tam dolu süper kapasitör devreyi 38 saate kadar besledi.']},
 ruknettin:{
  paper:'pv-thesis',
  question:['How can a solar array find its maximum power point in partial shade?','Kısmen gölgelenen bir güneş paneli dizisinde en yüksek güç noktası nasıl bulunur?'],
  result:['For his master’s thesis, Işık developed an algorithm to find the highest peak on a power–voltage curve with several peaks. He tested it in simulations of grid-connected and stand-alone systems.','Işık, yüksek lisans tezinde güç-gerilim eğrisindeki birden çok tepe arasından en yükseğini izleyen bir algoritma geliştirdi. Algoritmayı şebekeye bağlı ve şebekeden bağımsız sistemlerin benzetimlerinde sınadı.']}
};
function studyExample(m){
 const example=examples[m.id],p=study(example.paper);
 return `<article class="case"><div class="kicker">${p.degree?degreeLabel(p.degree):t('Journal article','Araştırma makalesi')} · ${p.date.slice(0,4)}</div>
 ${personLink(m,display(m)+ico('arrow',17),'textlink')}
 <h2>${t(...example.question)}</h2><p>${t(...example.result)}</p>
 <details class="cross" id="work-${m.id}"><summary>${t('Study details','Çalışmanın künyesi')}</summary>
 <p${p.degree||p.id==='soil'?' lang="tr"':''}>${esc(p.title)}</p><p>${authorLine(p)}</p>
 <p>${p.degree?`${uni()} · ${t('Supervisor','Tez danışmanı')} · ${personLink(member(p.supervisor))}`:`${esc(p.journal)} · ${esc(p.issue)}`}</p></details>
 <div class="tools">${labLink(m)}${moreLab(m)}${outlet(url(p),p.degree?t('Thesis record','Tez kaydı'):t('Article','Makale'))}${listLink({member:m.id},t('All works by this researcher','Araştırmacının tüm çalışmaları'))}</div></article>`
}
function studyCollection(){
 return `<div class="wrap inner"><div class="tools">${browse('research',t('Research areas','Araştırma alanları'))}${browse('members',t('Meet the team','Ekibi tanıyın'))}</div>
 <div class="focuses collection">${people.filter(m=>examples[m.id]).map(studyExample).join('')}</div></div>`
}

// Keep active joint supervision separate from authorship and completed degrees.
function doctoralRecord(student,supervisor=null){
 const peers=student.phdSupervisors.filter(id=>id!==supervisor?.id);
 return `<article class="project doctoral">
 <div class="kicker">${t('PhD in progress','Devam eden doktora')}</div>
 <h3>${personLink(student,display(student)+ico('arrow',18),'featurelink')}</h3>
 <p>${t('Lecturer, Electricity Programme, Harran University','Öğretim Görevlisi, Harran Üniversitesi Elektrik Programı')}</p>
 ${supervisor?`<p>${t('Jointly supervised with '+lineUp(peers),lineUp(peers)+' ile ortak danışmanlık')}</p>`:
 `<p><strong>${t('Joint supervisors','Ortak danışmanlar')}</strong></p><div class="tools">${peers.map(id=>personLink(member(id),display(member(id))+ico('arrow',16),'textlink')).join('')}</div>`}
 <div class="tools">${email(student.id+'@harran.edu.tr')}${supervisor?browse('members/phd',t('PhD students','Doktora öğrencileri')):personLink(student,t('Academic profile','Akademik profil')+ico('arrow',16),'textlink')}</div>
 </article>`
}
function activeDoctorates(m){
 const students=people.filter(student=>student.phdSupervisors?.includes(m.id));
 if(!students.length)return '';
 return subhead(t('Current doctoral supervision','Devam eden doktora danışmanlığı'),'cap')+students.map(student=>doctoralRecord(student,m)).join('')
}
function doctoralRoster(){
 const students=people.filter(m=>m.phdSupervisors?.length);
 return subhead(t('PhD students','Doktora öğrencileri'),'cap')+
 `<div class="duo">${students.map(m=>doctoralRecord(m)).join('')}</div>`+
 subhead(t('Completed doctoral theses','Tamamlanmış doktora tezleri'),'book')+
 `<div class="duo">${papers.filter(p=>p.degree==='phd').map(thesisRow).join('')}</div>`+
 `<div class="actions">${browse('join',t('Explore thesis ideas','Tez fikirlerini incele'))}</div>`
}

function resources(m,all=false){
 const havis='https://havis.harran.edu.tr/'+(['ruknettin','mhsuzer'].includes(m.id)?m.id:'akademisyen/'+m.id);
 return `<div class="resources">${[
  m.scholar&&ex('https://scholar.google.com/citations?user='+m.scholar+'&hl='+lang,ico('cap',18)+'Google Scholar','textlink'),
  m.rg&&ex('https://www.researchgate.net/profile/'+m.rg,'ResearchGate','textlink'),
  m.orcid&&ex('https://orcid.org/'+m.orcid,'ORCID'+(all?' '+m.orcid:''),'textlink'),
  ex(havis,'HAVİS','textlink'),
  ex(m.profile||hu+'/personel/'+m.id+'%40harran.edu.tr',t('University profile','Üniversite profili'),'textlink')
 ].filter(Boolean).join('')}</div>`
}
function person(m){
 const leader=m.id==='kircay';
 return `<article class="person${leader?' lead':''}"><div class="identity">${memberInitials(m)}<div>
 ${leader?`<div class="kicker">${t('Group leader','Grup yürütücüsü')}</div>`:''}<h3>${personLink(m,display(m)+ico('arrow',19),'featurelink')}</h3>${email(m.id+'@harran.edu.tr')}</div></div><p class="focusLine">${profileTitle(m)}</p>${intake(m)}<details class="memberMore"><summary>${t('Biography and academic links','Biyografi ve akademik bağlantılar')}</summary><p>${bio(m)}</p>${resources(m)}</details>${personLink(m,t('Academic profile','Akademik profil')+ico('arrow',17),'textlink')}</article>`
}
function profile(m){
 const list=papers.filter(p=>p.members.includes(m.id)),related=projects.filter(a=>a.members.includes(m.id)),theses=papers.filter(p=>p.supervisor===m.id);
 const degrees={BSc:['BSc','Lisans'],MSc:['MSc','Yüksek lisans'],PhD:['PhD','Doktora']};
 const education=m.degrees.map(([d,u,y])=>`<li><strong>${t(...degrees[d])}${y?' · '+y:''}</strong>${u?`<span>${u}${/University|Technology/.test(u)?'':t(' University',' Üniversitesi')}</span>`:''}</li>`).join('');
 return `<div class="wrap inner profile">${browse('members',t('All researchers','Tüm araştırmacılar'))}
 <div class="twocol"><section>${m.id==='kircay'?`<div class="kicker">${t('Group leader','Grup yürütücüsü')}</div>`:''}
 <div class="profileIntro">${memberInitials(m)}${intro(bio(m))}</div>${intake(m)}<div class="tools">${email(m.id+'@harran.edu.tr')}${labLink(m)}${moreLab(m)}${shortCV(m)}<button data-share>${ico('copy',16)}${t('Copy profile link','Profil bağlantısını kopyala')}</button></div>
 ${subhead(t('Research interests','Araştırma alanları'))}${tags(m.topics)}
 ${subhead(t('Academic profiles','Akademik profiller'))}${resources(m,true)}${profileExtras(m)}</section>
 <aside class="panel">${m.id==='mhsuzer'?`<h2>${t('Academic position','Akademik görev')}</h2><p class="position">${t('Assistant Professor, Department of Computer Engineering','Bilgisayar Mühendisliği Bölümü, Dr. Öğretim Üyesi')}<br>${uni()}</p><div>${outlet(hu+'/personel/mhsuzer%40harran.edu.tr',t('University record','Üniversite kaydı'))}</div>`:''}
 ${m.phdSupervisors?`<h2>${t('PhD in progress','Devam eden doktora')}</h2><p class="position">${t('Joint supervisors','Ortak danışmanlar')}</p><div class="mentor-links">${m.phdSupervisors.map(id=>personLink(member(id),display(member(id)),'textlink')).join('')}${browse('members/phd',t('PhD students','Doktora öğrencileri'))}</div>`:''}
 <h2>${m.phdSupervisors?t('Completed degrees','Tamamlanan eğitim'):t('Education','Eğitim')}</h2><ul class="education">${education}</ul><div class="tools">${outlet(m.source,t('Source','Kaynak'))}${m.id==='fadilesen'?outlet(hu+'/personel/fadilesen%40harran.edu.tr/egitimbilgilerim',t('University record','Üniversite kaydı')):''}</div></aside></div>
 ${memberHighlights(m)}
 ${subhead(t('Open research problem','Açık araştırma problemi'),'wave')}
 <div class="profileProblem">${questionCard(researchQuestions.find(r=>r[0]===m.id),true)}</div>
 <div class="tools">${topicLinks(['questions','expertise','ideas'])}</div>
 <details class="memberMore"><summary>${t('Research portfolio and thesis topics','Araştırma portföyü ve tez konuları')}</summary>${workPortfolio(m)}</details>
 ${subhead(t('Selected publications and theses','Seçili yayınlar ve tezler'),'book')}
 <details class="memberMore"><summary>${t('View all selected records','Seçili kayıtların tümü')} · ${list.length}</summary>${list.map(p=>paper(p,true)).join('')}</details>
 ${listLink({member:m.id},t('Filter and export','Süz ve dışa aktar')+` (${list.length}) `+ico('arrow',18))}
 ${subhead(t('Projects and research outputs','Projeler ve araştırma çıktıları'),'chip')}
 ${related.length?related.map(projectCard).join(''):outputCard(field(m.topics[0]),m)}
 ${activeDoctorates(m)}
 ${theses.length?subhead(t('Completed theses supervised','Danışmanlığında tamamlanan tezler'),'cap')+theses.map(thesisRow).join(''):''}
 <div class="actions">${nav('members',t('Back to people','Ekibe dön'),'btn outline')}${nav('join',t('Thesis enquiries','Tez hakkında bilgi al'),'btn primary')}</div></div>`
}
const tabs=(items,group,selected)=>`<div class="tabs">${Object.entries(items).map(([key,labels])=>nav(group+(key?'/'+key:''),t(...labels),'',selected===key)).join('')}</div>`;
function thesisRow(p){
 return `<article class="project"><div class="kicker">${degreeLabel(p.degree)} · ${p.date}</div><h3>${personLink(member(p.members[0]),p.authors,'')}</h3><p lang="tr">${esc(p.title)}</p><p>${t('Supervisor','Danışman')} · ${personLink(member(p.supervisor))}</p>${outlet(p.url,t('Thesis record','Tez kaydı')+' '+p.issue)}</article>`
}
function members(){
 const items={'':['Faculty','Akademik ekip'],phd:['PhD students','Doktora öğrencileri'],msc:['MSc students','Yüksek lisans öğrencileri'],alumni:['Alumni','Mezunlar'],network:['Co-authorship','Ortak yazarlık']};
 const section=Object.hasOwn(items,part)?part:'';
 let body;
 if(section==='alumni')body=subhead(t('Completed degrees','Tamamlanan tezler'),'cap')+intro(t('These public records document degrees supervised at Harran University by members of the research group.','Bu listede, grup üyelerinin danışmanlığında Harran Üniversitesinde tamamlanan ve tez kaydı yayımlanan çalışmalar yer alıyor.'))+papers.filter(p=>p.degree).map(thesisRow).join('');
 else if(section==='network')body=network();
 else if(section==='phd')body=doctoralRoster();
 else if(section)body=subhead(t(...items[section]),'cap')+intro(t('There are no published names on the current student roster. For supervision enquiries, contact the group leader or explore the completed theses below.','Bu program için güncel öğrenci listesi yayımlanmadı. Danışmanlık hakkında grup yürütücüsüne yazabilir, aşağıda tamamlanmış tezleri inceleyebilirsiniz.'))+
 `<div class="tools">${email(lead)}${browse('join',t('Explore thesis ideas','Tez fikirlerini incele'))}</div>`+subhead(t('Previous theses','Tamamlanmış tezler'))+papers.filter(p=>p.degree===section).map(thesisRow).join('');
 else body=`${subhead(t('Academic staff','Akademik ekip'),'users')}${browse('research/studies',t('One study from each researcher','Her araştırmacıdan bir çalışma'))}${person(people[0])}<div class="duo">${people.slice(1).map(person).join('')}</div>`;
 return `<div class="wrap inner">${tabs(items,'members',section)}<div class="tools relation">${topicLinks(['clusters','expertise','finder'])}</div>${body}</div>`
}
// Count only shared authorship. A supervisor is not a co-author of a student's thesis.
function edges(){
 const counts=new Map();
 for(const p of papers.filter(p=>p.doi)) {
  const ids=[...new Set(p.members)].sort();
  ids.forEach((a,i)=>ids.slice(i+1).forEach(b=>{const key=a+'+'+b;counts.set(key,(counts.get(key)||0)+1)}));
 }
 return [...counts].map(([key,n])=>[...key.split('+'),n]).sort((a,b)=>b[2]-a[2]);
}
function network(){
 const pairs=edges(),ids=[...new Set(pairs.flatMap(([a,b])=>[a,b]))];
 const coords=Object.fromEntries(ids.map((id,i)=>{const a=(i/ids.length)*2*Math.PI-Math.PI/2;return [id,[175+Math.cos(a)*115,132+Math.sin(a)*103]]}));
 // Put the highest-degree author between their collaborators so that edges do not cross.
 if(ids.length===4){
  const degree=id=>pairs.filter(([a,b])=>id===a||id===b).length;
  const [hub,top,bottom,leaf]=[...ids].sort((a,b)=>degree(b)-degree(a));
  Object.assign(coords,{[hub]:[176,132],[top]:[65,35],[bottom]:[65,229],[leaf]:[296,132]});
 }
 const name=id=>display(member(id)).split(' ').at(-1);
 const lines=pairs.map(([a,b,n])=>`<line x1="${coords[a][0]}" y1="${coords[a][1]}" x2="${coords[b][0]}" y2="${coords[b][1]}" stroke="#4b9bd6" stroke-width="${1.6+Math.min(n,7)}"/>`).join('');
 const points=ids.map(id=>`<g transform="translate(${coords[id].join(' ')})"><rect x="-49" y="-18" width="98" height="36" rx="18" fill="#093563"/><text fill="#fff" text-anchor="middle" y="5" font-weight="600" font-size="15">${name(id)}</text></g>`).join('');
 return `<section class="network">${subhead(t('Co-authorship network','Ortak yazarlık ağı'),'network')}
 <div class="netbody"><svg viewBox="0 0 350 264" aria-hidden="true">${lines}${points}</svg>
 <div><p>${t('Each line joins two group members who wrote an article together. Thicker lines mean more shared articles in this catalogue. Select a pair to see their papers.','Her çizgi, birlikte makale yazmış iki grup üyesini bağlıyor. Çizgi kalınlığı bu katalogdaki ortak makale sayısını gösteriyor. Yayınları görmek için bir ikili seçin.')}</p>
 ${pairs.map(([a,b,n])=>listLink({member:a,coauthor:b},`<span>${name(a)} &amp; ${name(b)}</span><b>${n} ${ico('arrow',15)}</b>`,'pair')).join('')}</div></div></section>`
}

function paper(p,short=false){
 const linkName=p.degree?t('Thesis record','Tez kaydı'):'DOI';
 const detail=p.degree?`${degreeLabel(p.degree)} · ${uni()}`:esc(p.journal)+(short?'':', '+esc(p.issue));
 const photo=!short&&publishedVisuals[p.id];
 return `<article class="paper"><div class="qPaper${photo?' hasFigure':''}"><div>${methodBadge(p)}<div class="meta"><span>${p.date.slice(0,4)}</span> ${detail}</div>
 <h3${p.degree||p.id==='soil'||p.language==='tr'?' lang="tr"':''}>${recordLink(p,esc(p.title),'recordTitle')}</h3><p>${authorLine(p)}</p>
 ${p.degree?`<p>${t('Supervisor','Danışman')} · ${personLink(member(p.supervisor))}</p>`:''}
 ${short?'':tags(p.topics)}<div class="tools">${ex(url(p),ico('link',16)+linkName)}<button data-cite="${p.id}">${ico('copy',16)}${t('Copy citation','Künyeyi kopyala')}</button>
 <button data-ris="${p.id}">${ico('export',16)}RIS · EndNote</button><button data-bib="${p.id}">${ico('export',16)}BibTeX</button></div></div>${photo?figure(photo):''}</div></article>`
}
const param=key=>query.get(key)||'';
function selection(){
 const words=normalize(param('q')).trim().split(/\s+/);
 return papers.filter(p=>
 (!param('year')||p.date.startsWith(param('year')))&&
 (!param('member')||p.members.includes(param('member')))&&
 (!param('coauthor')||p.members.includes(param('coauthor')))&&
 (!param('area')||p.topics.includes(param('area')))&&
 (!param('method')||methodIndex[p.id]===param('method'))&&
 (!param('kind')||(param('kind')==='theses'?p.degree:p.doi))&&
 matchesWords(p,words))
}
function showList(){
 const list=selection();
 $('#resultcount').textContent=t(`${list.length} of ${papers.length} records`,`Gösterilen yayınlar · ${list.length} / ${papers.length}`);
 $('#results').innerHTML=list.length?list.map(p=>paper(p)).join(''):`<p class="empty">${t('No records match these filters. Try removing a filter.','Bu ölçütlere uygun kayıt bulunamadı. Bir filtreyi kaldırarak tekrar deneyin.')}</p>`;
 $('#allris').disabled=$('#allbib').disabled=!list.length;
 $('#refresh').disabled=refreshing||!list.some(p=>p.doi);
 const other=member(param('coauthor'));
 $('#pair').innerHTML=other?`<button class="tag" id="dropPair">${t('Co-author','Ortak yazar')} · ${display(other)} ${ico('close',16)}</button>`:'';
 if(other)$('#dropPair').onclick=()=>{query.delete('coauthor');updateQuery()}
}
function updateQuery(){
 const args=query.toString();
 history.replaceState(null,'','#publications'+(args?'?'+args:''));
 showList()
}
function bindPublications(){
 showList();
 for(const el of $$('#filters [name]')){
  el.addEventListener(el.name==='q'?'input':'change',()=>{
   if(el.value)query.set(el.name,el.value);else query.delete(el.name);
   if(el.name==='member')query.delete('coauthor');
   updateQuery();
  })
 }
 $('#filters').onsubmit=e=>e.preventDefault();
 $('#reset').onclick=()=>{for(const el of $$('#filters [name]'))el.value='';query=new URLSearchParams();updateQuery();$('#q').focus()};
 $('#allris').onclick=()=>exportPapers(selection(),'ris');
 $('#allbib').onclick=()=>exportPapers(selection(),'bib');
 $('#refresh').onclick=()=>crossref(selection(),true);
 $('#enable').onchange=e=>{autoSync=e.target.checked;setStored(syncKey,autoSync?'1':'0');if(autoSync)crossref(papers)};
 if(autoSync)crossref(papers);
}
function publications(){
 const values=(key,items)=>items.map(([v,label])=>`<option value="${esc(v)}"${param(key)===v?' selected':''}>${esc(label)}</option>`).join('');
 const select=(id,label,items)=>`<label>${label}<select name="${id}" id="${id}">${values(id,items)}</select></label>`;
 const years=Array.from(new Set(papers.map(p=>p.date.slice(0,4)))).sort().reverse();
 return `<div class="wrap inner">
 <div class="tools relation">${topicLinks(['highlights','impact','feeds','updates'])}</div>
 <form id="filters" class="find"><label class="wide">${ico('search',20)}<input name="q" id="q" type="search" maxlength="200" aria-label="${t('Search publications','Yayınlarda ara')}" placeholder="${t('Search by topic, title, author, journal or DOI','Konu, başlık, yazar, dergi veya DOI ara')}" value="${esc(param('q'))}"></label>
 ${select('member',t('Researcher','Araştırmacı'),[['',t('All researchers','Tüm araştırmacılar')],...people.map(m=>[m.id,display(m)])])}
 ${select('area',t('Research area','Araştırma alanı'),[['',t('All areas','Tüm alanlar')],...fields.map(f=>[f.id,t(...f.name)])])}
 ${select('year',t('Year','Yıl'),[['',t('All years','Tüm yıllar')],...years.map(y=>[y,y])])}
 ${select('kind',t('Type','Tür'),[['',t('All works','Tüm çalışmalar')],['articles',t('Articles','Makaleler')],['theses',t('Theses','Tezler')]])}
 ${select('method',t('Main method','Ana yöntem'),[['',t('All methods','Tüm yöntemler')],...Object.entries(methodTypes).map(([id,label])=>[id,t(...label)])])}
 </form>
 <details class="qNote"><summary>${t('How are studies classified?','Yöntemler nasıl sınıflandırıldı?')}</summary><p>${t('Each record has one primary method based on its published description. Hardware or field trials, numerical models, analysis of existing observations and reviews are grouped separately. A study can use additional methods.','Her kaydın yayımlanan açıklamasına göre bir ana yöntem seçildi. Donanım veya saha deneyi, sayısal modelleme, mevcut verilerin çözümlenmesi ve derlemeler ayrı gruplardadır. Çalışmada başka yöntemler de kullanılmış olabilir.')}</p></details>
 <div class="summary"><span id="resultcount" role="status"></span><span id="pair"></span><button id="reset">${t('Clear filters','Filtreleri temizle')}</button></div>
 <div class="tools export"><button id="allris">${ico('export',17)}${t('Export results','Sonuçları indir')} · RIS / EndNote</button><button id="allbib">${ico('export',17)}BibTeX</button>
 ${nav('members/network',ico('network',17)+t('Co-authorship','Ortak yazarlık'))}<button data-share>${ico('link',16)}${t('Copy link','Bağlantıyı kopyala')}</button></div>
 <details class="cross" id="metadata-panel"><summary>${t('Update publication details via Crossref','Crossref ile yayın bilgilerini güncelle')}</summary>
 <p>${t('Check the volume, issue and pages for the filtered articles. This browser sends only the DOIs to Crossref and saves the results for seven days. The original catalogue stays available.','Süzülen makalelerin cilt, sayı ve sayfa bilgilerini kontrol edin. Tarayıcı Crossref’e yalnızca DOI numaralarını gönderir ve sonuçları yedi gün saklar. Özgün katalog erişilebilir kalır.')}</p>
 <div class="tools"><button id="refresh">${t('Check filtered articles now','Süzülen makaleleri şimdi kontrol et')}</button><label><input type="checkbox" id="enable"${autoSync?' checked':''}>${t('Automatically update all articles weekly when I visit this page','Bu sayfayı ziyaret ettiğimde tüm makaleleri haftada bir güncelle')}</label></div>
 <p role="status" id="crossStatus">${esc(refreshNote)}</p></details><section class="papers" id="results"></section><section id="reviewedList"></section></div>`
}

const admissionPage=hu+'/akademik/enstituler/lisansustu-egitim-enstitusu/duyurular';
function outputCard(f,m){
 const p=m?papers.find(p=>p.members.includes(m.id)&&url(p)===m.work):study(f.study);
 if(!p)return '';
 return `<article class="project"><div class="kicker">${p.degree?degreeLabel(p.degree):t('Research output','Araştırma çıktısı')} · ${p.date.slice(0,4)}</div>
 <h3>${ex(url(p),esc(p.title))}</h3><p>${m&&m.id==='hasarikarci'?t('This work examines how changing the filter order shapes the transition between the low and high levels of an audio shelving filter.','Çalışmada, süzgeç mertebesinin bas ve tiz bölgeleri arasındaki geçişi nasıl biçimlendirdiği inceleniyor.'):m&&m.id==='fadilesen'?t('The team designed low-pass, high-pass and all-pass filters for remote sensing in the 3–30 kHz range.','Ekip, 3–30 kHz aralığında uzaktan algılama için alçak geçiren, yüksek geçiren ve tüm geçiren süzgeçler tasarladı.'):t(...f.highlight)}</p><div class="credits">${lineUp(p.members)}</div>
 <div class="tools">${outlet(url(p),t('Study','Çalışma'))}${researchLink(f)}</div></article>`
}
function projectPage(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['national','briefs','technical','roadmap'])}${guide('industry')}${guide('world')}${guide('ideas')}${guide('partners')}</div>${subhead(t('Funded studies','Destekli çalışmalar'),'book')}
 <div class="duo">${projects.filter(p=>p.type==='funded').map(projectCard).join('')}</div>
 ${subhead(t('Technology transfer and laboratory research','Teknoloji transferi ve laboratuvar araştırmaları'),'chip')}
 <div class="duo">${projects.filter(p=>p.type!=='funded').map(projectCard).join('')}</div>
 ${subhead(t('Research outputs','Araştırma çıktıları'),'wave')}
 <div class="duo">${fields.map(f=>outputCard(f)).join('')}</div></div>`
}
function facilities(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['inventory','gallery','data'])}</div>${equipment()}${subhead(t('Prototypes and measurements','Prototipler ve ölçümler'),'wave')}
 ${intro(t('The team built a solar-powered soil moisture sensor and measured how its supply voltage changed in the dark. Explore the hardware, the system design and the discharge measurements in the original paper.','Ekip, güneş enerjisiyle çalışan toprak nem sensörünü geliştirdi ve karanlıkta besleme geriliminin nasıl değiştiğini ölçtü. Makaleden alınan görseller prototipi, sistemin yapısını ve boşalma ölçümlerini gösteriyor.'))}
 <div class="trio">${['sensor','diagram','discharge'].map(id=>figure(id)).join('')}</div>
 ${subhead(t('Circuit and electromagnetic simulation','Devre ve elektromanyetik alan benzetimleri'),'chip')}
 <div class="trio">${['vlf','gain','bending'].map(id=>figure(id)).join('')}</div>
 ${subhead(t('Research facilities at Harran University','Harran Üniversitesinde araştırma olanakları'),'grid')}
 <div class="duo panels">${panel(faculty(),t('The faculty lists electronics laboratories for circuit design, communications and control. Computing facilities support software development and data analysis.','Fakültenin elektronik laboratuvarlarında devre tasarımı, haberleşme ve kontrol çalışmaları yürütülüyor. Bilgisayar laboratuvarları yazılım geliştirme ve veri analizini destekliyor.'),outlet(hu+'/akademik/fakulteler/muhendislik-fakultesi/bolumler/arastirma-olanaklari',t('Faculty facilities','Fakültenin araştırma olanakları'))+outlet(hu+'/akademik/fakulteler/muhendislik-fakultesi/bolumler/laboratuvar-olanaklari',t('Laboratory directory','Laboratuvar olanakları')))}
 ${panel(t('Applied Electromagnetics Lab','Uygulamalı Elektromanyetik Laboratuvarı'),t('Work at the related laboratory includes electromagnetic modelling and measurements of the frequency response of microwave resonators. Contact the researchers to discuss the needs of a specific experiment.','İlgili laboratuvarda elektromanyetik modelleme ve mikrodalga rezonatörlerinin frekans yanıtı ölçümleri yapılıyor. Deneyinizin gereksinimlerini görüşmek için araştırmacılarla iletişime geçebilirsiniz.'),outlet('https://harranemlab.github.io/research/microwave-resonant-sensing.html',t('Resonant sensing','Rezonatörle algılama'))+browse('contact',t(...menus.contact)))}</div></div>`
}
function join(){
 const call=news[0],open=today()>=calendar[0][1]&&today()<=calendar[0][2];
 return `<div class="wrap inner"><div class="tools">${topicLinks(['funding','apply','finder','stories'])}${guide('students')}${guide('mentors')}${guide('industry')}${guide('partners')}${guide('ideas')}${brochure()}</div>${subhead(t('Graduate research','Lisansüstü araştırma'),'cap')}
 ${intro(t('Interested in a master’s or doctoral thesis? Choose a question, look at a related paper and send a brief proposal to the researcher whose work matches your interests.','Yüksek lisans veya doktora tezi için önce bir araştırma sorusu seçin. İlgili bir yayını inceleyin ve kısa önerinizi o alanda çalışan araştırmacıya gönderin.'))}
 <div class="duo panels">${panel(t('Contact a researcher','Araştırmacıya ulaşın'),t('Describe your background, what you want to test and the methods you would like to use. For a collaboration, include the experiment or measurement you have in mind.','Eğitiminizi, sınamak istediğiniz fikri ve kullanmayı düşündüğünüz yöntemleri kısaca anlatın. İş birliği için planladığınız deneyi veya ölçümü de belirtin.'),browse('members',t('Find a researcher','Araştırmacı bul'))+`<a href="mailto:${lead}?subject=${encodeURIComponent(t('Graduate research enquiry','Lisansüstü araştırma talebi'))}">${t('Email the group leader','Grup yürütücüsüne yazın')}</a>`)}
 ${panel(t('Apply through the Graduate School','Enstitü üzerinden başvurun'),open?t('The application window for spring 2027 runs from 20 to 30 December 2026. Check programme quotas and requirements in the official announcement.','2026–2027 bahar yarıyılı için başvurular 20–30 Aralık 2026 tarihlerinde alınıyor. Program kontenjanları ve koşulları için resmî ilanı inceleyin.'):t('Check the official announcements for application dates, required documents and programme quotas.','Başvuru tarihlerini, istenen belgeleri ve program kontenjanlarını enstitünün duyurularından kontrol edin.'),outlet(open?call.link:admissionPage,t('Official announcements','Resmî duyurular'))+browse('news/calendar',t('Calendar','Takvim')))}</div>
 ${subhead(t('Ideas for discussion','Görüşmeye açık araştırma soruları'),'book')}<p>${t('These questions are starting points for a conversation. Supervision and funding depend on the programme and the researcher.','Bu sorular, olası tez konularını görüşmek için birer başlangıç önerisidir. Danışmanlık ve burs olanakları programa ve araştırmacıya göre değişir.')}</p>
 <div class="duo">${fields.map(f=>`<article class="project"><div class="kicker">${t(...f.name)}</div><h3>${t(...f.proposal)}</h3><div class="credits">${lineUp(f.members)}</div>${researchLink(f,t('Explore the research','Araştırmayı incele')+ico('arrow',16))}</article>`).join('')}</div></div>`
}
const expired=n=>n.until?n.until<today():n.date<new Date(Date.parse(today())-180*86400000).toISOString().slice(0,10);
const liveEvents=()=>calendar.filter(e=>e[2]>=today()).sort((a,b)=>a[1].localeCompare(b[1]));
const eventName=e=>t(e[4],e[5]);
function newsName(n){
 return t(...({graduate:['Graduate School','Lisansüstü Eğitim Enstitüsü'],seminar:['Seminar','Seminer'],publication:['Publication','Yayın'],transfer:['Technology transfer','Teknoloji transferi']}[n.category]))+' · '+n.date.slice(0,4)
}
function brief(n){
 return nav('news/'+news.indexOf(n),`${dateBox(n.date)}<span><strong>${esc(n[lang])}</strong><small>${newsName(n)}</small></span>`,'newsrow')
}
function notice(n){
 const i=news.indexOf(n);
 return `<details class="notice" id="announcement-${i}"${part===String(i)?' open':''}><summary>${dateBox(n.date)}<span><strong>${esc(n[lang])}</strong><small>${newsName(n)}</small></span>${ico('plus',21)}</summary><div><p>${esc(t(n.descEn,n.descTr))}</p>
 <div class="tools">${outlet(n.link,t('Original announcement','Kaynak'))}${[0,1,2].includes(i)?browse('news/calendar',t('Calendar','Takvim')):''}${i===4?browse('projects',t('Technology transfer','Teknoloji transferi')):''}</div></div></details>`
}
function saveEvent(e){
 const next=new Date(Date.parse(e[2])+86400000).toISOString().slice(0,10);
 const fold=line=>{let a='',row='';for(const s of line){if(new TextEncoder().encode(row+s).length>74){a+=row+'\r\n ';row=''}row+=s}return a+row};
 const label=eventName(e).replace(/[\\;,]/g,'\\$&');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Harran Microelectronics//Academic Calendar//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
 `UID:${e[0]}-${e[1]}@harranemlab.github.io`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z')}`,
 'DTSTART;VALUE=DATE:'+e[1].replaceAll('-',''),'DTEND;VALUE=DATE:'+next.replaceAll('-',''),'SUMMARY:'+uni()+' · '+label,'URL:'+news[e[3]].link,'TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR',''];
 downloadFile(lines.map(fold).join('\r\n'),'Harran-'+e[0]+'.ics','text/calendar')
}
function eventRow(e){
 return `<article class="event"><div>${dateBox(e[1])}</div><div><h3>${eventName(e)}</h3><p>${dateRange(e[1],e[2])}</p><div class="tools">${outlet(news[e[3]].link,t('Official notice','Resmî duyuru'))}${e[2]>=today()?`<button data-ics="${e[0]}">${ico('calendar',17)}${t('Add to calendar','Takvime ekle')} (.ics)</button>`:''}</div></div></article>`
}
function newsPage(){
 const id=/^\d+$/.test(part)?Number(part):-1;
 const tab=part==='calendar'?'calendar':(part==='archive'||(news[id]&&expired(news[id])))?'archive':'';
 let content;
 if(tab==='calendar'){
  const past=calendar.filter(e=>e[2]<today()).sort((a,b)=>b[1].localeCompare(a[1]));
  content=subhead(t('Academic calendar','Akademik takvim'),'calendar')+(liveEvents().map(eventRow).join('')||intro(t('No upcoming dates have been announced.','Yaklaşan bir etkinlik tarihi açıklanmadı.')))+(past.length?`<details class="cross"><summary>${t('Past events','Geçmiş etkinlikler')} (${past.length})</summary>${past.map(eventRow).join('')}</details>`:'')
 }else{
  const list=news.filter(n=>n.date<=today()&&expired(n)===(tab==='archive'));
  content=list.map(notice).join('')||intro(t('There are no notices in this section.','Bu bölümde duyuru bulunmuyor.'));
 }
 return `<div class="wrap inner"><div class="tools">${topicLinks(['seminars','report'])}</div>${tabs({'':['News and announcements','Haberler ve duyurular'],calendar:['Calendar','Takvim'],archive:['Archive','Arşiv']},'news',tab)}${content}
 <div class="tools">${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}${outlet(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div></div>`
}

// Each station has a paper, a researcher and a set of reproducible starting values.
const stations=[
 {id:'power',person:'kircay',paper:'inverters',icon:'bolt',
 title:['Renewable power flow','Yenilenebilir enerji akışı'],
 prompt:['Can the sources meet the demand? Change generation or inverter efficiency and follow the power balance.','Kaynaklar talebi karşılıyor mu? Üretimi veya evirici verimini değiştirerek güç dengesini inceleyin.'],
 model:['The load draws P/η from the DC bus. A battery can charge or discharge at up to 500 W. Power left over is curtailed. This instantaneous balance assumes the battery has available capacity.','Yük, doğru akım barasından P/η kadar güç çekiyor. Batarya en fazla 500 W ile şarj veya deşarj olabiliyor. Kalan üretim kısılıyor. Anlık hesapta bataryanın yeterli doluluğa ve boş kapasiteye sahip olduğu varsayılıyor.'],
 inputs:[['sun','Solar','Güneş',0,1600,25,750,'W'],['wind','Wind','Rüzgâr',0,1200,25,400,'W'],['fuel','Fuel cell','Yakıt hücresi',0,800,25,150,'W'],['demand','Demand','Talep',100,3000,50,1400,'W'],['eta','Inverter efficiency','Evirici verimi',70,100,1,92,'%']]},
 {id:'fractional',person:'fadilesen',paper:'multi',icon:'wave',
 title:['Fractional-order filter','Kesir mertebeli süzgeç'],
 prompt:['How does the filter order change the slope? Compare your design to a first-order reference.','Mertebe arttıkça süzgecin eğimi nasıl değişiyor? Eğriyi birinci mertebeden süzgeçle karşılaştırın.'],
 model:['H(f) = 1 / [1 + (jf/f₀)ᵅ]. The scale frequency f₀ is not generally the −3 dB point. The high-frequency slope approaches −20α dB per decade.','H(f) = 1 / [1 + (jf/f₀)ᵅ]. Ölçek frekansı f₀ ile −3 dB frekansı farklı olabilir. Yüksek frekanslarda, frekans her on katına çıktığında kazanç yaklaşık 20α dB azalır.'],
 inputs:[['order','Order α','Mertebe α',0.25,1.6,.05,.7,''],['scale','Scale frequency f₀','Ölçek frekansı f₀',1,30,1,10,'kHz'],['probe','Probe frequency','İncelenen frekans',1,200,1,25,'kHz']]},
 {id:'biomedical',person:'fzadalar',paper:'biomedical',icon:'chip',
 title:['Biomedical low-pass filter','Biyomedikal alçak geçiren süzgeç'],
 prompt:['Try passing the signal while attenuating the interference. Move the cut-off frequency through the reported tuning range.','Giriş işaretini korurken girişimi bastırmayı deneyin. Kesim frekansını makaledeki ayar aralığında değiştirin.'],
 model:['Illustrative second-order Butterworth response. Gain = −10 log₁₀[1 + (f/fc)⁴] dB. Only the 1–120 kHz tuning range comes from the paper. This model does not reproduce its transistor circuit.','İkinci mertebeden ideal Butterworth süzgeci. Kazanç = −10 log₁₀[1 + (f/fc)⁴] dB. Makaleden yalnızca 1–120 kHz ayar aralığı alındı. Benzetimde tranzistör düzeyindeki devre yerine ideal yanıt kullanılıyor.'],
 inputs:[['cutoff','Cut-off','Kesim frekansı',1,120,1,12,'kHz'],['signal','Signal','İşaret',.5,20,.5,4,'kHz'],['noise','Interference','Girişim',21,200,1,60,'kHz']]},
 {id:'audio',person:'hasarikarci',paper:'audio',icon:'wave',
 title:['Bass and treble','Bas ve tiz ayarı'],
 prompt:['Shape the spectrum and listen to two seconds of filtered test noise. Start at a low listening volume.','Frekans yanıtını değiştirin ve iki saniyelik süzülmüş deneme gürültüsünü dinleyin. Düşük ses düzeyinde başlayın.'],
 model:['Two digital shelving filters at 250 Hz and 4 kHz illustrate tone control. The plot uses a 48 kHz sample rate. Playback uses your device’s rate. The paper studies fractional-order analog circuits.','250 Hz ve 4 kHz için iki sayısal bas ve tiz süzgeci kullanılıyor. Grafiğin örnekleme frekansı 48 kHz, sesin örnekleme frekansı cihazınıza bağlı. Makalede kesir mertebeli analog devreler inceleniyor.'],
 inputs:[['bass','Bass','Bas',-12,12,1,6,'dB'],['treble','Treble','Tiz',-12,12,1,-4,'dB']]},
 {id:'cells',person:'nbesli',paper:'solar',icon:'grid',
 title:['Solar cell inspection','Güneş hücresi incelemesi'],
 prompt:['Inspect the dark features and choose a label. Compare your choice with the expert annotation.','Koyu bölgeleri inceleyin ve bir etiket seçin. Kararınızı uzmanların verdiği etiketle karşılaştırın.'],
 model:['Six unmodified electroluminescence images with defect probability labels 0 or 1 from the public ELPV dataset. Contrast changes only the display. This is a visual exercise independent of the SolarELTester classifier.','ELPV veri kümesinden kusur olasılığı 0 veya 1 olarak etiketlenmiş altı özgün elektrolüminesans (electroluminescence, EL) görüntüsü kullanılıyor. Kontrast yalnızca ekran görünümünü değiştiriyor. Bu görsel alıştırma SolarELTester sınıflandırıcısından bağımsızdır.'],
 inputs:[['sample','Cell','Hücre',1,6,1,1,'/ 6'],['contrast','Contrast','Kontrast',60,200,5,100,'%']]},
 {id:'antenna',person:'ekremaltinozen',paper:'flexible',icon:'radio',
 title:['Flexible antenna in 3D','Üç boyutlu esnek anten'],
 prompt:['Bend or twist a patch. Then adjust the assumed change in electrical length to see how the resonance moves.','Yama antenin şeklini bükme veya burulma açısıyla değiştirin. Ardından elektriksel uzunluktaki değişimi ayarlayıp rezonans frekansının nasıl kaydığını izleyin.'],
 model:['A 60 × 42 mm sheet follows a circular arc or a helicoid. The independent matched RLC model uses Q = 9 and fᵣ = 5.5 GHz / (1 + ΔL/L). The angle changes the 3D shape only. Predicting its actual electrical effect requires a full-wave solution or measurements.','60 × 42 mm yüzey, dairesel yay ya da helis biçiminde şekilleniyor. Bağımsız direnç, bobin ve kapasitör (resistor, inductor, capacitor, RLC) modeli Q = 9 ve fᵣ = 5,5 GHz / (1 + ΔL/L) kullanıyor. Açı yalnızca geometriyi değiştiriyor. Gerçek elektriksel etki için tam dalga çözümü veya ölçüm gerekir.'],
 inputs:[['bend','Deformation angle','Şekil değiştirme açısı',-160,160,5,80,'°'],['view','Viewing angle','Bakış açısı',-180,180,5,35,'°'],['stretch','Assumed electrical length change','Varsayılan elektriksel uzunluk değişimi',-12,12,.5,4,'%']]},
 {id:'sensor',person:'mhsuzer',paper:'soil',icon:'leaf',
 title:['Batteryless soil sensor','Pilsiz toprak nem sensörü'],
 prompt:['Will the sensor last until sunrise? Compare the estimated supply voltage with the 0.5 V operating limit.','Sensör gün doğumuna kadar çalışabilir mi? Hesaplanan besleme gerilimini 0,5 V çalışma sınırıyla karşılaştırın.'],
 model:['The model starts at sunset with 5 V and uses E = ½C(V² − 0.5²). Daylight adds constant net harvested power. Leakage and conversion losses are omitted. The separate measured curve is transcribed from Fig. 5 in the paper with the panel disconnected.','Model gün batımında 5 V ile başlıyor ve E = ½C(V² − 0,5²) kullanıyor. Gündüz sabit güç toplanıyor. Kaçaklar ve dönüşüm kayıpları ihmal ediliyor. Ayrı ölçüm eğrisi, makalenin 5. şeklindeki güneş paneli devre dışıyken alınan değerleri gösteriyor.'],
 inputs:[['cap','Capacitance','Kapasite',1,40,1,10,'F'],['load','Load power','Yük gücü',.25,8,.25,1,'mW'],['harvest','Daylight power','Gündüz toplanan güç',0,16,.5,3,'mW'],['night','Night length','Gece süresi',6,19,1,12,'h']]},
 {id:'pv',person:'ruknettin',paper:'pv-thesis',icon:'bolt',
 title:['Solar power under shade','Gölgelenme altında güneş enerjisi'],
 prompt:['Shade the second section of a solar array. Move the operating voltage and compare its power to the highest peak.','Dizinin ikinci bölümünü gölgeleyin. Çalışma gerilimini değiştirerek üretilen gücü en yüksek tepeyle karşılaştırın.'],
 model:['Two sections in series with ideal bypass diodes, each rated at 20 V open circuit and 5 A short circuit in full sunlight. The model sweeps current numerically using V = 20 max(0, 1 − (I/Isc)¹⁰) for each section. The peak search illustrates the problem from the thesis.','İdeal köprüleme diyotlarına sahip iki seri bölüm kullanılıyor. Her bölüm tam ışıkta 20 V açık devre gerilimine ve 5 A kısa devre akımına sahip. Her bölüm için V = 20 max(0, 1 − (I/Isc)¹⁰) ile akım taranıyor. Tezdeki problemi göstermek için en yüksek tepe sayısal olarak aranıyor.'],
 inputs:[['shade','Shade on section 2','İkinci bölümde gölgelenme',0,95,1,55,'%'],['voltage','Operating voltage','Çalışma gerilimi',0,40,.1,27,'V']]}
];
const model=teachingModels;
const round=(v,n=2)=>Number(v.toFixed(n));
const num=(x,n=2)=>Number(x).toLocaleString(t('en-GB','tr-TR'),{maximumFractionDigits:n});
const exampleImages=[[68,1,'poly'],[4,0,'mono'],[9,0,'mono'],[1,1,'mono'],[61,0,'poly'],[5,1,'mono']];
const measured=[[0,5],[6,4.6],[12,4.1],[18,3.3],[24,2.4],[30,1.5],[36,.8],[38,.5]];
const labFor=m=>stations.find(s=>s.person===m.id);
const labLink=m=>browse('lab/'+labFor(m).id,t('Try the experiment','Uygulamayı dene'));
const sourceLab=()=>`<a href="${base}models.js" download="models.js" class="textlink">${ico('export',16)}${t('Model source','Model kodu')} (.js)</a>`;
const capLine=(station)=>t(...station.title);
const liveStation=()=>byID(stations,part)||stations[0];
let labData,activeAudio,labAnswers={},shape='bend',sensorMode='model',cachedInput={};
const imageCredits=()=>`© 2018 ZAE Bayern &amp; Sergiu Deitsch · ${ex('https://github.com/zae-bayern/elpv-dataset','ELPV','study')} · ${ex('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0','study')}`;
const defaultsFor=s=>Object.fromEntries(s.inputs.map(([key,,,,,,initial])=>[key,initial]));
const activeInput=s=>cachedInput[s.id]??defaultsFor(s);
function experimentParams(s){
 const args=new URLSearchParams(activeInput(s));
 if(s.id==='sensor')args.set('curve',sensorMode);
 if(s.id==='antenna')args.set('shape',shape);
 return args.toString()
}
function restoreExperiment(s,args){
 const values=defaultsFor(s);
 for(const [key,,,min,max,step] of s.inputs){
  const raw=args.get(key);
  if(!raw||!/^[-+]?\d{1,5}(?:\.\d{1,4})?$/.test(raw))continue;
  const v=Number(raw),steps=(v-min)/step;
  if(v>=min&&v<=max&&Math.abs(steps-Math.round(steps))<1e-7)values[key]=v
 }
 cachedInput[s.id]=values;
 if(s.id==='sensor')sensorMode=args.get('curve')==='measured'?'measured':'model';
 if(s.id==='antenna')shape=args.get('shape')==='twist'?'twist':'bend'
}
const readout=(v,u)=>`${num(v)} ${u==='h'?t('h','sa'):u}`;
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
function stats(rows){
 return rows.map(([value,name])=>`<div><strong>${value}</strong><span>${name}</span></div>`).join('')
}
function csvRows(rows){
 return rows.map(row=>row.map(v=>{
  if(typeof v==='number')return +v.toPrecision(8);
  const value=String(v??'').replace(/^[=+@-]/,"'$&");
  return '"'+value.replaceAll('"','""')+'"'
 }).join(',')).join('\r\n')+'\r\n'
}
function downloadCSV(rows,label){
 downloadFile('\ufeff'+csvRows(rows),'Harran-'+label+'.csv','text/csv')
}
function diagram(body,desc,w=640,h=340){
 return `<svg class="viz" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(desc)}" xmlns="http://www.w3.org/2000/svg"><title>${esc(desc)}</title>${body}</svg>`
}
const labColors=['#0567bc','#b24e14','#00776d','#784594'];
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
function stopSound(){
 if(activeAudio){activeAudio.close().catch(()=>{});activeAudio=null}
 if($('#listen'))$('#listen').innerHTML=ico('wave',17)+t('Play test noise','Deneme sesini çal')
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

const extra={
 ideas:['Joint project proposals','Ortak proje önerileri','network'],
 partners:['Visits and partnerships','Ziyaret ve ortaklıklar','users'],
 lab:['Virtual microelectronics lab','Sanal mikroelektronik laboratuvarı','wave'],
 impact:['Research impact','Araştırma etkisi','grid'],
 mentors:['Academic family tree','Akademik danışmanlık ağacı','network'],
 industry:['Industry collaboration','Sanayi iş birliği','chip'],
 open:['Open science','Açık bilim','book'],
 timeline:['Research timeline','Araştırma zaman çizelgesi','calendar'],
 world:['International collaborations','Uluslararası iş birlikleri','pin'],
 students:['Student opportunities','Öğrenciler için araştırma konuları','cap']
};
Object.assign(menus,{explore:['Explore','Keşfet']},extra);
const sectionLabel=k=>t(...menus[k]);
const guide=(k='explore')=>nav(k,ico(extra[k]?.[2]||'grid',18)+sectionLabel(k),'textlink');
const upLink=()=>`<div class="tools wayback">${guide()}${page==='impact'?guide('timeline'):page==='timeline'?guide('impact'):page==='open'?guide('lab'):page==='students'?guide('mentors'):guide('students')}</div>`;
function discovery(){
 const notes={
  ideas:['Explore six potential collaborations and plan a first experiment.','Altı ortak çalışma önerisini ve ilk deneyleri inceleyin.'],
  partners:['Plan a research visit, postdoctoral project or joint funding proposal.','Araştırma ziyareti, doktora sonrası çalışma veya ortak proje başvurusu planlayın.'],
  lab:['Change a circuit parameter, inspect a solar cell or bend an antenna in 3D.','Devre parametrelerini değiştirin, güneş hücresi inceleyin veya anteni üç boyutta bükün.'],
  impact:['Filter the catalogue by researcher and check citations on Crossref.','Kataloğu araştırmacıya göre süzün, atıfları Crossref üzerinden kontrol edin.'],
  mentors:['Follow current and completed supervision relationships.','Devam eden ve tamamlanan tezlerde öğrenci ve danışman ilişkilerini izleyin.'],
  industry:['Match an engineering problem with a team and prepare a first enquiry.','Mühendislik probleminize uygun uzmanları bulun ve görüşme talebi hazırlayın.'],
  open:['Download the teaching models, data and bibliographic records.','Öğretici modelleri, verileri ve yayın künyelerini indirin.'],
  timeline:['Trace publications, degrees and technology transfer by year.','Yayınları, tamamlanan tezleri ve teknoloji transferini yıllara göre inceleyin.'],
  world:['See the institutions and publications behind international co-authorship.','Uluslararası ortak yayınları ve bu yayınlarda yer alan kurumları inceleyin.'],
  students:['Find a starting question, suggested methods and a concrete deliverable.','Seviyenize uygun bir soru, önerilen yöntemler ve beklenen çıktıları bulun.']
 };
 return `<div class="wrap inner"><div class="tools">${topicLinks(['clusters','technical','briefs','software','feeds','questions','expertise','visits','archive','national','finder','highlights','find','apply','roadmap','gallery','data','report','seminars','ecosystem','funding','stories','inventory','cases','updates'])}</div><div class="discovery">${Object.keys(extra).map(k=>nav(k,`<div>${ico(extra[k][2],26)}${ico('arrow',18)}</div><h2>${sectionLabel(k)}</h2><p>${t(...notes[k])}</p>`,'discover')).join('')}</div></div>`
}
const crossUrl=p=>'https://api.crossref.org/works/'+encodeURIComponent(p.doi);
// Crossref REST, is-referenced-by-count. Static fallback for the selected DOI records.
const crossrefDate='2026-12-26';
const crossrefSnapshot=Object.freeze({
 '10.24012/dumf.1903618':0,
 '10.18466/cbayarfbe.1862145':0,
 '10.1016/j.aeue.2026.156295':0,
 '10.1007/s11082-026-08761-z':0,
 '10.1016/j.solmat.2025.113974':9,
 '10.1007/s11220-026-00758-y':0,
 '10.18466/cbayarfbe.1604126':0,
 '10.46578/humder.1741743':1,
 '10.1109/access.2025.3606359':4,
 '10.3390/nitrogen6030082':3,
 '10.3390/fractalfract9060377':5,
 '10.1016/j.egyr.2024.08.085':12,
 '10.3390/fractalfract8040181':7,
 '10.1109/tap.2023.3262671':14,
 '10.1016/j.aeue.2023.154608':8,
 '10.46578/humder.1210812':0,
 '10.1016/j.eswa.2024.124230':34,
 '10.54365/adyumbd.1494765':2,
 '10.46578/humder.1240123':0,
 '10.1109/tap.2022.3165539':6,
 '10.46578/humder.1024913':0,
 '10.24012/dumf.955658':0,
 '10.24012/dumf.661925':11,
 '10.3906/elk-1311-259':1
});
function citationInfo(p){
 const saved=crossrefSnapshot[p.doi?.toLowerCase()];
 if(Number.isSafeInteger(p.citations)&&p.citations>=0&&p.citationDate&&(!Number.isInteger(saved)||p.citationDate>=crossrefDate))
  return {count:p.citations,date:p.citationDate};
 return Number.isInteger(saved)?{count:saved,date:crossrefDate}:null
}
const filteredImpact=()=>papers.filter(p=>!member(part)||p.members.includes(part));
function citationData(list){
 const rows=list.filter(p=>p.doi).map(p=>[p,citationInfo(p)]);
 const known=rows.filter(([,v])=>v);
 const count=known.reduce((s,[,v])=>s+v.count,0);
 return {rows,known,count}
}
function citationBlock(){
 const {rows,known,count}=citationData(filteredImpact());
 const dateLabel=t('Accessed','Erişim');
 const dates=[...new Set(known.map(([,v])=>v.date))].sort();
 const range=dates.length>1?[dates[0],dates.at(-1)].join(' – '):dates[0];
 return `<div id="citationSummary" class="stats">${stats([
 [known.length?num(count):'—',t('Citations to selected articles','Seçili makalelere yapılan atıflar')],
 [known.length+' / '+rows.length,t('Articles with citation data','Atıf bilgisi olan makaleler')],
 [known.length?num(known.filter(([,v])=>v.count>0).length):'—',t('Articles cited at least once','En az bir atıf alan makale')]
 ])}</div><p class="fine">${t('Counts are per article in this selected catalogue. Crossref coverage varies. Blank values are excluded. Totals can include the same citing work for multiple articles.','Atıflar bu seçkideki makaleler için sayılır. Crossref kapsamı yayına göre değişir. Eksik değerler toplama katılmaz. Aynı çalışma birden fazla makaleye atıf yapmış olabilir.')}</p>
 ${range?`<p class="fine"><strong>${t('Crossref access date','Crossref erişim tarihi')} · ${esc(range)}</strong></p>`:''}
 <details id="citeDetails"><summary>${t('Counts and sources by article','Makale bazında atıflar ve kaynaklar')}</summary>${rows.map(([p,v])=>`<div class="citeline"><span>${ex(url(p),esc(p.title),'study')}<small>${dateLabel} · ${v?v.date:'—'} · ${ex(crossUrl(p),'Crossref','study')}</small></span><b>${v?num(v.count):'—'}</b></div>`).join('')}</details>`
}
function refreshCitations(){
 const target=$('#citations');
 if(!target)return;
 const wasOpen=$('#citeDetails')?.open;
 target.innerHTML=citationBlock();
 if(wasOpen)$('#citeDetails').open=true;
 $('#get-counts').disabled=refreshing;
}
function impact(){
 const list=filteredImpact(),who=member(part);
 const articles=list.filter(p=>p.doi),theses=list.filter(p=>p.degree);
 const groups=byYear(list);
 const peak=Math.max(...groups.map(([,a])=>a.length),1);
 return `<div class="wrap inner">${upLink()}
 <div class="station-row"><label for="impact-by">${t('Author','Yazar')}</label><select id="impact-by"><option value="">${t('Entire catalogue','Kataloğun tamamı')}</option>
 ${people.map(m=>`<option value="${m.id}"${m===who?' selected':''}>${display(m)}</option>`).join('')}</select><button data-impact-csv class="textlink">${ico('export',17)}CSV</button></div>
 <div class="stats">${stats([[articles.length,t('Journal articles','Makale')],[theses.length,t('Theses authored','Yazılan tez')],[groups.length,t('Years represented','Kayıt bulunan yıl')]])}</div>
 <p class="fine">${t('Selected works only. A thesis is counted under its author. Choose a year to open the relevant records.','Göstergeler seçili çalışmalarla sınırlıdır. Her tez, yazarının altında sayılır. Kayıtları açmak için bir yıl seçin.')}</p>
 ${subhead(t('Works by publication year','Yıllara göre çalışmalar'),'grid')}
 <div class="legend"><span><i></i>${t('Articles','Makaleler')}</span><span><i style="border-color:#077c70"></i>${t('Theses','Tezler')}</span></div>
 ${groups.map(([y,works])=>listLink({year:y,...(who?{member:who.id}:{})},`<b>${y}</b><span class="bars"><i style="width:${works.filter(p=>p.doi).length/peak*100}%"></i><i style="width:${works.filter(p=>p.degree).length/peak*100}%"></i></span><strong>${works.length}</strong>${ico('arrow',17)}`,'barlink')).join('')}
 ${collabStats(who)}
 ${subhead(t('Citations in Crossref','Crossref atıfları'),'book')}
 ${articles.length?`<div id="citations">${citationBlock()}</div>
 <div class="tools"><button id="get-counts"${refreshing?' disabled':''}>${ico('link',16)}${t('Refresh citation counts','Atıfları güncelle')}</button>${outlet('https://www.crossref.org/services/cited-by/',t('Counting method','Sayım yöntemi'))}</div>
 <div role="status" id="crossStatus">${esc(refreshNote)}</div>
 <p class="fine">${t('Refreshing sends the selected DOIs to Crossref and caches verified results in this browser for seven days.','Güncelleme sırasında seçilen DOI numaraları Crossref’e gönderilir. Doğrulanmış sonuçlar bu tarayıcıda yedi gün saklanır.')}</p>`:intro(t('There are no journal articles with DOIs under this selection.','Bu seçimde DOI numaralı makale bulunmuyor.'))}</div>`
}
function bindImpact(){
 $('#impact-by').onchange=e=>{location.hash='impact'+(e.target.value?'/'+e.target.value:'')};
 if($('#get-counts'))$('#get-counts').onclick=()=>crossref(filteredImpact(),true);
 $('[data-impact-csv]').onclick=()=>downloadCSV([['year','type','title','authors','record','crossref_citations','accessed_date'],...filteredImpact().map(p=>{
  const d=citationInfo(p);return [p.date.slice(0,4),p.degree||'journal',p.title,p.authors,url(p),d?.count??'',d?.date??'']
 })],'impact')
}
function byYear(items){
 return [...new Set(items.map(p=>p.date.slice(0,4)))].sort().reverse().map(y=>[y,items.filter(p=>p.date.startsWith(y))])
}
function milestones(){
 const data=[...papers,...news.filter(n=>n.category==='transfer')],groups=byYear(data);
 const y=groups.some(([year])=>year===part)?part:'';
 return `<div class="wrap inner">${upLink()}${milestonesIntro()}${intro(t('Browse the selected publications, completed theses and technology transfer milestones of our members. Years refer to the individual works.','Ekip üyelerinin seçili yayınlarını, tamamlanmış tezlerini ve teknoloji transferi çalışmalarını inceleyin. Yıllar ilgili çalışmaların kayıtlarına dayanır.'))}
 <div class="tabs">${nav('timeline',t('All years','Tüm yıllar'),'',!y)}${groups.map(([year])=>nav('timeline/'+year,year,'',y===year)).join('')}</div>
 ${groups.filter(([year])=>!y||y===year).map(([year,items])=>`<section class="milestone"><h2>${year}</h2><div>${items.map(p=>`<article class="chronicle"><div class="kicker">${p.category?t('Technology transfer','Teknoloji transferi'):p.degree?degreeLabel(p.degree):esc(p.journal)}</div><h3>${p.category?ex(p.link,esc(p[lang])):ex(url(p),esc(p.title))}</h3>
 <p>${p.category?esc(t(p.descEn,p.descTr)):lineUp(p.members)}</p></article>`).join('')}
 ${listLink({year},t('Publications in','Yayınlar')+' '+year+' '+ico('arrow',17))}</div></section>`).join('')}</div>`
}
function mentorGraph(){
 const active=people.filter(m=>m.phdSupervisors?.length);
 const past=papers.filter(p=>p.supervisor);
 const ids=[...new Set([...active.flatMap(a=>a.phdSupervisors),...past.map(p=>p.supervisor)])];
 const id=ids.includes(part)?part:'';
 const name=id=>display(member(id));
 const parents=ids.map(person=>nav('mentors/'+person,name(person),'mentor-select',id===person)).join('');
 const card=(m,p=null)=>`<article class="trainee"><div class="kicker">${p?degreeLabel(p.degree)+' · '+p.date:t('PhD in progress','Doktora sürüyor')}</div>
 <h3>${personLink(m,display(m)+ico('arrow',17),'featurelink')}</h3>
 <p>${p?esc(p.title):t('Joint doctoral supervision','Ortak doktora danışmanlığı')}</p>
 <div class="credits">${p?t('Supervisor','Danışman'):t('Supervisors','Danışmanlar')} · ${lineUp(p?[p.supervisor]:m.phdSupervisors)}</div>${p?outlet(p.url,t('Thesis','Tez kaydı')):browse('members/phd',t('Doctoral roster','Doktora öğrencileri'))}</article>`;
 const records=group=>past.filter(p=>p.supervisor===group);
 return `<div class="wrap inner">${upLink()}${intro(t('Choose a supervisor to follow current and completed degrees in the group’s records. A researcher may appear at more than one degree level.','Grubun kayıtlarındaki devam eden ve tamamlanan tezleri görmek için bir danışman seçin. Aynı araştırmacı farklı eğitim düzeylerinde yer alabilir.'))}
 <div class="mentor-picks">${nav('mentors',t('All supervisors','Tüm danışmanlar'),'mentor-select',!id)}${parents}</div>
 <div class="family">${active.filter(m=>!id||m.phdSupervisors.includes(id)).map(m=>`<section class="joint"><div class="parents">${m.phdSupervisors.map(i=>personLink(member(i),name(i),'parent')).join('')}</div>${card(m)}</section>`).join('')}
 ${subhead(t('Completed degrees','Tamamlanan tezler'),'cap')}
 <div class="duo panels">${ids.filter(i=>!id||id===i).map(i=>`<section class="branch">${personLink(member(i),name(i),'parent')}${records(i).map(p=>card(member(p.members[0]),p)).join('')}</section>`).join('')}</div></div></div>`
}
const linksAbroad=[
 ['nottingham','University of Nottingham','Nottingham','UK','flexible','Ana Vukovic & Phillip Sewell','https://nottingham-repository.worktribe.com/output/18233419/assessment-of-the-robustness-of-flexible-antennas-to-complex-deformations'],
 ['bangor','Bangor University','Bangor','UK','nitrogen','Roland Bol','https://research.bangor.ac.uk/en/publications/remote-screening-of-nitrogen-uptake-and-biomass-formation-in-irri/'],
 ['julich','Forschungszentrum Jülich','Jülich','DE','nitrogen','Roland Bol','https://juser.fz-juelich.de/record/1052813/files/nitrogen-06-00082.pdf#page=1'],
 ['mosul','Northern Technical University','Mosul','IQ','inverters','Rakan Khalil Antar','https://staff.ntu.edu.iq/RakanKhalilAntar/about?current_lang=en']
];
const affiliationCountries={UK:['United Kingdom','Birleşik Krallık'],DE:['Germany','Almanya'],IQ:['Iraq','Irak']};
const countryName=code=>t(...affiliationCountries[code]);
const affiliationCity=city=>city==='Mosul'?t('Mosul','Musul'):city;
function world(){
 const selected=linksAbroad.find(a=>a[0]===part),list=selected?[selected]:linksAbroad;
 const articleCount=new Set(list.map(a=>a[4])).size;
 return `<div class="wrap inner">${upLink()}<div class="tools">${topicLinks(['national','finder'])}</div>
 ${intro(t('Select an institution to see the co-authors, article and source. Author affiliations refer to individual publications and do not establish a formal agreement.','Ortak yazarları, makaleyi ve kaynağı görmek için bir kurum seçin. Yazarların yayınlarda belirttiği kurumlar resmî bir ortaklık anlaşması anlamına gelmez.'))}
 <div class="interestList" aria-label="${t('Institution filter','Kurum filtresi')}">${nav('world',t('All institutions','Tüm kurumlar')+' · '+linksAbroad.length,'choice',!selected)}${linksAbroad.map(a=>nav('world/'+a[0],affiliationCity(a[2])+' · '+countryName(a[3]),'choice',a===selected)).join('')}</div>
 <h2>${t('Distinct joint articles','Farklı ortak makale sayısı')} · ${articleCount}</h2>
 <div class="natCards">${list.map(([key,name,city,country,work,coauthor,source])=>{
 const p=study(work);
 return `<article class="natItem"><div class="kicker">${affiliationCity(city)} · ${countryName(country)}</div>
 <h3>${nav('world/'+key,name,'featurelink')}</h3><dl class="nationAuthors"><dt>Harran</dt><dd>${lineUp(p.members)}</dd><dt>${affiliationCity(city)}</dt><dd>${esc(coauthor)}</dd></dl>
 <h4 lang="en">${esc(p.title)}</h4><p class="fine">${esc(p.journal)} · ${p.date.slice(0,4)}</p>
 <div class="tools">${outlet(source,t('Institutional record','Kurum kaydı'))}${outlet(url(p),'DOI')}${listLink({q:p.doi},t('Catalogue','Katalog'))}</div></article>`
 }).join('')}</div>
 ${!selected||selected[4]==='nitrogen'?`<p class="fine">${t('The same 2025 article lists both Bangor and Jülich for Roland Bol. It counts once in the article total.','Roland Bol, 2025 tarihli aynı makalede Bangor ve Jülich kurumlarını birlikte belirtmiştir. Makale toplamda bir kez sayılır.')}</p>`:''}${collabOpportunities()}</div>`
}
function science(){
 const openIds=['ccii','shelving','sinh','busbar','forest','genetic','multi','universal','vlf','biomedical','soil','resonator','nitrogen','inverters','khn','drawings'];
 const openPapers=papers.filter(p=>openIds.includes(p.id));
 return `<div class="wrap inner">${upLink()}<div class="tools">${topicLinks(['data','report'])}</div>${intro(t('Reuse the teaching examples, inspect original measurements and follow the source of each dataset. The model outputs are separate from the published experiments.','Öğretici modelleri deneyin, ölçüm noktalarını inceleyin ve veri kaynaklarına ulaşın. Model çıktıları ve yayımlanan deney verileri ayrı sunuluyor.'))}
 <div class="duo panels">
 ${panel(t('Numerical models','Sayısal modeller'),t('Use models.js for the basic calculations. Download both files into one folder for the advanced models. The scripts document units and assumptions.','Temel hesaplamalar için models.js dosyasını kullanın. İleri uygulamalar için iki dosyayı aynı klasöre indirin. Birimler ve varsayımlar kodda açıklanıyor.'),sourceLab()+`<a class="textlink" href="${base}advanced.js" download>${ico('export',16)}advanced.js</a>`+guide('lab'))}
 ${panel(t('Simulation data','Benzetim verileri'),t('Download a table of default settings and calculated values for the seven models. Each experiment can also export your own settings.','Yedi modelin başlangıç ayarlarını ve hesaplanan değerleri tablo olarak indirin. Her uygulama içinden kendi ayarlarınızla da veri alabilirsiniz.'),`<button data-simulations>${ico('export',17)}${t('Default outputs','Başlangıç değerleri')} (.csv)</button>`)}
 ${panel(t('Measured voltage · 8 points','Ölçülen gerilim · 8 nokta'),t('Values transcribed from Figure 5 of M. H. Suzer (2023). The supercapacitor powered the circuit in the dark. The CSV includes the original DOI.','M. H. Suzer’in (2023) makalesinin 5. şeklinden aktarılan ölçüm noktaları. Süper kapasitör karanlıkta devreyi besliyor. CSV dosyası kaynak DOI numarasını içeriyor.'),`<button data-measurement>${ico('export',16)}CSV</button>`+outlet('https://dergipark.org.tr/tr/download/article-file/2797510#page=8',t('Source figure','Özgün şekil'))+outlet('https://dergipark.org.tr/tr/pub/humder/about-journal',t('Journal terms','Dergi lisansı')))}
 ${panel(t('Solar cell images','Güneş hücresi görüntüleri'),t('The visual exercise uses six unchanged images with the original dataset labels. Download the label table with links to the source files.','Görsel alıştırma, özgün etiketleri korunmuş altı görüntü içeriyor. Kaynak dosyalara bağlantı veren etiket tablosunu indirin.')+`<br><small>${imageCredits()}</small>`,`<button data-images>${ico('export',16)}${t('Labels','Etiketler')} (.csv)</button>`+browse('lab/cells',t('Inspect samples','Örnekleri incele')))}
 </div>
 ${subhead(t('Open-access papers','Açık erişimli makaleler'),'book')}
 <div class="tools"><button data-open-ris>${ico('export',16)}RIS · EndNote</button><button data-open-bib>${ico('export',16)}BibTeX</button>${browse('publications',t('Full catalogue','Tüm yayınlar'))}</div>
 <div id="open-list" data-open="${openPapers.map(p=>p.id).join(',')}">${openPapers.map(p=>paper(p,true)).join('')}</div></div>`
}
function bindScience(){
 const articles=$('#open-list').dataset.open.split(',').map(study);
 $('[data-open-ris]').onclick=()=>exportPapers(articles,'ris');
 $('[data-open-bib]').onclick=()=>exportPapers(articles,'bib');
 $('[data-measurement]').onclick=()=>downloadCSV([['hour','voltage_V','source'],...measured.map(a=>[...a,'M. H. Suzer, Fig. 5 (2023) https://doi.org/10.46578/humder.1210812'])],'soil-measurements');
 $('[data-images]').onclick=()=>downloadCSV([['file','type','defect_probability','source','copyright','license'],...exampleImages.map(([i,v,k])=>{
  const file='cell'+String(i).padStart(4,'0')+'.png';
  return [file,k,v,'https://github.com/zae-bayern/elpv-dataset/blob/master/src/elpv_dataset/data/images/'+file,'2018 ZAE Bayern & Sergiu Deitsch','CC BY-NC-SA 4.0']
 })],'ELPV');
 $('[data-simulations]').onclick=()=>{
  const rows=[['experiment','input_settings','outputs','related_article_or_thesis','type']];
  for(const s of stations.filter(s=>s.id!=='cells')){
   const x=defaultsFor(s);
   const init=s.inputs.map(r=>r[0]+'='+x[r[0]]+' '+r.at(-1)).join(' | ');
   const prev=[shape,sensorMode];let vals;
   try{shape='bend';sensorMode='model';vals=computeStation(s,x).values}
   finally{[shape,sensorMode]=prev}
   rows.push([s.id,init,vals.map(([v,n])=>n+' = '+v).join(' | '),url(study(s.paper)),'illustrative simulation'])
  }
  downloadCSV(rows,'teaching-models')
 }
}

const casesIndustry=[
 {area:'analog',title:['A low-power signal front end','Düşük güçlü işaret ön devresi'],
 need:['Which bandwidth, supply voltage and sensor output range must the circuit accommodate?','Devrenin çalışma bandı, besleme gerilimi ve sensör çıkış aralığı nedir?'],
 plan:['Compare candidate filter topologies using simulated gain, distortion and power consumption.','Aday süzgeçleri benzetimde kazanç, bozulma ve güç tüketimi açısından karşılaştırma.']},
 {area:'fractional',title:['Filtering and tone control','Süzme ve ses tonu denetimi'],
 need:['Which frequencies should pass and how steep should the transition be?','Hangi frekanslar geçirilmeli, geçiş eğimi ne olmalı?'],
 plan:['Compare the magnitude and phase of integer and fractional orders under the same constraints.','Aynı koşullarda tam ve kesir mertebeli süzgeçlerin genlik ve faz yanıtlarını karşılaştırma.']},
 {area:'rf',title:['Microwave sensing and flexible antennas','Mikrodalga ile algılama ve esnek antenler'],
 need:['Which material, frequency range and bending radius are relevant? What measurements already exist?','Hangi malzeme, frekans aralığı ve bükülme yarıçapı söz konusu? Mevcut ölçümler neler?'],
 plan:['Assess a resonator or antenna geometry and propose a simulation and measurement plan.','Rezonatör ya da anten geometrisini değerlendirerek bir benzetim ve ölçüm planı hazırlama.']},
 {area:'agriculture',title:['Wireless field monitoring','Kablosuz tarla izleme'],
 need:['What is measured, how often must data arrive and how long does the site remain without sunlight?','Hangi büyüklük ölçülüyor, veriler hangi aralıklarla iletilmeli ve saha ne kadar süre güneşsiz kalıyor?'],
 plan:['Estimate a sensor node’s power budget and design a field test of the reporting interval.','Sensör düğümünün güç bütçesini hesaplama ve veri iletim aralığı için saha deneyi tasarlama.']},
 {area:'power',title:['Photovoltaic energy conversion','Fotovoltaik enerji dönüşümü'],
 need:['Which array layout, shading conditions and load profiles should be considered?','Panel bağlantı düzeni, gölgelenme koşulları ve yük profilleri neler?'],
 plan:['Model the power curve under different shading conditions and compare tracking strategies.','Farklı gölgelenme koşulları için güç eğrilerini modelleme ve izleme yöntemlerini karşılaştırma.']},
 {area:'signals',title:['Image-based quality inspection','Görüntüyle kalite kontrolü'],
 need:['Which defects matter? What labels, image resolution and independent test samples are available?','Hangi kusurlar önemli? Etiketler, görüntü çözünürlüğü ve bağımsız sınama örnekleri nasıl?'],
 plan:['Check data quality, define a labelling scheme and plan an independent evaluation.','Veri kalitesini inceleme, etiketleme kurallarını tanımlama ve bağımsız değerlendirme planı hazırlama.']}
];
const currentCase=()=>casesIndustry.find(x=>x.area===part)||casesIndustry[0];
function industryPage(){
 const c=currentCase(),f=field(c.area),p=study(f.study);
 return `<div class="wrap inner">${upLink()}<div class="tools">${topicLinks(['technical','briefs','cases','inventory','funding'])}</div>${intro(t('Choose an engineering challenge to find relevant researchers and prepare an initial discussion. Scope, equipment availability, timing and costs are agreed separately.','İlgili araştırmacıları bulmak ve ilk görüşmeyi hazırlamak için bir mühendislik problemi seçin. Kapsam, cihaz uygunluğu, süre ve maliyet ayrıca görüşülür.'))}
 <div class="challenge"><div class="challenge-nav">${casesIndustry.map(item=>nav('industry/'+item.area,ico(field(item.area).icon,21)+t(...item.title),'station',item===c)).join('')}</div>
 <section><h2>${t(...c.title)}</h2><div class="credits">${lineUp(f.members)}</div>
 <h3>${t('What to bring','Görüşme için gerekli bilgiler')}</h3><p>${t(...c.need)}</p><h3>${t('A possible first study','Olası ilk çalışma')}</h3>
 <p>${t(...c.plan)}</p><div class="tools">${researchLink(f,t('Research area','Araştırma alanı'))}${outlet(url(p),t('Relevant publication','İlgili yayın'))}</div>
 ${services(c.area)}<div class="brief-form"><label for="brief">${t('Describe your objective in a sentence','Hedefinizi bir cümleyle anlatın')}</label>
 <textarea id="brief" maxlength="550" rows="3" placeholder="${t('Omit confidential information.','Gizli bilgileri paylaşmayın.')}"></textarea>
 <label for="deliverable">${t('Desired first outcome','İlk aşamada beklenen çıktı')}</label>
 <select id="deliverable">${[t('Feasibility discussion','Yapılabilirlik görüşmesi'),t('Joint research proposal','Ortak araştırma önerisi'),t('Measurement plan','Ölçüm planı'),t('Student project','Öğrenci projesi')].map(a=>`<option>${a}</option>`).join('')}</select>
 <div class="actions"><a class="btn primary" id="draft" href="mailto:${lead}">${ico('mail',18)}${t('Open email draft','E-posta taslağını aç')}</a><button class="textlink" id="briefcopy">${ico('copy',17)}${t('Copy brief','Metni kopyala')}</button></div>
 <p class="fine">${t('The site keeps your text in this form only. Review the draft in your email app before sending it to','Metin yalnızca bu formda tutulur. Göndermeden önce taslağı e-posta uygulamanızda inceleyin. Alıcı')} ${lead}.</p></div>
 </section></div></div>`
}
function bindIndustry(){
 const c=currentCase(),title=t(...c.title);
 function prepare(){
  const lines=[t('Dear Prof. Kırçay,','Sayın Prof. Dr. Kırçay,'),'',t('We would like to discuss a potential collaboration in the following area.','Aşağıdaki konuda bir iş birliği olasılığını görüşmek istiyoruz.'),title,$('#deliverable').value,$('#brief').value.trim(),'',t('Kind regards,','Saygılarımla,')];
  const text=lines.join('\n');
  $('#draft').href='mailto:'+lead+'?subject='+encodeURIComponent(t('Collaboration','İş birliği')+' — '+title)+'&body='+encodeURIComponent(text);
  return text
 }
 $('#brief').oninput=prepare;$('#deliverable').onchange=prepare;
 $('#briefcopy').onclick=()=>copy(prepare());prepare()
}
const projectIdeas=[
 ['power','ug',['Sizing a battery for a variable load','Değişken yük için batarya boyutlandırma'],['Compare three daily generation and load scenarios.','Üç günlük üretim ve yük senaryosunu karşılaştırın.'],['Energy balance and spreadsheets','Enerji dengesi ve hesap tabloları'],['An hourly energy budget and a sizing note','Saatlik enerji bütçesi ve boyutlandırma raporu']],
 ['fractional','msc',['Choosing a fractional filter order','Kesirli süzgeç mertebesi seçimi'],['Sweep the order and component tolerances and quantify the trade-off between gain and phase.','Mertebe ve eleman toleranslarını değiştirin. Kazanç ve faz arasındaki ilişkiyi sayısallaştırın.'],['Analog filters and numerical analysis','Analog süzgeçler ve sayısal analiz'],['A reproducible parameter sweep and design chart','Tekrarlanabilir parametre taraması ve tasarım grafiği']],
 ['biomedical','msc',['Separating a signal from interference','İşareti girişimden ayırma'],['Compare ideal and transistor-level filter responses across supply conditions.','Farklı besleme koşullarında ideal süzgeç ile tranzistör düzeyinde devrenin yanıtlarını karşılaştırın.'],['Circuit simulation and frequency response','Devre benzetimi ve frekans yanıtı'],['A design comparison and a noise analysis','Tasarım karşılaştırması ve gürültü analizi']],
 ['audio','ug',['Digital tone control','Sayısal ses tonu denetimi'],['Build bass and treble controls and compare their measured and predicted gain.','Bas ve tiz ayar devreleri kurarak ölçülen ve hesaplanan kazancı karşılaştırın.'],['Signals and systems','İşaretler ve sistemler'],['A working filter and a frequency response plot','Çalışan süzgeç ve frekans yanıtı grafiği']],
 ['cells','phd',['How well do defect models transfer?','Kusur modelleri farklı panellere aktarılabilir mi?'],['Separate modules between training and testing, then study generalisation across cell technologies.','Eğitim ve sınama için ayrı paneller seçerek hücre teknolojileri arasında genelleme başarısını inceleyin.'],['Machine learning and experimental design','Makine öğrenmesi ve deney tasarımı'],['A documented benchmark with uncertainty estimates','Belirsizlik hesabını içeren karşılaştırmalı değerlendirme']],
 ['antenna','phd',['Separating bending from dielectric loading','Bükülme ve dielektrik yükleme etkilerini ayırma'],['Build a full-wave model and design a measurement study to distinguish curvature and material changes.','Tam dalga modeli oluşturun. Eğrilik ve malzeme değişimini ayıracak bir ölçüm çalışması tasarlayın.'],['Microwave engineering and inverse modelling','Mikrodalga mühendisliği ve ters modelleme'],['A validated inverse model with error bounds','Hata sınırları belirlenmiş ve doğrulanmış ters model']],
 ['sensor','ug',['Sampling on a limited energy budget','Sınırlı enerjiyle örnekleme'],['Compare sampling and transmission intervals for a solar sensor during a cloudy week.','Bulutlu bir haftada güneş enerjisiyle çalışan bir sensörün örnekleme ve iletim aralıklarını karşılaştırın.'],['Embedded systems and energy measurement','Gömülü sistemler ve enerji ölçümü'],['An operating schedule and measured energy budget','Çalışma takvimi ve ölçülmüş enerji bütçesi']],
 ['pv','msc',['Tracking power under moving shadows','Hareketli gölgelerde güç takibi'],['Compare a local tracking rule against a full sweep as shadow patterns change.','Gölge değişirken yerel bir izleme yöntemini tam taramayla karşılaştırın.'],['Power electronics and control','Güç elektroniği ve kontrol'],['A simulation and a table of tracking losses','Benzetim ve izleme kayıpları tablosu']]
];
function undergraduateIdeas(){
 const levels={ug:['Undergraduate','Lisans']};
 const ideas=projectIdeas.filter(r=>r[1]==='ug');
 return ideas.map(([k,level,title,task,pre,out])=>{
  const st=byID(stations,k),person=member(st.person);
  return `<article><div class="kicker">${t(...levels[level])}</div><h3>${t(...title)}</h3>
  <p>${t(...task)}</p><dl><dt>${t('Background','Ön bilgi')}</dt><dd>${t(...pre)}</dd><dt>${t('Suggested output','Önerilen çıktı')}</dt><dd>${t(...out)}</dd>
  <dt>${t('Related researcher','İlgili araştırmacı')}</dt><dd>${personLink(person)}</dd></dl>
  <div class="tools">${browse('lab/'+k,t('Try the experiment','Uygulamayı dene'))}${outlet(url(study(st.paper)),t('Reading','Kaynak'))}
  ${moreLab(person)}
  ${compose(person.id+'@harran.edu.tr',t('Project idea','Proje fikri')+' — '+t(...title),t('Write to ','Yaz · ')+bareName(person))}
  ${person.id==='kircay'?'':compose(lead,t('Project idea','Proje fikri')+' — '+t(...title),t('Write to the PI','Yürütücüye yaz'))}</div></article>`
 }).join('')
}

// Each advanced activity shares its parent station's owner, but can point to another study.
const workbenchDefs=[
 ['power','biomedical',['Analog filter design','Analog süzgeç tasarımı'],
 ['Set the component values and the gain. Where does the response fall 3 dB below the passband?','Eleman değerlerini ve kazancı ayarlayın. Kazanç hangi frekansta geçirme bandının 3 dB altına iner?'],
 ['A passive RC section feeds an ideal buffered amplifier. The model uses H(s) = G/(1 + sRC) with zero loading and a unit step. The paper addresses a different integrated circuit.','Direnç ve kapasitörden oluşan devrenin çıkışı ideal bir yükseltece bağlanır. H(s) = G/(1 + sRC) modelinde yükleme ihmal edilir. Basamak girişi 1 V’tur. İlgili makalede farklı bir tümleşik devre incelenir.'],
 [['r','Resistance','Direnç',1,50,.5,10,'kΩ'],['c','Capacitance','Kapasite',1,100,1,10,'nF'],['gain','Passband gain','Geçirme bandı kazancı',0,20,1,6,'dB'],['freq','Test frequency','Sınama frekansı',100,20000,100,1500,'Hz']]],
 ['fractional','multi',['Bode plot comparison','Bode eğrilerini karşılaştırma'],
 ['Change two orders independently. Look at both slope and phase at the same frequency.','İki mertebeyi ayrı ayrı değiştirin. Aynı frekanstaki eğim ve fazı karşılaştırın.'],
 ['Both responses use H = 1/[1 + (jf/f₀)ᵅ]. At f₀ the phase is −45α degrees. The scale f₀ is generally different from the half-power point.','İki yanıt da H = 1/[1 + (jf/f₀)ᵅ] bağıntısıyla hesaplanır. f₀ frekansında faz −45α derecedir. Yarı güç frekansı, ölçek frekansı f₀’dan farklı olabilir.'],
 [['a','Order α₁','Mertebe α₁',.25,1.6,.05,.65,''],['b','Order α₂','Mertebe α₂',.25,1.6,.05,1.15,''],['f0','Common scale','Ortak ölçek',1,50,1,10,'kHz']]],
 ['biomedical','biomedical',['Recover a noisy pulse','Gürültülü nabız işareti'],
 ['Reduce mains interference while preserving the shape and timing of a synthetic pulse.','Benzetimle üretilen nabız işaretinin şeklini ve zamanlamasını koruyarak şebeke girişimini azaltın.'],
 ['A synthetic waveform sampled at 500 Hz contains 50 and 97 Hz interference. Two cascaded exponential smoothers share a pole frequency. Root mean square error includes delay. This is a teaching exercise without patient data or clinical interpretation.','500 Hz ile örneklenen yapay işarete 50 ve 97 Hz bileşenleri eklenir. Art arda bağlı iki üstel yumuşatma katı aynı kutup frekansını kullanır. Karekök ortalama hata hesabına gecikme dahildir. Eğitim örneği hasta verisi veya klinik yorum içermez.'],
 [['rate','Pulse rate','Nabız',48,120,2,72,'/min'],['hum','Interference amplitude','Girişim genliği',0,50,1,27,'%'],['cutoff','Pole frequency','Kutup frekansı',3,100,1,21,'Hz']]],
 ['audio','genetic',['Genetic circuit optimisation','Genetik algoritmayla devre tasarımı'],
 ['Find a resistor and capacitor pair close to the target cut-off frequency. Vary the seed to repeat the search with another population.','İstenen kesim frekansına yakın bir direnç ve kapasitör çifti arayın. Başlangıç sayısını değiştirerek farklı bir toplulukla deneyin.'],
 ['28 candidate RC filters per generation. Selection among the best nine, crossover, random mutation and three retained designs. E12 component values cover 1–820 kΩ and 1–820 nF. The objective is the absolute relative error in 1/(2πRC). This simpler search does not reproduce the published algorithm.','Her nesilde 28 devre değerlendirilir. En iyi dokuz aday arasından seçim, çaprazlama ve rastgele mutasyon yapılır. En iyi üç aday korunur. E12 dizisinde 1–820 kΩ ve 1–820 nF değerleri kullanılır. Amaç 1/(2πRC) frekansının bağıl hatasını azaltmaktır. Makaleden bağımsız, sadeleştirilmiş bir uygulamadır.'],
 [['target','Target frequency','Hedef frekans',100,20000,10,1750,'Hz'],['generations','Generations','Nesil sayısı',5,80,1,25,''],['mutation','Mutation per gene','Gen başına mutasyon',0,60,1,18,'%'],['seed','Random seed','Başlangıç sayısı',1,100,1,7,'']]],
 ['cells','busbar',['Solar cell image processing','Güneş hücresinde görüntü işleme'],
 ['Compare the original cell to a mask of dark pixels. Test whether the threshold also selects the edges and metal contacts.','Hücre fotoğrafıyla koyu piksellerin maskesini karşılaştırın. Eşiğin kenar ve metal bağlantıları da seçip seçmediğine bakın.'],
 ['Otsu’s method maximises between-class variance in the intensity histogram. Orange marks pixels at or below the threshold. The mask can also include intact features. Neither the selected fraction nor the ELPV label is a classifier prediction.','Otsu yöntemi parlaklık histogramında sınıflar arası varyansı en büyük yapan eşiği seçer. Turuncu, eşikteki ve altındaki pikselleri gösterir. Sağlam kısımlar da maskede görünebilir. Seçili alan oranı ve özgün ELPV etiketi bir sınıflandırıcının tahmini olarak yorumlanmamalıdır.'],
 [['sample','Cell','Hücre',1,6,1,2,'/ 6'],['threshold','Manual threshold','Elle seçilen eşik',0,255,1,94,'/ 255']]],
 ['antenna','geometry',['3D radiation and field','Üç boyutlu ışıma ve alan'],
 ['Steer an array and rotate its radiation surface. Increase the spacing to look for additional lobes.','Dizinin ışınını yönlendirin ve ışıma yüzeyini döndürün. Eleman aralığını artırıp ek lobları inceleyin.'],
 ['The 3D radius is normalised field magnitude for phased isotropic point sources on the x axis. The x–z map shows an instantaneous scalar sum of spherical waves with distance limited to 0.2λ near each source. Polarisation, coupling and substrates are excluded. This is independent of the flexible antenna paper and is not a full-wave simulation.','x eksenindeki eş yönlü noktasal kaynakların bağıl alan genliği yüzey yarıçapını belirler. x–z kesiti küresel dalgaların anlık skaler toplamıdır. Kaynağa yakın mesafe hesapta 0,2λ ile sınırlıdır. Kutuplanma, karşılıklı bağlaşım ve altlık hesaba katılmaz. Bu öğretici model, makaledeki antenin tam dalga benzetimini temsil etmez.'],
 [['elements','Elements','Eleman sayısı',2,10,1,5,''],['spacing','Spacing','Eleman aralığı',.2,1.2,.05,.5,'λ'],['steer','Steering from broadside','Normalden yönlendirme',-70,70,5,20,'°'],['view','View azimuth','Bakış açısı',-180,180,5,25,'°'],['phase','Time phase','Zaman fazı',0,360,5,45,'°']]],
 ['sensor','soil',['Seven-day energy budget','Yedi günlük enerji bütçesi'],
 ['Can the node stay on through three cloudy days? Change how often it transmits.','Düğüm üç bulutlu günde çalışmayı sürdürebilir mi? Veri gönderme aralığını değiştirin.'],
 ['Sunlight follows a half sine from 06:00 to 18:00, reduced on days 3–5. The load averages 0.18 mW plus 120 mJ per report. Initial voltage 5 V, cutoff 0.5 V. Times of unmet demand use 5 min intervals. These assumptions are separate from the 38 h discharge test.','Güneş gücü 06.00–18.00 arasında yarım sinüs izler. Üçüncü ve beşinci günler arasında azalır. Sabit yük 0,18 mW, iletim başına enerji 120 mJ kabul edilir. Başlangıç 5 V, alt sınır 0,5 V’tur. Güç yetersizliği beş dakikalık aralıklarla hesaplanır. Bu varsayımlar 38 saatlik boşalma ölçümünden bağımsızdır.'],
 [['cap','Capacitance','Kapasite',1,40,1,5,'F'],['light','Peak harvest','En yüksek güç',0,16,.25,4,'mW'],['period','Reporting interval','İletim aralığı',30,1800,30,180,'s'],['cloud','Cloud loss','Bulut kaynaklı kayıp',0,100,5,75,'%']]],
 ['pv','pv-thesis',['Power tracking comparison','Güç izleme yöntemleri'],
 ['Which strategy avoids a local peak under partial shading? Compare peak power and sample count.','Kısmi gölgelenmede hangi yöntem yerel tepeden kurtuluyor? Tepe gücünü ve örnek sayısını karşılaştırın.'],
 ['Same two-section model as the basic experiment. Perturb and observe takes 81 readings, the full scan steps by 0.5 V and the two-stage scan refines a 2.5 V grid. The loss is based on the best sampled power relative to the dense reference curve. These are independent examples of tracking methods.','Temel deneydeki iki bölümlü dizi kullanılır. Değiştir ve gözle yöntemi 81 örnek alır. Tam tarama adımı 0,5 V’tur. İki aşamalı yöntem 2,5 V aralıklı taramanın en iyi noktasında ayrıntılı arama yapar. Kayıp, her yöntemin bulduğu en iyi güç ile sık örneklenmiş referans tepeye göre hesaplanır. Yöntemler bağımsız eğitim örnekleridir.'],
 [['shade','Shade on section 2','İkinci bölümde gölgelenme',0,95,1,55,'%'],['start','Starting voltage','Başlangıç gerilimi',0,40,.5,27,'V'],['step','Perturbation step','Gerilim adımı',.25,4,.25,1,'V']]]
];
const benches=workbenchDefs.map(([parent,paper,title,prompt,model,inputs])=>({...byID(stations,parent),id:'plus-'+parent,parent,paper,title,prompt,model,inputs}));
const advancedFor=id=>benches.find(x=>x.parent===id)||benches[0];
const moreLab=m=>browse('bench/'+labFor(m).id,t('Advanced experiment','İleri uygulama'));
function labDirectory(){
 return `<div class="wrap inner">${upLink()}${intro(t('Eight researchers, sixteen activities. Start with a guided example or compare models, inspect images and export numerical results.','Sekiz araştırmacıdan on altı uygulama. Temel bir örnekle başlayın veya modelleri karşılaştırıp görüntüleri işleyin ve sayısal sonuçları indirin.'))}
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

const initiatives=[
 {id:'soil',team:['ekremaltinozen','mhsuzer','nbesli'],area:'agriculture',example:'sensor',
 name:['Wireless microwave sensing for agriculture','Tarımda kablosuz mikrodalga algılama'],
 q:['Can a resonator distinguish a change in water content from a temperature shift in soil?','Bir rezonatör, toprak nemindeki değişimi sıcaklık etkisinden ayırabilir mi?'],
 pilot:['Record resonance and temperature for soil samples of known water content. Hold out an entire soil type to test transfer.','Nemi bilinen toprak örneklerinde rezonansı ve sıcaklığı kaydedin. Bir toprak türünü yalnızca son sınamada kullanın.'],
 out:['Calibration curves, held-out error and an energy budget for wireless reporting.','Kalibrasyon eğrileri, bağımsız sınama hatası ve kablosuz iletim için enerji bütçesi.']},
 {id:'bio',team:['kircay','fzadalar','fadilesen'],area:'analog',example:'biomedical',
 name:['Low-power biomedical interfaces','Düşük güçlü biyomedikal algılama devreleri'],
 q:['How much noise can be removed without shifting the timing of a pulse?','Bir nabız işaretinin zamanlaması korunarak gürültü ne kadar azaltılabilir?'],
 pilot:['Compare two filter orders on identical synthetic inputs. Sweep the bias current and component tolerances in circuit simulation.','Aynı yapay girişler için iki süzgeç mertebesini karşılaştırın. Devre benzetiminde kutuplama akımını ve eleman toleranslarını değiştirin.'],
 out:['Power, pulse delay and error curves at matched bandwidth.','Aynı bant genişliğinde güç, darbe gecikmesi ve hata eğrileri.']},
 {id:'solar',team:['kircay','nbesli','ruknettin'],area:'power',example:'pv',
 name:['Learning-assisted photovoltaic tracking','Yapay zekâ destekli fotovoltaik güç izleme'],
 q:['Can an estimator recognise a local peak quickly enough to trigger a new voltage scan?','Bir kestirici, gerilim taramasını yenilemek için yerel tepeyi yeterince erken tanıyabilir mi?'],
 pilot:['Train on simulated shading patterns. Compare with perturb and observe on unseen sequences using the same sampling budget.','Benzetimdeki gölgelenme örnekleriyle modeli eğitin. Görülmemiş dizilerde aynı örnekleme bütçesiyle değiştir ve gözle yöntemini karşılaştırın.'],
 out:['Energy recovered, scan count and time to settle after a change in shade.','Kazanılan enerji, tarama sayısı ve gölgelenme sonrası yerleşme süresi.']},
 {id:'readout',team:['ekremaltinozen','kircay','hasarikarci'],area:'rf',example:'audio',
 name:['Analog readout for microwave sensors','Mikrodalga sensörler için analog okuma devreleri'],
 q:['How closely can a compact analog readout track resonance shifts measured by a network analyser?','Küçük bir analog okuma devresi, ağ analizörüyle ölçülen rezonans kaymasını ne doğrulukla izleyebilir?'],
 pilot:['Use the same resonator under stepped loading. Compare a two-frequency amplitude detector with calibrated frequency sweeps.','Aynı rezonatöre kademeli yük uygulayın. İki frekanslı genlik algılayıcısını kalibre edilmiş frekans taramalarıyla karşılaştırın.'],
 out:['A readout schematic and an error budget versus temperature and noise.','Devre şeması ile sıcaklığa ve gürültüye bağlı hata bütçesi.']},
 {id:'resonance',team:['ekremaltinozen','fadilesen','hasarikarci'],area:'fractional',example:'fractional',
 name:['Fractional-order resonator models','Kesir mertebeli rezonatör ve sensör modelleri'],
 q:['When does a fractional order improve an equivalent circuit fit outside its calibration band?','Kesirli mertebe kullanımı kalibrasyon bandı dışındaki eşdeğer devre uyumunu hangi koşullarda iyileştirir?'],
 pilot:['Fit integer and fractional models to the same complex data, then evaluate a separate band and a second sample.','Tam ve kesir mertebeli modelleri aynı karmaşık verilere uydurun. Ayrı bir frekans bandında ve ikinci bir numunede değerlendirin.'],
 out:['Model coefficients, phase residuals and out-of-band prediction error.','Model katsayıları, faz artıkları ve bant dışı kestirim hatası.']},
 {id:'optimisation',team:['hasarikarci','fadilesen','kircay'],area:'analog',example:'audio',
 name:['Robust analog filter optimisation','Üretim değişkenliğine dayanıklı analog süzgeç tasarımı'],
 q:['Which design meets the ripple limit at the lowest supply current across production batches?','Farklı üretim partilerinde dalgalanma sınırını en düşük besleme akımıyla hangi tasarım karşılıyor?'],
 pilot:['Optimise component values for two filter topologies under the same simulation budget. Recheck the best candidates on independent tolerance samples.','İki süzgeç yapısında bileşen değerlerini eşit benzetim sayısıyla eniyileyin. Seçilen tasarımları bağımsız tolerans örnekleriyle yeniden sınayın.'],
 out:['A reproducible trade-off curve for passband ripple, yield and current.','Bant içi dalgalanma, üretim verimi ve akım arasındaki ilişkiyi gösteren tekrarlanabilir bir eğri.']}
];
const brochure=()=>`<a class="textlink" href="${base}files/Harran-Microelectronics.pdf" download>${ico('export',18)}${t('Group brochure','Grup broşürü')} · PDF (EN)</a>`;
const shortCV=m=>`<a class="textlink" href="${base}files/${m.id}.pdf" download>${ico('export',17)}${t('Short academic CV','Kısa akademik özgeçmiş')} · PDF (EN)</a>`;
const compose=(mail,subject,label,body='')=>`<a class="textlink" href="mailto:${mail}?subject=${encodeURIComponent(subject)}${body?'&amp;body='+encodeURIComponent(body):''}">${ico('mail',17)}${esc(label)}</a>`;
function ideaPanel(c){
 return `<article class="question"><div class="kicker">${t('Proposed collaboration','İş birliği önerisi')}</div><h2>${t(...c.name)}</h2>
 <p class="challenge-q">${t(...c.q)}</p><span class="credits">${t('Potential team','Önerilen ekip')} · ${lineUp(c.team)}</span>
 <dl><dt>${t('First experiment','İlk deney')}</dt><dd>${t(...c.pilot)}</dd><dt>${t('Target output','Hedeflenen çıktı')}</dt><dd>${t(...c.out)}</dd></dl>
 <div class="tools">${c.team.map(id=>{return browse('questions/'+id,bareName(member(id)))}).join('')}</div>
 <div class="tools">${({soil:['soil','resonator'],bio:['biomedical'],readout:['resonator','genetic'],solar:['solar','pv-thesis'],resonance:['cheby','resonator'],optimisation:['genetic','cheby']})[c.id].map(ref=>{const p=study(ref);return outlet(url(p),bareName(member(p.members[0]))+' · '+p.date.slice(0,4))}).join('')}
 ${compose(lead,t(...c.name),t('Discuss with the group leader','Yürütücüyle görüş'),t('Dear Prof. Kırçay,\n\nI am interested in the following question.\n','Sayın Prof. Dr. Kırçay,\n\nŞu araştırma sorusuyla ilgileniyorum.\n')+t(...c.q)+'\n\n'+t('Our proposed contribution and available data','Önerdiğimiz katkı ve mevcut veriler')+'\n')}</div></article>`
}
function openQuestions(){
 const select=initiatives.find(c=>c.id===part);
 return `<div class="wrap inner"><div class="tools">${topicLinks(['questions','expertise'])}${guide('partners')}${guide('students')}</div>
 ${intro(t('Six proposed studies connecting the group’s research areas. Teams and experiments are suggestions for discussion. Participation and funding have yet to be agreed.','Grubun araştırma alanlarını buluşturan altı araştırma önerisi. Ekipler ve deneyler görüşme için önerilmiştir. Katılım ve finansman henüz kesinleşmemiştir.'))}
 <div class="tabs">${nav('ideas',t('All proposals','Tüm öneriler'),'',!select)}${initiatives.map(c=>nav('ideas/'+c.id,c.id==='optimisation'?t('Optimisation','Eniyileme'):t(...field(c.area).name),'',select===c)).join('')}</div>
 <div class="questiongrid${select?' single':''}">${(select?[select]:initiatives).map(ideaPanel).join('')}</div></div>`
}
function partnerships(){
 const routes=[
 [['Research visit','Araştırma ziyareti'],['Suggest dates, a host researcher and one experiment with a clear output. Indicate the equipment or data you would bring.','Tarih aralığını, görüşmek istediğiniz araştırmacıyı ve somut çıktısı olan bir deneyi belirtin. Getirebileceğiniz cihazları veya verileri yazın.']],
 [['Postdoctoral research','Doktora sonrası araştırma'],['Share a short CV, two relevant works, a one-page plan and a possible funding route. Contact the group before naming a host.','Kısa özgeçmiş, ilgili iki çalışma, bir sayfalık plan ve olası destek kaynağını paylaşın. Ev sahibi araştırmacıyı belirtmeden önce ekiple görüşün.']],
 [['TÜBİTAK collaboration','TÜBİTAK iş birliği'],['A possible joint study would compare a microwave soil sensor against reference moisture measurements. Partners could contribute controlled samples, reference instruments or field validation.','Olası bir ortak çalışmada mikrodalga toprak sensörü referans nem ölçümleriyle karşılaştırılabilir. Ortaklar kontrollü numune, referans cihaz ya da saha doğrulaması sağlayabilir.'],'soil','https://tubitak.gov.tr/'],
 [['European partnerships','Avrupa Birliği ortaklıkları'],['One possible work package would compare solar tracking methods across sites. We welcome discussions with partners who can contribute field sequences, independent testing or power converters.','Önerilen iş paketinde farklı sahalardaki güneş enerjisi izleme yöntemleri karşılaştırılabilir. Saha verisi, bağımsız sınama veya güç dönüştürücüsü sağlayabilecek ekiplerle görüşebiliriz.'],'solar','https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home']
 ];
 return `<div class="wrap inner"><div class="tools">${guide()}${topicLinks(['national','roadmap','apply'])}${guide('ideas')}${guide('world')}${brochure()}</div>
 ${intro(t('Explore a visit or a joint proposal with the Microelectronics Research Group in Şanlıurfa, Türkiye. These are discussion routes. Funding, formal invitations and appointments require separate approval.','Şanlıurfa’daki Mikroelektronik Araştırma Grubu ile bir ziyaret veya proje önerisi planlayabilirsiniz. Bunlar görüşme konularıdır. Finansman, resmî davet ve görevlendirme ayrıca değerlendirilir.'))}
 <div class="questiongrid">${routes.map(([name,desc,id,url])=>`<article class="question"><h2>${t(...name)}</h2><p>${t(...desc)}</p><div class="tools">${id?browse('ideas/'+id,t('Project concept','Proje fikri')):browse('members',t('Find a researcher','Araştırmacı bul'))}
 ${url?outlet(url,t('Official portal','Resmî portal')):''}
 ${compose(lead,t(...name)+' · '+group(),t('Contact the PI','Yürütücüye yaz'),t('Dear Prof. Kırçay,\n\nInstitution and role\n\nResearch question\n\nContribution and dates\n\nFunding route, if known\n','Sayın Prof. Dr. Kırçay,\n\nKurum ve görev\n\nAraştırma sorusu\n\nKatkı ve tarihler\n\nVarsa destek kaynağı\n'))}</div></article>`).join('')}</div>
 ${topicLinks(['visits','ideas','expertise'])}${subhead(t('Before you contact us','İlk görüşmeden önce'),'mail')}<p>${t('Send only information you can share. The links open a draft to Prof. Dr. Ali Kırçay. Current students can start with our suggestions by study level.','Yalnızca paylaşabileceğiniz bilgileri yazın. Bağlantılar Prof. Dr. Ali Kırçay için e-posta taslağı açar. Öğrenciler, eğitim düzeylerine göre konu önerilerinden başlayabilir.')}</p><div class="tools">${guide('students')}${guide('industry')}</div></div>`
}
function profileExtras(m){
 const related=initiatives.filter(a=>a.team.includes(m.id));
 return `${localLinks(m)}<div class="tools">${browse('highlights/'+m.id,t('Visual abstract','Görsel özet'))}${browse('students/msc?person='+m.id,t('MSc topic','Yüksek lisans konusu'))}${browse('students/phd?person='+m.id,t('PhD topic','Doktora konusu'))}</div>${m.id==='ekremaltinozen'?`<div class="tools">${outlet('https://harranemlab.github.io/','Applied Electromagnetics Lab')}${outlet('https://github.com/harranemlab','GitHub')}</div>`:''}
 ${related.length?`<div class="minihead">${t('Potential collaborations','Olası iş birlikleri')}</div><div class="themes">${related.map(a=>browse('ideas/'+a.id,t(...a.name))).join('')}</div>`:''}`
}
function groupOverview(){
 const counts=[['members',people.length,t('Researchers','Araştırmacı')],['publications?kind=articles',papers.filter(x=>x.doi).length,t('Selected articles','Seçili makale')],['publications?kind=theses',papers.filter(x=>x.degree).length,t('Theses on record','Kayıtlı tez')],['projects',projects.length,t('Project examples','Proje örneği')],['national',universitiesTR.length,t('Universities in Türkiye¹','Yurt içi üniversite¹')],['world',linksAbroad.length,t('Institutions abroad¹','Yurt dışı kurum¹')]];
 return `<section class="wrap countband" aria-label="${t('Research in numbers','Sayılarla araştırma')}">
 <div class="leadline"><div class="kicker">${t('Group leader','Grup yürütücüsü')} · PI</div><h2>${personLink(member('kircay'),'Prof. Dr. Ali KIRÇAY '+ico('arrow',19),'featurelink')}</h2>
 <p>${t('We connect analog circuit design to sensing and power conversion, from component models to prototype tests.','Analog devre tasarımını algılama ve güç dönüşümüyle buluşturuyor, bileşen modelinden prototip testine kadar çalışıyoruz.')}</p>${downloadLink('files/Research-partners-en.pdf',t('Research partner profile','İngilizce grup tanıtımı')+' · PDF')}</div>
 <div><div class="kicker">${t('Research in numbers','Sayılarla araştırma')}</div><div class="countrow">${counts.map(([k,n,label])=>nav(k,`<b>${n}</b><span>${label}</span>`)).join('')}</div>
 <small>¹ ${t('Affiliations in selected joint works, including preprints.','Ön baskılar dâhil seçili ortak çalışmalardaki kurumlar.')}</small></div></section>`
}
const groupWeek=()=>Math.floor((Date.parse(today())-Date.UTC(2026,11,21))/604800000);
const wrapIndex=(n,size)=>((n%size)+size)%size;
const carouselItems=['sensor','cmos','bending','vlf','discharge','gain','diagram'];
let galleryOffset=0;
function featuredStudy(){
 const idx=wrapIndex(groupWeek()+galleryOffset,carouselItems.length),id=carouselItems[idx],p=study(figures[id][0]);
 const heads={sensor:['A sensor powered by sunlight','Güneş enerjisiyle çalışan sensör'],cmos:['A tunable biomedical circuit','Ayarlanabilir biyomedikal devre'],bending:['When a resonator bends','Rezonatör büküldüğünde'],vlf:['Three outputs from one input','Tek girişten üç çıkış'],discharge:['38 hours without sunlight','Güneş olmadan 38 saat'],gain:['Shifting the cut-off frequency','Kesim frekansını değiştirmek'],diagram:['Inside a soil sensor','Toprak nem sensörünün bileşenleri']};
 const related=stations.find(s=>s.paper===p.id)||labFor(member(p.id==='vlf'?'fadilesen':'ekremaltinozen'));
 return `<div class="framephoto">${figure(id)}</div><div class="story"><div class="kicker">${t('Research spotlight','Araştırma odağı')} · ${idx+1} / ${carouselItems.length}</div><h2>${t(...heads[id])}</h2><p>${t(...figures[id].slice(6))}</p><div class="credits">${lineUp(p.members)}</div><div class="tools">${outlet(url(p),t('Article','Makale'))}${recordLink(p,t('Publication record','Yayın kaydı'),'textlink')}</div></div>`
}
function groupFocus(){
 const m=people[wrapIndex(groupWeek(),people.length)],q=examples[m.id];
 return `<section class="tint"><div class="wrap spotlight"><div class="spotleft"><div id="feature-frame" aria-live="polite">${featuredStudy()}</div>
 <div class="slidebuttons"><button class="textlink" data-slide="-1">${ico('arrow',17)}${t('Previous','Önceki')}</button><button class="textlink" data-slide="1">${t('Next','Sonraki')}${ico('arrow',17)}</button></div></div>
 <div class="weekly"><div class="kicker">${t('Researcher of the week','Haftanın araştırmacısı')}</div><h2>${personLink(m,display(m),'featurelink')}</h2><h3>${t(...q.question)}</h3><p>${t(...q.result)}</p>
 <div class="tools">${personLink(m,t('Research profile','Araştırmacı profili'),'textlink')}${shortCV(m)}</div></div></div></section>`
}
function milestonesHome(){
 const a=papers.find(p=>p.doi),d=papers.find(p=>p.degree==='phd'),project=projects.filter(p=>p.type==='funded').sort((x,y)=>study(y.paper).date.localeCompare(study(x.paper).date))[0];
 return `<section class="wrap milestonesHome">${heading('timeline',t('Research milestones','Araştırma başarıları'),'calendar')}<div class="trio">${[
 [a,t('Latest catalogue article','Katalogdaki en yeni makale'),a.title,url(a)],
 [study(project.paper),t('Funded research output','Destekli araştırma çıktısı'),t(...project.title),project.url],
 [d,t('Latest recorded doctorate','Kayıtlı son doktora tezi'),d.authors+' · '+d.title,d.url]
 ].map(([p,label,title,href])=>`<article><div class="kicker">${p.date.slice(0,4)} · ${label}</div><h3>${ex(href,esc(title),'featurelink')}</h3><div class="credits">${lineUp(p.members)}</div></article>`).join('')}</div></section>`
}
const technicalOffers={
 analog:[['Sensor interface review','Sensör arayüzü incelemesi'],['Small-signal model, cut-off range and power trade-off table.','Küçük işaret modeli, kesim frekansı aralığı ve güç karşılaştırma tablosu.']],
 fractional:[['Filter design comparison','Süzgeç tasarımı karşılaştırması'],['Gain and phase plots, target deviations and tolerance analysis.','Kazanç ve faz eğrileri, hedeften sapmalar ve tolerans çözümlemesi.']],
 rf:[['Resonator and antenna measurements','Rezonatör ve anten ölçümleri'],['Proposed fixture, calibration plan and sample frequency response report.','Düzenek önerisi, kalibrasyon planı ve örnek frekans yanıtı raporu.']],
 agriculture:[['Autonomous sensor feasibility','Bağımsız sensör düğümü fizibilitesi'],['Energy budget, field sampling plan and data quality criteria.','Enerji bütçesi, saha örnekleme planı ve veri kalitesi ölçütleri.']],
 power:[['Solar conversion assessment','Güneş enerjisi dönüşüm değerlendirmesi'],['Comparison of tracking losses under agreed shade and load profiles.','Belirlenen gölge ve yük profillerinde izleme kayıplarının karşılaştırması.']],
 signals:[['Inspection of photovoltaic cells','Fotovoltaik hücre incelemesi'],['Image quality review, labelled evaluation plan and error matrix.','Görüntü kalitesi incelemesi, etiketli değerlendirme planı ve hata matrisi.']]
};
function services(area){
 const [name,output]=technicalOffers[area],id=({analog:'power',fractional:'fractional',rf:'antenna',agriculture:'sensor',power:'pv',signals:'cells'})[area];
 return `<div class="offer"><div class="kicker">${t('Technical services · proposed scope','Teknik hizmetler · önerilen kapsam')}</div><h3>${t(...name)}</h3><p>${t(...output)}</p>
 <div class="tools">${browse('bench/'+id,t('Teaching example','Eğitim örneği'))}${browse('facilities',t('Equipment','Cihazlar'))}${guide('partners')}</div>
 <small>${t('Equipment access, delivery and fees require a separate agreement. These examples do not offer accredited testing.','Cihaz erişimi, teslim ve ücret ayrıca kararlaştırılır. Örnekler akredite test hizmeti taahhüdü içermez.')}</small></div>`
}
function equipment(){
 const rows=[
 ['Arduino Mini Pro · HC11',t('433 MHz telemetry, three soil probes and ambient temperature','433 MHz veri iletimi, üç toprak algılayıcısı ve ortam sıcaklığı'),t('Readings and reporting interval','Ölçümler ve iletim aralığı'),t('Published prototype','Yayımlanmış prototip')],
 ['TPS61023 · 25 F / 5 V',t('Solar charging and discharge in darkness','Güneş enerjisiyle şarj ve karanlıkta deşarj'),t('Voltage over time','Zamana bağlı gerilim'),t('Published prototype','Yayımlanmış prototip')]
 ];
 const fieldClip='https://www.urfadasin.com/harran-universitesi-zirai-dronenin-test-ucusunu-yapti';
 return `<div class="tools">${guide('industry')}${guide('partners')}</div>${subhead(t('Soil moisture sensor components','Toprak nem sensörünün bileşenleri'),'chip')}
 <div class="resourceRows">${rows.map(([name,task,out,where])=>`<article><div><div class="kicker">${where}</div><h3>${name}</h3></div><p>${task}</p><div><b>${out}</b><div>${outlet(url(study('soil')),t('Paper','Makale'))}</div></div></article>`).join('')}</div>
 ${subhead(t('Field test and photographs','Saha deneyi ve fotoğraflar'),'wave')}
 <div class="duo panels">${panel(t('Agricultural drone test flight','Tarımsal dronun deneme uçuşu'),t('The university team, including Mehmet Hadi Süzer and Mehmet Şenbayram, tested a spraying drone in 2022. View the flight video in the local report and the photographs in the university record.','Mehmet Hadi Süzer ve Mehmet Şenbayram’ın yer aldığı üniversite ekibi 2022’de ilaçlama dronunu sınadı. Yerel haberde uçuş videosuna, üniversite kaydında fotoğraflara ulaşabilirsiniz.'),outlet(fieldClip,t('Video · Urfadasın','Video · Urfadasın'))+outlet(projects.find(a=>a.id==='drone').demo,t('University photos','Üniversite fotoğrafları')))}
 ${panel(t('From a prototype to a discharge curve','Prototipten boşalma eğrisine'),t('The photographs below show the enclosure and its electronics. Trace the eight reported voltage readings, or study a clouded week in a separate model.','Aşağıdaki fotoğraflar sensör kutusunu ve iç devreyi gösteriyor. Yayımlanan sekiz gerilim ölçümünü inceleyebilir veya ayrı bir modelle bulutlu bir haftayı sınayabilirsiniz.'),browse('lab/sensor?curve=measured',t('Measurements','Ölçümler'))+browse('bench/sensor',t('Week model','Haftalık model')))}</div>`
}
const thesaurus=[
 ['filter','filters','filtering','filtre','filtreler','filtresi','suzgec','suzgecler','suzgeci','suzme','suzgeclerinin'],
 ['flexible','esnek','conformal','uyumlu'],['bending','bend','bukulme','bukum','twisting','burulma','deformations','deformation','sekil degistirme'],
 ['antenna','antennas','anten','antenler','antenin','anteni'],['sensor','sensors','sensorler','algilayici','algilayicilar','sensoru'],
 ['sensing','algilama'],['microwave','microwaves','mikrodalga'],['solar','gunes','fotovoltaik','photovoltaic','pv'],
 ['mppt','maksimum guc noktasi takibi','maximum power point tracking','en yuksek guc noktasi'],
 ['partial shading','shade','golgelenme','golgelenmesi'],['fractional','kesirli','kesir','kesir mertebeli'],
 ['soil','toprak'],['moisture','nem'],['signal','signals','isaret','sinyal','isaretler'],['image','images','goruntu','goruntuler'],
 ['biomedical','biyomedikal'],['power','guc'],['energy','enerji'],['inverter','inverters','evirici','eviriciler'],
 ['circuit','circuits','devre','devreler','devreleri'],['defects','defect','kusur','kusurlar'],['frequency','frekans','frequencies'],['genetic','genetik'],
 ['machine learning','makine ogrenmesi'],['deep learning','derin ogrenme'],['chipless','cipsiz']
];
const keywordSets={
 'pv-thesis':'photovoltaic partial shading mppt',geometry:'flexible antenna bending',flexible:'esnek anten deformation',
 audio:'filter audio bas tiz ses',shelving:'filter audio',soil:'soil moisture sensor solar supercapacitor sarj',busbar:'solar defects images',
 'elin-thesis':'biomedical filter',sinh:'biomedical filter',ccii:'fractional filter',resonator:'flexible microwave bending',nitrogen:'crop bugday agriculture wheat',
 solar:'photovoltaic defects image deep learning',inverters:'renewable yenilenebilir energy inverter',genetic:'genetic optimization optimizasyon'
};
function matchesWords(p,words){return smartMatch(p,words)}

const universitiesTR=[
 {id:'hitit',name:['Hitit University','Hitit Üniversitesi'],city:'Çorum'},
 {id:'dicle',name:['Dicle University','Dicle Üniversitesi'],city:'Diyarbakır'},
 {id:'akdeniz',name:['Akdeniz University','Akdeniz Üniversitesi'],city:'Antalya'},
 {id:'pamukkale',name:['Pamukkale University','Pamukkale Üniversitesi'],city:'Denizli'},
 {id:'gaziantep',name:['Gaziantep University','Gaziantep Üniversitesi'],city:'Gaziantep'}
];
const nationalRecords=[
 {u:'hitit',people:['fadilesen','kircay'],partners:'Akif Akgül',year:2024,kind:'paper',key:'universal',title:study('universal').title,
 topic:['Fractional-order filters','Kesir mertebeli süzgeçler'],venue:'Fractal and Fractional 8(4), 181',doi:study('universal').doi,
 src:'https://www.mdpi.com/2504-3110/8/4/181'},
 {u:'dicle',people:['nbesli'],partners:'Emrah Aslan',year:2023,kind:'paper',title:'Development of Feasibility Software for Solar Energy Systems Using Solar Radiation',
 topic:['Solar energy feasibility software','Güneş enerjisi için fizibilite yazılımı'],venue:'World Academics Journal of Engineering Sciences',src:'https://wajes.isroset.org/index.php/j/article/download/142/142#page=1'},
 {u:'akdeniz',people:['kircay'],partners:'Selim Börekçi, Nihal C. Acar',year:2023,kind:'paper',title:'Design and Implementation of a LED Driver Circuit with Dimming Function without Burst Mode at Constant Switching Frequency',
 topic:['LED driver circuits','LED sürücü devreleri'],venue:'Light & Engineering 31(6), 78–85',doi:'10.33383/2022-008',src:'https://l-e-journal.com/en/journals/light-engineering-31-6/design-and-implementation-of-a-led-driver-circuit-with-dimming-function-without-burst-mode-at-consta/'},
 {u:'gaziantep',people:['hasarikarci'],partners:'Taner İnce, Tuğcan Dündar, Seydi Kaçmaz',year:2022,kind:'preprint',title:'Superpixel Weighted Low-rank and Sparse Approximation for Hyperspectral Unmixing',
 topic:['Hyperspectral image processing','Hiperspektral görüntü işleme'],venue:'TechRxiv · v1',doi:'10.36227/techrxiv.17704292.v1',src:'https://d197for5662m48.cloudfront.net/documents/publicationstatus/163055/preprint_pdf/786208ea2f6508a083451356baf90c13.pdf#page=2'},
 {u:'pamukkale',people:['kircay'],partners:'M. Serhat Keserlioğlu',year:2020,kind:'conference',title:'Realization of Electronically Tunable Square-Root-Domain Trans-admittance Filter',
 topic:['Transadmittance filters','Geçiş iletkenliği süzgeçleri'],venue:'ICATCES 2020 · Karabük',src:'https://www.icatces.org/files/ICATCES2020_proc_book.pdf#page=167'},
 {u:'pamukkale',people:['kircay','fzadalar'],partners:'M. Serhat Keserlioğlu',year:2017,kind:'paper',title:'Electronically Tunable Current-Mode Third-Order Square-Root-Domain Filter Design',
 topic:['Third-order current-mode filters','Üçüncü mertebe akım modlu süzgeçler'],venue:'Journal of Circuits, Systems and Computers 27(09), 1850136 · 2018',doi:'10.1142/S0218126618501360',src:'https://www.researchgate.net/publication/321675272_Electronically_Tunable_Current-Mode_Third-Order_Square-Root-Domain_Filter_Design'}
];
const institutionFor=id=>byID(universitiesTR,id);
const outputType=k=>t(...({paper:['Journal article','Makale'],preprint:['Preprint','Ön baskı'],conference:['Conference paper','Bildiri']})[k]);
const natOf=m=>nationalRecords.filter(r=>r.people.includes(m.id));
function nationalCard(rec){
 const u=institutionFor(rec.u);
 return `<article class="natItem"><div class="kicker">${outputType(rec.kind)} · ${rec.year}${rec.year===2017?t(' online',' çevrim içi'):''}</div>
 <h3>${nav('national/'+u.id,t(...u.name),'featurelink')}</h3><p>${t(...rec.topic)}</p>
 <dl class="nationAuthors"><dt>Harran</dt><dd>${lineUp(rec.people)}</dd><dt>${u.city}</dt><dd>${esc(rec.partners)}</dd></dl>
 <h4 lang="en">${esc(rec.title)}</h4><p class="fine">${esc(rec.venue)}</p>
 <div class="tools">${outlet(rec.src,t('Author affiliations','Yazarların kurum bilgileri'))}${rec.doi?outlet('https://doi.org/'+rec.doi,'DOI'):''}${rec.key?listLink({q:rec.doi},t('Catalogue','Katalog')):''}</div></article>`
}
function localLinks(m){
 const records=natOf(m);
 if(!records.length)return '';
 return `<div class="minihead">${t('Co-authors at universities in Türkiye','Türkiye’deki ortak yazarların kurumları')}</div><div class="tools">${universitiesTR.filter(u=>records.some(r=>r.u===u.id)).map(u=>browse('national/'+u.id,t(...u.name))).join('')}</div>`
}
function national(){
 const u=institutionFor(part),who=member(param('author')),pool=nationalRecords.filter(r=>(!u||r.u===u.id)&&(!who||r.people.includes(who.id)));
 const univCount=new Set(nationalRecords.map(r=>r.u)).size;
 return `<div class="wrap inner"><div class="tools">${guide('world')}${guide('finder')}${browse('projects',t('Project portfolio','Proje portföyü'))}${downloadLink('data/national.csv',t('Download records','Kayıtları indir')+' · CSV')}</div>
 ${intro(t('Select a university or a researcher to see who published together. Each record links to the author affiliations at the time of the work.','Bir üniversite veya araştırmacı seçerek ortak yazarları ve çalışmalarını inceleyin. Her kayıtta yazarların çalışma sırasındaki kurumlarını gösteren kaynak yer alır.'))}
 <section class="natlist" aria-label="${t('University filter','Üniversite filtresi')}">
 ${nav('national',`<span><strong>${t('All universities','Tüm üniversiteler')}</strong><small>${univCount} ${t('universities','üniversite')}</small></span><b>${nationalRecords.length}</b>`,'uniRow',!u&&!who)}
 ${universitiesTR.map(a=>nav('national/'+a.id,`<span><strong>${t(...a.name)}</strong><small>${a.city}</small></span><b>${nationalRecords.filter(r=>r.u===a.id).length}</b>`,'uniRow',a===u)).join('')}</section>
 <div class="natFilters"><label for="nat-owner">${t('Filter by researcher','Araştırmacıya göre süz')}</label><select id="nat-owner"><option value="">${t('All researchers','Tüm araştırmacılar')}</option>${people.filter(m=>natOf(m).length).map(m=>`<option value="${m.id}" ${m===who?'selected':''}>${display(m)}</option>`).join('')}</select>${u||who?browse('national',t('Reset selection','Seçimi temizle')):''}</div>
 <h2>${u?t(...u.name):who?display(who):t('Joint publications','Ortak yayınlar')} · ${pool.length}</h2>
 <div class="natCards">${pool.map(nationalCard).join('')}</div>
 ${subhead(t('Project funding in Türkiye','Türkiye’deki proje destekleri'),'book')}
 <p>${t('The following outputs document funding from Harran University and the GAP programme. Their funding statements do not name another Turkish university as a project partner.','Aşağıdaki çalışmalarda Harran Üniversitesi ve GAP destekleri belirtiliyor. Destek beyanlarında başka bir Türk üniversitesinin proje ortağı olduğu bilgisi yer almıyor.')}</p>
 <div class="duo">${projects.filter(p=>p.type==='funded').map(projectCard).join('')}</div>
 <p class="fine">${t('This selection covers work by individual researchers. A shared paper is evidence of co-authorship only. Affiliations do not establish a university agreement. The collaboration index also includes works outside the selected publications catalogue.','Bu seçki araştırmacıların ortak yazarlıklarını gösterir. Ortak yayın, üniversiteler arasında protokol yapıldığı anlamına gelmez. İş birliği dizininde seçili yayın kataloğunun dışındaki çalışmalar da bulunur.')}</p>${collabOpportunities()}</div>`
}

const directory={
 clusters:['Research clusters','Araştırma kümeleri','network'],
 technical:['Industry capabilities','Sanayi için teknik yetkinlikler','chip'],
 briefs:['Partnership briefs','Proje ortaklığı dosyaları','book'],
 software:['Software archive','Yazılım arşivi','grid'],
 feeds:['RSS feeds','RSS akışları','news'],
 questions:['Open research problems','Açık araştırma problemleri','wave'],
 expertise:['Expertise matrix','Uzmanlık matrisi','grid'],
 visits:['Visiting researcher programme','Konuk araştırmacı programı','users'],
 archive:['Annual report archive','Yıllık rapor arşivi','book'],
 ecosystem:['Research connections','Araştırma bağlantıları','network'],
 funding:['Open positions and funding','Açık pozisyonlar ve burslar','cap'],
 stories:['Graduate stories','Mezunların araştırmaları','book'],
 cases:['Industry case studies','Sanayi için örnek çalışmalar','chip'],
 inventory:['Hardware and models','Donanım ve modeller','chip'],
 updates:['Publication review','Yayın doğrulama','book'],
 national:['Collaborations in Türkiye','Türkiye’de iş birlikleri','pin'],
 finder:['Find a collaborator','Araştırmacı bul','search'],
 roadmap:['Research roadmap','Araştırma yol haritası','network'],
 report:['2026 research report','2026 araştırma raporu','book'],
 gallery:['Research gallery','Araştırma galerisi','grid'],
 seminars:['Seminar archive','Seminer arşivi','calendar'],
 data:['Data and reproducibility','Veri ve tekrarlanabilirlik','export'],
 apply:['Research enquiries','Araştırma başvurusu','mail'],
 find:['Search the site','Sitede ara','search'],
 highlights:['Visual abstracts','Görsel özetler','wave']
};
Object.assign(menus,directory);
const titleFor=key=>t(...menus[key.split('/')[0]]);
const downloadLink=(file,name)=>`<a class="textlink" download href="${base}${file}">${ico('export',17)}${esc(name)}</a>`;
const topicLinks=ids=>ids.map(k=>browse(k,titleFor(k))).join('');
const libraryGroups=[
 [['Research','Araştırma'],['clusters','questions','research','highlights','publications','projects','roadmap','ideas','impact','report','updates']],
 [['People and partners','Ekip ve ortaklıklar'],['expertise','members','finder','ecosystem','national','world','mentors','partners','industry','technical','briefs','cases']],
 [['Resources','Kaynaklar'],['archive','software','feeds','gallery','data','open','facilities','inventory','timeline','seminars','news','lab']],
 [['Get involved','Katılım'],['visits','students','funding','stories','join','apply','contact','find','explore']]
];
function portalNav(){return primaryMenu()}
function portalHome(){
 const recent=news.filter(n=>n.date<=today()&&!expired(n));
 return `<div class="hero portalhero"><canvas id="die" aria-hidden="true"></canvas><div class="wrap">
 <div class="eyebrow">${uni()}</div><h1>${t('Microelectronics','Mikroelektronik')}<br><span>${t('Research Group','Araştırma Grubu')}</span></h1>
 <p>${t('We design circuits for biomedical signals, study flexible antennas and develop solar-powered sensors for agriculture.','Biyomedikal işaretler için devreler tasarlıyor, esnek antenleri inceliyor ve tarım için güneş enerjisiyle çalışan sensörler geliştiriyoruz.')}</p>
 <div class="actions">${nav('highlights',t('Explore our work','Çalışmaları incele')+ico('arrow',18),'btn primary')}${fixedPage('clusters',titleFor('clusters'),'btn ghost')}</div></div></div>
 <div class="quickbar audience"><div class="wrap">${[['students','cap','Students','Öğrenciler'],['finder','users','Researchers','Araştırmacılar'],['technical','chip','Industry partners','Sanayi iş ortakları']].map(([k,icon,a,b])=>nav(k,ico(icon,24)+t(a,b)+ico('arrow',18))).join('')}</div></div>
 ${groupOverview()}${groupFocus()}
 <section class="wrap homeNews"><div>${heading('publications',t('Recent articles','Son makaleler'),'book')}${papers.filter(p=>p.doi).slice(0,3).map(p=>`<article class="miniStory"><small>${p.date.slice(0,4)} · ${esc(p.journal)}</small><h3 lang="en">${recordLink(p,esc(p.title),'')}</h3></article>`).join('')}</div>
 <div>${heading('news',t('News and events','Haber ve etkinlikler'),'calendar')}${recent.slice(0,2).map(brief).join('')}${liveEvents().length?browse('news/calendar',t('Academic calendar','Akademik takvim')):''}
 </div></section>
 <div class="homeFoot"><div class="wrap tools">${fixedPage('briefs')}${fixedPage('software')}${fixedPage('feeds')}</div></div>`
}
const specialWords=[
 ['terahertz','thz'],['cell','cells','hucre','hucreleri','hucresi','hucrelerinin','hucrelerde','hucresinde'],
 ['algoritma','algoritmasi','algoritmalari','algoritmalar','algorithm','algorithms'],['nem','nemi','neminin','moisture'],['dizisi','dizileri','array','arrays'],
 ['design','designs','tasarim','tasarimi','tasarimlari','tasarlanmasi'],['vlf','very low frequency','cok dusuk frekans'],
 ['solar cell','gunes hucresi','fotovoltaik hucre'],['artificial intelligence','yapay zeka','ai'],
 ['integrated','tumlesik','entegre'],['devresi','devre','circuit'],['genetik','genetic'],['power','guc','gucu'],
 ['sensor','sensoru','sensorler','sensorleri','sensors','algilayici','algilayicilar'],['filter','filtre','suzgec','suzgecler','suzgeci'],
 ['gunes','solar'],['wheat','bugday'],['defect','kusur','kusur tespiti','kusurlar'],['izleme','takibi','tracking'],['shading','golgeleme','golgelenme'],
 ['supercapacitor','super kapasitor','superkapasitor'],['elektroluminesans','electroluminescence','el'],['analog','analogue']
];
const semanticTags={
 solar:'gunes hucresi solar cell deep learning ai machine learning electroluminescence',pvgan:'solar cell deep learning ai machine learning',busbar:'solar cell electroluminescence',drawings:'deep learning ai machine learning',forest:'machine learning decision tree karar agaci', flexible:'anten tasarimi',geometry:'anten tasarimi',vlf:'VLF',khn:'VLF', 'vlf-thesis':'VLF',genetic:'genetic algorithm',soil:'toprak nem sensoru supercapacitor', 'pv-thesis':'mppt photovoltaic shading',mos2:'thz mos2',graphene:'thz graphene grafen'
};
const flatTerms=value=>normalize(String(value)).replace(/[^a-z0-9]+/g,' ').trim();
function expandTerms(value){
 const full=' '+flatTerms(value)+' ',out=new Set(full.trim().split(' '));
 for(const words of [...thesaurus,...specialWords]){
  if(words.some(w=>full.includes(' '+w+' ')))for(const w of words)for(const key of w.split(' '))out.add(key)
 }
 return [...out].join(' ')
}
function termMatch(content,q){
 const exact=normalize(content),flat=flatTerms(content),all=' '+expandTerms(content)+' ';
 return normalize(q).split(/\s+/).filter(Boolean).every(word=>exact.includes(word)||flatTerms(word).split(' ').every(w=>!w||flat.split(' ').includes(w)||all.includes(' '+w+' ')))
}
function smartMatch(p,words){
 const facts=[p.title,p.authors,p.journal,p.doi,p.issue,p.date,p.url,keywordSets[p.id],semanticTags[p.id],...p.topics.flatMap(id=>field(id).name)].join(' ');
 return termMatch(facts,words.join(' '))
}
function findPage(){
 const term=param('q').trim().slice(0,120),matching=s=>termMatch(s,term);
 const q=encodeURIComponent(term),works=term?papers.filter(p=>smartMatch(p,[term])):[];
 const institutes=term?nationalRecords.filter(a=>matching([a.title,...a.topic,...institutionFor(a.u).name,institutionFor(a.u).city,a.partners,a.doi,...a.people.map(p=>member(p).name)].join(' '))):[];
 const abroad=term?linksAbroad.filter(([key,name,city,country,work,coauthor])=>{
  const p=study(work);
  return matching([name,city,city==='Mosul'?'Musul':'',country,...affiliationCountries[country],coauthor,p.title,p.doi,...p.members.map(id=>member(id).name)].join(' '))
 }):[];
 const persons=term?people.filter(m=>matching(m.name+' '+m.en+' '+m.tr+' '+(m.orcid||''))||works.some(p=>p.members.includes(m.id))||institutes.some(p=>p.people.includes(m.id))||abroad.some(a=>study(a[4]).members.includes(m.id))):[];
 const grant=term?projects.filter(a=>matching([...a.title,...a.text,a.grant,...a.members.map(id=>member(id).name)].join(' '))):[];
 const pages=term?libraryGroups.flatMap(x=>x[1]).filter(k=>k!=='find'&&matching(menus[k].slice(0,2).join(' '))):[];
 const topics=term?topicRecords.filter(r=>termMatch(r.corpus,term)):[];
 const results=[
  ['clusters',term?themes.filter(row=>matching([...row[2],...row[5],...row[6],...row[3].map(id=>member(id).name)].join(' '))).map(r=>themeLink(r)):[]],
  ['questions',term?researchQuestions.filter(r=>matching([member(r[0]).name,...r.slice(2).flat()].join(' '))).map(([key,ref,name])=>browse('questions/'+key,t(...name))):[]],
  ['students',topics.map(topicResult)],
  ['members',persons.map(m=>personLink(m))],
  ['national',institutes.map(a=>browse('national/'+a.u,t(...institutionFor(a.u).name)+' · '+t(...a.topic)))],
  ['world',abroad.map(a=>browse('world/'+a[0],a[1]+' · '+countryName(a[3])))],
  ['projects',grant.map(a=>browse('projects/'+a.id,t(...a.title)))],
  ['publications',works.map(p=>recordLink(p))],
  ['explore',pages.map(k=>browse(k,titleFor(k)))]
 ];
 const found=results.some(a=>a[1].length);
 return `<div class="wrap inner searchEverything"><form id="siteSearch"><label for="domainQ">${t('Search thesis topics, people, publications, projects and universities','Tez konuları, araştırmacılar, yayınlar, projeler ve üniversitelerde arayın')}</label><div><input required type="search" name="q" value="${esc(term)}" id="domainQ" maxlength="120" placeholder="${t('Try a title, DOI or topic','Başlık, DOI veya konu girin')}"><button class="btn primary">${t('Search','Ara')}</button></div></form>
 <div class="tools">${['THz',t('Solar cell','Güneş hücresi'),t('Soil moisture','Toprak nemi'),'Pamukkale','VLF','BAP'].map(v=>browse('find?q='+encodeURIComponent(v),v)).join('')}</div>
 ${term?`<h2>${esc(term)}</h2>${found?'':intro(t('No matches. Try a shorter term, surname or identifier.','Sonuç bulunamadı. Daha kısa bir terim, soyadı veya yayın numarası deneyin.'))}`:''}
 ${results.filter(a=>a[1].length).map(([id,hits])=>`<section class="resultGroup"><h3>${titleFor(id)} · ${hits.length}</h3>${hits.map(s=>`<div>${s}</div>`).join('')}${id==='publications'?browse('publications?q='+q,t('Filter and export these publications','Bu yayınları süz ve dışa aktar')):''}</section>`).join('')}</div>`
}
const interests=[
 ['circuits',['Analog circuits','Analog devreler'],['kircay','fadilesen','hasarikarci','fzadalar']],
 ['biosignal',['Biomedical signals','Biyomedikal işaretler'],['fzadalar','kircay']],
 ['fractional',['Fractional-order filters','Kesir mertebeli süzgeçler'],['fadilesen','kircay','hasarikarci']],
 ['em',['RF, antennas and sensing','RF, antenler ve algılama'],['ekremaltinozen']],
 ['wireless',['Wireless agriculture','Kablosuz tarım teknolojileri'],['mhsuzer']],
 ['power',['Energy conversion','Enerji dönüşümü'],['kircay','ruknettin']],
 ['pv',['Photovoltaics','Fotovoltaik sistemler'],['nbesli','ruknettin']],
 ['vision',['Image processing','Görüntü işleme'],['nbesli','hasarikarci']],
 ['optim',['Optimisation','Eniyileme'],['hasarikarci','ruknettin']]
];
const applicationKinds={ug:['Undergraduate project','Lisans projesi'],msc:['Master’s research','Yüksek lisans'],phd:['Doctoral research','Doktora'],visit:['Visiting research','Araştırma ziyareti'],postdoc:['Postdoctoral research','Doktora sonrası araştırma'],joint:['Joint proposal','Ortak proje']};
function finder(){
 const picked=interests.filter(a=>param('focus').split(',').includes(a[0]));
 const toggle=id=>{
  let ids=picked.map(a=>a[0]);ids=ids.includes(id)?ids.filter(i=>i!==id):ids.concat(id);
  return 'finder'+(ids.length?'?focus='+ids.join(','):'')
 };
 const items=people.map(m=>[m,picked.filter(a=>a[2].includes(m.id))]).filter(a=>!picked.length||a[1].length).sort((a,b)=>b[1].length-a[1].length);
 return `<div class="wrap inner">
 ${intro(t('Select one or more topics to find researchers with related work. Names are ordered by the number of matching topics. Follow the publication before contacting an author.','İlgili çalışmaları bulmak için bir veya birkaç konu seçin. İsimler eşleşen konu sayısına göre sıralanır. Yazara ulaşmadan önce ilgili yayını inceleyebilirsiniz.'))}
 <div class="interestList">${interests.map(a=>nav(toggle(a[0]),(picked.includes(a)?'✓ ':'')+t(...a[1]),'choice',picked.includes(a))).join('')}</div>
 <div class="tools">${picked.length?browse('finder',t('Clear selection','Seçimi temizle')):''}${topicLinks(['national','roadmap','apply'])}</div>
 <div class="natCards">${items.map(([m,matches])=>`<article class="natItem"><div class="kicker">${matches.length?matches.length+' / '+picked.length+' · '+t('Matching topics','Konu eşleşmesi'):t('Researcher','Araştırmacı')}</div><h3>${personLink(m)}</h3>
 <p>${(matches.length?matches:interests.filter(a=>a[2].includes(m.id))).map(a=>t(...a[1])).join(' · ')}</p>
 ${rankedWorks(m,matches).map(p=>`<div class="matchWork">${ex(url(p),esc(p.title),'study')}</div>`).slice(0,2).join('')}
 <div class="tools">${listLink({member:m.id},t('All selected work','Seçili çalışmaların tümü'))}${browse('apply?person='+m.id,t('Discuss a proposal','Öneri hazırla'))}${natOf(m).length?browse('national?author='+m.id,t('National co-authors','Ulusal ortak yazarlar')):''}</div></article>`).join('')}</div></div>`
}
function proposalForm(){
 const author=member(param('question'));
 const m=member(param('person'))||(author&&!author.phdSupervisors?author:people[0]);
 const kind=Object.hasOwn(applicationKinds,part)?part:'visit';
 const input=(id,label,limit,large=false)=>`<label>${label}${large?`<textarea rows="4" name="${id}" maxlength="${limit}" required></textarea>`:`<input type="text" name="${id}" maxlength="${limit}" required>`}</label>`;
 return `<div class="wrap inner"><div class="tools">${topicLinks(['finder','students','partners'])}</div>
 ${intro(t('Prepare an initial research enquiry. Review the draft before sending it from your email account. Formal degree applications go through the Graduate School.','Araştırma talebinizi hazırlayın. Taslağı inceleyip kendi e-posta hesabınızdan gönderebilirsiniz. Resmî lisansüstü başvurularınızı enstitü üzerinden yapın.'))}
 <div class="duo applyWrap"><form id="applyForm" class="panel">
 <label>${t('Purpose','Başvuru türü')}<select name="kind">${Object.entries(applicationKinds).map(([key,words])=>`<option value="${key}" ${kind===key?'selected':''}>${t(...words)}</option>`).join('')}</select></label>
 <label>${t('Recipient','Alıcı')}<select name="who">${people.map(p=>`<option value="${p.id}" ${p===m?'selected':''}>${display(p)}${p.id==='kircay'?' · PI':''}</option>`).join('')}</select></label>
 ${input('fullname',t('Full name','Ad ve soyad'),65)}${input('institution',t('Institution and current role','Kurum ve mevcut görev'),96)}
 ${input('goal',t('Research question and proposed method','Araştırma sorusu ve yöntem'),465,true)}
 ${input('time',t('Preferred dates and duration','Tarih aralığı ve süre'),70)}
 <div class="tools"><button class="btn primary" type="submit">${t('Prepare draft','Taslağı hazırla')}</button><button class="textlink" type="reset">${t('Clear','Temizle')}</button></div></form>
 <aside><h2>${t('Before sending','Göndermeden önce')}</h2><p>${t('Explain the expected output and how you would contribute. For a visit, mention any funding arrangements. Do not include identity numbers or confidential data.','Beklediğiniz çıktıyı ve katkınızı açıklayın. Ziyaret için varsa finansman planını belirtin. Kimlik numarası veya gizli bilgi girmeyin.')}</p>
 <p>${t('The site does not store or transmit the form. Opening a draft transfers the text to your email application. A proposal does not confirm admission, a position or funding.','Site form bilgilerini kaydetmez veya göndermez. E-posta taslağını açtığınızda metin e-posta uygulamasına aktarılır. Bu talep kabul, kadro veya burs garantisi sağlamaz.')}</p>
 ${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}
 <div id="draftPane" hidden><h3 id="draftWho"></h3><pre id="draftText" tabindex="-1"></pre><div class="tools">
 <a id="draftMail" class="btn primary">${t('Open email','E-postayı aç')}</a><button class="textlink" id="copyDraft">${t('Copy','Kopyala')}</button><button id="saveDraft" class="textlink">${t('Download TXT','TXT indir')}</button>
 </div></div></aside></div></div>`
}
function formatDraft(data){
 const who=member(data.who)||people[0],subject=t(...applicationKinds[data.kind])+' · '+group();
 const message=[t('Dear ','Sayın ')+display(who)+',',data.fullname+' · '+data.institution,subject,data.goal,t('Proposed timing','Önerilen dönem')+' · '+data.time,t('Best regards,','Saygılarımla,')+'\n'+data.fullname].join('\n\n');
 const to=who.id+'@harran.edu.tr';
 return {to,message,subject,href:'mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message)}
}
function bindProposal(){
 const form=$('#applyForm'),pane=$('#draftPane');
 const opportunity=collaborationOptions.find(a=>a[0]===param('opportunity'));
 const item=researchQuestions.find(r=>r[0]===param('question'));
 if(opportunity)form.elements.goal.value=t(...opportunity[1])+'\n'+t('Our contribution','Katkımız')+'\n';
 if(item)form.elements.goal.value=t(...item[3])+'\n'+t(...item[5]);
 const formats=[['Research seminar','Araştırma semineri'],['Short research visit','Kısa araştırma ziyareti'],['Research exchange','Araştırma değişimi']];
 if(part==='visit'&&/^[0-2]$/.test(param('format')))form.elements.goal.value=t(...formats[Number(param('format'))])+'\n';
 const theme=themes.find(row=>row[0]===param('theme')),brief=partnershipBriefs.find(b=>b.id===param('brief'));
 if(theme)form.elements.goal.value=t(...theme[5])+'\n'+t(...theme[6]);
 if(brief)form.elements.goal.value=t(...brief.title)+'\n'+t(...brief.question);
 const chosen=Object.hasOwn(thesisTopics,part)&&thesisTopics[part].find(r=>r[0]===param('topic'));
 const pilot=casebook.find(r=>r[1]===param('case'));if(pilot)form.elements.goal.value=t(...pilot[4])+'\n'+t(...pilot[5]);
 if(chosen)form.elements.goal.value=t(...chosen[2])+'\n';
 const clear=()=>{pane.hidden=true;$('#draftText').textContent='';$('#draftMail').removeAttribute('href');$('#draftWho').textContent=''};
 form.oninput=clear;form.onreset=clear;
 form.onsubmit=e=>{
  e.preventDefault();
  const formData=Object.fromEntries(new FormData(form));
  for(const [k,v] of Object.entries(formData))if(!v.trim()){form.elements[k].value='';form.reportValidity();return}
  const d=formatDraft(formData),full=d.to+'\n'+d.subject+'\n\n'+d.message;
  pane.hidden=false;$('#draftWho').textContent=d.to;$('#draftText').textContent=d.message;$('#draftMail').href=d.href;
  $('#saveDraft').onclick=()=>downloadFile(full,'Harran-'+formData.kind+'.txt','text/plain');
  $('#copyDraft').onclick=()=>copy(full);$('#draftText').focus()
 }
}

// [researcher, source id, title, question, proposed method, output / validation]
const thesisTopics={
 msc:[
 ['kircay','inverters',
 ['Battery sizing for a hybrid inverter','Hibrit evirici için batarya boyutlandırma'],
 ['How does a change in the daily load affect the required storage capacity?','Günlük yük değişimi gereken depolama kapasitesini nasıl etkiler?'],
 ['Model a hybrid solar and wind power system under three load profiles. Compare two charging rules at fixed inverter power.','Güneş ve rüzgâr kaynaklarını üç yük profili altında modelleyin. Sabit evirici gücünde iki şarj kuralını karşılaştırın.'],
 ['A sizing chart with unmet energy and battery cycle counts.','Karşılanamayan enerji ve çevrim sayısını gösteren boyutlandırma çizelgesi.']],
 ['fadilesen','multi',
 ['Selecting the order of a fractional filter','Kesir mertebeli süzgeçte mertebe seçimi'],
 ['Which order meets a phase target despite component tolerances?','Eleman toleransları altında hedeflenen fazı hangi mertebe sağlar?'],
 ['Sweep the order and component values of a current-mode filter. Compare gain and phase with an integer-order reference.','Akım modlu süzgecin mertebesini ve eleman değerlerini adım adım değiştirin. Kazancı ve fazı tam mertebeli bir devreyle karşılaştırın.'],
 ['A reproducible design chart and a table of maximum phase errors.','Tekrarlanabilir tasarım grafiği ve en büyük faz hatalarını gösteren tablo.']],
 ['fzadalar','biomedical',
 ['Removing interference from biomedical signals','Biyomedikal işaretlerde girişimin süzülmesi'],
 ['Which cut-off preserves pulse shape while reducing mains interference?','Şebeke girişimini azaltırken darbe biçimini hangi kesim frekansı korur?'],
 ['Apply the same synthetic pulses to an ideal filter and a transistor-level CMOS model at several supply voltages.','Aynı yapay darbeleri farklı besleme gerilimlerinde ideal süzgece ve tranzistör düzeyindeki CMOS modele uygulayın.'],
 ['A comparison of noise, latency and waveform error.','Gürültü, gecikme ve dalga biçimi hatası karşılaştırması.']],
 ['hasarikarci','genetic',
 ['Choosing standard filter components with a genetic algorithm','Genetik algoritmayla standart süzgeç elemanlarının seçimi'],
 ['How close can standard components bring a filter to its target cut-off?','Standart elemanlarla hedef kesim frekansına ne kadar yaklaşılabilir?'],
 ['Optimise resistor and capacitor combinations for a second-order filter. Compare repeated runs with an exhaustive search over the same finite set.','İkinci mertebe süzgeçte direnç ve kondansatörleri seçin. Tekrarlı denemeleri aynı kümedeki tüm seçeneklerin taranmasıyla karşılaştırın.'],
 ['A component list, cut-off errors and evaluation counts.','Eleman listesi, kesim frekansı hataları ve değerlendirme sayıları.']],
 ['nbesli','busbar',
 ['Detecting busbar displacement in solar cell images','Güneş hücresi görüntülerinde bara kaymasının tespiti'],
 ['How reliably can a line detector locate shifted busbars?','Çizgi algılama yöntemi yer değiştirmiş baraları ne kadar güvenilir bulur?'],
 ['Compare line fitting and edge detection on annotated electroluminescence images. Reserve entire modules for testing.','İşaretlenmiş elektrolüminesans görüntülerinde doğru uydurma ve kenar algılamayı karşılaştırın. Bazı modülleri bütünüyle sınama için ayırın.'],
 ['Position errors in pixels and a false-alarm analysis.','Piksel cinsinden konum hataları ve yanlış alarm çözümlemesi.']],
 ['ekremaltinozen','resonator',
 ['Bending sensitivity of a flexible microwave resonator','Esnek mikrodalga rezonatörünün bükülme duyarlılığı'],
 ['How do the bending direction and radius shift the resonance?','Bükülme yönü ve yarıçapı rezonans frekansını nasıl değiştirir?'],
 ['Compare a flat split-ring resonator with two bending axes at three radii in a full-wave model. Check mesh convergence.','Yarık halka rezonatörü düz durumda ve üç yarıçapta iki eksen çevresinde bükerek tam dalga benzetimiyle inceleyin. Ağ yakınsamasını sınayın.'],
 ['Resonance shift and bandwidth as functions of curvature.','Eğriliğe göre rezonans kayması ve bant genişliği eğrileri.']],
 ['mhsuzer','soil',
 ['Reporting intervals for a batteryless field sensor','Pilsiz tarla sensöründe veri iletim aralığı'],
 ['How often can a soil sensor transmit its measurements through the night?','Bir toprak sensörü gece boyunca hangi sıklıkta veri iletebilir?'],
 ['Estimate stored energy from the published discharge points. Compare fixed and voltage-dependent reporting intervals under stated load assumptions.','Yayımlanan deşarj noktalarından depolanan enerjiyi hesaplayın. Açıkça belirtilen yük varsayımları altında sabit ve gerilime bağlı iletim aralıklarını karşılaştırın.'],
 ['An energy budget, uptime estimate and message count for each strategy.','Her yöntem için enerji bütçesi, çalışma süresi kestirimi ve ileti sayısı.']],
 ['ruknettin','pv-thesis',
 ['Power tracking under moving shadows','Hareketli gölgelerde güç takibi'],
 ['When does a local tracker miss the highest power point?','Yerel izleme yöntemi en yüksek güç noktasını hangi koşullarda kaçırır?'],
 ['Compare perturb and observe with a voltage sweep under identical moving shadows and sampling rates.','Aynı hareketli gölge ve örnekleme koşullarında değiştir ve gözle yöntemini gerilim taramasıyla karşılaştırın.'],
 ['Energy loss, settling time and number of samples.','Enerji kaybı, yerleşme süresi ve örnek sayısı.']]
 ],
 phd:[
 ['kircay','inverters',
 ['Adaptive control of hybrid power converters','Hibrit güç dönüştürücülerinde uyarlamalı denetim'],
 ['Can a controller balance power quality and battery stress as generation and load change?','Üretim ve yük değişirken güç kalitesi ile batarya zorlanması arasında nasıl denge kurulabilir?'],
 ['Develop a constrained controller for hybrid inverters. Compare against fixed control rules on held-out supply and load transients.','Hibrit eviriciler için kısıtlı bir denetleyici geliştirin. Ayarlamada kullanılmayan üretim ve yük geçişlerinde sabit denetim kurallarıyla karşılaştırın.'],
 ['A stability analysis and independent tests of harmonic distortion, efficiency and battery current.','Kararlılık çözümlemesi ile harmonik bozulma, verim ve batarya akımının bağımsız sınaması.']],
 ['fadilesen','khn',
 ['Robust synthesis of fractional-order VLF filters','Kesir mertebeli VLF süzgeçlerin gürbüz sentezi'],
 ['Can independent tuning of order and frequency preserve several outputs under manufacturing variation?','Üretim değişkenliği altında mertebe ve frekansı bağımsız ayarlayarak birden çok çıkışın yanıtı korunabilir mi?'],
 ['Derive a sensitivity-aware synthesis method. Evaluate different approximation orders under process, supply and temperature variations.','Duyarlılığı hesaba katan bir sentez yöntemi türetin. Farklı yaklaşım mertebelerini üretim, besleme ve sıcaklık değişimleri altında sınayın.'],
 ['Design equations and worst-case gain and phase bounds tested on a second topology.','Tasarım denklemleri ve ikinci bir devre yapısında sınanmış en kötü durum kazanç ve faz sınırları.']],
 ['fzadalar','biomedical',
 ['Low-power adaptive biomedical interfaces','Düşük güçlü uyarlamalı biyomedikal arayüzler'],
 ['Can a circuit adjust its bandwidth to interference while preserving the timing of weak pulses?','Zayıf darbelerin zamanlamasını koruyarak bant genişliğini girişime göre ayarlamak mümkün mü?'],
 ['Co-design a current-mode front end and a bias controller. Hold out pulse families and process corners when tuning the design.','Akım modlu ön devre ve kutuplama denetleyicisini birlikte tasarlayın. Bazı darbe ailelerini ve üretim koşullarını yalnızca sınama için ayırın.'],
 ['A power, noise and delay trade-off validated against fixed-bias designs.','Sabit kutuplamalı devrelere göre doğrulanmış güç, gürültü ve gecikme dengesi.']],
 ['hasarikarci','genetic',
 ['Multi-objective analog circuit optimisation under uncertainty','Belirsizlik altında çok amaçlı analog devre eniyilemesi'],
 ['Which search strategies preserve circuit performance after component variation?','Eleman değerleri değiştiğinde hangi arama yöntemleri devre başarımını korur?'],
 ['Combine population diversity with a surrogate model. Evaluate unseen circuit topologies with the same transistor simulation budget.','Popülasyon çeşitliliğini bir vekil modelle birleştirin. Yeni devre yapılarını eşit sayıda tranzistör benzetimiyle değerlendirin.'],
 ['Yield and simulation cost across independent runs with reference optimisers.','Bağımsız koşularda referans yöntemlere göre şartları sağlayan devre oranı ve benzetim maliyeti.']],
 ['nbesli','solar',
 ['Transfer of solar defect models between module types','Güneş hücresi kusur modellerinin modüller arası aktarımı'],
 ['Can a model recognise unfamiliar cell technologies and flag unreliable decisions?','Bir model daha önce görmediği hücre teknolojilerinde kusuru bulup güvenilmez kararları işaretleyebilir mi?'],
 ['Develop domain adaptation and confidence calibration together. Split by module, technology and acquisition site before training.','Alan uyarlama ile güven kalibrasyonunu birlikte geliştirin. Eğitimden önce veriyi modül, teknoloji ve görüntüleme merkezine göre ayırın.'],
 ['An external benchmark reporting per-class recall, calibration error and uncertainty.','Haricî bir veri kümesinde sınıf başına duyarlılık, kalibrasyon hatası ve belirsizlik sonuçları.']],
 ['ekremaltinozen','flexible',
 ['Separating bending from dielectric loading in microwave sensors','Mikrodalga sensörlerinde bükülme ve dielektrik yüklemenin ayrıştırılması'],
 ['Which spectral features allow joint estimation of curvature and permittivity?','Eğrilik ve elektriksel geçirgenlik hangi spektral özelliklerle birlikte kestirilebilir?'],
 ['Build a full-wave model and analyse parameter identifiability. Compare resonance, phase and quality factor using independent specimens in a measurement campaign.','Tam dalga modeli kurup parametrelerin belirlenebilirliğini inceleyin. Rezonans frekansı, faz ve kalite faktörünü bağımsız numunelerle yapılacak ölçümlerde karşılaştırın.'],
 ['An inverse model with error bounds and validation on unseen materials and radii.','Hata sınırları belirlenmiş bir ters model. Modelin yeni malzemeler ve farklı bükülme yarıçapları için deneysel doğrulaması.']],
 ['mhsuzer','soil',
 ['Energy-aware wireless soil monitoring','Enerji durumuna duyarlı kablosuz toprak izleme'],
 ['Can a batteryless network preserve timely reports during long periods of poor sunlight?','Güneşlenmenin uzun süre azaldığı koşullarda pilsiz bir ağ güncel ölçümleri nasıl iletebilir?'],
 ['Design a sampling and transmission policy driven by harvested energy and soil dynamics. Reserve whole seasons or sites for independent evaluation.','Toplanan enerjiye ve toprak dinamiklerine bağlı bir örnekleme ve iletim kuralı geliştirin. Bağımsız değerlendirme için ayrı mevsimler veya sahalar ayırın.'],
 ['Field evidence on downtime, packet loss and information age against fixed scheduling.','Sabit zamanlamaya göre kesinti süresi, paket kaybı ve bilginin yaşı için saha sonuçları.']],
 ['ruknettin','pv-thesis',
 ['Detecting missed peaks during partial shading','Kısmi gölgelenmede kaçırılan güç tepelerinin belirlenmesi'],
 ['Can a tracker decide when a new global search is worth the energy it costs?','Yeniden genel arama yapmanın enerji maliyetine değeceği an kestirilebilir mi?'],
 ['Use recent voltage and current samples to trigger a global search. Compare with periodic scanning and local tracking under unseen shade sequences.','Son gerilim ve akım örneklerinden genel aramayı tetikleyen bir karar kuralı geliştirin. Yeni gölge dizilerinde dönemsel tarama ve yerel izlemeyle karşılaştırın.'],
 ['An independent comparison of net energy, recovery time and unnecessary scans.','Net enerji, toparlanma süresi ve gereksiz tarama sayısının bağımsız karşılaştırması.']]
 ]
};
function thesisCard(row,level,dedicated=false){
 const [id,ref,title,question,method,output]=row,m=member(id),p=study(ref);
 const contact=id==='ruknettin'?'kircay':id;
 return `<article class="thesisIdea" id="idea-${level}-${id}">
 <div class="kicker">${level==='phd'?t('PhD proposal','Doktora önerisi'):t('MSc proposal','Yüksek lisans önerisi')}</div>
 ${dedicated?'':`<h3>${t(...title)}</h3>`}
 <p class="byline">${personLink(m)}${id==='ruknettin'?` · ${t('PhD student','Doktora öğrencisi')}<br>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(['kircay','nbesli'])}`:''}</p>
 ${dedicated?`<h2>${t('Research question','Araştırma sorusu')}</h2>`:''}<p>${t(...question)}</p>
 <dl><dt>${t('Method','Yöntem')}</dt><dd>${t(...method)}</dd><dt>${t('Expected output','Beklenen çıktı')}</dt><dd>${t(...output)}</dd></dl>
 <div class="planMeta">${t(...choices.mode[topicInfo(level,id).meta.mode])} · ${t(...choices.period[topicInfo(level,id).meta.period])} ${t('(estimate)','(tahmini)')}</div>
 ${intake(member(contact),level)}${studyPlan(level,id)}
 <details class="cross"><summary>${t('Related publication or thesis','Dayanak yayın veya tez')} · ${p.date.slice(0,4)}</summary><p>${esc(p.title)}</p>${authorLine(p)}<div>${outlet(url(p),p.doi?'DOI':t('Thesis record','Tez kaydı'))}</div>${id==='ekremaltinozen'&&level==='phd'?outlet(url(study('resonator')),t('Related resonator paper','İlgili rezonatör makalesi')):''}<div class="tools">${compose(id+'@harran.edu.tr',t(...title),t('Email the researcher','Araştırmacıya e-posta yaz'))}</div></details>
 ${dedicated?'':topicDownloads(level,m)}
 <div class="tools">${browse('apply/'+level+'?person='+contact+'&topic='+id,t('Prepare an enquiry','Araştırma talebi hazırla'))}<button class="textlink" data-topic="${level}?person=${id}">${ico('link',16)}${t('Copy topic link','Konu bağlantısını kopyala')}</button></div></article>`
}
function studentPage(){return graduatePage()}

// Visual reading guides. Symbols are schematic. Only the discharge trace carries measured values.
const summarySteps={
 kircay:[['Solar, wind, fuel cell','Güneş, rüzgâr, yakıt hücresi'],['Power conversion','Güç dönüşümü'],['Single and three phases','Tek ve üç faz']],
 fadilesen:[['One input','Tek giriş'],['VLF filter','VLF süzgeci'],['Three outputs','Üç çıkış']],
 fzadalar:[['Biomedical signal','Biyomedikal işaret'],['CMOS filter','CMOS süzgeç'],['1–120 kHz tuning','1–120 kHz ayar aralığı']],
 hasarikarci:[['Audio input','Ses girişi'],['Shelving filter','Basamak süzgeci'],['Bass and treble','Bas ve tiz']],
 nbesli:[['Module image','Modül görüntüsü'],['Individual cells','Tekil hücreler'],['Five defect classes','Beş kusur sınıfı']],
 ekremaltinozen:[['Flat antenna','Düz anten'],['Deformation','Şekil değişimi'],['5–6 GHz response','5–6 GHz yanıtı']],
 mhsuzer:[['Solar charging','Güneş enerjisi'],['Stored energy','Depolanan enerji'],['38 h in darkness','Karanlıkta 38 sa.']],
 ruknettin:[['Partial shade','Kısmi gölge'],['Voltage scan','Gerilim taraması'],['Peak power','Tepe güç']]
};
function graphical(m){
 const id=m.id,words=summarySteps[id].map(w=>t(...w));
 const grid=(x,y,dx,dy,n,r)=>Array.from({length:n*r},(_,i)=>`<rect x="${x+i%n*dx}" y="${y+Math.floor(i/n)*dy}" width="${dx-4}" height="${dy-4}" rx="2" stroke-width="1.5"/>`).join('');
 const wave=(x,n,a)=>`<path d="M${x} 58 ${Array.from({length:n},()=>`q9 -${a} 18 0t18 0`).join(' ')}"/>`;
 const item=(x,y,size=4)=>`<circle cx="${x}" cy="${y}" r="${size}" fill="#51dafa" stroke="none"/>`;
 const filter='<path d="M206 58h13l6-12 9 24 9-24 8 24 8-12h13m-7 0v14m-9 0h18m-18 7h18m-9 0v9"/>';
 const sun='<circle cx="65" cy="42" r="11"/><path d="M65 19v4m17 2-4 4M48 25l4 4M42 42h5m36 0h5M65 60v5M39 87l10-17h52l-9 17zM46 79h50M67 70l-9 17m26-17-9 17"/>';
 const plots={
 kircay:sun+'<rect x="211" y="32" width="57" height="53" rx="5"/><path d="M212 84l55-51m-46 11h14m-14 6h14M239 69q5-12 10 0t10 0"/>'+[38,58,78].map(y=>`<path d="M360 ${y}q9-17 18 0t18 0t18 0t18 0"/>`).join(''),
 fadilesen:wave(41,2,22)+'<path d="M212 29v58l58-29zM351 58h29m0-27v54m0-54h37m-37 27h37m-37 27h37"/>'+[31,58,85].map(y=>item(422,y)).join(''),
 fzadalar:'<path d="M35 58h22l5-12 7 26 8-47 8 62 7-29h26"/>'+filter+wave(363,2,24),
 hasarikarci:wave(41,2,18)+filter+'<path d="M357 74h19q11 0 14-14q3-14 14-14h33M357 40h16q10 0 14 13q5 15 16 15h34" stroke-linecap="round"/>',
 nbesli:grid(42,26,17,17,5,4)+grid(208,26,34,34,2,2)+'<path d="M247 32l11 8-4 9 8 5"/>'+[0,1,2,3,4].map(i=>`<rect x="${355+19*i}" y="48" width="12" height="20" rx="3" fill="${i===2?'#56d5fb':'none'}"/>`).join(''),
 ekremaltinozen:'<path d="M28 80l30-45h74l-30 45zM46 68l14-22h48L94 68zM69 68l-8 12M189 78q48-63 90-23l-8 29q-31-38-82 8zM205 68q32-32 58-9l-4 11q-22-21-54 9zM361 82h75M361 82V29m10 11q11 1 16 24t15 0t27-24"/>',
 mhsuzer:sun+'<path d="M202 58h31m0-28v56m14-56v56m0-28h33M358 30v56h79"/><polyline points="'+measured.map(([x,y])=>[361+1.9*x,84-10*y].join(',')).join(' ')+'"/>'+measured.map(([x,y])=>item(361+1.9*x,84-10*y,3)).join(''),
 ruknettin:grid(39,28,21,17,4,4)+'<path d="M39 28h61l-22 62H39z" stroke="none" fill="#5599bc" opacity=".8"/><path d="M202 34v50h79M208 64l14-13 6 11 23-29 14 13 9 22M358 78Q379 10 405 52T440 83"/>'+item(386,37,5)
 };
 return `<div class="summaryArt"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 112" aria-hidden="true"><g stroke="#6297be" fill="none" stroke-width="2"><path d="M128 58h50l-7-6m7 6-7 6m120-6h47l-7-6m7 6-7 6"/></g><g stroke="#8de3ff" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${plots[id]}</g></svg><div>${words.map(w=>`<span>${w}</span>`).join('')}</div></div>`
}
function visualEntry(m){
 const example=examples[m.id],p=study(example.paper);
 return `<article class="visualEntry">
 ${m.id===part&&publishedVisuals[p.id]?figure(publishedVisuals[p.id]):graphical(m)}<div class="visualBody">${methodBadge(p)}<div class="kicker">${personLink(m)} · ${p.date.slice(0,4)}</div>
 <h3>${t(...example.question)}</h3><p>${t(...example.result)}</p>
 <details class="cross"><summary>${t('Authors and source','Yazarlar ve kaynak')}</summary><h4>${esc(p.title)}</h4>${authorLine(p)}<p>${esc(p.journal)}</p></details>
 <div class="tools">${outlet(url(p),p.doi?t('Article','Makale'):t('Thesis','Tez'))}${personLink(m,t('Academic profile','Akademik profil'),'textlink')}${listLink({member:m.id},t('More work','Diğer çalışmalar'))}</div></div></article>`
}
function highlights(){
 const m=member(part);
 return `<div class="wrap inner"><div class="tools">${topicLinks(['members','gallery','national','publications'])}</div>
 ${intro(t('Read one research question and result from each researcher. Diagrams illustrate the method. The linked article or thesis gives the experimental or numerical conditions.','Her araştırmacıdan bir soru ve bir sonuç. Şemalar yöntemi özetler. Deney veya benzetim koşulları için ilgili makaleye ya da teze ulaşabilirsiniz.'))}
 ${m?'':subhead(t('Figures from published articles','Makalelerden seçili görseller'),'book')+realFigures()+subhead(t('One study per researcher','Her araştırmacıdan bir çalışma'),'users')}
 <div class="interestList">${nav('highlights',t('All','Tümü'),'choice',!m)}${people.map(a=>nav('highlights/'+a.id,bareName(a),'choice',m===a)).join('')}</div>
 <div class="visualGrid${m?' one':''}">${(m?[m]:people).map(visualEntry).join('')}</div></div>`
}
const mediaGroups={
 prototype:['Prototype','Prototip',['sensor','diagram']],measurement:['Measurement','Ölçüm',['discharge']],simulation:['Simulation','Benzetim',['gain','bending']],schematic:['Circuits','Devreler',['vlf','cmos']]
};
function gallery(){
 const currentFilter=Object.hasOwn(mediaGroups,part)?part:'';
 return `<div class="wrap inner"><div class="tools">${topicLinks(['facilities','highlights','data'])}</div>
 ${intro(t('Select an image for the full figure, original paper and licence. The university hosts the field photographs of the agricultural drone.','Görseli büyütmek, makaleye ve lisansa ulaşmak için görsele dokunun. Tarım dronunun saha fotoğrafları üniversitenin sayfasındadır.'))}
 <div class="interestList">${nav('gallery',t('All figures','Tüm görseller'),'choice',!currentFilter)}${Object.entries(mediaGroups).map(([id,[a,b]])=>nav('gallery/'+id,t(a,b),'choice',id===currentFilter)).join('')}</div>
 <div class="visualGrid">${Object.entries(mediaGroups).filter(([id])=>!currentFilter||id===currentFilter).flatMap(([,arr])=>arr[2].map(id=>{
 const p=study(figures[id][0]);return `<article class="natItem"><div class="kicker">${t(...arr)} · ${p.date.slice(0,4)}</div>
 <h3>${t(...figures[id].slice(6))}</h3>${figure(id)}<div class="tools">${outlet(url(p),t('Paper','Makale'))}${lineUp(p.members)}</div></article>`
 })).join('')}</div>
 ${subhead(t('Field recordings','Saha kayıtları'))}<div class="tools">${outlet(byID(projects,'drone').demo,t('University photo report','Üniversitenin fotoğraf haberi'))}${outlet('https://www.urfadasin.com/harran-universitesi-zirai-dronenin-test-ucusunu-yapti',t('Flight video in the news report','Haberdeki uçuş videosu'))}</div></div>`
}
const portfolioSteps={
 'bap-19087':[['Biomedical signal conditioning','Biyomedikal işaretlerin süzülmesi'],['Simulate a second-order CMOS low-pass filter.','İkinci mertebe CMOS alçak geçiren süzgeci benzetimle incele.'],['Compare gain and cut-off frequency as the bias changes.','Kutuplama değiştikçe kazancı ve kesim frekansını karşılaştır.'],'gain'],
 wheat:[['Nitrogen uptake and biomass','Azot alımı ve biyokütle'],['Compare remote observations with measurements of wheat under two water regimes.','İki sulama koşulunda buğdaya ait uzaktan gözlemleri tarla ölçümleriyle karşılaştır.'],['Examine the reported relationships separately for irrigated and rainfed wheat.','Sulu ve yağışa bağlı tarım koşullarında bildirilen ilişkileri ayrı incele.']],
 drone:[['Agricultural spraying','Tarımsal ilaçlama'],['Follow the field trial and the university’s subsequent technology transfer report.','Saha denemesini ve üniversitenin sonraki teknoloji transferi haberini incele.'],['Trace the transition from the test flight to the company at Harran Teknokent.','Deneme uçuşundan Harran Teknokent bünyesindeki girişime uzanan süreci izle.']],
 conformal:[['Flexible microwave structures','Esnek mikrodalga yapıları'],['Apply different bending directions in an electromagnetic simulation.','Elektromanyetik benzetimde farklı bükülme yönlerini uygula.'],['Compare reflection and transmission curves with the flat structure.','Yansıma ve iletim eğrilerini düz yapıyla karşılaştır.'],'bending']
};
function portfolio(){
 const item=byID(projects,part);
 if(!item)return projectPage();
 const [aim,method,out,id]=portfolioSteps[part];
 return `<div class="wrap inner"><div class="tools">${topicLinks(['projects','national','roadmap'])}</div>
 <h2>${t(...item.title)}</h2><div class="credits">${lineUp(item.members)}</div>
 <div class="duo portfolio"><div><p>${t(...item.text)}</p>
 ${item.grant?`<p><strong>${esc(item.grant)}</strong></p>`:''}
 <div class="tools">${outlet(item.url,t('Source','Kaynak'))}${item.paper?outlet(url(study(item.paper)),'DOI'):outlet(item.demo,t('Test flight','Deneme uçuşu'))}</div>
 ${id?figure(id):''}</div><div class="panel">${[aim,method,out].map((a,i)=>`<h3>${[t('Subject','Konu'),t('Method','Yöntem'),t('What to look for','İncelenecek çıktı')][i]}</h3><p>${t(...a)}</p>`).join('')}<div class="tools">${researchLink(field(item.area))}${browse('apply/joint?person='+item.members[0],t('Propose a follow-up','Devam çalışması öner'))}</div></div></div></div>`
}

const emHome='https://harranemlab.github.io/';
const jointPlans=[
 [['Microwave sensor readout ICs','Mikrodalga sensörleri için okuma devreleri'],['ekremaltinozen','kircay','hasarikarci'],'readout',['Compare a compact dual-frequency readout with a reference resonance sweep.','İki frekanslı okuma devresinin hata payını referans rezonans taramasıyla belirleyin.']],
 [['Fractional-order microwave systems','Kesir mertebeli mikrodalga sistemleri'],['fadilesen','kircay','ekremaltinozen'],'resonance',['Test equivalent circuit models across a withheld frequency band.','Eşdeğer devreleri model kurarken kullanılmayan bir frekans bandında sınayın.']],
 [['Wireless sensing for agriculture','Tarımda akıllı kablosuz algılama'],['mhsuzer','ekremaltinozen','nbesli'],'soil',['Measure how temperature and field conditions affect moisture estimates.','Sıcaklığın ve saha koşullarının nem kestirimine etkisini ölçün.']],
 [['Biomedical sensor interfaces','Biyomedikal sensör arayüzleri'],['fzadalar','kircay','fadilesen'],'bio',['Quantify the energy cost of maintaining pulse timing under interference.','Girişim altında darbe zamanlamasını korumanın enerji maliyetini hesaplayın.']],
 [['AI-assisted solar energy systems','Yapay zekâ destekli güneş enerjisi sistemleri'],['nbesli','kircay','ruknettin'],'solar',['Test trigger rules for power tracking under new shading patterns.','Yeni gölge örüntülerinde güç izleme kararlarını sınayın.']],
 [['AI-assisted analog circuit design','Yapay zekâ ile analog devre eniyilemesi'],['hasarikarci','fadilesen','kircay'],'analog',['Compare circuit candidates at a fixed number of transistor simulations.','Devre seçeneklerini aynı sayıda tranzistör benzetimi kullanarak karşılaştırın.']]
];
const planYears=[
 [2027,['Reference measurements','Referans ölçümleri'],['Define a shared set of circuit specifications, sample descriptions and uncertainty budgets.','Devre gereksinimlerini, numune tanımlarını ve belirsizlik bütçelerini ortak bir biçimde yazmak.']],
 [2028,['Prototype comparisons','Prototip karşılaştırmaları'],['Compare the sensor readout with a frequency sweep and determine which effects can be separated.','Sensör okuma devresini frekans taramasıyla karşılaştırıp ayrıştırılabilen etkileri belirlemek.']],
 [2029,['Independent evaluation','Bağımsız değerlendirme'],['Invite partners to test on new devices, materials or fields using the same criteria.','Ortaklarla aynı ölçütleri kullanarak yeni cihaz, malzeme veya sahalarda sınama yapmak.']],
 [2030,['Reuse and transfer','Yeniden kullanım ve aktarım'],['Publish the cleared data, analysis steps and limits of each method. Assess potential pilot applications.','Paylaşım izni olan verileri, çözümleme adımlarını ve yöntemlerin sınırlarını yayımlayıp pilot uygulamaları değerlendirmek.']]
];
function roadPage(){
 return `<div class="wrap inner">
 <div class="tools">${outlet(emHome,'Applied Electromagnetics Lab')}${topicLinks(['partners','ideas','national'])}</div>
 ${subhead(t('2027–2030 · Proposed milestones','2027–2030 · Önerilen aşamalar'))}
 ${intro(t('A discussion plan for the Microelectronics Research Group and the Applied Electromagnetics Lab. The proposed teams, milestones and funding are subject to agreement.','Mikroelektronik Araştırma Grubu ve Uygulamalı Elektromanyetik Laboratuvarı için görüşmeye açık bir taslak. Ekipler, takvim ve destekler henüz kesinleşmemiştir.'))}
 <div class="road">${planYears.map(([y,h,b])=>`<section><strong>${y}</strong><h3>${t(...h)}</h3><p>${t(...b)}</p></section>`).join('')}</div>
 ${subhead(t('Six possible collaborations','Altı ortak çalışma önerisi'))}
 <div class="natCards">${jointPlans.map(([h,ids,ref,task])=>`<article class="natItem"><div class="kicker">${t('Proposed team','Önerilen ekip')}</div><h3>${t(...h)}</h3><div>${lineUp(ids)}</div><p>${t(...task)}</p>
 <div class="tools">${ref==='analog'?outlet(url(study('genetic')),t('Related paper','İlgili makale')):browse('ideas/'+ref,t('Pilot study design','Pilot çalışma tasarımı'))}${browse('apply/joint?person='+ids[0],t('Start a discussion','Öneriyi görüş'))}</div></article>`).join('')}</div></div>`
}
const seminarList=[
 ['2026-11-02',['TÜBİTAK 2209 project proposals','TÜBİTAK 2209 proje hazırlama semineri'],['University announcement','Üniversite duyurusu'],news.find(n=>n.category==='seminar').link],
 ['2025-10-14',['Large language models and their future','Büyük dil modelleri ve geleceği'],['Computer Engineering · Prof. İbrahim Berkan Aydilek · Event report','Bilgisayar Mühendisliği · Prof. Dr. İbrahim Berkan Aydilek · Etkinlik haberi'],hu+'/akademik/lisans-programlarimiz/bilgisayar-muhendisligi/haberler/harran-universitesi-bilgisayar-muhendisligi-bolumunde-buyuk-dil-modelleri-llms-ve-gelecegi-konulu-seminer-duzenlendi'],
 ['2025-02-27',['Computing, software and artificial intelligence','Bilişim, yazılım ve yapay zekâ'],['Faculty of Engineering · Announcement date','Mühendislik Fakültesi · Duyuru tarihi'],hu+'/akademik/fakulteler/muhendislik-fakultesi/haberler/harran-universitesi-muhendislik-fakultesi-nde-bilisim-yazilim-ve-yapay-zeka-semineri-duzenleniyor']
];
function seminars(){
 return `<div class="wrap inner"><div class="tools">${browse('news/calendar',t('Academic calendar','Akademik takvim'))}${topicLinks(['news','partners'])}</div>
 ${intro(t('Harran University seminar announcements and reports relevant to students and collaborators. The listed academic unit is the source of each event.','Öğrenciler ve araştırmacılar için Harran Üniversitesindeki seminerlerden seçilen duyuru ve haberler. Her kayıtta ilgili akademik birimin sayfası yer alır.'))}
 ${seminarList.map(([d,ti,who,ref])=>`<article class="event"><div>${dateBox(d)}</div><div><h3>${t(...ti)}</h3><p>${t(...who)} · ${fullDate(d)}</p><div class="tools">${outlet(ref,t('University record','Üniversite kaydı'))}</div></div></article>`).join('')}</div>`
}
const reportSet=()=>papers.filter(p=>p.doi&&p.date.startsWith('2026'));
function reportPage(){
 const list=reportSet(),authors=new Set(list.flatMap(p=>p.members)),n=Object.values(crossrefSnapshot).reduce((a,b)=>a+b,0);
 return `<div class="wrap inner"><div class="tools">
 ${downloadLink('files/Research-2026-'+lang+'.pdf',t('Download English report','Türkçe raporu indir')+' · PDF')}
 ${topicLinks(['archive','impact','timeline','data'])}</div>
 ${intro(t('A snapshot of selected records through 26 December 2026. Counts refer only to the works indexed by the group.','26 Aralık 2026 tarihine kadar kaydedilen seçili çalışmaların özeti. Sayılar grubun kataloğuyla sınırlıdır.'))}
 <div class="stats">${stats([[list.length,t('Articles dated 2026','2026 tarihli makale')],[authors.size,t('Group authors of those articles','Bu yayınlarda yer alan grup üyesi')],[universitiesTR.length,t('Universities in the national index, all years','Ulusal dizindeki üniversite, tüm yıllar')]])}</div>
 ${subhead(t('2026 articles by area','2026 makalelerinin alanlara dağılımı'))}
 <p class="fine">${t('An article can belong to more than one area. Select a bar to see the records.','Bir makale birden fazla alana girebilir. Kayıtları görmek için ilgili çubuğu seçin.')}</p>
 <div class="yearBars">${fields.map(f=>[f,list.filter(p=>p.topics.includes(f.id)).length]).filter(a=>a[1]).map(([f,n])=>listLink({area:f.id,year:2026},`<span>${t(...f.name)}</span><i style="--fill:${100*n/list.length}%"></i><b>${n}</b>`,'yearBar')).join('')}</div>
 ${list.map(p=>paper(p,true)).join('')}
 ${subhead(t('Catalogue across all years','Tüm yılları kapsayan katalog'))}
 <p>${t(`The ${papers.filter(p=>p.doi).length} selected articles have ${n} citations in the Crossref snapshot of 26 December. One citing paper can contribute to several counts.`,`26 Aralık tarihli Crossref kaydında seçili ${papers.filter(p=>p.doi).length} makalenin toplam atıf sayısı ${n}. Bir makale, birden fazla yayına atıfta bulunmuş olabilir.`)}</p>
 <div class="tools">${topicLinks(['national','projects','roadmap'])}</div></div>`
}
function dataPage(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['open','report','publications'])}</div>
 ${intro(t('Download the tables used here. The accompanying script checks the source rows and recreates the discharge plot without a network connection.','Sayfadaki tabloları indirin. Paketteki betik, kaynak satırlarını denetler ve deşarj grafiğini internet bağlantısı olmadan yeniden oluşturur.'))}
 <div class="duo portfolio"><section class="panel"><div class="kicker">${t('Published measurement','Yayımlanan ölçüm')}</div>
 <h2>${t('Sensor discharge in the dark','Sensörün karanlıkta deşarjı')}</h2>
 <p>${t('Eight values transcribed from the labelled points of Figure 5, not a raw instrument log. The voltage falls from 5 V to 0.5 V over 38 hours.','Şekil 5’te etiketlenen sekiz nokta makaleden aktarılmıştır. Ham cihaz kaydı bulunmuyor. Gerilim 38 saatte 5 V’tan 0,5 V’a düşüyor.')}</p>
 <div class="tools">${downloadLink('data/discharge.csv','CSV')}${outlet(url(study('soil')),'DOI')}${outlet('https://dergipark.org.tr/tr/pub/humder/about-journal',t('Current journal policy','Güncel dergi politikası'))}</div></section>${figure('discharge')}</div>
 ${rightsPanel()}
 ${subhead(t('Data tables and repeatable analysis','Veri tabloları ve tekrarlanabilir çözümleme'))}
 <div class="tools">${downloadLink('data/national.csv',t('National co-authorship','Ulusal ortak yazarlık')+' · CSV')}${downloadLink('data/catalogue.csv',t('Selected works','Seçili çalışmalar')+' · CSV')}${downloadLink('data/research-2026.zip',t('Data, instructions and code','Veriler, yönerge ve kod')+' · ZIP')}</div>
 <ol class="howTo"><li>${t('Extract the ZIP archive, keeping all files together.','ZIP paketini açın ve dosyaları aynı klasörde tutun.')}</li><li>${t('From this directory, run','Bu klasörde şu komutu çalıştırın')} <code>node reproduce.mjs</code> (Node.js 22+).</li><li>${t('Compare the generated SVG with the published points. The summary file counts studies and institutions separately.','Oluşan SVG grafiğini makaledeki noktalarla karşılaştırın. Özet dosyası çalışma ve kurum sayılarını ayrı verir.')}</li></ol>
 <p>${t('See the original publications for usage terms. The archive contains data tables and a script, with source links for every row.','Kullanım koşulları için özgün yayınları inceleyin. Arşivde her satır için kaynak bağlantısı bulunan tablolar ve bir betik yer alır.')}</p></div>`
}

// Indicative plans for discussion. These describe a possible research phase, not enrolment periods.
const plans={
 kircay:[['power','model','basic','energy','python','profiles','6','design'],['power','model','advanced','control','python','profiles','24','method']],
 fadilesen:[['fractional','model','basic','signals','spice','models','6','comparison'],['fractional','model','advanced','math','spice','models','24','method']],
 fzadalar:[['analog','model','basic','signals','spice','models','9','comparison'],['analog','model','advanced','signals','spice','models','30','design']],
 hasarikarci:[['analog','code','basic','math','python','models','6','comparison'],['analog','code','advanced','math','pythonspice','models','24','method']],
 nbesli:[['signals','code','basic','images','python','dataset','9','comparison'],['signals','code','advanced','images','python','dataset','30','method']],
 ekremaltinozen:[['rf','model','basic','em','fullwave','solver','9','design'],['rf','hybrid','advanced','em','fullwave','fixture','30','method']],
 mhsuzer:[['agriculture','code','basic','energy','python','table','6','comparison'],['agriculture','field','advanced','statistics','embedded','fieldkit','30','fieldstudy']],
 ruknettin:[['power','model','basic','control','python','profiles','6','comparison'],['power','hybrid','advanced','control','embedded','pvbench','24','method']]
};
const planVocabulary={
 mode:{model:['Simulation','Benzetim'],code:['Computational analysis','Hesaplamalı analiz'],hybrid:['Simulation and experiments','Benzetim ve deney'],field:['Field experiments','Saha deneyleri']},
 programming:{basic:['Basic scripting','Temel programlama'],advanced:['Algorithm development','Algoritma geliştirme']},
 math:{control:['Control and optimisation','Denetim ve eniyileme'],math:['Numerical optimisation','Sayısal eniyileme'],images:['Linear algebra and statistics','Doğrusal cebir ve istatistik'],signals:['Signals and systems','İşaretler ve sistemler'],em:['Electromagnetic fields and numerical methods','Elektromanyetik alanlar ve sayısal yöntemler'],energy:['Energy balance and calculus','Enerji dengesi ve matematiksel analiz'],statistics:['Time series and statistics','Zaman serileri ve istatistik']},
 software:{python:['Python and NumPy','Python ve NumPy'],spice:['SPICE and Python','SPICE ve Python'],pythonspice:['Python with a SPICE interface','SPICE arayüzlü Python'],fullwave:['Full-wave solver and Python','Tam dalga çözücüsü ve Python'],embedded:['Embedded C and Python','Gömülü C ve Python']},
 resources:{profiles:['Power and load profiles','Güç ve yük profilleri'],models:['Circuit models','Devre modelleri'],dataset:['Labelled cell images','Etiketli hücre görüntüleri'],solver:['Electromagnetic solver access','Elektromanyetik çözücüye erişim'],fixture:['Test fixture, specimens and network analyser','Deney düzeneği, numuneler ve ağ analizörü'],table:['Published discharge table','Yayımlanmış deşarj tablosu'],fieldkit:['Sensor nodes and field access','Algılayıcı düğümler ve saha erişimi'],pvbench:['Solar array emulator and power meter','Güneş dizisi benzeticisi ve güçölçer']},
 period:Object.fromEntries([6,9,24,30].map(n=>[n,[n+' months',n+' ay']])),
 publication:{design:['Design paper','Tasarım makalesi'],method:['Methods paper','Yöntem makalesi'],comparison:['Comparative study','Karşılaştırmalı çalışma'],fieldstudy:['Field study','Saha çalışması']}
};
const filterNames={area:['Research area','Araştırma alanı'],mode:['Method','Çalışma türü'],programming:['Programming','Programlama'],math:['Foundation','Matematiksel altyapı'],software:['Software','Yazılım'],resources:['Equipment or data','Donanım veya veri'],period:['Research time','Araştırma süresi'],publication:['Possible paper','Olası yayın türü']};
const choices={area:Object.fromEntries(fields.map(f=>[f.id,f.name])),...planVocabulary};
const planKeys=Object.keys(filterNames);
const topicRecords=Object.entries(thesisTopics).flatMap(([degree,all])=>all.map(row=>{
 const m=member(row[0]),values=plans[m.id][degree==='phd'?1:0],meta=Object.fromEntries(planKeys.map((k,i)=>[k,values[i]]));
 const words=planKeys.map(k=>choices[k][meta[k]]).flat();
 const corpus=[...row.slice(2).flat(),m.name,degree,degree==='msc'?'master msc yüksek lisans':'phd doctoral doktora',...words,'tez thesis',study(row[1]).title].join(' ');
 return {row,m,degree,meta,corpus}
}));
const topicInfo=(level,id)=>topicRecords.find(r=>r.degree===level&&r.m.id===id);
const degreeTag=d=>d==='phd'?t('PhD','Doktora'):t('MSc','Yüksek lisans');
function studyPlan(d,id){
 const {meta}=topicInfo(d,id);
 return `<details class="planDetails"><summary>${t('Skills, equipment and publication plan','Beceriler, donanım ve yayın planı')}</summary><dl>${planKeys.map(k=>`<dt>${t(...filterNames[k])}</dt><dd>${t(...choices[k][meta[k]])}</dd>`).join('')}</dl>
 <p class="fine">${t('Indicative research time only. Confirm software, equipment and data access before starting. Publication depends on the results.','Süre yalnızca araştırma aşaması için tahmin edilmiştir. Başlamadan önce yazılım, donanım ve veri erişimini doğrulayın. Yayın olanağı sonuçlara bağlıdır.')}</p></details>`
}
const groupSite='https://harranemlab.github.io/microelectronics/';
const topicSlug=(level,id)=>`${lang}/students/${level}/${id}/`;
function qrShare(m,d=''){
 const name=d?`${lang}-${d}-${m.id}`:m.id,file=base+'qr/'+name+'.svg',label=d?t('Topic QR code','Konu karekodu'):t('Profile QR code','Profil karekodu');
 return `<details class="qrShare"><summary>${label}</summary><div><img src="${file}" alt="${esc(label+' · '+display(m))}" loading="lazy" width="162" height="162"><div>${downloadLink('qr/'+name+'.svg',t('Download QR code','Karekodu indir')+' · SVG')}<br><a class="study" href="${base+(d?topicSlug(d,m.id):'people/'+m.id+'/')}">${d?t('Open topic page','Konu sayfasını aç'):display(m)}</a></div></div></details>`
}
const topicDownloads=(d,m)=>`<div class="topicFiles"><div class="tools">${downloadLink('files/topics/'+d+'-'+m.id+'.pdf',t('Research proposal','Araştırma önerisi')+' · PDF (TR / EN)')}<a class="textlink" href="${base+topicSlug(d,m.id)}">${t('Topic page','Konu sayfası')}${ico('arrow',16)}</a></div>${qrShare(m,d)}</div>`;
const degreeRoute=(level,q)=>'students'+(level?'/'+level:'')+(q.toString()?'?'+q:'');
const topicResult=r=>`<a class="study" href="${base+topicSlug(r.degree,r.m.id)}">${degreeTag(r.degree)} · ${t(...r.row[2])}</a> <small> · ${display(r.m)}</small>`;
function proposalPage(r){
 const {m,degree}=r,other=topicInfo(degree==='msc'?'phd':'msc',m.id);
 return `<div class="wrap inner dedicatedTopic">
 ${thesisCard(r.row,degree,true)}
 <aside>
 <h2>${t('Research proposal','Araştırma önerisi')}</h2>
 <p>${t('The two-page brief includes a suggested schedule and the source study.','İki sayfalık dosyada örnek araştırma takvimi ve dayanak çalışma da yer alır.')}</p>
 ${downloadLink('files/topics/'+degree+'-'+m.id+'.pdf',t('Download PDF','PDF dosyasını indir')+' · TR / EN')}
 ${qrShare(m,degree)}
 <p class="fine">${t('Confirm supervision, admission and funding separately.','Danışmanlık, kabul ve burs koşullarını ayrıca doğrulayın.')}</p>
 <div class="relatedTopics"><h3>${t('More topics','Diğer konular')}</h3><div>${topicResult(other)}</div>
 <div class="tools">${browse('students/'+degree,t('All topics at this level','Bu düzeydeki tüm konular'))}${browse('students',t('Search all topics','Tüm konularda ara'))}${browse('funding',t('Positions and funding','İlanlar ve burslar'))}</div></div>
 </aside></div>`
}
function graduatePage(){
 const dedicated=!location.hash&&document.body.dataset.subject&&topicInfo(part,document.body.dataset.subject);
 if(dedicated)return proposalPage(dedicated);
 const level=['msc','phd','ug'].includes(part)?part:'';
 const selected=member(param('person'));
 const term=param('term').trim().slice(0,110),filters=planKeys.filter(k=>Object.hasOwn(choices[k],param(k)));
 const any=term||filters.length||selected;
 const params=new URLSearchParams();
 if(selected)params.set('person',selected.id);
 if(term)params.set('term',term);
 for(const k of filters)params.set(k,param(k));
 const records=topicRecords.filter(r=>(!level||level===r.degree)&&(!selected||r.m===selected)&&(!term||termMatch(r.corpus,term))&&filters.every(k=>r.meta[k]===param(k)));
 const navItems={'':['All','Tümü'],ug:['Undergraduate','Lisans'],msc:['Master’s','Yüksek lisans'],phd:['Doctoral','Doktora']};
 const tabsHtml=Object.entries(navItems).map(([k,v])=>nav(degreeRoute(k,k==='ug'?new URLSearchParams():params),t(...v),'',k===level)).join('');
 const select=(name,values,label)=>`<label for="filter-${name}">${label}<select name="${name}" id="filter-${name}"><option value="">${t('Any','Tümü')}</option>${Object.entries(values).map(([key,w])=>`<option value="${key}"${param(name)===key?' selected':''}>${t(...w)}</option>`).join('')}</select></label>`;
 const form=`<form id="topicFilters" class="topicFilters">
 <div class="filterStart">
 <label>${t('Search topics','Konularda ara')}<input type="search" name="term" maxlength="110" value="${esc(term)}" placeholder="${t('Try bending or battery sizing','Örn. bükülme, batarya')}"></label>
 <label for="thesis-owner">${t('Researcher','Araştırmacı')}<select id="thesis-owner" name="person"><option value="">${t('All researchers','Tüm araştırmacılar')}</option>${people.map(m=>`<option value="${m.id}"${m===selected?' selected':''}>${display(m)}</option>`).join('')}</select></label>
 ${select('area',choices.area,t(...filterNames.area))}
 <button type="submit" class="btn primary">${ico('search',18)}${t('Find topics','Konu bul')}</button></div>
 <details id="moreFilters"${filters.some(k=>k!=='area')?' open':''}><summary>${t('Methods, skills, resources and research time','Yöntem, beceri, kaynak ve araştırma süresi')}${filters.length?' · '+filters.length:''}</summary>
 <div class="filterGrid">${planKeys.slice(1).map(k=>select(k,choices[k],t(...filterNames[k]))).join('')}<button class="btn primary" type="submit">${t('Apply filters','Filtreleri uygula')}</button></div></details>
 <div class="filterStatus"><strong role="status">${records.length} ${t('graduate topics','lisansüstü konu')}</strong>${any?browse('students'+(level?'/'+level:''),t('Clear filters','Filtreleri temizle')):''}${browse('funding',t('Positions & funding','İlanlar ve burslar'))}</div></form>`;
 const groups=['msc','phd'].filter(key=>records.some(r=>r.degree===key)).map(key=>{
  const list=records.filter(r=>r.degree===key);
  return `${subhead(t(...navItems[key])+' · '+list.length)}<div class="thesisList">${list.map(r=>thesisCard(r.row,key)).join('')}</div>`
 }).join('');
 const ug=level==='ug'||(!level&&!any)?`${subhead(t('Undergraduate projects','Lisans projeleri'))}<div class="focuses ideas">${undergraduateIdeas()}</div>`:'';
 return `<div class="wrap inner topicsPage">
 ${intro(t('Explore proposals based on published work. Confirm supervision and admission with the researcher and Graduate School.','Yayınlardan yola çıkan konu önerilerini inceleyin. Danışmanlık ve kabul koşullarını ilgili araştırmacı ve enstitüyle görüşün.'))}
 <div class="tabs">${tabsHtml}</div>
 ${level==='ug'?'':form+(groups||`<p class="empty">${t('No matching topic. Try a different area or clear a filter.','Eşleşen konu yok. Farklı bir alan deneyin veya bir filtreyi kaldırın.')}</p>`)}${ug}
 <div class="tools">${topicLinks(['finder','mentors','join','apply','funding'])}${outlet(admissionPage,t('Graduate School','Lisansüstü Eğitim Enstitüsü'))}</div></div>`
}
function bindGraduate(){
 const form=$('#topicFilters');if(!form)return;
 const apply=()=>{
  const params=new URLSearchParams();for(const [k,v] of new FormData(form))if(v.trim())params.set(k,v.trim());
  const link=degreeRoute(['phd','msc'].includes(part)?part:'',params);
  if(location.hash==='#'+link){$('.filterStatus').scrollIntoView({block:'center'});return}
  location.hash=link
 };
 form.onsubmit=e=>{e.preventDefault();apply()};
 $('#thesis-owner').onchange=apply;
}
const evidenceKeys={circuits:['biomedical','multi','genetic','audio','sinh','ccii'],biosignal:['biomedical','elin-thesis','sinh'],fractional:['khn','cheby','multi','audio','universal','shelving','vlf-thesis'],em:['resonator','flexible','graphene','geometry','mos2'],wireless:['soil','nitrogen'],power:['inverters','pv-thesis'],pv:['solar','pv-thesis','pvgan','busbar'],vision:['solar','drawings','pvgan','busbar','forest'],optim:['genetic','pv-thesis']};
function rankedWorks(m,selection){
 const works=papers.filter(p=>p.members.includes(m.id));
 if(!selection.length)return works;
 const score=p=>selection.filter(a=>evidenceKeys[a[0]].includes(p.id)).length;
 return works.filter(p=>score(p)>0).sort((a,b)=>score(b)-score(a))
}

const specialties={
 kircay:['Power conversion and integrated circuits','Güç dönüşümü ve tümleşik devreler'],
 fadilesen:['Fractional-order filters','Kesir mertebeli süzgeçler'],
 fzadalar:['Biomedical CMOS circuits','Biyomedikal tümleşik devreler'],
 hasarikarci:['Circuit optimisation and signal processing','Devre eniyilemesi ve işaret işleme'],
 nbesli:['Image analysis for photovoltaic inspection','Fotovoltaik denetim için görüntü analizi'],
 ekremaltinozen:['Microwave sensors and computational electromagnetics','Mikrodalga sensörleri ve hesaplamalı elektromanyetik'],
 mhsuzer:['Energy-autonomous agricultural sensing','Enerji bağımsız tarımsal algılama'],
 ruknettin:['Power tracking under partial shading','Kısmi gölgelenmede güç takibi']
};
const groupEquipment=[
 ['sensor',['Soil monitoring unit','Toprak izleme birimi'],['Arduino Mini Pro · HC11 · 433 MHz','Arduino Mini Pro · HC11 · 433 MHz'],['Three soil probes, a temperature sensor and a radio link. The photo shows the assembled sensor and its electronics.','Üç toprak algılayıcısı, sıcaklık algılayıcısı ve telsiz bağlantısı. Fotoğrafta sensörün kapalı ve açık hâli görülüyor.'],'soil','agriculture'],
 ['diagram',['Solar power supply','Güneş enerjili besleme birimi'],['TPS61023 · 25 F / 5 V','TPS61023 · 25 F / 5 V'],['The supply uses a supercapacitor. Eight reported points trace its discharge in the dark over 38 hours.','Besleme devresinde süperkapasitör kullanılmıştır. Yayımlanan sekiz nokta, karanlıkta 38 saatlik deşarjı gösterir.'],'soil','agriculture'],
 ['cmos',['Tunable filter circuit','Ayarlanabilir süzgeç devresi'],['CMOS model · 1–120 kHz','CMOS modeli · 1–120 kHz'],['The published schematic and simulated gain describe an electronic tuning range. This record concerns the circuit model.','Yayımlanan devre şeması ve benzetim sonucu, elektronik ayar aralığını gösterir. Bu kayıt devre modeline aittir.'],'biomedical','analog'],
 ['bending',['Flexible resonator model','Esnek rezonatör modeli'],['Reflection and transmission','Yansıma ve iletim'],['Simulated frequency responses for bent structures. Discuss any physical measurement setup with the team.','Bükülmüş yapıların benzetimle elde edilen frekans yanıtları. Fiziksel ölçüm düzeneği için ekiple görüşün.'],'resonator','rf']
];
function inventory(){
 return `<div class="wrap inner">${intro(t('Use these publication records to plan a study. The team must confirm access to hardware, software and facilities.','Bir çalışma planlarken bu yayın kayıtlarından yararlanabilirsiniz. Donanıma, yazılıma ve altyapıya erişimi ekiple doğrulayın.'))}
 <div class="tools">${topicLinks(['facilities','gallery','data','apply'])}</div>
 <div class="visualGrid">${groupEquipment.map(([img,name,description,note,paper,area])=>{
 const p=study(paper);
 return `<article class="natItem"><div class="kicker">${paper==='soil'?t('Published prototype','Yayımlanmış prototip'):t('Simulation resource','Benzetim kaynağı')}</div><h3>${t(...name)}</h3>${figure(img)}<b>${t(...description)}</b><p>${t(...note)}</p><div>${lineUp(p.members)}</div><div class="tools">${outlet(url(p),t('Source paper','Kaynak makale'))}${browse('industry/'+area,t('Discuss a test','Deney planla'))}${img==='diagram'?downloadLink('data/discharge.csv','CSV'):''}</div></article>`
 }).join('')}</div></div>`
}
const byAbroad=m=>linksAbroad.filter(a=>study(a[4]).members.includes(m.id));
const sharedPaper=(a,b)=>papers.filter(p=>p.doi&&p.members.includes(a.id)&&p.members.includes(b.id));
function workPortfolio(m){
 const e=examples[m.id],p=study(e.paper),foreign=byAbroad(m),partners=people.filter(other=>other!==m&&sharedPaper(m,other).length),topics=topicRecords.filter(x=>x.m===m);
 return `<section class="spotPortfolio" aria-label="${t('Research portfolio','Araştırma portföyü')}"><div class="kicker">${t('Research portfolio','Araştırma portföyü')}</div><h2>${t(...specialties[m.id])}</h2>
 <div class="duo"><div>${publishedVisuals[p.id]?figure(publishedVisuals[p.id]):graphical(m)}</div>
 <div><h3>${t(...e.question)}</h3><p>${recordLink(p)}</p>
 <div class="tools">${outlet(url(p),t('Source','Kaynak')+' · '+p.date.slice(0,4))}${browse('ecosystem/'+m.id,t('Explore connections','Bağlantıları incele'))}</div></div></div>
 <div class="portfolioRows">${topics.map(topicResult).map(x=>`<div>${x}</div>`).join('')}
 ${partners.length?`<div><b>${t('Group co-authors','Gruptaki ortak yazarlar')}</b> · ${lineUp(partners.map(x=>x.id))}</div>`:''}
 ${foreign.length?`<div><b>${t('International co-authorship','Uluslararası ortak yazarlık')}</b> · ${foreign.map(a=>nav('world/'+a[0],a[1],'study')).join(' · ')}</div>`:''}</div>${qrShare(m)}</section>`
}
function relations(m){
 const records=papers.filter(p=>p.members.includes(m.id)),nationalPartners=natOf(m),international=byAbroad(m);
 const peers=people.filter(a=>a!==m&&sharedPaper(a,m).length);
 const eq=groupEquipment.filter(r=>study(r[4]).members.includes(m.id));
 const possible=initiatives.filter(r=>r.team.includes(m.id));
 const co=peers.map(a=>`<div>${nav('ecosystem/'+a.id,display(a),'study')} · ${listLink({member:m.id,coauthor:a.id},t('Joint articles','Ortak makaleler')+' ('+sharedPaper(m,a).length+')')}</div>`);
 const projectsHere=projects.filter(r=>r.members.includes(m.id));
 return [
 ['papers',t('Publications & theses','Yayınlar ve tezler'),records.map(r=>`<div><small>${r.date.slice(0,4)} · ${r.doi?t('Article','Makale'):degreeLabel(r.degree)}</small>${ex(url(r),esc(r.title),'study')}</div>`)],
 ['team',t('Co-authors in group','Grup içi ortak yazarlar'),co],
 ['projects',t('Projects & pilots','Projeler ve öneriler'),projectsHere.map(r=>`<div><small>${r.type==='funded'?esc(r.grant):t('Research example','Çalışma örneği')}</small>${nav('projects/'+r.id,t(...r.title),'study')}</div>`).concat(possible.map(a=>`<div><small>${t('Proposed team','Önerilen ekip')}</small>${nav('ideas/'+a.id,t(...a.name),'study')}</div>`))],
 ['partners',t('Institutional links','Kurum bağlantıları'),nationalPartners.map(a=>`<div><small>${a.year} · ${outputType(a.kind)}</small>${nav('national/'+a.u,t(...institutionFor(a.u).name)+' · '+t(...a.topic),'study')}</div>`).concat(international.map(a=>`<div><small>${affiliationCity(a[2])} · ${countryName(a[3])}</small>${nav('world/'+a[0],a[1],'study')} · ${outlet(url(study(a[4])),t('Source','Kaynak'))}</div>`))],
 ['topics',t('Thesis proposals','Tez önerileri'),topicRecords.filter(r=>r.m===m).map(r=>`<div>${topicResult(r)}</div>`)],
 ['resources',t('Hardware & models','Donanım ve modeller'),eq.map(r=>`<div><small>${r[4]==='soil'?t('Prototype','Prototip'):t('Numerical model','Sayısal model')}</small>${nav('inventory',t(...r[1]),'study')} · ${outlet(url(study(r[4])),'DOI')}</div>`).concat(topicRecords.filter(r=>r.m===m).map(r=>`<div><small>${degreeTag(r.degree)} · ${t('Proposed resources, access to confirm','Önerilen kaynaklar, erişimi doğrulayın')}</small><a class="study" href="${base+topicSlug(r.degree,m.id)}">${t(...choices.resources[r.meta.resources])} · ${t(...choices.software[r.meta.software])}</a></div>`))]
 ]
}
function ecosystem(){
 const m=member(part)||people[0],nodes=relations(m),[key,label,list]=nodes.find(v=>v[0]===param('view'))||nodes[0];
 return `<div class="wrap inner"><p class="intro">${t('Choose a researcher and a connection to see the underlying records. Counts refer to this selection. A shared publication does not establish a formal partnership.','Dayanak kayıtları görmek için araştırmacıyı ve bağlantı türünü seçin. Sayılar bu seçkiyi kapsar. Ortak yazarlık resmî ortaklık anlamına gelmez.')}</p>
 <div class="interestList">${people.map(x=>nav('ecosystem/'+x.id+'?view='+key,bareName(x),'choice',x===m)).join('')}</div>
 <div class="linksDiagram"><svg viewBox="0 0 1000 270" preserveAspectRatio="none" aria-hidden="true"><path d="M220 41H300Q338 41 365 85L400 135 365 185Q338 229 300 229H220M215 135H410M780 41H700Q662 41 635 85L600 135 635 185Q662 229 700 229H780M785 135H590" fill="none" stroke="currentColor" stroke-width="2"/></svg>
 <div class="graphCenter"><div>${t('Researcher','Araştırmacı')}</div>${personLink(m,display(m),'centerName')}<span>${t(...specialties[m.id])}</span></div>
 ${nodes.map(([k,n,items])=>nav('ecosystem/'+m.id+'?view='+k,`<span>${n}</span><b>${items.length}</b>`,'graphItem',k===key)).join('')}</div>
 <section class="graphDetail" aria-live="polite"><h2>${label} · ${list.length}</h2>${list.length?list.join(''):intro(t('No record for this link in the current selection.','Bu bağlantı için mevcut seçkide kayıt yok.'))}</section>
 <div class="tools">${topicLinks(['members','finder','impact','national','world'])}</div></div>`
}
function collabStats(m){
 const works=filteredImpact().filter(r=>r.doi);
 const shared=works.filter(r=>r.members.length>1);
 const pairCounts=people.flatMap((a,i)=>people.slice(i+1).filter(b=>!m||m===a||m===b).map(b=>[a,b,sharedPaper(a,b).length])).filter(a=>a[2]).sort((a,b)=>b[2]-a[2]);
 const nationalN=new Set(nationalRecords.filter(r=>!m||r.people.includes(m.id)).map(r=>r.u)).size;
 const worldN=(m?byAbroad(m):linksAbroad).length;
 return `<section class="collabStats">${subhead(t('Co-authorship by year','Yıllara göre ortak yazarlık'),'users')}<p>${t('The table counts articles with two or more group authors. The institution totals use the separate co-authorship indexes, including preprints.','Tabloda en az iki grup üyesinin yazdığı makaleler ayrıca sayılır. Kurum sayıları ön baskıları da içeren ortak yazarlık dizinlerine dayanır.')}</p>
 <div class="tools">${browse('national'+(m&&nationalN?'?author='+m.id:''),t('Türkiye','Türkiye')+' · '+nationalN)}${browse('world',t('International','Uluslararası')+' · '+worldN)}${browse('ecosystem/'+(m||people[0]).id+'?view=team',titleFor('ecosystem'))}</div>
 ${works.length?`<table><thead><tr><th>${t('Year','Yıl')}</th><th>${t('Articles','Makale')}</th><th>${t('Shared','Ortak')}</th><th>${t('Share','Oran')}</th></tr></thead><tbody>${byYear(works).map(([y,all])=>{const n=all.filter(r=>shared.includes(r)).length;return `<tr><th scope="row">${listLink({year:y,kind:'articles',...(m?{member:m.id}:{})},y)}</th><td>${all.length}</td><td>${n}</td><td><div class="ratio"><i style="width:${n/all.length*100}%"></i></div>${Math.round(n/all.length*100)}%</td></tr>`}).join('')}</tbody></table>`:''}
 ${pairCounts.length?`<details class="cross"><summary>${t('Co-author pairs','Ortak yazar çiftleri')} · ${pairCounts.length}</summary>${pairCounts.map(([a,b,n])=>`<p>${listLink({member:a.id,coauthor:b.id},bareName(a)+' + '+bareName(b)+' · '+n)}</p>`).join('')}</details>`:''}
 </section>`
}

const supportRoutes=[
 ['msc',['Master’s research','Yüksek lisans'],['TÜBİTAK 2210-A','TÜBİTAK 2210-A'],['Check the call for the domestic master’s scholarship. Select a topic and discuss which data are available.','Yurt içi genel yüksek lisans bursu çağrısını inceleyin. Bir konu seçip hangi verilere erişilebileceğini araştırmacıyla görüşün.'],'https://tubitak.gov.tr/tr/burslar/lisansustu/egitim-burs-programlari/2210-a-yurt-ici-genel-yuksek-lisans-burs-programi'],
 ['phd',['Doctoral research','Doktora'],['TÜBİTAK 2211','TÜBİTAK 2211'],['Review the domestic doctoral scholarship options. Identify a research question and an independent validation plan.','Yurt içi doktora burs seçeneklerini inceleyin. Araştırma sorusunu ve bağımsız doğrulama planını belirleyin.'],'https://tubitak.gov.tr/tr/burslar/lisansustu/egitim-burs-programlari/2211-yurt-ici-doktora-burs-programlari'],
 ['postdoc',['Postdoctoral research','Doktora sonrası araştırma'],['TÜBİTAK 2218','TÜBİTAK 2218'],['For the domestic postdoctoral research fellowship, check host requirements and contact a potential host with a one-page plan.','Yurt içi doktora sonrası araştırma bursu için ev sahibi kurum koşullarını inceleyin. Olası ev sahibine bir sayfalık çalışma planı sunun.'],'https://tubitak.gov.tr/tr/burslar/doktora-sonrasi/arastirma-burs-programlari/2218-yurt-ici-doktora-sonrasi-arastirma-burs-programi'],
 ['visit',['Visiting scholars','Konuk araştırmacılar'],['TÜBİTAK 2221','TÜBİTAK 2221'],['Check the visiting scholar and sabbatical programme. Agree on a proposed host, dates and an output before making a formal request.','Konuk veya akademik izinli bilim insanı programını inceleyin. Resmî başvurudan önce ev sahibi, tarihler ve beklenen çıktı üzerine görüşün.'],'https://tubitak.gov.tr/tr/burslar/uluslararasi/arastirma-burs-programlari/2221-konuk-veya-akademik-izinli-sabbatical-bilim-insani-destekleme-p'],
 ['visit',['Student and staff mobility','Öğrenci ve personel hareketliliği'],['Erasmus+','Erasmus+'],['Use the university calendar and confirm eligibility, agreements and dates with your international office.','Üniversitenin ilan takvimini inceleyin. Koşulları, kurumlar arası anlaşmayı ve tarihleri koordinatörlüğünüzle doğrulayın.'],'https://www.harran.edu.tr/idari/koordinatorlukler/erasmus-koordinatorlugu/menuler/erasmus-ilan-takvimi']
];
function funding(){
 return `<div class="wrap inner">
 <div class="tools">${browse('students/msc',t('MSc topics','Yüksek lisans konuları'))}${browse('students/phd',t('PhD topics','Doktora konuları'))}${topicLinks(['finder','partners','apply'])}</div>
 <section class="panel noticeBox"><div class="kicker">${t('Group vacancies','Grup ilanları')}</div>
 <h2>${t('No confirmed vacancy is listed here.','Bu sayfada doğrulanmış açık kadro ilanı bulunmuyor.')}</h2>
 <p>${t('The thesis topics are proposals. Formal admissions, funding and host approval are separate decisions. Check current dates and quotas with the Graduate School.','Tez konuları öneridir. Kabul, burs ve ev sahibi onayı ayrı değerlendirilir. Güncel tarihleri ve kontenjanları enstitüden doğrulayın.')}</p>
 <div class="tools">${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}${browse('news/calendar',t('Academic calendar','Akademik takvim'))}</div></section>
 ${subhead(t('Funding and mobility programmes','Burs ve hareketlilik programları'))}
 <p>${t('These are programme references. Follow the official link to see whether a call is open and who can apply.','Aşağıda programlar listelenmiştir. Açık çağrıları ve başvuru koşullarını ilgili kurumun sayfasından kontrol edin.')}</p>
 <div class="natCards">${supportRoutes.map(([kind,role,provider,task,link])=>`<article class="natItem"><div class="kicker">${t(...role)}</div><h3>${t(...provider)}</h3><p>${t(...task)}</p><div class="tools">${outlet(link,t('Official programme','Resmî program'))}${browse('apply/'+kind,t('Discuss with the group','Grupla görüş'))}</div></article>`).join('')}</div></div>`
}
const casebook=[
 ['agriculture','soil','mhsuzer',['Agriculture','Tarım'],['Maintaining a sensor link overnight','Gece boyunca ölçüm iletimi'],['Use the reported discharge curve to compare two reporting schedules under the same assumed load.','Aynı yük varsayımı altında iki iletim planını yayımlanan deşarj eğrisiyle karşılaştırın.'],['Hours above the cutoff voltage and readings delivered.','Kesim geriliminin üzerinde geçen süre ve iletilen ölçüm sayısı.']],
 ['signals','solar','nbesli',['Renewable energy','Yenilenebilir enerji'],['Detecting defects on unseen solar modules','Yeni güneş modüllerinde kusur tespiti'],['Hold out a complete production batch. Compare automatic cell inspection with independent expert labels.','Bir üretim partisini test için ayırın. Otomatik hücre denetimini bağımsız uzman etiketleriyle karşılaştırın.'],['Missed defects and false alarms per module.','Modül başına kaçırılan kusur ve yanlış alarm sayısı.']],
 ['analog','biomedical','fzadalar',['Biomedical electronics','Biyomedikal elektronik'],['Preserving a weak pulse in electrical interference','Girişim altında zayıf bir darbenin korunması'],['Apply synthetic pulses with controlled interference to the circuit model and vary the cut-off frequency.','Devre modeline kontrollü girişim içeren yapay darbeler uygulayın ve kesim frekansını değiştirin.'],['Waveform error, interference attenuation and power.','Dalga biçimi hatası, girişim zayıflatması ve güç.']],
 ['rf','flexible','ekremaltinozen',['Aerospace','Havacılık ve uzay'],['Fitting a flexible antenna to a curved skin','Esnek antenin eğri bir yüzeye uyarlanması'],['Use a partner-specified curvature and compare the flat antenna and bent antenna in a full-wave simulation.','Ortak kuruluşun verdiği eğrilik için düz ve bükülmüş antenleri tam dalga benzetiminde karşılaştırın.'],['Resonance shift and usable bandwidth versus curvature.','Eğriliğe bağlı rezonans kayması ve kullanılabilir bant genişliği.']],
 ['rf','resonator','ekremaltinozen',['Construction','Yapı teknolojileri'],['Resonator response to bending in a test coupon','Deney numunesinin eğilmesine rezonatörün yanıtı'],['Compare resonance with a displacement reference under repeated loading of a bench specimen. Start with an unloaded control.','Laboratuvar numunesini tekrarlı yükleyip rezonans değişimini referans yer değiştirmeyle karşılaştırın. Önce yüksüz kontrol ölçümü alın.'],['Repeatability and drift on the specimen. No structural safety rating.','Numunede tekrarlanabilirlik ve sürüklenme. Yapı güvenliği değerlendirmesi kapsam dışıdır.']],
 ['fractional','genetic','hasarikarci',['Electronics','Elektronik'],['Selecting components under tolerance limits','Tolerans sınırlarına göre eleman seçimi'],['Compare a genetic search with enumeration of a finite component catalogue. Keep the evaluation budget fixed.','Sonlu eleman kataloğundaki seçenekleri tek tek tarama ile genetik aramayı sabit değerlendirme bütçesi altında karşılaştırın.'],['Cut-off error, component count and tolerance sensitivity.','Kesim frekansı hatası, eleman sayısı ve tolerans duyarlılığı.']],
 ['power','inverters','kircay',['Power systems','Güç sistemleri'],['Sizing storage for variable generation','Değişken üretim için depolama boyutlandırması'],['Replay a load profile and assess two energy dispatch rules under the same inverter limit.','Bir yük profilini aynı evirici sınırı altında iki enerji yönetimi kuralıyla inceleyin.'],['Unmet energy, battery cycling and peak load.','Karşılanamayan enerji, batarya çevrimleri ve tepe yükü.']]
];
function sectorCases(){
 const rows=casebook.filter(a=>!field(part)||part===a[0]);
 return `<div class="wrap inner"><div class="tools">${topicLinks(['industry','projects','inventory','partners'])}</div>
 ${intro(t('These are proposed pilots based on published work. Each outlines a test and a way to judge its results. Scope, access and costs must be agreed with the team.','Bunlar yayımlanmış çalışmalardan hareketle önerilen pilot çalışmalardır. Her örnekte deney ve değerlendirme ölçütleri yer alır. Kapsam, erişim ve maliyeti ekiple görüşün.'))}
 <div class="interestList">${nav('cases',t('All areas','Tüm alanlar'),'choice',!field(part))}${fields.map(f=>nav('cases/'+f.id,t(...f.name),'choice',part===f.id)).join('')}</div>
 <div class="natCards">${rows.map(([area,ref,id,sector,title,test,metric])=>`<article class="natItem"><div class="kicker">${t(...sector)} · ${t('Pilot proposal','Pilot önerisi')}</div><h3>${t(...title)}</h3>${personLink(member(id))}<p>${t(...test)}</p><p><strong>${t('Evaluate','Ölçütler')}</strong> · ${t(...metric)}</p>
 <div class="tools">${outlet(url(study(ref)),t('Related paper','İlgili makale'))}${browse('apply/joint?person='+id+'&case='+ref,t('Discuss this pilot','Pilot çalışmayı görüş'))}${browse('industry/'+area,t('Technical brief','Teknik talep'))}</div></article>`).join('')}</div></div>`
}
const pathwaysAfter=[
 ['vlf-thesis','khn',['From current-mode filters to very low frequencies','Akım modlu süzgeçlerden çok düşük frekanslara']],
 ['elin-thesis','biomedical',['Low-power biomedical filtering','Düşük güçlü biyomedikal süzme']],
 ['pv-thesis',null,['From solar power tracking to a joint doctorate','Güneş enerjisinde güç takibinden ortak danışmanlı doktoraya']]
];
function graduateStories(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['mentors','members','students','timeline'])}</div>
 ${intro(t('These public records trace completed theses and later research. A related article shares an author and a research area. It may be an independent study.','Bu kayıtlar tamamlanmış tezleri ve sonraki çalışmaları gösterir. İlgili makaleler tez yazarıyla aynı alandaki çalışmalarından seçildi. Makale bağımsız bir çalışmanın ürünü olabilir.'))}
 <div class="journey">${pathwaysAfter.map(([id,later,name])=>{
 const thesis=study(id),m=member(thesis.members[0]),next=study(later);
 return `<article><div class="kicker">${degreeLabel(thesis.degree)} · ${thesis.date.slice(0,4)}</div><h2>${personLink(m)}</h2><h3>${t(...name)}</h3>
 <p>${t('Supervisor','Danışman')} · ${personLink(member(thesis.supervisor))}</p>
 <p lang="tr">${esc(thesis.title)}</p><div class="tools">${outlet(thesis.url,t('Thesis record','Tez kaydı'))}</div>
 <div class="nextStep">${next?`<b>${next.date.slice(0,4)} · ${t('Later publication','Sonraki yayın')}</b><p lang="en">${ex(url(next),esc(next.title),'study')}</p>`:`<b>${t('Current PhD student','Doktora öğrencisi')}</b><p>${t('Joint supervisors','Ortak danışmanlar')} · ${lineUp(m.phdSupervisors)}</p>`}</div></article>`
 }).join('')}</div></div>`
}
function milestonesIntro(){
 const steps=[['2015','stories','Power tracking thesis','Güç takibi tezi'],['2022','projects/drone','Drone field test','Dron saha deneyi'],['2023','inventory','Solar soil sensor','Güneş enerjili toprak sensörü'],['2025','projects/bap-19087','Biomedical filter','Biyomedikal süzgeç'],['2026','report','Annual research report','Yıllık araştırma raporu']];
 return `<div class="historySteps">${steps.map(([y,link,en,tr])=>nav(link,`<strong>${y}</strong><span>${t(en,tr)}</span>`)).join('')}</div>`
}

// Crossref results remain separate from the curated, dated catalogue until reviewed.
const doiOK=value=>typeof value==='string'&&/^10\.\d{4,9}\/[^\s?#<>"]{2,220}$/i.test(value);
function reviewRows(records,existing=[]){
 const seen=new Set([...papers.filter(p=>p.doi),...existing].map(r=>r.doi.toLowerCase()));
 return records.filter(v=>{
  if(!v||!doiOK(v.doi)||seen.has(v.doi.toLowerCase())||!member(v.owner)||!['title','authors','year','journal'].every(k=>typeof v[k]==='string'&&v[k].trim()&&v[k].length<2000)||!/^\d{4}$/.test(v.year))return false;
  seen.add(v.doi.toLowerCase());return true
 })
}
function crossrefRows(items,owner,existing){
 const clean=v=>String(v||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
 return reviewRows(items.filter(p=>p.type==='journal-article').map(p=>({
  doi:p.DOI,owner,title:clean(p.title?.[0]),authors:(p.author||[]).map(a=>[clean(a.given),clean(a.family||a.name)].filter(Boolean).join(' ')).join(', '),year:clean(p.published?.['date-parts']?.[0]?.[0]),journal:clean(p['container-title']?.[0])
 })),existing)
}
function verifiedEntry(v){
 return `<article class="resourceItem"><small>${esc(v.year)} · ${esc(v.journal)}</small><h3>${ex(url(v),esc(v.title),'study')}</h3><p>${esc(v.authors)}</p>${outlet(url(v),esc(v.doi))}</article>`
}
async function readReviewed(){
 const res=await fetch(base+'data/reviewed.json',{cache:'no-cache'});
 if(!res.ok)throw Error('Catalogue unavailable');
 const list=await res.json();if(!Array.isArray(list))throw Error('Wrong format');
 return reviewRows(list)
}
async function bindAdditions(){
 const box=$('#reviewedList');if(!box)return;
 try{
 const found=await readReviewed();if(!found.length)return;
 box.innerHTML=subhead(t('Newly reviewed articles','Yeni doğrulanan makaleler'))+found.map(verifiedEntry).join('')
 }catch{box.textContent=t('The supplementary list is unavailable.','Ek yayın listesine ulaşılamadı.')}
}
function updatesPage(){
 return `<div class="wrap inner"><div class="tools">${topicLinks(['publications','impact'])}${outlet('https://github.com/harranemlab/harranemlab.github.io/actions/workflows/microelectronics-audit.yml',t('Scheduled checks','Zamanlanmış denetimler'))}</div>
 ${intro(t('Review recent journal records by ORCID, or check a specific DOI. The scheduled catalogue check also lists potential additions for the editors.','Güncel makaleleri ORCID ile tarayın veya belirli bir DOI kaydını inceleyin. Zamanlanmış katalog denetimi de editörlere olası yeni yayınları listeler.'))}
 <form id="candidateLookup" class="topicFilters"><div class="filterStart"><label>${t('Researcher','Araştırmacı')}<select name="owner">${people.map(m=>`<option value="${m.id}">${display(m)}${m.orcid?'':' · DOI'}</option>`).join('')}</select></label>
 <label>${t('DOI, optional with ORCID','DOI, ORCID varsa isteğe bağlı')}<input name="doi" placeholder="10.…/…" type="text" maxlength="235"></label><button class="btn primary">${t('Check Crossref','Crossref’te ara')}</button></div>
 <p class="fine">${t('The search sends the public identifier to Crossref. Existing DOIs are skipped. Check the author, affiliation, year and source before selecting a record.','Arama sırasında genel tanımlayıcı Crossref’e iletilir. Var olan DOI kayıtları atlanır. Seçimden önce yazarı, kurumu, yılı ve kaynağı kontrol edin.')}</p></form>
 <p id="reviewStatus" role="status"></p><div id="reviewCandidates"></div><div class="tools"><button class="btn primary" id="reviewExport" disabled>${t('Export reviewed list','Doğrulanan listeyi indir')}</button></div>
 <p class="fine">${t('Selections are local. A repository maintainer must check the exported file and commit it as','Seçimler bu tarayıcıda kalır. Site sorumlusu dışa aktarılan dosyayı kontrol edip şu yola kaydetmelidir')} <code>microelectronics/data/reviewed.json</code>. ${t('The publications page lists these additions separately from the dated catalogue.','Yeni kayıtlar yayın sayfasında tarihli katalogdan ayrı listelenir.')}</p></div>`
}
function bindUpdates(){
 const form=$('#candidateLookup'),report=$('#reviewStatus'),results=$('#reviewCandidates'),save=$('#reviewExport');
 let old=[],ready=[],busy=false;
 const picked=()=>[...results.querySelectorAll('input:checked')].map(i=>ready[Number(i.value)]);
 results.onchange=()=>{save.disabled=!picked().length};
 const clear=()=>{save.disabled=true;ready=[];results.replaceChildren();report.textContent=''};
 form.oninput=clear;save.onclick=()=>{if(picked().length)downloadFile(JSON.stringify([...old,...picked()],null,2)+'\n','reviewed.json','application/json')};
 form.onsubmit=async e=>{
  e.preventDefault();if(busy)return;clear();
  const m=member(form.elements.owner.value),id=form.elements.doi.value.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'');
  if(!id&&!m.orcid||id&&!doiOK(id)){report.textContent=t('Enter a valid DOI for this researcher.','Bu araştırmacı için geçerli bir DOI girin.');return}
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  busy=true;for(const el of form.elements)el.disabled=true;
  try{
   report.textContent=t('Checking Crossref…','Crossref taranıyor…');
   const request=id?'/'+encodeURIComponent(id):'?'+new URLSearchParams({filter:'orcid:'+m.orcid+',type:journal-article',sort:'published',order:'desc',rows:'15',select:'DOI,title,author,published,container-title,type'});
   const [approved,response]=await Promise.all([readReviewed(),fetch('https://api.crossref.org/works'+request,{signal:controller.signal,credentials:'omit'})]);
   if(!response.ok)throw Error('Crossref unavailable');
   old=approved;const {message}=await response.json();ready=crossrefRows(id?[message]:message.items,m.id,approved);
   report.textContent=ready.length?`${t('Records to review','İncelenecek kayıtlar')} · ${ready.length}`:t('No new complete journal record was found.','Eklenecek eksiksiz yeni makale kaydı bulunamadı.');
   results.innerHTML=ready.map((v,i)=>`<div class="reviewRow">${verifiedEntry(v)}<label><input type="checkbox" value="${i}"> ${t('I verified this work and its authorship','Yayını ve yazarlığı doğruladım')} · ${display(m)}</label></div>`).join('');
  }catch{report.textContent=t('Could not retrieve all records. Please try again later. The published list is unchanged.','Kayıtlar alınamadı. Daha sonra tekrar deneyin. Yayındaki liste değişmedi.')}
  finally{clearTimeout(timer);for(const el of form.elements)el.disabled=false;busy=false}
 }
}

// Research questions are editorial proposals. References identify the starting point only.
const researchQuestions=[
 ['kircay','biomedical',
 ['Low-power adaptive analog circuits','Düşük güçlü uyarlamalı analog devreler'],
 ['When does changing the bias current save energy without distorting the signal?','Kutuplama akımını değiştirmek hangi koşullarda işareti bozmadan enerji tasarrufu sağlar?'],
 ['Electronic tuning sets the filter bandwidth. How much energy does retuning cost when the bandwidth changes frequently?','Elektronik ayarla süzgecin bant genişliği değiştirilebiliyor. Sık ayar değişikliğinde geçişlerin enerji maliyeti ne kadar olur?'],
 ['Simulate fixed and adaptive bias on the same signal sequence. Compare energy per cycle, settling time and distortion at equal output noise.','Aynı işaret dizisi için sabit ve uyarlamalı kutuplamayı benzetimde karşılaştırın. Eşit çıkış gürültüsünde çevrim başına enerjiyi, yerleşme süresini ve bozulmayı ölçün.'],
 ['A switching rule that accounts for the energy spent in transitions.','Geçişlerde harcanan enerjiyi de hesaba katan bir kutuplama kuralı.']],
 ['fadilesen','cheby',
 ['Manufacturing tolerances in fractional-order filters','Kesir mertebeli süzgeçlerin üretim toleranslarına dayanıklılığı'],
 ['Which component tolerances have the greatest effect on passband ripple?','Hangi bileşen toleransları geçirme bandındaki dalgalanmayı en çok etkiliyor?'],
 ['A nominal frequency response gives no yield estimate for batches with correlated resistor and capacitor deviations.','Direnç ve sığa değerleri birlikte değiştiğinde, nominal frekans yanıtından üretim partisinin ne kadarının şartnameyi karşılayacağı anlaşılamaz.'],
 ['Sample correlated component values in a Monte Carlo analysis. Rank sensitivities and test the ranking on an independent batch of component values.','Monte Carlo çözümlemesinde bileşen değerlerini aralarındaki bağıntıyı koruyarak örnekleyin. Duyarlılık sıralamasını bağımsız bir bileşen grubunda sınayın.'],
 ['A tolerance budget identifying which components require tighter matching.','Daha hassas eşleştirme gerektiren bileşenleri gösteren bir tolerans bütçesi.']],
 ['fzadalar','biomedical',
 ['Ultra-low-power interfaces for biomedical signals','Biyomedikal işaretler için ultra düşük güçlü arayüzler'],
 ['How far can the supply current fall before the interface shifts the timing of short pulses?','Arayüz kısa darbelerin zamanlamasını bozmadan besleme akımı ne kadar düşürülebilir?'],
 ['A frequency sweep characterises the filter, but pulse timing also depends on noise and signal amplitude.','Frekans taraması süzgeç yanıtını gösterir. Darbe zamanlamasının farklı gürültü ve genlik düzeylerinde ayrıca incelenmesi gerekir.'],
 ['Simulate a front end with synthetic pulses of known timing. Sweep bias and input noise, then compare peak-time error and power consumption.','Ön uç devresini zamanlaması bilinen yapay darbelerle benzetin. Kutuplama akımını ve giriş gürültüsünü değiştirerek tepe zamanı hatası ile güç tüketimini karşılaştırın.'],
 ['A power range for a specified timing accuracy, with uncertainty bounds.','Belirli bir zamanlama doğruluğu için belirsizlik sınırlarıyla birlikte güç aralığı.']],
 ['hasarikarci','genetic',
 ['Multi-objective optimisation of analog circuits','Çok amaçlı analog devre eniyilemesi'],
 ['Can one search recover distinct low-noise and low-power designs at the required gain?','Tek bir aramada gerekli kazancı sağlayan farklı düşük gürültülü ve düşük güçlü tasarımlar bulunabilir mi?'],
 ['Combining objectives into one score hides how much extra current a small noise reduction costs.','Tek bir başarı puanı, gürültüdeki küçük bir azalmanın ne kadar ek akım gerektirdiğini göstermeyebilir.'],
 ['Compare a species-based genetic search with a Pareto-based search using equal numbers of circuit simulations. Repeat across process corners and random seeds.','Türlere ayırmaya dayalı genetik aramayı, eşit sayıda devre benzetimiyle Pareto tabanlı aramayla karşılaştırın. Farklı üretim koşulları ve başlangıç değerleri için deneyleri tekrarlayın.'],
 ['A reproducible set of gain-constrained designs showing the noise–current trade-off.','Kazanç koşulunu sağlayan ve gürültü ile akım arasındaki ödünleşimi gösteren tekrarlanabilir bir tasarım kümesi.']],
 ['nbesli','solar',
 ['Photovoltaic defect classification across manufacturers','Fotovoltaik hücre kusurlarının farklı üreticiler arasında sınıflandırılması'],
 ['Does a classifier recognise the same defect on cells from a manufacturer absent from training?','Sınıflandırıcı, eğitimde yer almayan bir üreticinin hücrelerinde aynı kusuru tanıyabilir mi?'],
 ['Electroluminescence images can encode both manufacturing patterns and defects. Random image splits may conflate the two.','Elektrolüminesans görüntülerinde hem üreticiye özgü desenler hem de kusurlar görülebilir. Görüntüleri rastgele ayırmak bu iki etkiyi karıştırabilir.'],
 ['Hold out one manufacturer at a time and keep every module in one split. Compare macro F1 scores and per-class errors with and without intensity normalisation.','Her turda bir üreticiyi test için ayırın. Aynı modülün görüntülerini tek kümede tutun. Parlaklık normalleştirmesinin makro F1 puanına ve sınıf başına hata oranına etkisini ölçün.'],
 ['A cross-manufacturer evaluation protocol and a list of defects most sensitive to distribution shifts.','Üreticiler arası bir sınama protokolü ve veri dağılımındaki değişime en duyarlı kusurların listesi.']],
 ['ekremaltinozen','resonator',
 ['Multi-parameter inversion in microwave sensors','Mikrodalga sensörlerinde çok parametreli ters çözüm'],
 ['Can a resonator distinguish a change in curvature from a change in sample permittivity?','Rezonatör, eğrilikteki değişimi numunenin elektriksel geçirgenliğindeki değişimden ayırt edebilir mi?'],
 ['Both bending and dielectric loading can shift the resonance. Frequency alone may give the same reading for different pairs of parameters.','Bükülme ve dielektrik yükleme rezonansı kaydırabilir. Farklı parametre çiftleri aynı rezonans frekansını verebilir.'],
 ['Vary curvature and permittivity independently. Examine the singular values of the sensitivity matrix for frequency, phase and linewidth. Test the inverse estimates on separate samples.','Eğriliği ve elektriksel geçirgenliği bağımsız değiştirin. Frekans, faz ve rezonans genişliği için duyarlılık matrisinin tekil değerlerini inceleyin. Ters çözümü ayrı numunelerle sınayın.'],
 ['A set of observables and operating ranges in which both parameters can be estimated reliably.','İki parametrenin güvenilir biçimde kestirilebildiği gözlenebilirler ve çalışma aralıkları.']],
 ['mhsuzer','soil',
 ['Energy-autonomous wireless sensing networks','Enerji bağımsız kablosuz algılama ağları'],
 ['How should battery-free nodes schedule transmissions through a long night?','Pilsiz düğümler uzun bir gece boyunca verileri hangi aralıklarla iletmeli?'],
 ['A single node’s dark-discharge curve does not predict data freshness when several nodes share a channel.','Tek düğümün karanlıktaki deşarj eğrisi, ortak kanaldaki çok sayıda düğümün verilerinin ne kadar güncel kalacağını göstermiyor.'],
 ['Replay identical light profiles on multiple nodes. Compare fixed intervals with voltage-aware scheduling using packet losses, stored energy and age of the latest reading.','Aynı aydınlanma koşullarını birden çok düğümde tekrarlayın. Sabit aralıklı iletim ile gerilime göre zamanlamayı paket kaybı, depolanan enerji ve son ölçümün yaşı açısından karşılaştırın.'],
 ['A transmission policy with measurable limits on both data age and energy use.','Veri yaşını ve enerji tüketimini ölçülebilir sınırlar içinde tutmayı amaçlayan bir iletim kuralı.']],
 ['ruknettin','pv-thesis',
 ['Adaptive power tracking under partial shading','Kısmi gölgelenmede uyarlamalı güç takibi'],
 ['When should a photovoltaic tracker repeat a full search as a shadow moves?','Gölge hareket ederken fotovoltaik güç izleyicisi tam taramayı ne zaman yinelemeli?'],
 ['A fresh scan can find a higher peak but temporarily reduces the energy delivered to the load. Its value depends on shadow speed.','Yeni bir tarama daha yüksek bir güç tepesi bulabilir. Tarama sırasında yüke aktarılan enerji azalabildiğinden taramanın yararı gölgenin hızına bağlıdır.'],
 ['Compare periodic and change-triggered scans under identical simulated shading sequences. Measure net energy, tracking delay and unnecessary scans against an ideal reference.','Aynı gölgelenme dizilerini benzetimde kullanarak dönemsel taramayı değişimle tetiklenen taramayla karşılaştırın. İdeal izlemeye göre net enerjiyi, izleme gecikmesini ve gereksiz tarama sayısını ölçün.'],
 ['A testable rescan threshold that accounts for the energy lost during the search.','Arama sırasındaki enerji kaybını hesaba katan, sınanabilir bir yeniden tarama eşiği.']]
];
const methodTypes={numeric:['Numerical / simulation','Sayısal / benzetim'],field:['Experimental / field','Deneysel / saha'],data:['Data / image analysis','Veri / görüntü analizi'],review:['Review','Derleme']};
const methodIndex=Object.fromEntries(Object.entries({
 numeric:'khn vlf cheby graphene mos2 biomedical resonator multi vlf-thesis inverters universal flexible audio shelving geometry elin-thesis ccii genetic pv-thesis',
 field:'soil nitrogen',data:'drawings solar pvgan busbar forest',review:'sinh'
}).flatMap(([key,ids])=>ids.split(' ').map(id=>[id,key])));
const methodBadge=p=>`<span class="methodBadge ${methodIndex[p.id]||''}">${t(...(methodTypes[methodIndex[p.id]]||['Under review','İnceleniyor']))}</span>`;
const publishedVisuals={soil:'sensor',biomedical:'cmos',resonator:'bending',vlf:'vlf'};
function memberInitials(m){
 const letters=bareName(m).trim().split(/\s+/).map(n=>n[0]).join('');
 return `<div aria-hidden="true" class="initials monogram">${esc(letters)}</div>`
}
// Populate only from dated supervisor confirmations with a public record, term and expiry.
const admissions=[];
function intake(m,level=''){
 if(m.phdSupervisors)return '';
 const live=admissions.filter(a=>a.supervisor===m.id&&['msc','phd'].includes(a.level)&&(!level||a.level===level)&&a.term&&a.approved&&a.approved<=today()&&today()<=a.until&&/^https:\/\//.test(a.source));
 return `<div class="admission"><strong>${t('Student intake','Öğrenci kabulü')}</strong> · ${live.length?live.map(a=>outlet(a.source,esc(a.term)+' · '+(a.level==='phd'?t('PhD','Doktora'):t('MSc','Yüksek lisans'))+' · '+t(...a.status))).join(' · '):t('No current admission information has been published','Güncel kabul bilgisi yayımlanmadı')}</div>`
}
function questionCard(row,expanded=false){
 const [id,ref,name,ask,gap,method,goal]=row,m=member(id),p=study(ref);
 return `<article class="qCard">
 <div class="qWho">${memberInitials(m)}<div>${personLink(m,display(m))}${m.phdSupervisors?`<small>
${t('PhD student · Joint supervisors','Doktora öğrencisi · Ortak danışmanlar')}<br>${lineUp(m.phdSupervisors)}</small>`:''}</div></div>
 <h3>${t(...name)}</h3><p>${t(...ask)}</p>
 <details${expanded?' open':''}><summary>${t('Research gap, approach and contribution','Araştırma boşluğu, yöntem ve katkı')}</summary>
 <dl>${[[['Research gap','Araştırma boşluğu'],gap],[['Proposed method','Önerilen yöntem'],method],[['Expected contribution','Beklenen bilimsel katkı'],goal]].map(([label,text])=>`<dt>${t(...label)}</dt><dd>${t(...text)}</dd>`).join('')}</dl></details>
 <div class="qRef"><small>${p.degree?t('Basis · MSc thesis','Dayanak · Yüksek lisans tezi'):t('Basis · Article','Dayanak · Makale')} · ${p.date.slice(0,4)}</small>
 ${outlet(url(p),esc(p.title))}</div>
 <div class="tools">${page==='questions'&&part===id?listLink({member:id},t('Related publications','İlgili yayınlar')):nav('questions/'+id,t('Problem details','Problemin ayrıntıları')+ico('arrow',16),'textlink')}${nav('apply/joint?question='+id,t('Propose a study','Çalışma öner'),'textlink')}</div>
 </article>`
}
function questionPage(){
 const item=researchQuestions.find(([id])=>id===part);
 return `<div class="wrap inner">${intro(t('Each question builds on a published article or thesis. These are suggestions for future work. Supervision and funding require separate confirmation.','Her soru bir makaleden veya tezden yola çıkıyor. Bunlar gelecekteki çalışmalar için önerilerdir. Danışmanlık ve destek için ayrıca onay gerekir.'))}
 <div class="tools">${item?browse('questions',t('All eight questions','Sekiz problemi göster')):''}${topicLinks(['expertise','ideas','students'])}</div>
 <div class="qGrid${item?' singleQ':''}">${item?questionCard(item,true):researchQuestions.map(row=>questionCard(row)).join('')}</div></div>`
}
function expertisePage(){
 const names=[['Analog','Analog'],['Fractional order','Kesir mertebesi'],['RF / microwave','RF / mikrodalga'],['Smart farming','Akıllı tarım'],['Power','Güç'],['Signal / image','İşaret / görüntü']];
 const rows=people.map(m=>[m,fields.map(f=>papers.filter(p=>p.members.includes(m.id)&&p.topics.includes(f.id)).length)]);
 return `<div class="wrap inner">${intro(t('Select a number to see the articles and theses behind it. A work can appear in several columns. A dash means this catalogue has no matching record.','Bir sayı seçerek ilgili makaleleri ve tezleri açın. Bir çalışma birden fazla sütunda yer alabilir. Çizgi, katalogda eşleşen kayıt bulunmadığını gösterir.'))}
 <div class="tools">${topicLinks(['questions','finder','members'])}</div>
 <table class="evidence"><caption>${t('Selected works by researcher and subject','Araştırmacı ve alana göre seçili çalışmalar')}</caption>
 <thead><tr><th scope="col">${t('Researcher','Araştırmacı')}</th>${fields.map((f,i)=>`<th scope="col">${researchLink(f,t(...names[i]),'')}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(([m,count])=>`<tr><th scope="row">${personLink(m,bareName(m))}${nav('questions/'+m.id,t('Open problem','Açık problem'),'rowQ')}</th>${count.map((n,i)=>`<td data-label="${t(...names[i])}">${n?listLink({area:fields[i].id,member:m.id},`<span class="forAT">${esc(bareName(m))} · ${t(...fields[i].name)} · </span>${n}`,'cellCount'):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p>${t('Each cell counts authorship, including the student author of a thesis. Supervising a thesis alone does not add an authorship credit.','Her hücre yazarlık kayıtlarını sayar. Tezlerde öğrencinin yazarlığı dikkate alınır. Yalnızca danışmanlık yapan kişi yazar olarak sayılmaz.')}</p></div>`
}
const collaborationOptions=[
 ['ic',['Integrated circuit fabrication and characterisation','Tümleşik devre üretimi ve karakterizasyonu'],
 ['Analog filter designs, corner simulations and a measurement plan.','Analog süzgeç tasarımı, farklı üretim koşullarında benzetim ve ölçüm planı.'],
 ['A fabrication partner with process design kits, wafer probing and low-noise test experience.','Üretim sürecine özgü tasarım kiti, yonga üzerinde probla ölçüm ve düşük gürültülü test deneyimi.'],'bio'],
 ['rf',['Microwave and antenna measurements','Mikrodalga ve anten ölçümleri'],
 ['Resonator models and an uncertainty analysis for material sensing.','Malzeme algılama için rezonatör modelleri ve belirsizlik çözümlemesi.'],
 ['Calibrated reference samples and independent antenna pattern or scattering measurements.','Kalibre edilmiş referans numuneler ve bağımsız anten örüntüsü veya saçılma ölçümleri.'],'readout'],
 ['process',['Semiconductor process technology','Yarı iletken üretim teknolojileri'],
 ['Device sensitivity studies and circuits for evaluating process variation.','Üretim değişkenliğini incelemek için eleman duyarlılığı çözümlemesi ve test devresi tasarımı.'],
 ['Thin-film processing, lithography and test structures with documented process parameters.','İnce film üretimi, litografi ve süreç parametreleri belgelenmiş test yapıları.'],'optimisation'],
 ['doctoral',['Joint doctoral research','Ortak doktora çalışmaları'],
 ['A research question, a proposed validation method and a plan for progress reviews.','Araştırma sorusu, doğrulama yöntemi önerisi ve gelişim değerlendirme planı.'],
 ['A complementary supervisor, access to independent data and approval from the graduate schools.','Alanı tamamlayan bir danışman, bağımsız veriye erişim ve enstitülerin onayı.'],'solar'],
 ['grants',['Joint TÜBİTAK and EU proposals','Ortak TÜBİTAK ve Avrupa Birliği proje önerileri'],
 ['A technical work package, pilot design and measurable indicators for sensing or electronics.','Algılama veya elektronik alanında teknik iş paketi, ön deney tasarımı ve ölçülebilir başarı ölçütleri.'],
 ['A coordinator or application partner with a relevant call and a field validation plan.','Uygun bir çağrı belirlemiş, sahada doğrulama planı olan yürütücü veya uygulama ortağı.'],'soil'],
 ['exchange',['Researcher and student exchanges','Araştırmacı ve öğrenci değişimi'],
 ['A proposed seminar, short project and comparison of methods.','Seminer, kısa süreli proje ve yöntem karşılaştırması önerisi.'],
 ['A host contact, mobility arrangements and a complementary laboratory or dataset.','Ev sahibi kurumda bir irtibat kişisi, hareketlilik planı ve çalışmayı tamamlayan altyapı veya veri kümesi.'],'resonance']
];
function collabOpportunities(){
 return `<section class="opportunities">${subhead(t('We are looking for collaborators','İş birliği fırsatları'),'network')}
 <p>${t('Choose a subject to discuss a first study. The contributions below are proposals and require agreement by the partners.','Bir ön çalışma için konu seçin. Aşağıdaki katkılar öneri niteliğindedir. Çalışma kapsamı ortakların onayıyla belirlenir.')}</p>
 <div class="qGrid">${collaborationOptions.map(([key,name,offer,need,project])=>`<article class="qCard"><h3>${t(...name)}</h3>
 <dl><dt>${t('What the group can contribute','Grubun sunabileceği katkı')}</dt><dd>${t(...offer)}</dd><dt>${t('Expertise and resources sought','Aranan uzmanlık ve olanaklar')}</dt><dd>${t(...need)}</dd></dl>
 <div class="tools">${browse('apply/joint?opportunity='+key,t('Prepare a proposal','Öneri hazırla'))}${browse('ideas/'+project,t('Example project','Örnek proje'))}</div></article>`).join('')}</div>
 <div class="tools">${topicLinks(['visits','expertise','questions','ideas'])}</div></section>`
}
function visitingPage(){
 const formats=[
 [['Research seminar','Araştırma semineri'],['Send a title, a short abstract and proposed dates. Identify a method or open question for the discussion.','Başlık, kısa özet ve uygun tarihleri iletin. Tartışmak istediğiniz yöntemi veya açık problemi belirtin.']],
 [['Short research visit','Kısa araştırma ziyareti'],['Choose a host and a joint experiment. List the necessary equipment, sample access and the test result you would compare.','Bir ev sahibi ve ortak deney belirleyin. Gerekli donanımı, numunelere erişim koşullarını ve karşılaştırılacak ölçüm sonucunu yazın.']],
 [['Research exchange','Araştırma değişimi'],['Propose milestones, complementary responsibilities and a shared output such as a protocol or dataset.','Takvimi, tarafların görevlerini ve ölçüm protokolü ya da veri kümesi gibi ortak çıktıları önerin.']]];
 return `<div class="wrap inner">${intro(t('Plan a visit with a prospective host. Confirm dates, access and funding with both institutions before booking travel. A request carries no guarantee of acceptance or financial support.','Olası ev sahibiyle ziyaretinizi planlayın. Seyahat öncesinde tarihleri, erişim koşullarını ve bütçeyi her iki kurumla doğrulayın. Ziyaret talebi kabul veya maddi destek garantisi vermez.'))}
 <div class="tools">${topicLinks(['expertise','questions','ideas'])}</div>
 <div class="qGrid three">${formats.map(([name,description],i)=>`<article class="qCard"><h3>${t(...name)}</h3><p>${t(...description)}</p>
 ${browse('apply/visit?format='+i,t('Draft a visit request','Ziyaret talebi hazırla'))}</article>`).join('')}</div>
 ${subhead(t('Before the visit','Ziyaret öncesi'),'calendar')}
 <ol class="howTo"><li>${t('Select a researcher and send a short plan with your role, dates and funding route.','Bir araştırmacı seçin. Görevinizi, tarihleri ve bütçe kaynağını içeren kısa bir plan paylaşın.')}</li>
 <li>${t('Agree on laboratory access, data permissions, safety requirements and the proposed output.','Laboratuvar erişimini, veri kullanım izinlerini, güvenlik koşullarını ve beklenen çıktıyı birlikte belirleyin.')}</li>
 <li>${t('Ask the host and your institution for written confirmation. Plan a closing presentation and agree how results can be shared.','Ev sahibinden ve kurumunuzdan yazılı teyit alın. Sonuçların nasıl paylaşılacağını belirleyip bir kapanış sunumu planlayın.')}</li></ol>
 ${subhead(t('Funding and mobility information','Destek ve hareketlilik bilgileri'))}
 <div class="tools">${supportRoutes.filter(r=>r[0]==='visit').map(r=>outlet(r[4],t(...r[2]))).join('')}${topicLinks(['funding','national','world'])}</div></div>`
}
const auditLink='https://github.com/harranemlab/harranemlab.github.io/actions/workflows/microelectronics-audit.yml';
const lastValidation='2026-12-27';
const reportYears=['2026'];
function annualArchive(){
 return `<div class="wrap inner">${intro(t('The archive lists annual reports issued for the group’s selected research catalogue. Earlier publications are available separately by year.','Arşiv, grubun seçili çalışmalarını içeren yıllık raporları listeler. Önceki yılların yayınlarını yıl seçerek ayrıca inceleyebilirsiniz.'))}
 ${reportYears.map(y=>`<section class="panel"><div class="kicker">${t('Through 26 December 2026','26 Aralık 2026 itibarıyla')}</div>
 <h2>${y} · ${t('Scientific activity report','Bilimsel faaliyet raporu')}</h2>
 <p>${t('This report covers six selected articles, their subjects and the group members who contributed.','Rapor, seçili altı makaleyi, araştırma konularını ve katkıda bulunan grup üyelerini kapsıyor.')}</p><div class="tools">
 ${browse('report',t('View report','Raporu incele'))}${['tr','en'].map(l=>downloadLink('files/Research-'+y+'-'+l+'.pdf',l==='tr'?'Türkçe · PDF':'English · PDF')).join('')}</div></section>`).join('')}
 ${subhead(t('Browse records by year','Yıllara göre yayınlar'),'book')}
 <div class="interestList">${Array.from(new Set(papers.map(p=>p.date.slice(0,4)))).sort().reverse().map(year=>listLink({year},year+' · '+papers.filter(p=>p.date.startsWith(year)).length,'choice')).join('')}</div>
 ${subhead(t('Catalogue and automated checks','Katalog ve otomatik denetim'))}
 <p>${t('The site checks internal links, DOI metadata and external addresses on GitHub. Requests blocked by a host are listed for manual review. The footer date refers to the last technical review of the page.','GitHub üzerinde site içi bağlantılar, DOI künyeleri ve dış adresler denetlenir. Erişimi engellenen adresler ayrıca incelenir. Sayfa altındaki tarih son teknik doğrulamayı gösterir.')}</p>
 <div class="tools">${topicLinks(['data','updates'])}${outlet(auditLink,t('Check history','Denetim geçmişi'))}</div></div>`
}
const datasetEntries=[
 ['discharge',['Dark discharge · Eight points from Figure 5','Karanlıkta deşarj · Şekil 5’ten sekiz nokta'],
 ['The journal lists CC BY 4.0 from 2025. No separate licence has been confirmed for these transcribed 2023 data. Check with the rights holder before reuse.','Dergi 2025 tarihli CC BY 4.0 lisansı belirtiyor. 2023 tarihli şekilden aktarılan değerler için ayrıca lisans doğrulanmadı. Yeniden kullanım koşullarını hak sahibiyle görüşün.']],
 ['national',['Co-authorship in Türkiye','Türkiye’de ortak yazarlık'],['Affiliations and publication details from the sources linked in each row. No separate dataset licence has been issued by the group.','Kurum ve yayın bilgileri her satırdaki kaynaktan derlendi. Grup bu veri kümesi için ayrıca lisans yayımlamadı.']],
 ['catalogue',['Selected articles and theses','Seçili makale ve tezler'],['Bibliographic records with DOI or thesis links. Refer to each original source for reuse terms. No separate licence is specified.','DOI veya tez bağlantısı içeren bibliyografik kayıtlar. Kullanım koşulları için özgün kaynaklara bakın. Ayrı lisans belirtilmedi.']]
];
function rightsPanel(){
 return `<section>${subhead(t('Dataset versions and licences','Veri sürümleri ve lisanslar'),'book')}
 <div class="qGrid three">${datasetEntries.map(([file,title,terms])=>`<article class="qCard"><div class="kicker">v1.0.0 · 26.12.2026</div><h3>${t(...title)}</h3><p>${t(...terms)}</p>${downloadLink('data/'+file+'.csv',file+'.csv')}</article>`).join('')}</div>
 <div class="tools">${downloadLink('data/manifest.json',t('Version and source metadata','Sürüm ve kaynak bilgileri')+' · JSON')}${downloadLink('data/catalogue.bib','BibTeX')}${downloadLink('data/catalogue.ris','RIS / EndNote')}</div></section>`
}
function realFigures(){
 const labels={sensor:['Solar-powered soil sensor','Güneş enerjili toprak nem sensörü'],cmos:['Biomedical filter circuit','Biyomedikal süzgeç devresi'],bending:['Bending a resonator','Rezonatörün bükülmesi']};
 return `<section class="qGrid three">${Object.entries(labels).map(([id,label])=>{const p=study(figures[id][0]);return `<article class="qCard articlePic">${figure(id)}${methodBadge(p)}<h3>${outlet(url(p),t(...label))}</h3></article>`}).join('')}</section>`
}
function quickNavigation(){
 return `<div class="pocket" role="navigation" aria-label="${t('Quick links','Hızlı erişim')}">${[
 ['home','chip','Home','Ana sayfa'],['find','search','Search','Ara'],['members','users','People','Ekip'],['publications','book','Papers','Yayınlar'],['students','cap','Students','Öğrenci']
 ].map(([key,icon,en,tr])=>nav(key,ico(icon)+t(en,tr),'',page===key)).join('')}</div>`
}
function verificationStamp(){
 return `<div class="wrap qStamp"><span>${t('Last technical check','Son teknik doğrulama')} · <time datetime="${lastValidation}">${t('27 December 2026','27 Aralık 2026')}</time></span>${nav('archive')}${outlet(auditLink,t('Link checks','Bağlantı denetimi'))}</div>`+quickNavigation()
}

// Each theme is a suggestion for connecting existing records, not a new research unit.
const themes=[
 ['ic','chip',['Analog and Mixed-Signal IC Design','Analog ve Karma İşaretli Tümleşik Devre Tasarımı'],
 ['kircay','fadilesen','fzadalar','hasarikarci'],['biomedical','cheby','genetic'],
 ['How much tuning range can a filter retain under a fixed power budget?','Sabit güç bütçesinde bir süzgecin ayar aralığı ne kadar genişletilebilir?'],
 ['Compare bias and topology choices with the same signal, load and component tolerances.','Aynı işaret, yük ve bileşen toleranslarında farklı kutuplamaları ve devre yapılarını karşılaştırın.'],'optimisation'],
 ['em','wave',['Intelligent Electromagnetic Sensing','Akıllı Elektromanyetik Algılama'],
 ['ekremaltinozen','nbesli','hasarikarci'],['resonator','solar','genetic'],
 ['Can a model separate bending from changes in the material under test?','Bir model, bükülmeyi numunenin malzeme özelliklerindeki değişimden ayırt edebilir mi?'],
 ['Combine electromagnetic models and parameter estimation. Test on a new sample batch and report uncertainty.','Elektromanyetik modelleri parametre kestirimiyle birleştirin. Yeni bir numune grubunda sınayıp belirsizliği raporlayın.'],'readout'],
 ['bio','wave',['Biomedical Electronics','Biyomedikal Elektronik'],
 ['fzadalar','kircay','fadilesen'],['biomedical','sinh','vlf'],
 ['Which circuit preserves pulse timing when interference changes?','Girişim değiştiğinde hangi devre darbe zamanlamasını korur?'],
 ['Compare front ends using synthetic pulses of known timing. Measure peak shift and power together.','Ön uçları zamanlaması bilinen yapay darbelerle karşılaştırın. Tepe kaymasını ve güç tüketimini birlikte ölçün.'],'bio'],
 ['agri','leaf',['Smart Agriculture and IoT','Akıllı Tarım ve Nesnelerin İnterneti'],
 ['mhsuzer','ekremaltinozen','nbesli'],['soil','nitrogen','resonator'],
 ['How can a field node deliver useful data after a night with little stored energy?','Depolanan enerji azaldığında tarla düğümü gece boyunca nasıl güncel veri iletebilir?'],
 ['Study sensor calibration, discharge and sampling rate together. Compare missing readings and transmission delays.','Sensör kalibrasyonunu, deşarjı ve örnekleme hızını birlikte değerlendirin. Eksik ölçümleri ve iletim gecikmesini karşılaştırın.'],'soil'],
 ['energy','bolt',['Renewable Energy and Power Electronics','Yenilenebilir Enerji ve Güç Elektroniği'],
 ['kircay','nbesli','ruknettin'],['inverters','busbar','pv-thesis'],
 ['Can module condition inform the timing of a power scan?','Modülün durumu güç taramasının zamanlamasında kullanılabilir mi?'],
 ['Compare tracking strategies under the same shading sequences and account for energy spent on each scan.','Aynı gölgelenme dizilerinde izleme yöntemlerini karşılaştırın. Her taramanın enerji maliyetini hesaba katın.'],'solar'],
 ['computing','grid',['Computational Intelligence for Electronics','Elektronikte Hesaplamalı Zekâ'],
 ['hasarikarci','nbesli','ekremaltinozen'],['genetic','pvgan','geometry'],
 ['Will an optimised design perform as expected on unseen samples?','Eniyilenen tasarım, daha önce görülmemiş örneklerde beklenen başarımı sağlar mı?'],
 ['Hold back entire design families for validation. Compare modelling error with the number of simulations required.','Doğrulama için bazı tasarım ailelerini tümüyle ayırın. Modelleme hatasını gereken benzetim sayısıyla birlikte değerlendirin.'],'resonance']
];
const focusNotes={
 kircay:[['inverters','biomedical','khn'],['Circuit topology, bias control and power conversion','Devre topolojisi, kutuplama denetimi ve güç dönüşümü'],['Circuit simulation and power-flow analysis','Devre benzetimi ve güç akışı çözümlemesi']],
 fadilesen:[['vlf','cheby','multi'],['Fractional-order and low-frequency filters','Kesir mertebeli ve alçak frekanslı süzgeçler'],['Frequency response, circuit synthesis and tolerance analysis','Frekans yanıtı, devre sentezi ve tolerans çözümlemesi']],
 fzadalar:[['biomedical','sinh','elin-thesis'],['Low-power biomedical circuits','Düşük güçlü biyomedikal devreler'],['Current-mode processing, square-root-domain filters and CMOS simulation','Akım modunda işaret işleme, karekök ortamı süzgeçleri ve CMOS benzetimi']],
 hasarikarci:[['genetic','cheby','audio'],['Optimisation of analog circuits','Analog devrelerin eniyilenmesi'],['Genetic search and frequency-domain analysis','Genetik arama ve frekans alanında çözümleme']],
 nbesli:[['solar','pvgan','busbar'],['Photovoltaic cell inspection','Fotovoltaik hücre kusurlarının belirlenmesi'],['Electroluminescence imaging, segmentation and classification','Elektrolüminesans görüntüleme, bölütleme ve sınıflandırma']],
 ekremaltinozen:[['resonator','flexible','geometry'],['Microwave sensors and flexible antennas','Mikrodalga sensörleri ve esnek antenler'],['Computational electromagnetics, geometry transformation and inverse modelling','Hesaplamalı elektromanyetik, geometrik dönüşüm ve ters modelleme']],
 mhsuzer:[['soil','nitrogen','resonator'],['Energy-autonomous field sensors','Enerji bağımsız tarla sensörleri'],['Embedded measurement, wireless telemetry and field observation','Gömülü ölçüm, kablosuz veri iletimi ve saha gözlemi']],
 ruknettin:[['pv-thesis','inverters','solar'],['Power tracking under partial shading','Kısmi gölgelenmede güç takibi'],['Photovoltaic array modelling and algorithm comparison','Fotovoltaik dizi modelleme ve algoritma karşılaştırması']]
};
const recordPath=(p,l=lang)=>l+'/publications/'+p.id+'/';
const recordLink=(p,label=esc(p.title),cl='study')=>`<a class="${cl}" href="${base+recordPath(p)}">${label}</a>`;
const themeLink=(row,label=t(...row[2]))=>`<a class="textlink" href="${base+lang}/clusters/${row[0]}/">${label}${ico('arrow',16)}</a>`;
const fixedPage=(k,label=titleFor(k),cl='textlink')=>`<a class="${cl}" href="${base+lang}/${k}/">${label}</a>`;
const profileTitle=m=>t(...focusNotes[m.id][1]);
function compactWork(p){
 return `<li><span>${p.date.slice(0,4)}</span><div>${recordLink(p)}<small>${esc(p.journal)}${p.degree?' · '+degreeLabel(p.degree):''}</small></div></li>`
}
function themeCard(row,full){
 const [id,icon,name,team,refs,ask,approach,pilot]=row;
 return `<article class="themeCard"><div class="themeMark">${ico(icon,25)}<span>${t('Proposed research theme','Önerilen araştırma teması')}</span></div>
 <h2>${full?t(...name):themeLink(row)}</h2><p>${t(...ask)}</p>
 <div class="themeNames">${lineUp(team)}</div>
 ${full?`<h3>${t('One way to start','İlk çalışma önerisi')}</h3><p>${t(...approach)}</p>
 <h3>${t('Reading across fields','Farklı alanlardan çalışmalar')}</h3><ul class="workLines">${refs.map(r=>compactWork(study(r))).join('')}</ul>
 <div class="tools">${browse('ideas/'+pilot,t('Related project proposal','İlgili proje önerisi'))}${browse('apply/joint?theme='+id,t('Discuss this topic','Konuyu görüş'))}${fixedPage('briefs')}</div>`:themeLink(row,t('See methods and publications','Yöntem ve yayınları incele'))}</article>`
}
function clustersPage(){
 const selected=themes.find(r=>r[0]===part);
 return `<div class="wrap inner">${intro(t('These six themes connect researchers with complementary expertise. The names suggest possible teams. Each publication lists its actual authors.','Altı tema, uzmanlıkları birbirini tamamlayan araştırmacıları buluşturuyor. Ekipler öneri niteliğindedir. Her yayının yazarları kendi kaydında belirtilmiştir.'))}
 <div class="tools">${selected?fixedPage('clusters'):''}${topicLinks(['expertise','questions','ideas'])}</div>
 <div class="themeGrid${selected?' oneTheme':''}">${(selected?[selected]:themes).map(r=>themeCard(r,!!selected)).join('')}</div></div>`
}
function memberHighlights(m){
 const [refs,,tech]=focusNotes[m.id],list=refs.map(study),mine=list.filter(p=>p.members.includes(m.id)),other=list.filter(p=>!mine.includes(p));
 const topic=researchQuestions.find(q=>q[0]===m.id),related=themes.filter(a=>a[3].includes(m.id));
 const e=examples[m.id],ref=study(e.paper);
 return `<section class="personalHighlights"><div class="featureText"><div class="kicker">${t('Research focus','Araştırma odağı')}</div>
 <h2>${profileTitle(m)}</h2><h3>${t('Contribution of the selected work','Seçili çalışmanın bilimsel katkısı')}</h3>
 <p>${t(...e.result)}</p>${recordLink(ref,t('View the source record','Dayanak kaydı incele')+ico('arrow',16),'textlink')}
 <h3>${t('Methods','Yöntemler')}</h3><p>${t(...tech)}</p>
 <h3>${t('Future direction · proposal','Gelecek araştırma yönü · öneri')}</h3><p>${t(...topic[3])}</p></div>
 <div class="profileReading"><h2>${t('Selected work','Öne çıkan çalışmalar')}</h2>
 <ul class="workLines">${mine.map(compactWork).join('')}</ul>${other.length?`<h3>${t('Related reading by other authors','Diğer yazarlardan ilgili okumalar')}</h3><ul class="workLines">${other.map(compactWork).join('')}</ul>`:''}
 <h3>${t('Related research themes','İlgili araştırma kümeleri')}</h3><div class="themeTags">${related.map(a=>themeLink(a)).join('')}</div></div></section>
 ${activityChart(m)}`
}
function activityChart(m){
 const authored=papers.filter(p=>p.members.includes(m.id));
 const years=Array.from(new Set(authored.map(p=>p.date.slice(0,4)))).sort().reverse();
 const rows=years.map(year=>[year,...['articles','theses'].map(kind=>authored.filter(p=>p.date.startsWith(year)&&(kind==='articles'?p.doi:p.degree)).length)]);
 const max=Math.max(...rows.map(([y,a,b])=>a+b));
 const own=projects.filter(p=>p.members.includes(m.id));
 return `<section class="activityPanel"><h2>${t('Research activity by year','Yıllara göre bilimsel faaliyet')}</h2><p class="fine">${t('Years with a selected publication or thesis by this author. Select a bar to see the records.','Araştırmacının katalogda yazarı olduğu makale ve tezlerin yıllara göre dağılımı. Kayıtları görmek için bir çubuk seçin.')}</p>
 <div class="activityRows">${rows.map(([year,a,b])=>listLink({member:m.id,year},`<strong>${year}</strong><span class="bars" aria-hidden="true"><i style="width:${100*a/max}%"></i><i style="width:${100*b/max}%"></i></span><span>${a?t(a+(a===1?' article':' articles'),a+' makale'):''}${a&&b?' · ':''}${b?t(b+(b===1?' thesis':' theses'),b+' tez'):''}</span>`,'activityLink')).join('')}</div>
 ${own.length?`<div class="tools">${t('Project records','Proje kayıtları')}  ${own.map(p=>browse('projects/'+p.id,t(...p.title))).join('')}</div>`:''}</section>`
}
function publicationRecord(p){
 const detail=p.degree?degreeLabel(p.degree):t('Journal article','Dergi makalesi');
 const imageID=publishedVisuals[p.id];
 const facts=[
 [['Authors','Yazarlar'],authorLine(p)],
 [p.degree?['University','Üniversite']:['Journal','Dergi'],esc(p.journal)],
 [p.degree?['Thesis number','Tez numarası']:['Volume, issue or article number','Cilt, sayı veya makale numarası'],esc(p.issue)],
 [p.degree?['Thesis record','Tez kaydı']:['DOI','DOI'],outlet(url(p),esc(p.doi||p.issue))]];
 if(p.supervisor)facts.push([['Supervisor','Danışman'],personLink(member(p.supervisor))]);
 const proj=projects.filter(a=>a.paper===p.id),related=themes.filter(r=>r[4].includes(p.id));
 return `<div class="wrap inner"><article class="recordLayout${imageID?' imageRecord':''}"><div><div class="recordType">${detail} · ${esc(p.date)} ${methodBadge(p)}</div>
 <h2 lang="${p.degree||p.id==='soil'||p.language==='tr'?'tr':'en'}">${esc(p.title)}</h2>
 <dl class="citationData">${facts.map(([k,v])=>`<dt>${t(...k)}</dt><dd>${v}</dd>`).join('')}</dl>
 ${tags(p.topics)}<div class="tools"><button data-record="${p.id}">${ico('link',16)}${t('Copy page link','Sayfa bağlantısını kopyala')}</button><button data-cite="${p.id}">${ico('copy',16)}${t('Copy citation','Künyeyi kopyala')}</button><button data-bib="${p.id}">${ico('export',15)}BibTeX</button><button data-ris="${p.id}">${ico('export',15)}RIS / EndNote</button></div>
 <p class="fine">${esc(citation(p))}</p></div>${imageID?figure(imageID):''}</article>
 <div class="tools">${fixedPage('publications',t('All records','Tüm yayınlar'))}${p.members.map(id=>personLink(member(id),display(member(id)),'textlink')).join('')}${proj.map(a=>browse('projects/'+a.id,t(...a.title))).join('')}${related.map(r=>themeLink(r)).join('')}</div></div>`
}
function publicationView(){
 const entry=study(part);
 return entry?publicationRecord(entry):publications()
}
const engineeringInputs={
 soil:[['Solar exposure and a sampling schedule','Güneşlenme bilgisi ve ölçüm takvimi'],['Transmission schedule and power budget','İletim takvimi ve güç bütçesi']],
 solar:[['Labelled images and module identifiers','Etiketli görüntüler ve modül kimlikleri'],['Independent test report by module','Modül bazında bağımsız test raporu']],
 biomedical:[['Synthetic signal and interference profile','Yapay işaret ve girişim özellikleri'],['Noise and pulse-timing error curves','Gürültü ve darbe zamanlama hatası eğrileri']],
 flexible:[['Antenna dimensions and bend radii','Anten boyutları ve bükülme yarıçapları'],['Frequency shift by mounting condition','Montaj koşuluna göre frekans kayması']],
 resonator:[['Sample geometry and reference measurements','Numune geometrisi ve referans ölçümleri'],['Sensitivity curves and uncertainty table','Duyarlılık eğrileri ve belirsizlik tablosu']],
 genetic:[['Component series and tolerance limits','Eleman serileri ve tolerans sınırları'],['Candidate component lists and sensitivity rankings','Aday eleman listeleri ve duyarlılık sıralaması']],
 inverters:[['Load and generation time series','Yük ve üretim zaman serileri'],['Storage scenarios and unmet demand','Depolama senaryoları ve karşılanamayan talep']]
};
function technicalPage(){
 const relevant=casebook.filter(r=>!field(part)||r[0]===part);
 return `<div class="wrap inner">${intro(t('Choose an engineering problem to identify the input, expected deliverable and technical contact. These pilots are proposals. Confirm feasibility, equipment, cost and schedule with the team.','Mühendislik problemini seçerek gerekli girdileri, beklenen çıktıyı ve ilgili araştırmacıyı inceleyin. Bunlar pilot çalışma önerileridir. Uygulanabilirlik, donanım, maliyet ve takvim ekip ile görüşülür.'))}
 <div class="tools">${downloadLink('files/Industry-'+lang+'.pdf',t('Capability catalogue','Yetkinlik kataloğu')+' · PDF')}${topicLinks(['industry','briefs','cases'])}</div>
 <div class="interestList">${nav('technical',t('All areas','Tüm alanlar'),'choice',!field(part))}${fields.map(f=>nav('technical/'+f.id,t(...f.name),'choice',part===f.id)).join('')}</div>
 <div class="qGrid">${relevant.map(([area,ref,id,sector,name,test,metric])=>{const [need,out]=engineeringInputs[ref];return `<article class="qCard"><div class="kicker">${t(...sector)}</div><h3>${t(...name)}</h3>
 <dl>${[[['Input','Girdi'],need],[['Deliverable','Önerilen çıktı'],out],[['Evaluation','Değerlendirme'],metric]].map(([k,v])=>`<dt>${t(...k)}</dt><dd>${t(...v)}</dd>`).join('')}</dl>
 ${personLink(member(id))}<div class="tools">${recordLink(study(ref),t('Reference','Dayanak çalışma'),'textlink')}${browse('apply/joint?person='+id+'&case='+ref,t('Contact the team','Teknik talep hazırla'))}</div></article>`}).join('')}</div></div>`
}
const partnershipBriefs=[
 {id:'tubitak',name:['TÜBİTAK collaboration proposal','TÜBİTAK iş birliği önerisi'],
 title:['Separating bending and material changes in microwave measurements','Mikrodalga ölçümlerinde bükülme ve malzeme etkilerinin ayrıştırılması'],
 question:['Can resonance frequency, phase and linewidth distinguish bending from changes in permittivity on previously unseen samples?','Rezonans frekansı, faz ve rezonans genişliği yardımıyla yeni numunelerde bükülme ve elektriksel geçirgenlik değişimi ayırt edilebilir mi?'],
 offer:['Harran could contribute resonator models, inverse estimation and an analysis of uncertainty.','Harran ekibi rezonatör modelleme, ters çözüm ve belirsizlik çözümlemesi önerebilir.'],
 need:['We seek an independent laboratory for reference samples, controlled bending and calibrated microwave measurements.','Referans numune, kontrollü bükme düzeneği ve kalibre edilmiş mikrodalga ölçümleri için bağımsız bir laboratuvar arıyoruz.'],
 steps:[
 ['Select a two-factor test matrix and reserve a sample batch for independent testing.','İki değişkenli bir deney matrisi oluşturun ve bir numune grubunu bağımsız sınama için ayırın.'],
 ['Compare a frequency-only estimate with a joint estimate using phase and linewidth.','Yalnız frekansa dayanan kestirimi faz ve rezonans genişliğini de kullanan ortak kestirimle karşılaştırın.'],
 ['Repeat the protocol in the partner laboratory and report the error for each unknown.','Protokolü ortak laboratuvarda yineleyip her bir bilinmeyenin hatasını raporlayın.']],
 output:['Suggested outputs include a calibration protocol, uncertainty budget and a dataset subject to partner approval.','Önerilen çıktılar kalibrasyon protokolü, belirsizlik bütçesi ve ortakların onayına bağlı bir veri kümesidir.'],
 refs:['resonator','flexible'],contact:'ekremaltinozen'},
 {id:'eu',name:['European research partnership','Avrupa Birliği proje ortaklığı'],
 title:['Field sensing across climates and power budgets','Farklı iklimlerde ve güç bütçelerinde saha algılaması'],
 question:['How well does a solar-powered sensor network preserve fresh observations across crops and seasons?','Güneş enerjili bir algılama ağı, farklı ürünlerde ve mevsimlerde verilerin güncelliğini ne ölçüde koruyabilir?'],
 offer:['Harran could contribute a power model, a sampling strategy and a protocol for matching sensor readings with field observations.','Harran ekibi güç modeli, örnekleme stratejisi ve sensör verilerini saha gözlemleriyle eşleştirme protokolü önerebilir.'],
 need:['We seek field sites with contrasting climates, reference measurements and a partner experienced in coordinating European proposals.','Farklı iklim koşullarına sahip deney alanları, referans ölçümleri ve Avrupa projelerinde eşgüdüm deneyimi olan bir ortak arıyoruz.'],
 steps:[
 ['Agree on site metadata, units, timestamps and data sharing before collecting readings.','Ölçüm öncesinde saha bilgilerini, birimleri, zaman damgalarını ve paylaşım koşullarını belirleyin.'],
 ['Compare fixed and adaptive transmission intervals under matched light profiles.','Sabit ve uyarlamalı iletim aralıklarını eşdeğer aydınlanma koşullarında karşılaştırın.'],
 ['Hold out a field site and compare missing observations, energy use and the age of the latest reading.','Bir sahayı bağımsız sınamaya ayırın. Eksik gözlemleri, enerji tüketimini ve son ölçümün yaşını karşılaştırın.']],
 output:['A common data dictionary, a cross-site validation report and a reusable field protocol.','Ortak veri sözlüğü, sahalar arası doğrulama raporu ve yeniden kullanılabilir saha protokolü.'],
 refs:['soil','nitrogen'],contact:'mhsuzer'}
];
const briefNote=['These documents outline possible collaborations. Funding, partner roles and the choice of call remain open.','Bu belgeler olası iş birliklerini tanıtır. Destek, ortakların görevleri ve başvurulacak çağrı henüz kesinleşmemiştir.'];
function briefsPage(){
 return `<div class="wrap inner">${intro(t(...briefNote))}<div class="tools">${topicLinks(['clusters','technical','visits'])}${downloadLink('files/Research-partners-en.pdf','Research partner profile · PDF (EN)')}</div>
 <div class="qGrid">${partnershipBriefs.map(b=>`<article class="qCard"><div class="kicker">${t(...b.name)}</div>
 <h2>${t(...b.title)}</h2><p>${t(...b.question)}</p><dl><dt>${t('Proposed contribution','Önerilen katkı')}</dt><dd>${t(...b.offer)}</dd>
 <dt>${t('Partner sought','Aranan ortak')}</dt><dd>${t(...b.need)}</dd></dl>
 <details><summary>${t('Work plan and deliverables','Çalışma planı ve çıktılar')}</summary><ol>${b.steps.map(s=>`<li>${t(...s)}</li>`).join('')}</ol><p>${t(...b.output)}</p>
 <ul class="workLines">${b.refs.map(id=>compactWork(study(id))).join('')}</ul></details>
 <div class="tools">${['tr','en'].map(l=>downloadLink('files/Proposal-'+b.id+'-'+l+'.pdf',l==='tr'?'Türkçe PDF':'English PDF')).join('')}
 ${browse('apply/joint?person='+b.contact+'&brief='+b.id,t('Draft an enquiry','Görüşme talebi hazırla'))}</div></article>`).join('')}</div></div>`
}
function softwarePage(){
 const tools=[
 ['research-2026.zip',['Reproduce sensor discharge','Sensör deşarj eğrisini yeniden üretme'],['Read the three CSV files, check the eight transcribed points and write discharge.svg and summary.json.','Üç CSV dosyasını okur, aktarılan sekiz ölçüm noktasını denetler ve discharge.svg ile summary.json dosyalarını oluşturur.'],'node reproduce.mjs','reproduce.mjs'],
 ['models-v1.zip',['Electronic circuit and sensing models','Elektronik devre ve algılama modelleri'],['Run calculation examples for a filter and capacitor. The package includes both model libraries and an offline test. These are illustrative models.','Süzgeç ve kondansatör hesaplarını çalıştırın. Paket iki model kitaplığı ve çevrimdışı test içerir. Modeller öğretim amaçlıdır.'],'node check.cjs','check.cjs']];
 return `<div class="wrap inner">${intro(t('Download a release, extract the archive and run the indicated command from the extracted folder using Node.js 22 or later. No additional packages are needed.','Sürümü indirin, arşivi açın ve belirtilen komutu dosyaların bulunduğu klasörde Node.js 22 veya üzeriyle çalıştırın. Ek paket gerekmez.'))}
 <div class="qGrid">${tools.map(([file,title,text,cmd,src])=>`<article class="qCard"><div class="kicker">v1.0.0 · ${file==='research-2026.zip'?'26':'27'}.12.2026</div><h2>${t(...title)}</h2><p>${t(...text)}</p><code>${cmd}</code>
 <div class="tools">${downloadLink('data/'+file,'ZIP')}${outlet('https://github.com/harranemlab/harranemlab.github.io/blob/main/microelectronics/data/'+src,t('Source code','Kaynak kod'))}</div></article>`).join('')}</div>
 <p>${t('These site releases contain reproducibility scripts and instructional code. The catalogue records the source publications separately. No independent software licence is specified.','Site sürümleri, tekrarlanabilirlik betikleri ve öğretim kodları içerir. İlgili yayınlar katalogda ayrıca listelenir. Ayrı bir yazılım lisansı belirtilmemiştir.')}</p>
 <div class="tools">${downloadLink('models.js','models.js')}${downloadLink('advanced.js','advanced.js')}${topicLinks(['data','open','publications'])}</div></div>`
}
function rssPage(){
 return `<div class="wrap inner">${intro(t('Add a feed address to your RSS reader to follow additions to the publication catalogue and project portfolio.','Yayın kataloğuna ve proje portföyüne eklenen kayıtları izlemek için akış adresini RSS okuyucunuza ekleyin.'))}
 <div class="qGrid">${['publications','projects'].map(k=>`<article class="qCard"><div class="kicker">RSS 2.0</div><h2>${titleFor(k)}</h2>${['tr','en'].map(l=>`<div class="tools"><a class="textlink" href="${base+feedPath(k,l)}">${l==='tr'?'Türkçe':'English'} · XML</a><button data-feed="${feedPath(k,l)}">${ico('copy',15)}${t('Copy address','Adresi kopyala')}</button></div>`).join('')}</article>`).join('')}</div>
 <div class="tools">${topicLinks(['publications','projects','updates'])}</div></div>`
}
const feedPath=(k,l)=>'feeds/'+k+'-'+l+'.xml';
const sectionGroups=[
 ['home',[]],
 ['research',['clusters','questions','highlights','facilities','inventory','gallery','roadmap']],
 ['members',['expertise','finder','ecosystem','mentors','stories']],
 ['publications',['impact','archive','report','timeline','open','data','software','feeds','updates']],
 ['projects',['ideas','briefs','technical','industry','cases']],
 ['national',['world','partners','visits']],
 ['join',['students','students/msc','students/phd','funding','apply','seminars','news','contact','explore']]
];
function labelForNav(k){
 const names={national:['Collaborations','İş birlikleri'],join:['Join us','Bize katılın'],'students/msc':['MSc topics','Yüksek lisans konuları'],'students/phd':['PhD topics','Doktora konuları'],explore:['All pages','Tüm sayfalar']};
 return names[k]?t(...names[k]):titleFor(k)
}
function primaryMenu(){
 return sectionGroups.map(([key,items])=>{
  const title=labelForNav(key);
  const main=nav(key,title,'topChoice',page===key&&!current&&!part);
  if(!items.length)return main;
  const active=items.includes(page)||page===key;
  return `<div class="navGroup${active?' active':''}">${main}<details class="subMenu"><summary aria-label="${title+' '+t('menu','menüsü')}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6l5 5 5-5"/></svg></summary>
  <div class="subOptions">${items.map(k=>nav(k,labelForNav(k),'',k===page+(part?'/'+part:''))).join('')}</div></details></div>`
 }).join('')+nav('find',ico('search',20)+`<span class="visLabel">${titleFor('find')}</span>`,'searchNav',page==='find')
}
function crumbs(){
 const key=sectionGroups.find(([k,a])=>a.includes(page)||k===page)?.[0];
 const items=[['home',titleFor('home')]];
 if(key&&key!==page)items.push([key,labelForNav(key)]);
 if(current||part)items.push([page,titleFor(page)]);
 const tail=current?display(current):page==='publications'&&study(part)?t('Record','Kayıt'):page==='clusters'&&themes.find(a=>a[0]===part)?t(...themes.find(a=>a[0]===part)[2]):page==='projects'&&byID(projects,part)?t(...byID(projects,part).title):portalPageLabel();
 if(items.at(-1)[1]===tail)items.pop();
 return `<div class="crumbs" role="navigation" aria-label="${t('Breadcrumb','Sayfa konumu')}">${items.map(([k,title])=>nav(k,title)+'<span aria-hidden="true">/</span>').join('')}<span aria-current="page">${esc(tail)}</span></div>`
}

menus.bench=['Advanced experiments','İleri uygulamalar'];
const views={clusters:clustersPage,technical:technicalPage,briefs:briefsPage,software:softwarePage,feeds:rssPage,questions:questionPage,expertise:expertisePage,visits:visitingPage,archive:annualArchive,ecosystem,funding,cases:sectorCases,inventory,stories:graduateStories,updates:updatesPage,national,finder,find:findPage,report:reportPage,roadmap:roadPage,gallery,seminars,apply:proposalForm,highlights,data:dataPage,bench:benchPage,ideas:openQuestions,partners:partnerships,home,research,members,publications:publicationView,projects:portfolio,facilities,news:newsPage,join,contact,explore:discovery,lab:laboratory,impact,mentors:mentorGraph,world,open:science,industry:industryPage,timeline:milestones,students:studentPage};
function portalPageLabel(){
 if(page==='publications'&&study(part))return t('Publication record','Yayın kaydı');
 if(page==='clusters'&&themes.some(r=>r[0]===part))return t('Research cluster','Araştırma kümesi');
 const item=page==='students'&&topicInfo(part,param('person'));
 if(item&&document.body.dataset.subject===item.m.id&&!location.hash)return t(...item.row[2]);
 if(page==='students'&&part==='msc')return t('Master’s research topics','Yüksek lisans konuları');
 if(page==='students'&&part==='phd')return t('Doctoral research topics','Doktora konuları');
 return current?display(current):page==='research'&&part==='studies'?t('One study from each researcher','Her araştırmacıdan bir çalışma'):page==='research'&&field(part)?t(...field(part).name):page==='news'?t('News & Events','Haber ve Etkinlikler'):t(...menus[page]);
}
function render(){
 stopSound();
 const label=portalPageLabel();
 $('.brand').href=pageRoot()+'#home';
 document.documentElement.lang=lang;
 document.title=(page==='home'?'':(page==='publications'&&study(part)?study(part).title:label)+' | ')+group()+' | '+uni();
 $('#skip').textContent=t('Skip to content','İçeriğe geç');
 $('#signature').innerHTML=`<strong>${t('Microelectronics','Mikroelektronik')}</strong><small>${t('Research Group','Araştırma Grubu')}</small>`;
 $('#links').innerHTML=portalNav();
 $('#theme-switch').setAttribute('aria-label',t('Dark mode','Koyu tema'));setPalette((getStored('hu.microelectronics.theme')||(window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark');
 $('#links').setAttribute('aria-label',t('Main menu','Ana menü'));
 for(const b of $$('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===lang);
 menu();
 $('#main').innerHTML=(page==='home'?'':banner(label))+(current?profile(current):views[page]());
 $('#foot').innerHTML=`<div><strong>${group()}</strong><p>${ex(dep,department())}</p><p>${ex(hu,uni())} · Şanlıurfa, Türkiye</p></div>
 <div class="footerlinks">${nav('explore')}${fixedPage('clusters')}${fixedPage('feeds')}${nav('members')}${nav('news/calendar',t('Calendar','Takvim'))}${nav('contact')}${ex(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div>`;
 $('#qualityFoot').innerHTML=verificationStamp();
 if(page==='national')$('#nat-owner').onchange=e=>{location.hash='national'+(e.target.value?'?author='+e.target.value:'')};
 if(page==='students')bindGraduate();
 if(page==='updates')bindUpdates();
 if(page==='apply')bindProposal();
 if(page==='find')$('#siteSearch').onsubmit=e=>{e.preventDefault();location.hash='find?q='+encodeURIComponent($('#domainQ').value.trim())};
 if(page==='home'){
  if(graphic)$('#die').replaceWith(graphic);
  else{graphic=$('#die');if(graphic.getContext('2d'))renderChip(graphic)}
 }else if(page==='publications'&&!study(part)){bindPublications();bindAdditions()}
 else if(page==='lab'&&part)bindLab();
 else if(page==='bench')mountBench();
 else if(page==='impact')bindImpact();
 else if(page==='open')bindScience();
 else if(page==='industry')bindIndustry()
}
function route(event){
 const [path,args]=location.hash.slice(1).split('?');
 let [slug,segment='']=(path||document.body.dataset.entry||'').split('/');
 if(slug==='announcements')slug='news';
 if(slug==='people')slug='members';
 page=current?'members':Object.hasOwn(menus,slug)?slug:'home';
 part=segment;
 query=new URLSearchParams(args);
 if(!path&&page==='students'&&document.body.dataset.subject)query.set('person',document.body.dataset.subject);
 if(page==='bench'&&args)restoreExperiment(advancedFor(part),query);
 if(page==='lab'&&args&&byID(stations,part))restoreExperiment(liveStation(),query);
 render();
 if(event)$('#main').focus({preventScroll:true});
 window.scrollTo(0,0);
 if(page==='news'&&/^\d+$/.test(part))$('#announcement-'+Number(part))?.scrollIntoView({block:'nearest'})
}
function setPalette(dark){
  document.documentElement.dataset.theme=dark?'dark':'light';
  const b=$('#theme-switch');b.setAttribute('aria-pressed',String(dark));
  b.title=dark?t('Light mode','Açık tema'):t('Dark mode','Koyu tema');
  b.setAttribute('aria-label',t('Dark mode','Koyu tema'));b.innerHTML=dark?'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15A9.5 9.5 0 0 1 9 3a9.5 9.5 0 1 0 12 12Z"/></svg>'
}
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',stopSound);
window.addEventListener('pageshow',e=>{if(e.persisted){lang=new URLSearchParams(location.search).get('lang')||document.body.dataset.language||lang;route()}});
document.addEventListener('focusin',e=>{for(const d of $$('#links details[open]'))if(!d.contains(e.target))d.open=false});
document.addEventListener('keydown',e=>{
 const opened=$('#links details[open]');if(e.key==='Escape'&&opened){opened.open=false;opened.querySelector('summary').focus();return}
 if(e.key==='Escape'&&$('#links').classList.contains('opened')){menu();$('#menubtn').focus()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 for(const d of $$('#links details[open]'))if(!d.contains(e.target)||b?.matches('a'))d.open=false;
 if(b?.dataset.record&&study(b.dataset.record)){copy(groupSite+recordPath(study(b.dataset.record)));return}
 if(b?.dataset.feed){copy(groupSite+b.dataset.feed);return}
 if(b?.id==='theme-switch'){const dark=document.documentElement.dataset.theme!=='dark';setStored('hu.microelectronics.theme',dark?'dark':'light');setPalette(dark);return}
 if(b?.dataset.topic){
  const [d,q]=b.dataset.topic.split('?'),id=new URLSearchParams(q).get('person');
  if(topicInfo(d,id))copy(groupSite+topicSlug(d,id));
  return
 }
 if(!e.target.closest('header')&&$('#links').classList.contains('opened'))menu();
 if(b?.id==='menubtn'){menu(b.getAttribute('aria-expanded')!=='true');return}
 if(e.target===$('#viewer'))$('#viewer').close();
 if(!b)return;
 if(b.id==='skip'){e.preventDefault();$('#main').focus();return}
 if(!current&&b.getAttribute('href')?.startsWith('#')&&b.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();route(e);return}
 const d=b.dataset;
 if(d.slide&&$('#feature-frame')){galleryOffset+=Number(d.slide);$('#feature-frame').innerHTML=featuredStudy()}
 if(d.lang&&lang!==d.lang){
   const opened=$$('details[open]').map(el=>el.id).filter(Boolean);
   const saved=page==='apply'?new FormData($('#applyForm')):null;
   lang=d.lang;keepLanguage=true;setStored(pref,lang);const here=new URL(location.href);if(document.body.dataset.language){here.pathname=here.pathname.replace(/\/(tr|en)\//,'/'+lang+'/');document.body.dataset.language=lang;here.searchParams.delete('lang')}else here.searchParams.set('lang',lang);history.replaceState(null,'',here.href);
   render();if(saved)for(const [key,value] of saved)$('#applyForm').elements[key].value=value;for(const id of opened)if($('#'+id))$('#'+id).open=true;
 }
 if(d.ris)exportPapers([study(d.ris)],'ris');
 if(d.bib)exportPapers([study(d.bib)],'bib');
 if(d.cite)copy(citation(study(d.cite)));
 if(d.address)copy($('#address').innerText);
 if(d.share!==undefined){
  const root=new URL(base||'.',location.href).href;
  const plus=page==='bench',experiment=plus?advancedFor(part):liveStation();
  copy(plus||page==='lab'?root+'#'+page+'/'+(plus?experiment.parent:experiment.id)+'?'+experimentParams(experiment):location.href)
 }
 if(d.ics)saveEvent(calendar.find(ev=>ev[0]===d.ics));
 if(d.zoom){
  const el=$('#viewer');
  el.innerHTML=`<div class="lightbox"><button class="close" aria-label="${t('Close','Kapat')}" data-dismiss>${ico('close',24)}</button>${figure(d.zoom,true)}</div>`;
  el.setAttribute('aria-label',t('Published figure','Yayımlanmış şekil'));el.showModal()
 }
 if('dismiss' in d)$('#viewer').close()
});
loadMetadata();
route();
