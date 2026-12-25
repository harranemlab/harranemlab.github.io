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
 return `<div class="banner"><div class="wrap"><div class="eyebrow">${group()}</div><h1>${title}</h1></div></div>`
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
const current=member(document.body.dataset.member),base=current?'../../':'';
const bareName=m=>m.name.replace(/^(?:Prof\. |Dr\. )+/,'');
const findAuthor=author=>people.find(m=>normalize(bareName(m))===normalize(author));
const display=m=>t(m.name,m.nameTR||m.name);
const url=p=>p.doi?'https://doi.org/'+p.doi:p.url;
for(const p of papers) p.members=p.authors.split(', ').map(n=>findAuthor(n)?.id).filter(Boolean);
for(const p of projects) if(!p.members)p.members=study(p.paper).members;
let lang='en',page,part,query,graphic;
const pref='hu.microelectronics.language';
try {if(localStorage.getItem(pref)==='tr')lang='tr'}catch{}
const menus={home:['Home','Ana Sayfa'],research:['Research','Araştırma'],members:['People','Ekip'],publications:['Publications','Yayınlar'],projects:['Projects','Projeler'],facilities:['Facilities','Altyapı'],news:['News','Haberler'],join:['Join Us','Bize Katılın'],contact:['Contact','İletişim']};
Object.assign(icons,{
 arrow:'M4 12h16m-6-6 6 6-6 6',radio:'M12 22V11m-4 11h8M8 7a6 6 0 0 0 0 8M16 7a6 6 0 0 1 0 8M5 4a10 10 0 0 0 0 14M19 4a10 10 0 0 1 0 14M13 11a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 leaf:'M3 22 15 10M6 19C0 7 10 6 20 3c2 14-6 19-14 16Z',bolt:'M14 2 4 14h7l-1 8 10-13h-8l2-7Z',
 zoom:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
 export:'M5 13v6h14v-6M12 3v12m-5-5 5 5 5-5',network:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M23 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M10 8l-5 7m9-7 5 7M7 18h10'
});
const nav=(route,label,cl='',active=false)=>`<a href="${base}#${esc(route)}" class="${cl}"${active?' aria-current="page"':''}>${label||t(...menus[route])}</a>`;
const personLink=(m,label,cl='study')=>`<a class="${cl}" href="${base}people/${m.id}/">${label||display(m)}</a>`;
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
function home(){
 const dates=liveEvents(), updates=news.filter(n=>n.date<=today()&&!expired(n));
 return `<div class="hero"><canvas id="die" aria-hidden="true"></canvas><div class="wrap">
 <div class="eyebrow">${uni()}</div>
 <h1>${t('Microelectronics','Mikroelektronik')}<br><span>${t('Research Group','Araştırma Grubu')}</span></h1>
 <p>${t('We design integrated circuits, sensing systems and intelligent electronic devices for healthcare, agriculture, energy and wireless communication. Our research combines circuit design, computational modelling and experimental validation.','Sağlık, tarım, enerji ve kablosuz haberleşme için tümleşik devreler, algılama sistemleri ve akıllı elektronik cihazlar tasarlıyoruz. Devre tasarımını, hesaplamalı modellemeyi ve deneysel doğrulamayı bir arada yürütüyoruz.')}</p>
 <div class="actions">${nav('research',ico('chip')+t('Our research','Araştırmalarımız'),'btn primary')}${nav('members',ico('users')+t('Meet the team','Ekibimiz'),'btn ghost')}</div>
 </div></div>
 <section class="wrap pad">${heading('research/studies',t('Research Highlights','Öne Çıkan Araştırmalar'),'wave')}
 <div class="trio">${['analog','agriculture','rf'].map(id=>feature(field(id))).join('')}</div>
 <div class="all-examples">${browse('research/studies',t('One study from each researcher','Her araştırmacıdan bir çalışma'))}</div></section>
 <section class="tint"><div class="wrap pad">${subhead(t('Research Areas','Araştırma Alanları'),'grid')}${areas()}</div></section>
 <div class="wrap digest"><section>${heading('publications',t('Latest Publications','Son Yayınlar'),'book')}${papers.filter(p=>p.doi).slice(0,3).map(p=>paper(p,true)).join('')}</section>
 <section>${heading('news',t('News & Events','Haber ve Etkinlikler'),'news')}${updates.slice(0,3).map(brief).join('')}${dates.length?`<div class="next">${ico('calendar',21)}<div>${nav('news/calendar',eventName(dates[0]),'textlink')}<p>${dateRange(dates[0][1],dates[0][2])}</p></div></div>`:''}${!updates.length&&!dates.length?browse('news/archive',t('Browse the archive','Arşivi inceleyin')):''}</section>
 </div>${joinBand()}`
}
function projectCard(a){
 const types={funded:['Funded study','Destekli çalışma'],transfer:['Technology transfer','Teknoloji transferi'],lab:['Laboratory research','Laboratuvar araştırması']};
 return `<article class="project"><div class="kicker">${t(...types[a.type])}${a.grant?' · '+a.grant:''}</div><h3>${t(...a.title)}</h3><p>${t(...a.text)}</p><div class="credits">${lineUp(a.members)}</div>
 <div class="tools">${outlet(a.url,a.grant?t('Funding record','Destek kaydı'):a.demo?t('University report','Üniversite haberi'):t('Laboratory page','Laboratuvar sayfası'))}${a.paper?ex(url(study(a.paper)),t('Article','Makale')):ex(a.demo,t('Field demonstration','Tarla uygulaması'))}${page==='research'?'':researchLink(field(a.area),t('Research area','Araştırma alanı'))}</div></article>`
}
function highlight(f){
 const p=study(f.study);
 return `<div class="focus"><div class="kicker">${p.degree?degreeLabel(p.degree):t('Featured study','Öne çıkan çalışma')} · ${p.date.slice(0,4)}</div><h3>${t(...f.title)}</h3><p>${t(...f.highlight)}</p><div class="credits">${lineUp(p.members)}</div>${outlet(url(p),t('Read the study','Çalışmayı incele'))}</div>`
}
function research(){
 if(part==='studies')return studyCollection();
 const f=field(part);
 if(!f)return `<div class="wrap inner">${subhead(t('Research Areas','Araştırma Alanları'),'grid')}${areas()}
 <div class="all-examples">${browse('research/studies',t('One study from each researcher','Her araştırmacıdan bir çalışma'))}</div>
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
 ${subhead(t('A question for prospective students','Öğrenciler için araştırma sorusu'),'cap')}<p>${t(...f.proposal)}</p><div class="tools">${browse('join',t('Discuss a thesis idea','Tez fikrini paylaş'))}</div></div>`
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
 <div class="tools">${outlet(url(p),p.degree?t('Thesis record','Tez kaydı'):t('Article','Makale'))}${listLink({member:m.id},t('All works by this researcher','Araştırmacının tüm çalışmaları'))}</div></article>`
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
 const initials=bareName(m).split(' ').map(n=>n[0]).join(''),leader=m.id==='kircay';
 return `<article class="person${leader?' lead':''}"><div class="identity"><div aria-hidden="true" class="initials">${initials}</div><div>
 ${leader?`<div class="kicker">${t('Group leader','Grup yürütücüsü')}</div>`:''}<h3>${personLink(m,display(m)+ico('arrow',19),'featurelink')}</h3>${email(m.id+'@harran.edu.tr')}</div></div><p>${bio(m)}</p>${resources(m)}${personLink(m,t('Academic profile','Akademik profil')+ico('arrow',17),'textlink')}</article>`
}
function profile(m){
 const list=papers.filter(p=>p.members.includes(m.id)),related=projects.filter(a=>a.members.includes(m.id)),theses=papers.filter(p=>p.supervisor===m.id);
 const degrees={BSc:['BSc','Lisans'],MSc:['MSc','Yüksek lisans'],PhD:['PhD','Doktora']};
 const education=m.degrees.map(([d,u,y])=>`<li><strong>${t(...degrees[d])}${y?' · '+y:''}</strong>${u?`<span>${u}${/University|Technology/.test(u)?'':t(' University',' Üniversitesi')}</span>`:''}</li>`).join('');
 return `<div class="wrap inner profile">${browse('members',t('All researchers','Tüm araştırmacılar'))}
 <div class="twocol"><section>${m.id==='kircay'?`<div class="kicker">${t('Group leader','Grup yürütücüsü')}</div>`:''}
 ${intro(bio(m))}<div class="tools">${email(m.id+'@harran.edu.tr')}<button data-share>${ico('copy',16)}${t('Copy profile link','Profil bağlantısını kopyala')}</button></div>
 ${subhead(t('Research interests','Araştırma alanları'))}${tags(m.topics)}
 ${subhead(t('Academic profiles','Akademik profiller'))}${resources(m,true)}</section>
 <aside class="panel">${m.id==='mhsuzer'?`<h2>${t('Academic position','Akademik görev')}</h2><p class="position">${t('Assistant Professor, Department of Computer Engineering','Bilgisayar Mühendisliği Bölümü, Dr. Öğretim Üyesi')}<br>${uni()}</p><div>${outlet(hu+'/personel/mhsuzer%40harran.edu.tr',t('University record','Üniversite kaydı'))}</div>`:''}
 ${m.phdSupervisors?`<h2>${t('PhD in progress','Devam eden doktora')}</h2><p class="position">${t('Joint supervisors','Ortak danışmanlar')}</p><div class="mentor-links">${m.phdSupervisors.map(id=>personLink(member(id),display(member(id)),'textlink')).join('')}${browse('members/phd',t('PhD students','Doktora öğrencileri'))}</div>`:''}
 <h2>${m.phdSupervisors?t('Completed degrees','Tamamlanan eğitim'):t('Education','Eğitim')}</h2><ul class="education">${education}</ul><div class="tools">${outlet(m.source,t('Source','Kaynak'))}${m.id==='fadilesen'?outlet(hu+'/personel/fadilesen%40harran.edu.tr/egitimbilgilerim',t('University record','Üniversite kaydı')):''}</div></aside></div>
 ${subhead(t('Selected publications and theses','Seçili yayınlar ve tezler'),'book')}
 ${list.map(p=>paper(p,true)).join('')}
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
 return `<div class="wrap inner">${tabs(items,'members',section)}${body}</div>`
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
 return `<article class="paper"><div class="meta"><span>${p.date.slice(0,4)}</span>${detail}</div>
 <h3${p.degree||p.id==='soil'?' lang="tr"':''}>${ex(url(p),esc(p.title))}</h3><p>${authorLine(p)}</p>
 ${p.degree?`<p>${t('Supervisor','Danışman')} · ${personLink(member(p.supervisor))}</p>`:''}
 ${short?'':`${tags(p.topics)}<div class="tools">${ex(url(p),ico('link',16)+linkName)}<button data-cite="${p.id}">${ico('copy',16)}${t('Copy citation','Künyeyi kopyala')}</button>
 <button data-ris="${p.id}">${ico('export',16)}RIS · EndNote</button><button data-bib="${p.id}">${ico('export',16)}BibTeX</button></div>`}</article>`
}
const param=key=>query.get(key)||'';
function selection(){
 const words=normalize(param('q')).trim().split(/\s+/);
 return papers.filter(p=>
 (!param('year')||p.date.startsWith(param('year')))&&
 (!param('member')||p.members.includes(param('member')))&&
 (!param('coauthor')||p.members.includes(param('coauthor')))&&
 (!param('area')||p.topics.includes(param('area')))&&
 (!param('kind')||(param('kind')==='theses'?p.degree:p.doi))&&
 words.every(w=>normalize([p.title,p.authors,p.journal,p.doi,p.issue,p.date,p.url,...p.topics.flatMap(id=>field(id).name)].join(' ')).includes(w)))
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
 <form id="filters" class="find"><label class="wide">${ico('search',20)}<input name="q" id="q" type="search" maxlength="200" aria-label="${t('Search publications','Yayınlarda ara')}" placeholder="${t('Search by title, author, journal or DOI','Başlık, yazar, dergi veya DOI ara')}" value="${esc(param('q'))}"></label>
 ${select('member',t('Researcher','Araştırmacı'),[['',t('All researchers','Tüm araştırmacılar')],...people.map(m=>[m.id,display(m)])])}
 ${select('area',t('Research area','Araştırma alanı'),[['',t('All areas','Tüm alanlar')],...fields.map(f=>[f.id,t(...f.name)])])}
 ${select('year',t('Year','Yıl'),[['',t('All years','Tüm yıllar')],...years.map(y=>[y,y])])}
 ${select('kind',t('Type','Tür'),[['',t('All works','Tüm çalışmalar')],['articles',t('Articles','Makaleler')],['theses',t('Theses','Tezler')]])}
 </form>
 <div class="summary"><span id="resultcount" role="status"></span><span id="pair"></span><button id="reset">${t('Clear filters','Filtreleri temizle')}</button></div>
 <div class="tools export"><button id="allris">${ico('export',17)}${t('Export results','Sonuçları indir')} · RIS / EndNote</button><button id="allbib">${ico('export',17)}BibTeX</button>
 ${nav('members/network',ico('network',17)+t('Co-authorship','Ortak yazarlık'))}<button data-share>${ico('link',16)}${t('Copy link','Bağlantıyı kopyala')}</button></div>
 <details class="cross" id="metadata-panel"><summary>${t('Update publication details via Crossref','Crossref ile yayın bilgilerini güncelle')}</summary>
 <p>${t('Check the volume, issue and pages for the filtered articles. This browser sends only the DOIs to Crossref and saves the results for seven days. The original catalogue stays available.','Süzülen makalelerin cilt, sayı ve sayfa bilgilerini kontrol edin. Tarayıcı Crossref’e yalnızca DOI numaralarını gönderir ve sonuçları yedi gün saklar. Özgün katalog erişilebilir kalır.')}</p>
 <div class="tools"><button id="refresh">${t('Check filtered articles now','Süzülen makaleleri şimdi kontrol et')}</button><label><input type="checkbox" id="enable"${autoSync?' checked':''}>${t('Automatically update all articles weekly when I visit this page','Bu sayfayı ziyaret ettiğimde tüm makaleleri haftada bir güncelle')}</label></div>
 <p role="status" id="crossStatus">${esc(refreshNote)}</p></details><section class="papers" id="results"></section></div>`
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
 return `<div class="wrap inner">${subhead(t('Funded studies','Destekli çalışmalar'),'book')}
 <div class="duo">${projects.filter(p=>p.type==='funded').map(projectCard).join('')}</div>
 ${subhead(t('Technology transfer and laboratory research','Teknoloji transferi ve laboratuvar araştırmaları'),'chip')}
 <div class="duo">${projects.filter(p=>p.type!=='funded').map(projectCard).join('')}</div>
 ${subhead(t('Research outputs','Araştırma çıktıları'),'wave')}
 <div class="duo">${fields.map(f=>outputCard(f)).join('')}</div></div>`
}
function facilities(){
 return `<div class="wrap inner">${subhead(t('Prototypes and measurements','Prototipler ve ölçümler'),'wave')}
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
 return `<div class="wrap inner">${subhead(t('Graduate research','Lisansüstü araştırma'),'cap')}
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
 return `<div class="wrap inner">${tabs({'':['News and announcements','Haberler ve duyurular'],calendar:['Calendar','Takvim'],archive:['Archive','Arşiv']},'news',tab)}${content}
 <div class="tools">${outlet(admissionPage,t('Graduate School announcements','Enstitü duyuruları'))}${outlet(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div></div>`
}

const views={home,research,members,publications,projects:projectPage,facilities,news:newsPage,join,contact};
function render(){
 const label=current?display(current):page==='research'&&part==='studies'?t('One study from each researcher','Her araştırmacıdan bir çalışma'):page==='research'&&field(part)?t(...field(part).name):page==='news'?t('News & Events','Haber ve Etkinlikler'):t(...menus[page]);
 document.documentElement.lang=lang;
 document.title=(page==='home'?'':label+' | ')+group()+' | '+uni();
 $('#skip').textContent=t('Skip to content','İçeriğe geç');
 $('#signature').innerHTML=`<strong>${t('Microelectronics','Mikroelektronik')}</strong><small>${t('Research Group','Araştırma Grubu')}</small>`;
 $('#links').innerHTML=Object.keys(menus).map(id=>nav(id,null,'',id===page)).join('');
 $('#links').setAttribute('aria-label',t('Main menu','Ana menü'));
 for(const b of $$('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===lang);
 menu();
 $('#main').innerHTML=(page==='home'?'':banner(label))+(current?profile(current):views[page]());
 $('#foot').innerHTML=`<div><strong>${group()}</strong><p>${ex(dep,department())}</p><p>${ex(hu,uni())} · Şanlıurfa, Türkiye</p></div>
 <div class="footerlinks">${nav('members')}${nav('news/calendar',t('Calendar','Takvim'))}${nav('contact')}${ex(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div>`;
 if(page==='home'){
  if(graphic)$('#die').replaceWith(graphic);
  else{graphic=$('#die');if(graphic.getContext('2d'))renderChip(graphic)}
 }else if(page==='publications')bindPublications()
}
function route(event){
 const [path,args]=location.hash.slice(1).split('?');
 let [slug,segment='']=path.split('/');
 if(slug==='announcements')slug='news';
 if(slug==='people')slug='members';
 page=current?'members':Object.hasOwn(menus,slug)?slug:'home';
 part=segment;
 query=new URLSearchParams(args);
 render();
 if(event)$('#main').focus({preventScroll:true});
 window.scrollTo(0,0);
 if(page==='news'&&/^\d+$/.test(part))$('#announcement-'+Number(part))?.scrollIntoView({block:'nearest'})
}
window.addEventListener('hashchange',route);
window.addEventListener('pageshow',e=>{if(e.persisted){lang=getStored(pref)==='tr'?'tr':'en';route()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#links').classList.contains('opened')){menu();$('#menubtn').focus()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!e.target.closest('header')&&$('#links').classList.contains('opened'))menu();
 if(b?.id==='menubtn'){menu(b.getAttribute('aria-expanded')!=='true');return}
 if(e.target===$('#viewer'))$('#viewer').close();
 if(!b)return;
 if(b.id==='skip'){e.preventDefault();$('#main').focus();return}
 if(!current&&b.getAttribute('href')?.startsWith('#')&&b.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();route(e);return}
 const d=b.dataset;
 if(d.lang&&lang!==d.lang){
   const opened=$$('details[open]').map(el=>el.id).filter(Boolean);
   lang=d.lang;setStored(pref,lang);
   render();for(const id of opened)if($('#'+id))$('#'+id).open=true;
 }
 if(d.ris)exportPapers([study(d.ris)],'ris');
 if(d.bib)exportPapers([study(d.bib)],'bib');
 if(d.cite)copy(citation(study(d.cite)));
 if(d.address)copy($('#address').innerText);
 if(d.share!==undefined)copy(location.href);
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
