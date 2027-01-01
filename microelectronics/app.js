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
const dept='elektronik@harran.edu.tr';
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
function offlineTools(){
 if(!['instruments','scenes','desk','studio','academy','reproduction','campus','pathways','workbench','toolbox','analysis','lab','bench','planner','learning'].includes(page))return '';
 const currentArea=fields.some(f=>f.id===part)?'/'+part:'';
 const routes=[['studio',t('Advanced lab','İleri deneyler')],['workbench',t('Experiments','Deneyler')],['toolbox',t('Calculators','Hesaplayıcılar')],['analysis',t('CSV analysis','CSV analizi')],['academy',t('Academy','Akademi')],['learning',t('Student centre','Öğrenci merkezi')]];
 return `<div class="wrap offlineTools">
 <details class="kitMore"><summary>${t('Study tools','Çalışma araçları')}</summary><div class="studyLinks" role="navigation" aria-label="${t('Study tools','Çalışma araçları')}">${routes.map(([key,label])=>nav(key+(key==='learning'?'':currentArea),label,'',page===key)).join('')}</div></details>
 <div id="lab-pack" hidden><button id="lab-offline" type="button" aria-describedby="offline-status" disabled></button>
 <span id="offline-status" role="status"></span></div></div>`
}
async function bindOffline(){
 const button=$('#lab-offline');
 if(!button||!window.isSecureContext||!('serviceWorker' in navigator)||!('caches' in window))return;
 const pack=$('#lab-pack'),status=$('#offline-status');
 const scope=new URL(base||'./',location.href).href,worker=new URL('offline.js',scope).href;
 const prefix='hu-microelectronics-lab-'+new URL(scope).pathname+'-';
 const lookup=async()=>{
  const entry=(await navigator.serviceWorker.getRegistrations()).find(item=>item.scope===scope);
  if(entry&&[entry.installing,entry.waiting,entry.active].some(item=>item&&item.scriptURL!==worker))throw Error('Another worker uses this scope');
  return entry
 };
 function ready(installed){
  button.disabled=false;
  button.dataset.installed=String(installed);
  button.textContent=installed?t('Remove offline copy','Çevrim dışı kopyayı kaldır'):t('Make available offline','Çevrim dışı kullan');
  status.textContent=installed?t('Saved on this device. Reopen this page to work offline.','Bu cihaza kaydedildi. İnternetsiz çalışmak için bu sayfayı yeniden açın.'):t('Includes experiments, calculators, CSV analysis and study plans in both languages.','Deneyler, hesaplama araçları, CSV analizi ve çalışma planları iki dilde kaydedilir.')
 }
 try{
  const registration=await lookup();
  const saved=registration?.active&&await caches.match(new URL('tr/workbench/',scope).href,{cacheName:prefix+'20270101a'});
  ready(!!saved);
  pack.hidden=false
 }catch{return}
 button.onclick=async()=>{
  button.disabled=true;
  const remove=button.dataset.installed==='true';
  status.textContent=remove?t('Removing…','Kaldırılıyor…'):t('Saving… Keep this page open.','Kaydediliyor… Sayfayı açık tutun.');
  try{
   const registration=await lookup();
   if(remove){
    if(registration)await registration.unregister();
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(prefix)).map(key=>caches.delete(key)));
    ready(false);
    status.textContent=t('Offline copy removed. Your saved work is unchanged.','Çevrim dışı kopya kaldırıldı. Kayıtlı çalışmalarınız korundu.');
    return
   }
   const entry=await navigator.serviceWorker.register(worker,{scope,updateViaCache:'none'});
   const job=entry.installing||entry.waiting||entry.active;
   await new Promise((resolve,reject)=>{
    function check(){
     if(job.state==='activated')resolve();
     else if(job.state==='redundant')reject(Error('Installation failed'));
     else job.addEventListener('statechange',check,{once:true})
    }
    check()
   });
   ready(true)
  }catch{
   button.disabled=false;
   status.textContent=t('Could not update the offline copy. Check your connection and storage, then try again.','Çevrim dışı kopya güncellenemedi. Bağlantıyı ve depolama alanını kontrol edip yeniden deneyin.')
  }
 }
}
function banner(title){
 return `<div class="banner"><div class="wrap">${crumbs()}<h1>${title}</h1></div></div>${offlineTools()}`
}
const email=addr=>`<a class="textlink" href="mailto:${esc(addr)}">${ico('mail',17)}${esc(addr)}</a>`;
const normalize=q=>q.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function contact(){
 const addr=[uni(),faculty(),department(),t('Block F, 3rd floor, Osmanbey Campus','Osmanbey Yerleşkesi, F Blok, 3. kat'),t('P.O. Box 153, 63000 Şanlıurfa, Türkiye','PK 153, 63000 Şanlıurfa, Türkiye')];
 return `<div class="wrap inner duo contact"><div>
 <h2>${t('Research enquiries','Araştırma ve iş birliği')}</h2>${leaderContact()}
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
const groupLeader=member('kircay'),lead=groupLeader.id+'@harran.edu.tr';
// Optional signed material is included only after the group supplies the approved text and its public source.
const leaderStatement=null;
const leaderRole=()=>t('Group leader','Grup yürütücüsü');
const current=member(document.body.dataset.member),base=document.body.dataset.root??(current?'../../':document.body.dataset.entry?'../':'');
const bareName=m=>m.name.replace(/^(?:Prof\. |Dr\. )+/,'');
function byFamilyName(a,b){
 const family=m=>bareName(m).trim().split(/\s+/).at(-1);
 return family(a).localeCompare(family(b),'tr')||bareName(a).localeCompare(bareName(b),'tr')
}

// Profile interests inform area directories. Article and project credits stay with their records.
for(const area of fields)area.members=people.filter(m=>m.topics.includes(area.id)).sort(byFamilyName).map(m=>m.id);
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
// Use actual static URLs for landing pages. Filtered and drill-down views retain shareable hashes.
const landingPages=new Set('instruments scenes desk editor studio academy reproduction campus pathways toolbox analysis learning quality matrix workbench planner explorer challenges activities compare faq methods glossary review science members finder students students/msc students/phd international publications clusters technical portfolio data gallery feeds software visits expertise archive apply cases seminars funding stories inventory questions timeline updates impact briefs projects highlights national world report find roadmap ecosystem'.split(' '));
function routeHref(route){
 if(route==='home')return base+(keepLanguage?lang+'/':'./');
 if(['industry','technical','cases','portfolio'].includes(page)&&/^(industry|technical|cases|portfolio)(?:[/?]|$)/.test(route))return '#'+esc(route);
 if(landingPages.has(route))return base+lang+'/'+route+'/';
 return pageRoot()+'#'+esc(route)
}
const nav=(route,label,cl='',active=false)=>`<a href="${routeHref(route)}" class="${cl}"${active?' aria-current="page"':''}>${label||t(...menus[route])}</a>`;
const personLink=(m,label,cl='study')=>`<a class="${cl}" href="${base}people/${m.id}/${keepLanguage?'?lang='+lang:''}">${label||display(m)}</a>`;
function leaderLink(){
 return personLink(groupLeader,`<span>${leaderRole()}</span><strong>${esc(display(groupLeader))}${ico('arrow',17)}</strong>`,'leaderLink')
}
function leadershipNote(){
 const note=leaderStatement;
 if(!note||note.author!==groupLeader.id||!note.text?.every(s=>s.trim())||note.text.length!==2||!note.source?.startsWith('https://'))return '';
 return `<section class="leadershipNote"><h2>${t('From the group leader','Grup yürütücüsünden')}</h2><p>${esc(t(...note.text))}</p>
  ${outlet(note.source,display(groupLeader))}</section>`
}
function leaderContact(){
 return `<div class="leaderContact"><div>${leaderLink()}<p>${t('Contact the group leader about joint research and collaborations.','Ortak araştırma ve iş birliği önerileriniz için grup yürütücüsüne yazabilirsiniz.')}</p></div>${email(lead)}</div>`
}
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
 const img=`<img loading="${full||page==='home'?'eager':'lazy'}" src="${base}figures/${id}.webp" width="${w}" height="${h}" alt="${esc(t(en,tr))}">`;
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
 const role=m===groupLeader?leaderRole():m.phdSupervisors?t('PhD student','Doktora öğrencisi'):t('Researcher','Araştırmacı');
 const status=m.phdSupervisors?`<div class="admission"><strong>${t('Joint supervisors','Ortak danışmanlar')}</strong> · ${lineUp(m.phdSupervisors)}</div>`:intake(m);
 return `<article class="person"><div class="identity">${memberInitials(m)}<div>
 <div class="kicker${m===groupLeader?' leaderBadge':''}">${role}</div><h3>${personLink(m,display(m),'featurelink')}</h3>${email(m.id+'@harran.edu.tr')}</div></div>
 <p class="focusLine">${profileTitle(m)}</p>${status}
 <details class="memberMore"><summary>${t('Biography and academic links','Biyografi ve akademik bağlantılar')}</summary><p>${bio(m)}</p>${resources(m)}</details>
 ${personLink(m,t('Academic profile','Akademik profil')+`<span class="visLabel"> · ${display(m)}</span>`+ico('arrow',17),'textlink')}</article>`
}

const tabs=(items,group,selected)=>`<div class="tabs">${Object.entries(items).map(([key,labels])=>nav(group+(key?'/'+key:''),t(...labels),'',selected===key)).join('')}</div>`;
function thesisRow(p){
 return `<article class="project"><div class="kicker">${degreeLabel(p.degree)} · ${p.date}</div><h3>${personLink(member(p.members[0]),p.authors,'')}</h3><p lang="tr">${esc(p.title)}</p><p>${t('Supervisor','Danışman')} · ${personLink(member(p.supervisor))}</p>${outlet(p.url,t('Thesis record','Tez kaydı')+' '+p.issue)}</article>`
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
 const picture=photo?figure(photo):!short&&page==='publications'?studyPreview(p):'';
 return `<article class="paper"><div class="qPaper${picture?' hasFigure':''}"><div>${methodBadge(p)}<div class="meta"><span>${p.date.slice(0,4)}</span> ${detail}</div>
 <h3${p.degree||p.id==='soil'||p.language==='tr'?' lang="tr"':''}>${recordLink(p,esc(p.title),'recordTitle')}</h3><p>${authorLine(p)}</p>
 ${p.degree?`<p>${t('Supervisor','Danışman')} · ${personLink(member(p.supervisor))}</p>`:''}
 ${short?'':tags(p.topics)}<div class="tools">${ex(url(p),ico('link',16)+linkName)}<button data-cite="${p.id}">${ico('copy',16)}${t('Copy citation','Künyeyi kopyala')}</button>
 <button data-ris="${p.id}">${ico('export',16)}RIS · EndNote</button><button data-bib="${p.id}">${ico('export',16)}BibTeX</button></div></div>${picture}</div></article>`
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

function updateQuery(){
 const args=query.toString();
 history.replaceState(null,'','#publications'+(args?'?'+args:''));
 showList()
}

const admissionPage=hu+'/akademik/enstituler/lisansustu-egitim-enstitusu/duyurular';
function outputCard(f,m){
 const p=m?papers.find(p=>p.members.includes(m.id)&&url(p)===m.work):study(f.study);
 if(!p)return '';
 return `<article class="project"><div class="kicker">${p.degree?degreeLabel(p.degree):t('Research output','Araştırma çıktısı')} · ${p.date.slice(0,4)}</div>
 <h3>${ex(url(p),esc(p.title))}</h3><p>${m&&m.id==='hasarikarci'?t('This work examines how changing the filter order shapes the transition between the low and high levels of an audio shelving filter.','Çalışmada, süzgeç mertebesinin bas ve tiz bölgeleri arasındaki geçişi nasıl biçimlendirdiği inceleniyor.'):m&&m.id==='fadilesen'?t('The team designed low-pass, high-pass and all-pass filters for remote sensing in the 3–30 kHz range.','Ekip, 3–30 kHz aralığında uzaktan algılama için alçak geçiren, yüksek geçiren ve tüm geçiren süzgeçler tasarladı.'):t(...f.highlight)}</p><div class="credits">${lineUp(p.members)}</div>
 <div class="tools">${outlet(url(p),t('Study','Çalışma'))}${researchLink(f)}</div></article>`
}

const expired=n=>n.until?n.until<today():n.date<new Date(Date.parse(today())-180*86400000).toISOString().slice(0,10);
const liveEvents=()=>calendar.filter(e=>e[2]>=today()).sort((a,b)=>a[1].localeCompare(b[1]));
const eventName=e=>t(e[4],e[5]);
function newsName(n){
 return t(...({graduate:['Graduate School','Lisansüstü Eğitim Enstitüsü'],seminar:['Seminar','Seminer'],publication:['Publication','Yayın'],transfer:['Technology transfer','Teknoloji transferi']}[n.category]))+' · '+n.date.slice(0,4)
}
// Keep links shared before ID-based routing valid even after a news item is inserted.
const historicalNews=['graduate-2027-spring','qualifying-2026-fall','tubitak-2209-2026','vlf-filters-2026','drone-2023'];
const newsIndex=slug=>news.findIndex(n=>n.id===(/^[0-9]+$/.test(slug)?historicalNews[Number(slug)]:slug));
function brief(n){
 return nav('news/'+n.id,`${dateBox(n.date)}<span><strong>${esc(n[lang])}</strong><small>${newsName(n)}</small></span>`,'newsrow')
}
function notice(n){
 const active=news[newsIndex(part)]===n;
 return `<details class="notice" id="announcement-${n.id}"${active?' open':''}><summary>${dateBox(n.date)}<span><strong>${esc(n[lang])}</strong><small>${newsName(n)}</small></span>${ico('plus',21)}</summary><div><p>${esc(t(n.descEn,n.descTr))}</p>
 <div class="tools">${outlet(n.link,t('Original announcement','Kaynak'))}${calendar.some(e=>e[3]===n.id)?browse('news/calendar',t('Calendar','Takvim')):''}${n.category==='transfer'?browse('projects',t('Technology transfer','Teknoloji transferi')):''}</div></div></details>`
}
function saveEvent(e){
 const next=new Date(Date.parse(e[2])+86400000).toISOString().slice(0,10);
 const fold=line=>{let a='',row='';for(const s of line){if(new TextEncoder().encode(row+s).length>74){a+=row+'\r\n ';row=''}row+=s}return a+row};
 const label=eventName(e).replace(/[\\;,]/g,'\\$&');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Harran Microelectronics//Academic Calendar//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
 `UID:${e[0]}-${e[1]}@harranemlab.github.io`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z')}`,
 'DTSTART;VALUE=DATE:'+e[1].replaceAll('-',''),'DTEND;VALUE=DATE:'+next.replaceAll('-',''),'SUMMARY:'+uni()+' · '+label,'URL:'+byID(news,e[3]).link,'TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR',''];
 downloadFile(lines.map(fold).join('\r\n'),'Harran-'+e[0]+'.ics','text/calendar')
}
function eventRow(e){
 return `<article class="event"><div>${dateBox(e[1])}</div><div><h3>${eventName(e)}</h3><p>${dateRange(e[1],e[2])}</p><div class="tools">${outlet(byID(news,e[3]).link,t('Official notice','Resmî duyuru'))}${e[2]>=today()?`<button data-ics="${e[0]}">${ico('calendar',17)}${t('Add to calendar','Takvime ekle')} (.ics)</button>`:''}</div></div></article>`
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

function stopSound(){
 if(activeAudio){activeAudio.close().catch(()=>{});activeAudio=null}
 if($('#listen'))$('#listen').innerHTML=ico('wave',17)+t('Play test noise','Deneme sesini çal')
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

function byYear(items){
 return [...new Set(items.map(p=>p.date.slice(0,4)))].sort().reverse().map(y=>[y,items.filter(p=>p.date.startsWith(y))])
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

function profileExtras(m){
 const related=initiatives.filter(a=>a.team.includes(m.id));
 return `${localLinks(m)}<div class="tools">${browse('highlights/'+m.id,t('Visual abstract','Görsel özet'))}${browse('students/msc?person='+m.id,t('MSc topic','Yüksek lisans konusu'))}${browse('students/phd?person='+m.id,t('PhD topic','Doktora konusu'))}</div><div class="tools">${browse('explorer?person='+m.id,t('Connections by field','Alanlara göre bağlantılar'))}</div>
 ${related.length?`<div class="minihead">${t('Potential collaborations','Olası iş birlikleri')}</div><div class="themes">${related.map(a=>browse('ideas/'+a.id,t(...a.name))).join('')}</div>`:''}`
}
function groupOverview(){
 const counts=[['members',people.length,t('Researchers','Araştırmacı')],['publications?kind=articles',papers.filter(x=>x.doi).length,t('Selected articles','Seçili makale')],['publications?kind=theses',papers.filter(x=>x.degree).length,t('Theses on record','Kayıtlı tez')],['projects',projects.length,t('Project examples','Proje örneği')],['national',universitiesTR.length,t('Universities in Türkiye¹','Yurt içi üniversite¹')],['world',linksAbroad.length,t('Institutions abroad¹','Yurt dışı kurum¹')]];
 return `<section class="wrap countband" aria-label="${t('Research in numbers','Sayılarla araştırma')}">
 <div class="leadline"><div class="kicker">${department()}</div><h2>${nav('members',t('Meet our team','Ekibimizi tanıyın')+ico('arrow',19),'featurelink')}</h2>
 <p>${t('Find a potential supervisor or collaborator by research interest.','Araştırma alanına göre danışman veya proje ortağı bulun.')}</p>
 <div class="tools">${fixedPage('matrix')}${fixedPage('roadmap')}${fixedPage('report')}</div>
 ${downloadLink('files/Research-partners-en.pdf',t('Research partner profile','İngilizce grup tanıtımı')+' · PDF')}</div>
 <div><div class="kicker">${t('Research in numbers','Sayılarla araştırma')}</div><div class="countrow">${counts.map(([k,n,label])=>nav(k,`<b>${n}</b><span>${label}</span>`)).join('')}</div>
 <small>¹ ${t('Affiliations in selected joint works, including preprints.','Ön baskılar dâhil seçili ortak çalışmalardaki kurumlar.')}</small></div></section>`
}
const groupWeek=()=>Math.floor((Date.parse(today())-Date.UTC(2026,11,21))/604800000);
const wrapIndex=(n,size)=>((n%size)+size)%size;

// Each discipline has its own illustrative drawing. These are decorative, not measured curves.
function fieldDrawing(id){
 const warm='#ffbb76',cool='#67ddff',white='#ecf8ff';
 const paths={
  analog:`<path d="M110 9h22m-11 0v9H99v17h22v30H99v17h22v9m-11 0h22M93 17v19m0 28v19M84 26H67v48h26M46 50h21m54 0h63"/>
   <circle cx="88.5" cy="26" r="4" stroke="${white}"/>
   <g fill="${white}" stroke="none"><circle cx="67" cy="50" r="2.8"/><circle cx="121" cy="50" r="2.8"/></g>
   <g stroke="${warm}"><path d="M15 40h10V26h13v14h10m135-14h10v14h14V26h13"/><circle cx="42" cy="50" r="3.5"/><circle cx="188" cy="50" r="3.5"/></g>
   <path d="M14 73h33l18 17m90-20h25l10 10h28m-62-48h12l19-19h32" opacity=".36" stroke-width="1.2"/>`,
  fractional:`<path d="M30 12v72h180M30 30h180M30 48h180M30 66h180M74 12v72m45-72v72m45-72v72m45-72v72" opacity=".3" stroke-width="1"/>
   <path d="M30 20C74 20 92 24 112 35S169 61 209 76" stroke-width="2.4"/>
   <path d="M30 20C82 20 99 21 117 29S154 62 173 83" stroke="${white}" stroke-dasharray="4 4"/>
   <path d="M30 20C67 20 84 26 114 33S179 47 209 53" stroke="${warm}" stroke-width="2.1"/>
   <g fill="${warm}" stroke="none"><circle cx="114" cy="33" r="3.1"/><circle cx="209" cy="53" r="3.1"/></g>`,
  rf:`<g stroke-width="1" opacity=".37"><ellipse cx="120" cy="50" rx="84" ry="39"/><ellipse cx="120" cy="50" rx="64" ry="29"/><ellipse cx="120" cy="50" rx="44" ry="19"/>
   <path d="M22 50h195M120 6v88M51 18l139 64M51 82l139-64"/></g>
   <path d="M120 50C59 10 28 13 28 50S59 90 120 50C181 10 212 13 212 50S181 90 120 50Z" fill="${cool}" fill-opacity=".12"/>
   <path d="M120 50C83 7 44 3 44 50S83 93 120 50C157 7 196 3 196 50S157 93 120 50Z" stroke="${white}" stroke-width="1.15" opacity=".8"/>
   <path d="M120 19v27m0 8v27" stroke="${warm}" stroke-width="3.5"/>
   <circle cx="120" cy="50" r="3.8" fill="${warm}" stroke="none"/>`,
  agriculture:`<g opacity=".65" stroke-width="1.25"><path d="M10 66h220M11 86l46-20M40 92l39-26M82 92l18-26M120 92V66m38 26-18-26m60 26-39-26m68 20-46-20"/><path d="M16 81h208M35 72h170" opacity=".55"/></g>
   <path d="M83 72V39m-13 0v17h26V39Z" fill="#0d3d66" stroke="${white}"/><path d="M78 47h10M83 32v7" stroke="${white}"/>
   <circle cx="83" cy="30" r="3.2" fill="${warm}" stroke="none"/>
   <path d="M75 23q8-8 16 0M68 17q15-14 30 0M62 12q21-20 42 0" stroke="${warm}" transform="translate(0 1) scale(1 .94)"/>
   <path d="M146 68V43q-22 0-28-20 23-1 28 20m0 12q3-27 37-28-6 26-37 28" fill="${cool}" fill-opacity=".14"/>
   <path d="M146 55l25-19M146 43l-17-13M23 66l16-13 19 6M176 63l30-15 22 12" stroke-width="1.1" opacity=".8"/>`,
  power:`<circle cx="42" cy="27" r="8" fill="${warm}" fill-opacity=".13" stroke="${warm}"/>
   <path d="M42 9v5m0 26v5M24 27h5m26 0h5M30 15l3 3m18 18 3 3M30 39l3-3m18-18 3-3" stroke="${warm}"/>
   <path d="M78 22h66l-20 45H58Z" fill="${cool}" fill-opacity=".08"/><path d="M94.5 22l-20 45m36.5-45-20 45m36.5-45-20 45M71.3 37h66M64.7 52h66" stroke-width="1.1"/>
   <path d="M91 67v14m-18 0h37m25-37h21m32 0h36" stroke="${white}"/>
   <path d="M156 28h32v32h-32ZM156 60l32-32" fill="#10395c"/><path d="M162 34h9m-9 4h5m6 14q2-5 5 0t5 0M195 44q4-14 8 0t8 0 8 0" stroke="${warm}" stroke-width="1.5"/>`,
  signals:`<g stroke-width="1.35"><rect x="23" y="15" width="70" height="70" rx="4"/><path d="M40 15v70M58 15v70M76 15v70M23 32h70M23 50h70M23 68h70" opacity=".58"/>
   <path d="M24 64l18-19 12 13 18-23 20 22v26H24Z" fill="${cool}" fill-opacity=".2"/><circle cx="48" cy="29" r="6" stroke="${warm}"/>
   <path d="M106 50h25m-7-7 7 7-7 7" stroke="${white}" stroke-width="2"/>
   <path d="M145 30V15h15m40 0h15v15m0 40v15h-15m-40 0h-15V70" stroke="${white}"/>
   <path d="M152 61h8V50h8V39h8v11h8V39h8V28h8v11h8v30h-56Z" fill="${cool}" fill-opacity=".3"/>
   <path d="M166 32h19v19h-19Z" stroke="${warm}" stroke-width="2"/></g>`
 };
 return `<svg class="areaDrawing" viewBox="0 0 240 100" aria-hidden="true" focusable="false" fill="none" stroke="${cool}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[id]||''}</svg>`
}

// The first field rotates weekly. The separate study series gives each researcher one turn.
const carouselItems=people.filter(m=>examples[m.id]);
let galleryOffset=0;
function featuredStudy(){
 const idx=wrapIndex(groupWeek()+galleryOffset,carouselItems.length);
 const m=carouselItems[idx],example=examples[m.id],p=study(example.paper);
 return `<div class="studyPrompt">
 <div class="kicker">${t('One study per researcher','Her araştırmacıdan bir çalışma')} · ${idx+1} / ${carouselItems.length}</div>
 <h2>${t(...example.question)}</h2>
 <p>${personLink(m,display(m)+ico('arrow',17),'textlink')}</p>
 </div><div class="studyAnswer">
 <p>${t(...example.result)}</p>
 <div class="tools">${recordLink(p,t('Publication record','Yayın kaydı'),'textlink')}${outlet(url(p),p.degree?t('Thesis','Tez'):t('Article','Makale'))}${shortCV(m)}</div></div>`
}
function studyToggleLabel(all){
 return ico(all?'book':'grid',18)+(all?t('Single study','Tek çalışmaya dön'):t('Show all eight studies','Sekiz çalışmayı birlikte göster'))
}
function studyTiles(){
 return [...carouselItems].sort(byFamilyName).map(m=>{
  const item=examples[m.id],p=study(item.paper);
  return `<article class="studyTile"><p>${personLink(m,bareName(m),'textlink')}</p>
   <h3>${t(...item.question)}</h3><div>${t(...item.result)}</div>
   ${recordLink(p,t('View the study','Çalışmayı incele')+ico('arrow',16),'textlink')}</article>`
 }).join('')
}
function groupFocus(){
 const first=wrapIndex(groupWeek(),fields.length),ordered=fields.slice(first).concat(fields.slice(0,first));
 return `<section class="wrap fieldIndex">${heading('research',t('Research areas','Araştırma alanları'),'grid')}
 <div class="fieldList">${ordered.map(f=>`<div class="areaModel">${researchLink(f,`
 <div class="fieldPlate">${fieldDrawing(f.id)}</div>
 <div class="fieldWords"><h3>${t(...f.name)}${ico('arrow',19)}</h3><p>${t(...f.proposal)}</p></div>`,'fieldTile')}${nav('scenes/'+f.id,ico('chip',17)+t('Explore in 3D','3B incele')+' · '+t(...shortAreas[f.id]),'sceneLink')}</div>`).join('')}</div>
 <div class="campusBar">${browse('reproduction',t('From a paper to an experiment','Yayından deneye'))}<button type="button" data-toggle-motion>${t('Reduce motion','Hareketi azalt')}</button></div>
 </section>
 <section class="studyBand" aria-label="${t('Studies by our researchers','Araştırmacılarımızın çalışmaları')}"><div class="wrap">
 <div class="seriesHead"><span>${t('Research in focus','Araştırmalardan örnekler')}</span>
 <button type="button" id="study-toggle" class="textlink" aria-expanded="false" aria-controls="study-grid">${studyToggleLabel(false)}</button></div>
 <div id="study-grid" hidden>${studyTiles()}</div>
 <div id="feature-frame" aria-live="polite" aria-atomic="true">${featuredStudy()}</div>
 <div class="studyFoot"><div class="slidebuttons">
 <button type="button" class="textlink" data-slide="-1" aria-controls="feature-frame">${ico('arrow',17)}${t('Previous','Önceki')}</button>
 <button type="button" class="textlink" data-slide="1" aria-controls="feature-frame">${t('Next','Sonraki')}${ico('arrow',17)}</button></div>
 <div class="tools">${browse('research/studies',t('All studies in this series','Dizideki tüm çalışmalar'))}${fixedPage('highlights')}${fixedPage('gallery')}</div></div>
 </div></section>`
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

const thesaurus=[
 ['filter','filters','filtering','filtre','filtreler','filtresi','suzgec','suzgecler','suzgeci','suzme','suzgeclerinin'],
 ['flexible','esnek','conformal','uyumlu'],['bending','bend','bukulme','bukum','twisting','burulma','deformations','deformation','sekil degistirme'],
 ['antenna','antennas','anten','antenler','antenin','anteni'],['sensor','sensors','sensorler','algilayici','algilayicilar','sensoru'],
 ['sensing','algilama'],['microwave','microwaves','mikrodalga'],['solar','gunes'],['fotovoltaik','photovoltaic','pv','solar module'],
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

const directory={
 studio:['Advanced experiments','İleri düzey deneyler','wave'],
 academy:['Research academy','Araştırma akademisi','cap'],
 reproduction:['Reproducibility centre','Yeniden üretilebilirlik merkezi','book'],
 instruments:['Circuit builder & instruments','Devre kurucu ve ölçü aletleri','wave'],
 scenes:['Interactive 3D models','Etkileşimli 3B modeller','chip'],
 desk:['Research tools','Araştırma araçları','book'],
 editor:['Content editor','İçerik yönetimi','book'],
 campus:['Virtual research campus','Sanal araştırma kampüsü','chip'],
 pathways:['Research questions and partners','Araştırma soruları ve ortaklar','network'],
 toolbox:['Engineering calculators','Mühendislik hesaplayıcıları','chip'],
 analysis:['CSV analysis and code','CSV analizi ve örnek kodlar','grid'],
 learning:['Student centre','Öğrenci merkezi','cap'],
 quality:['Content review','İçerik denetimi','book'],
 matrix:['Collaboration matrix','İş birliği matrisi','network'],
 workbench:['Interactive experiments','Etkileşimli deneyler','wave'],
 planner:['12-week study plan','12 haftalık çalışma planı','calendar'],
 explorer:['Research explorer','Araştırma ağı','network'],
 challenges:['Interdisciplinary challenges','Disiplinler arası araştırma soruları','wave'],
 methods:['Research methods','Araştırma yöntemleri','book'],
 glossary:['Engineering glossary','Mühendislik terimleri sözlüğü','book'],
 science:['Open science hub','Açık bilim merkezi','grid'],
 review:['Annual research review','Yıllık faaliyet raporu','calendar'],
 compare:['Compare projects and thesis topics','Proje ve tez konularını karşılaştır','grid'],
 faq:['International student FAQ','Uluslararası öğrenciler için sorular','cap'],
 activities:['Academic activities and awards','Akademik etkinlikler ve ödüller','calendar'],
 international:['International partnerships','Uluslararası proje ortaklıkları','network'],
 portfolio:['Research portfolio','Araştırma portföyü','grid'],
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
 updates:['Editor tools','Editör araçları','book'],
 national:['Collaborations in Türkiye','Türkiye’de iş birlikleri','pin'],
 finder:['Find a collaborator','Araştırmacı bul','search'],
 roadmap:['Research roadmap','Araştırma yol haritası','network'],
 report:['Annual research reports','Yıllık araştırma raporları','book'],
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
 [['Research','Araştırma'],['campus','pathways','explorer','challenges','methods','clusters','questions','research','highlights','publications','projects','roadmap','ideas','impact','report']],
 [['People and partners','Ekip ve ortaklıklar'],['matrix','expertise','members','finder','ecosystem','national','world','mentors','partners','industry','technical','international','portfolio','briefs','cases']],
 [['Resources','Kaynaklar'],['studio','instruments','scenes','desk','editor','reproduction','workbench','toolbox','analysis','quality','science','glossary','review','activities','archive','software','feeds','gallery','data','open','facilities','inventory','timeline','seminars','news','lab']],
 [['Get involved','Katılım'],['academy','visits','learning','students','planner','compare','faq','funding','stories','join','apply','contact','find','explore']]
];
function portalNav(){return primaryMenu()}
function portalHome(){
 const recent=news.filter(n=>n.date<=today()&&!expired(n));
 return `<div class="hero portalhero"><canvas id="die" aria-hidden="true"></canvas><div class="wrap">
 <div class="eyebrow">${uni()}</div><h1>${t('Microelectronics','Mikroelektronik')}<br><span>${t('Research Group','Araştırma Grubu')}</span></h1>
 <p>${t('We design circuits and sensors and analyse signals and images for health, agriculture and energy.','Sağlık, tarım ve enerji alanları için devreler ve algılayıcılar geliştiriyor, işaret ve görüntüleri çözümlüyoruz.')}</p>
 ${leaderLink()}
 <div class="actions">${nav('campus',t('Explore our campus','Kampüsü keşfet')+ico('arrow',18),'btn primary')}${fixedPage('studio',t('Virtual laboratory','Sanal laboratuvar'),'btn ghost')}</div></div></div>
 <div class="quickbar audience"><div class="wrap">${[['explorer','users','Research','Araştırma'],['academy','cap','Education','Eğitim'],['pathways','chip','Industry partnerships','Sanayi iş birliği']].map(([k,icon,a,b])=>nav(k,ico(icon,24)+t(a,b)+ico('arrow',18))).join('')}</div></div>
 ${groupFocus()}${groupOverview()}
 <section class="wrap homeNews"><div>${heading('publications',t('Recent articles','Son makaleler'),'book')}${papers.filter(p=>p.doi).slice(0,3).map(p=>`<article class="miniStory">${publishedVisuals[p.id]?figure(publishedVisuals[p.id]):''}<small>${p.date.slice(0,4)} · ${esc(p.journal)}</small><h3 lang="en">${recordLink(p,esc(p.title),'')}</h3></article>`).join('')}</div>
 <div>${heading('news',t('News and events','Haber ve etkinlikler'),'calendar')}${recent.slice(0,2).map(brief).join('')}${liveEvents().length?browse('news/calendar',t('Academic calendar','Akademik takvim')):''}
 </div></section>
 <div class="homeFoot"><div class="wrap tools">${fixedPage('reproduction')}${browse('activities/awards',t('Recognition','Ödüller'))}${fixedPage('timeline')}${fixedPage('feeds')}</div></div>`
}
const specialWords=[
 ['terahertz','thz'],['cell','cells','hucre','hucreleri','hucresi','hucrelerinin','hucrelerde','hucresinde'],
 ['algoritma','algoritmasi','algoritmalari','algoritmalar','algorithm','algorithms'],['nem','nemi','neminin','moisture'],['dizisi','dizileri','array','arrays'],
 ['design','designs','tasarim','tasarimi','tasarimlari','tasarlanmasi'],['vlf','very low frequency','cok dusuk frekans'],
 ['solar cell','gunes hucresi','fotovoltaik hucre'],['artificial intelligence','yapay zeka','ai'],['machine learning','makine ogrenmesi','ml'],
 ['integrated','tumlesik','entegre'],['devresi','devre','circuit'],['genetik','genetic'],['power','guc','gucu'],
 ['sensor','sensoru','sensorler','sensorleri','sensors','algilayici','algilayicilar'],['filter','filtre','suzgec','suzgecler','suzgeci'],
 ['gunes','solar'],['wheat','bugday'],['defect','kusur','kusur tespiti','kusurlar'],['izleme','takibi','tracking'],['shading','golgeleme','golgelenme'],
 ['supercapacitor','super kapasitor','superkapasitor'],['elektroluminesans','electroluminescence','el'],['analog','analogue']
];
const semanticTags={
 solar:'gunes hucresi solar cell deep learning ai machine learning electroluminescence',pvgan:'solar cell deep learning ai machine learning',busbar:'solar cell electroluminescence',drawings:'deep learning ai machine learning',forest:'machine learning decision tree karar agaci', flexible:'anten tasarimi',geometry:'anten tasarimi',vlf:'VLF',khn:'VLF', 'vlf-thesis':'VLF',genetic:'genetic algorithm',soil:'toprak nem sensoru supercapacitor', 'pv-thesis':'mppt photovoltaic shading',mos2:'thz mos2',graphene:'thz graphene grafen'
};
const flatTerms=value=>normalize(academicTerms(value)).replace(/[^a-z0-9]+/g,' ').trim();
function expandTerms(value){
 const full=' '+flatTerms(value)+' ',out=new Set(full.trim().split(' '));
 for(const words of [...vocabulary,...thesaurus,...specialWords]){
  if(words.some(w=>full.includes(' '+w+' ')))for(const w of words)for(const key of w.split(' '))out.add(key)
 }
 return [...out].join(' ')
}
function canonicalDOI(input){
 const match=String(input).trim().match(/^(?:(?:https?:\/\/(?:dx\.)?doi\.org\/)|doi\s*:\s*)?(10\.\d{4,9}\/[^\s?#]+)(?:[?#].*)?$/i);
 return match?match[1].toLowerCase():''
}
function termMatch(content,q){
 const doi=canonicalDOI(q);
 if(doi)return normalize(content).split(/\s+/).some(x=>canonicalDOI(x)===doi);
 const exact=normalize(content),flat=flatTerms(content),all=' '+expandTerms(content)+' ';
 return normalize(academicTerms(q)).split(/\s+/).filter(Boolean).every(word=>(!/^(?:s[12][12]|ai|rf|pv|el|ic|em|ml|rc|ac|dc|vlf|gan|iot|csv|thz|cmos)$/.test(word)&&exact.includes(word))||flatTerms(word).split(' ').every(w=>!w||flat.split(' ').includes(w)||all.includes(' '+w+' ')))
}
function smartMatch(p,words){
 const doi=canonicalDOI(words.join(' '));
 if(doi)return p.doi?.toLowerCase()===doi;
 const facts=[p.title,p.authors,p.journal,p.doi,p.issue,p.date,p.url,keywordSets[p.id],semanticTags[p.id],indexedTopics[p.id],...p.topics.flatMap(id=>field(id).name)].join(' ');
 return termMatch(facts,words.join(' '))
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

// These schematics illustrate a paper's method, distinct from a published figure.
function visualSummary(p){
 const m=people.find(person=>examples[person.id]?.paper===p.id);
 if(!m)return '';
 return `<figure class="methodSummary">${graphical(m)}<figcaption>${t('Illustration of the method','Yöntemin temsili çizimi')} · ${outlet(url(p),t('Source','Kaynak'))}</figcaption></figure>`
}

const mediaGroups={
 prototype:['Prototype','Prototip',['sensor','diagram']],measurement:['Measurement','Ölçüm',['discharge']],simulation:['Simulation','Benzetim',['gain','bending']],schematic:['Circuits','Devreler',['vlf','cmos']]
};

const portfolioSteps={
 'bap-19087':[['Biomedical signal conditioning','Biyomedikal işaretlerin süzülmesi'],['Simulate a second-order CMOS low-pass filter.','İkinci mertebe CMOS alçak geçiren süzgeci benzetimle incele.'],['Compare gain and cut-off frequency as the bias changes.','Kutuplama değiştikçe kazancı ve kesim frekansını karşılaştır.'],'gain'],
 wheat:[['Nitrogen uptake and biomass','Azot alımı ve biyokütle'],['Compare remote observations with measurements of wheat under two water regimes.','İki sulama koşulunda buğdaya ait uzaktan gözlemleri tarla ölçümleriyle karşılaştır.'],['Examine the reported relationships separately for irrigated and rainfed wheat.','Sulu ve yağışa bağlı tarım koşullarında bildirilen ilişkileri ayrı incele.']],
 drone:[['Agricultural spraying','Tarımsal ilaçlama'],['Follow the field trial and the university’s subsequent technology transfer report.','Saha denemesini ve üniversitenin sonraki teknoloji transferi haberini incele.'],['Trace the transition from the test flight to the company at Harran Teknokent.','Deneme uçuşundan Harran Teknokent bünyesindeki girişime uzanan süreci izle.']],
 conformal:[['Flexible microwave structures','Esnek mikrodalga yapıları'],['Apply different bending directions in an electromagnetic simulation.','Elektromanyetik benzetimde farklı bükülme yönlerini uygula.'],['Compare reflection and transmission curves with the flat structure.','Yansıma ve iletim eğrilerini düz yapıyla karşılaştır.'],'bending']
};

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

const seminarList=[
 ['2026-11-02',['TÜBİTAK 2209 project proposals','TÜBİTAK 2209 proje hazırlama semineri'],['University announcement','Üniversite duyurusu'],byID(news,'tubitak-2209-2026').link],
 ['2025-10-14',['Large language models and their future','Büyük dil modelleri ve geleceği'],['Computer Engineering · Prof. İbrahim Berkan Aydilek · Event report','Bilgisayar Mühendisliği · Prof. Dr. İbrahim Berkan Aydilek · Etkinlik haberi'],hu+'/akademik/lisans-programlarimiz/bilgisayar-muhendisligi/haberler/harran-universitesi-bilgisayar-muhendisligi-bolumunde-buyuk-dil-modelleri-llms-ve-gelecegi-konulu-seminer-duzenlendi'],
 ['2025-02-27',['Computing, software and artificial intelligence','Bilişim, yazılım ve yapay zekâ'],['Faculty of Engineering · Announcement date','Mühendislik Fakültesi · Duyuru tarihi'],hu+'/akademik/fakulteler/muhendislik-fakultesi/haberler/harran-universitesi-muhendislik-fakultesi-nde-bilisim-yazilim-ve-yapay-zeka-semineri-duzenleniyor']
];

const reportSet=()=>papers.filter(p=>p.doi&&p.date.startsWith('2026'));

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
// One exploratory project per teaching station. These are discussion ideas, not vacancies.
const undergraduateTopics=stations.map(station=>{
 const idea=projectIdeas.find(r=>r[0]===station.id&&r[1]==='ug');
 const m=member(station.person);
 const title=idea?.[2]||station.title,task=idea?.[3]||station.prompt;
 const corpus=[...title,...task,...(idea?.slice(4).flat()||[]),...choices.area[plans[m.id][0][0]],m.name,'undergraduate lisans proje project',study(station.paper).title,study(station.paper).doi].join(' ');
 return {m,station,title,task,idea,corpus}
});
const undergraduateRoute=m=>'students/ug?person='+m.id;
const topicInfo=(level,id)=>topicRecords.find(r=>r.degree===level&&r.m.id===id);
const degreeTag=d=>d==='phd'?t('PhD','Doktora'):t('MSc','Yüksek lisans');

const groupSite='https://harranemlab.github.io/microelectronics/';
const topicSlug=(level,id)=>`${lang}/students/${level}/${id}/`;
function qrShare(m,d=''){
 const name=d?`${lang}-${d}-${m.id}`:m.id,file=base+'qr/'+name+'.svg',label=d?t('Topic QR code','Konu karekodu'):t('Profile QR code','Profil karekodu');
 return `<details class="qrShare"><summary>${label}</summary><div><img src="${file}" alt="${esc(label+' · '+display(m))}" loading="lazy" width="162" height="162"><div>${downloadLink('qr/'+name+'.svg',t('Download QR code','Karekodu indir')+' · SVG')}<br><a class="study" href="${base+(d?topicSlug(d,m.id):'people/'+m.id+'/')}">${d?t('Open topic page','Konu sayfasını aç'):display(m)}</a></div></div></details>`
}
const topicDownloads=(d,m)=>`<div class="topicFiles"><div class="tools">${downloadLink('files/topics/'+d+'-'+m.id+'.pdf',t('Research proposal','Araştırma önerisi')+' · PDF (TR / EN)')}<a class="textlink" href="${base+topicSlug(d,m.id)}">${t('Topic page','Konu sayfası')}${ico('arrow',16)}</a></div>${qrShare(m,d)}</div>`;
const degreeRoute=(level,q)=>'students'+(level?'/'+level:'')+(q.toString()?'?'+q:'');
const topicResult=r=>`<a class="study" href="${base+topicSlug(r.degree,r.m.id)}">${degreeTag(r.degree)} · ${t(...r.row[2])}</a> <small> · ${display(r.m)}</small>`;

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

const byAbroad=m=>linksAbroad.filter(a=>study(a[4]).members.includes(m.id));
const sharedPaper=(a,b)=>papers.filter(p=>p.doi&&p.members.includes(a.id)&&p.members.includes(b.id));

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

const casebook=[
 ['agriculture','soil','mhsuzer',['Agriculture','Tarım'],['Maintaining a sensor link overnight','Gece boyunca ölçüm iletimi'],['Use the reported discharge curve to compare two reporting schedules under the same assumed load.','Aynı yük varsayımı altında iki iletim planını yayımlanan deşarj eğrisiyle karşılaştırın.'],['Hours above the cutoff voltage and readings delivered.','Kesim geriliminin üzerinde geçen süre ve iletilen ölçüm sayısı.']],
 ['signals','solar','nbesli',['Renewable energy','Yenilenebilir enerji'],['Detecting defects on unseen solar modules','Yeni güneş modüllerinde kusur tespiti'],['Hold out a complete production batch. Compare automatic cell inspection with independent expert labels.','Bir üretim partisini test için ayırın. Otomatik hücre denetimini bağımsız uzman etiketleriyle karşılaştırın.'],['Missed defects and false alarms per module.','Modül başına kaçırılan kusur ve yanlış alarm sayısı.']],
 ['analog','biomedical','fzadalar',['Biomedical electronics','Biyomedikal elektronik'],['Preserving a weak pulse in electrical interference','Girişim altında zayıf bir darbenin korunması'],['Apply synthetic pulses with controlled interference to the circuit model and vary the cut-off frequency.','Devre modeline kontrollü girişim içeren yapay darbeler uygulayın ve kesim frekansını değiştirin.'],['Waveform error, interference attenuation and power.','Dalga biçimi hatası, girişim zayıflatması ve güç.']],
 ['rf','flexible','ekremaltinozen',['Aerospace','Havacılık ve uzay'],['Fitting a flexible antenna to a curved skin','Esnek antenin eğri bir yüzeye uyarlanması'],['Use a partner-specified curvature and compare the flat antenna and bent antenna in a full-wave simulation.','Ortak kuruluşun verdiği eğrilik için düz ve bükülmüş antenleri tam dalga benzetiminde karşılaştırın.'],['Resonance shift and usable bandwidth versus curvature.','Eğriliğe bağlı rezonans kayması ve kullanılabilir bant genişliği.']],
 ['rf','resonator','ekremaltinozen',['Construction','Yapı teknolojileri'],['Resonator response to bending in a test coupon','Deney numunesinin eğilmesine rezonatörün yanıtı'],['Compare resonance with a displacement reference under repeated loading of a bench specimen. Start with an unloaded control.','Laboratuvar numunesini tekrarlı yükleyip rezonans değişimini referans yer değiştirmeyle karşılaştırın. Önce yüksüz kontrol ölçümü alın.'],['Repeatability and drift on the specimen. No structural safety rating.','Numunede tekrarlanabilirlik ve sürüklenme. Yapı güvenliği değerlendirmesi kapsam dışıdır.']],
 ['fractional','genetic','hasarikarci',['Electronics','Elektronik'],['Selecting components under tolerance limits','Tolerans sınırlarına göre eleman seçimi'],['Compare a genetic search with enumeration of a finite component catalogue. Keep the evaluation budget fixed.','Sonlu eleman kataloğundaki seçenekleri tek tek tarama ile genetik aramayı sabit değerlendirme bütçesi altında karşılaştırın.'],['Cut-off error, component count and tolerance sensitivity.','Kesim frekansı hatası, eleman sayısı ve tolerans duyarlılığı.']],
 ['power','inverters','kircay',['Power systems','Güç sistemleri'],['Sizing storage for variable generation','Değişken üretim için depolama boyutlandırması'],['Replay a load profile and assess two energy dispatch rules under the same inverter limit.','Bir yük profilini aynı evirici sınırı altında iki enerji yönetimi kuralıyla inceleyin.'],['Unmet energy, battery cycling and peak load.','Karşılanamayan enerji, batarya çevrimleri ve tepe yükü.']]
];

const pathwaysAfter=[
 ['vlf-thesis','khn',['From current-mode filters to very low frequencies','Akım modlu süzgeçlerden çok düşük frekanslara']],
 ['elin-thesis','biomedical',['Low-power biomedical filtering','Düşük güçlü biyomedikal süzme']],
 ['pv-thesis',null,['From solar power tracking to a joint doctorate','Güneş enerjisinde güç takibinden ortak danışmanlı doktoraya']]
];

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
// Optional portraits are released as a complete roster. Monograms keep all profiles consistent until then.
const approvedPortraits={};
function memberInitials(m){
 if(people.every(p=>approvedPortraits[p.id]===true))return `<img alt="" loading="lazy" class="memberPortrait" width="84" height="84" src="${base}portraits/${m.id}.webp">`;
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

const auditLink='https://github.com/harranemlab/harranemlab.github.io/actions/workflows/microelectronics-audit.yml';
const lastValidation='2027-01-01';
const reportYears=['2026'];

const datasetEntries=[
 ['discharge',['Dark discharge · Eight points from Figure 5','Karanlıkta deşarj · Şekil 5’ten sekiz nokta'],
 ['The journal lists CC BY 4.0 from 2025. No separate licence has been confirmed for these transcribed 2023 data. Check with the rights holder before reuse.','Dergi 2025 tarihli CC BY 4.0 lisansı belirtiyor. 2023 tarihli şekilden aktarılan değerler için ayrıca lisans doğrulanmadı. Yeniden kullanım koşullarını hak sahibiyle görüşün.']],
 ['national',['Co-authorship in Türkiye','Türkiye’de ortak yazarlık'],['Affiliations and publication details from the sources linked in each row. No separate dataset licence has been issued by the group.','Kurum ve yayın bilgileri her satırdaki kaynaktan derlendi. Grup bu veri kümesi için ayrıca lisans yayımlamadı.']],
 ['catalogue',['Selected articles and theses','Seçili makale ve tezler'],['Bibliographic records with DOI or thesis links. Refer to each original source for reuse terms. No separate licence is specified.','DOI veya tez bağlantısı içeren bibliyografik kayıtlar. Kullanım koşulları için özgün kaynaklara bakın. Ayrı lisans belirtilmedi.']]
];

function realFigures(){
 const labels={sensor:['Solar-powered soil sensor','Güneş enerjili toprak nem sensörü'],cmos:['Biomedical filter circuit','Biyomedikal süzgeç devresi'],bending:['Bending a resonator','Rezonatörün bükülmesi']};
 return `<section class="qGrid three">${Object.entries(labels).map(([id,label])=>{const p=study(figures[id][0]);return `<article class="qCard articlePic">${figure(id)}${methodBadge(p)}<h3>${outlet(url(p),t(...label))}</h3></article>`}).join('')}</section>`
}
function quickNavigation(){
 return `<div class="pocket" role="navigation" aria-label="${t('Quick links','Hızlı erişim')}">${[
 ['home','chip','Home','Ana sayfa'],['find','search','Search','Ara'],['publications','book','Papers','Yayınlar'],['portfolio','grid','Portfolio','Portföy']
 ].map(([key,icon,en,tr])=>nav(key,ico(icon)+t(en,tr),'',page===key)).join('')}</div>`
}
function verificationStamp(){
 return `<div class="wrap qStamp"><button type="button" data-toggle-motion>${t('Reduce motion','Hareketi azalt')}</button><span>${t('Last technical check','Son teknik doğrulama')} · <time datetime="${lastValidation}">${fullDate(lastValidation)}</time></span>${nav('archive')}${fixedPage('quality')}${fixedPage('updates',t('Editor tools','Editör araçları'))}</div>`+quickNavigation()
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

const engineeringInputs={
 soil:[['Solar exposure and a sampling schedule','Güneşlenme bilgisi ve ölçüm takvimi'],['Transmission schedule and power budget','İletim takvimi ve güç bütçesi']],
 solar:[['Labelled images and module identifiers','Etiketli görüntüler ve modül kimlikleri'],['Independent test report by module','Modül bazında bağımsız test raporu']],
 biomedical:[['Synthetic signal and interference profile','Yapay işaret ve girişim özellikleri'],['Noise and pulse-timing error curves','Gürültü ve darbe zamanlama hatası eğrileri']],
 flexible:[['Antenna dimensions and bend radii','Anten boyutları ve bükülme yarıçapları'],['Frequency shift by mounting condition','Montaj koşuluna göre frekans kayması']],
 resonator:[['Sample geometry and reference measurements','Numune geometrisi ve referans ölçümleri'],['Sensitivity curves and uncertainty table','Duyarlılık eğrileri ve belirsizlik tablosu']],
 genetic:[['Component series and tolerance limits','Eleman serileri ve tolerans sınırları'],['Candidate component lists and sensitivity rankings','Aday eleman listeleri ve duyarlılık sıralaması']],
 inverters:[['Load and generation time series','Yük ve üretim zaman serileri'],['Storage scenarios and unmet demand','Depolama senaryoları ve karşılanamayan talep']]
};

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

const feedPath=(k,l)=>'feeds/'+k+'-'+l+'.xml';
const sectionGroups=[
 ['home',[]],
 ['research',['campus','explorer','studio','instruments','scenes','desk','facilities','roadmap']],
 ['members',['finder','matrix','expertise','ecosystem','mentors','stories','activities']],
 ['publications',['reproduction','review','science','impact','archive','data','quality']],
 ['projects',['pathways','ideas','portfolio','briefs','technical','industry','cases']],
 ['national',['international','world','partners','visits']],
 ['join',['academy','learning','students','planner','compare','faq','funding','apply','news','contact','explore']]
];
function labelForNav(k){
 const names={reproduction:['Paper to experiment','Yayından deneye'],pathways:['Find a partner','Ortak bul'],campus:['Virtual campus','Sanal kampüs'],studio:['Advanced lab','İleri laboratuvar'],academy:['Academy','Akademi'],toolbox:['Calculators','Hesaplayıcılar'],analysis:['CSV and code','CSV ve kodlar'],planner:['Build a study plan','Çalışma planı oluştur'],compare:['Compare topics','Konuları karşılaştır'],national:['Collaborations','İş birlikleri'],join:['Join us','Bize katılın'],'students/msc':['MSc topics','Yüksek lisans konuları'],'students/phd':['PhD topics','Doktora konuları'],explore:['All pages','Tüm sayfalar']};
 return names[k]?t(...names[k]):titleFor(k)
}
function primaryMenu(){
 const shortcuts='<div class="mobileShortcuts">'+['studio','campus','academy','find'].map((k,i)=>nav(k,ico(['wave','chip','cap','search'][i],18)+[t('Experiments','Deneyler'),t('Campus','Kampüs'),t('Academy','Akademi'),t('Search','Ara')][i])).join('')+'</div>';
 return shortcuts+sectionGroups.map(([key,items])=>{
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

// Programmes and ideas are separate from awarded projects. Dates follow the official call pages.
const partnerRoutes=[
 {id:'exchange',kind:'mobility',name:['MSCA Staff Exchanges 2027','MSCA Personel Değişimi 2027'],labels:'MSCA staff exchanges mobility secondment personel değişimi',areas:['agriculture','signals','rf'],team:['mhsuzer','nbesli','ekremaltinozen'],start:'2026-12-15',end:'2027-04-13',official:'https://marie-sklodowska-curie-actions.ec.europa.eu/funding/msca-staff-exchanges-2027',
 goal:['Compare field sensors during staff exchanges between a university and a technology company.','Bir üniversite ve teknoloji şirketi arasında personel değişimi yaparak tarla sensörlerini karşılaştıralım.'],
 offer:['Field telemetry, sensor modelling and image analysis.','Saha verilerinin kablosuz iletimi, sensör modelleme ve görüntü çözümleme.'],
 need:['An industrial host and academic partners able to repeat measurements at another site.','Personel ağırlayabilecek bir sanayi kuruluşu ve ölçümleri başka bir sahada tekrarlayabilecek akademik ortaklar.']},
 {id:'horizon',kind:'project',name:['Horizon Europe','Ufuk Avrupa'],labels:'Horizon Europe cluster digital industry energy RIA innovation',areas:['signals','power','analog'],team:['nbesli','kircay','hasarikarci'],official:'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe_en',
 goal:['Test whether the same inspection method detects faults on photovoltaic modules from different manufacturers.','Aynı denetim yönteminin farklı üreticilerin fotovoltaik modüllerindeki kusurları bulup bulamadığını sınayalım.'],
 offer:['Image classification, optimisation and power conversion models.','Görüntü sınıflandırma, eniyileme ve güç dönüşümü modelleri.'],
 need:['A photovoltaic manufacturer with labelled images and an independent testing centre.','Etiketli görüntü sağlayabilecek bir fotovoltaik modül üreticisi ve bağımsız test merkezi.']},
 {id:'cost',kind:'network',name:['COST Actions','COST Aksiyonları'],labels:'COST working group network ağ çalışma grubu',areas:['rf','fractional'],team:['ekremaltinozen','fadilesen'],official:'https://tubitak.gov.tr/tr/destekler/uluslararasi-birlikleri/coklu-birligi-programlari/cost-bilim-ve-teknolojide-avrupa-isbirligi',
 goal:['Join a relevant working group to agree on a common resonator test protocol.','İlgili bir çalışma grubunda rezonatörler için ortak bir sınama protokolü hazırlayalım.'],
 offer:['Resonator models and comparisons of fractional-order circuit responses.','Rezonatör modelleri ve kesir mertebeli devrelerin frekans yanıtlarının karşılaştırılması.'],
 need:['A working group on metrology and labs with independent calibration facilities.','Ölçüm bilimi çalışan bir grup ve bağımsız kalibrasyon yapabilen laboratuvarlar.']},
 {id:'erasmus',kind:'mobility',name:['Erasmus+ staff mobility','Erasmus+ personel hareketliliği'],labels:'Erasmus plus teaching training ziyaret ders verme eğitim alma',areas:['analog','fractional'],team:['fzadalar','fadilesen','kircay'],official:'https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-1/higher-education-mobility-projects',
 goal:['Plan a teaching or training visit on biomedical circuits with the two international offices.','İki kurumun uluslararası ofisleriyle biyomedikal devreler üzerine ders verme veya eğitim alma ziyareti planlayalım.'],
 offer:['Teaching examples on low-power readout and tunable filters.','Düşük güçlü okuma devreleri ve ayarlanabilir süzgeçler üzerine ders örnekleri.'],
 need:['A host department with circuit design courses or measurement training.','Devre tasarımı dersi veya ölçüm eğitimi sunan bir ev sahibi bölüm.']},
 {id:'tubitak',kind:'project',name:['TÜBİTAK 1071 · International R&D','TÜBİTAK 1071 · Uluslararası Ar-Ge'],labels:'ikili çok taraflı bilateral multilateral TÜBİTAK 1071',areas:['rf','agriculture'],team:['ekremaltinozen','mhsuzer'],official:'https://tubitak.gov.tr/tr/destekler/akademik/uluslararasi-destek-programlari/1071-uluslararasi-isbirligi-projeleri-destek-programi',
 goal:['Select a bilateral or multilateral call and compare microwave sensing under two climates.','İkili veya çok taraflı bir çağrı seçerek mikrodalga algılamayı iki iklimde karşılaştıralım.'],
 offer:['Electromagnetic modelling and embedded data acquisition.','Elektromanyetik modelleme ve gömülü sistemlerle veri toplama.'],
 need:['A partner in an eligible country with reference samples and environmental test facilities.','Çağrıya uygun bir ülkede referans numunelere ve çevresel test altyapısına sahip ortak.']},
 {id:'postdoc',kind:'career',name:['MSCA Postdoctoral Fellowships 2027','MSCA Doktora Sonrası Bursları 2027'],labels:'MSCA postdoc postdoctoral araştırmacı burs fellowship',areas:['rf','signals'],team:['ekremaltinozen','hasarikarci'],start:'2027-04-07',end:'2027-09-08',provisional:true,official:'https://marie-sklodowska-curie-actions.ec.europa.eu/funding/msca-postdoctoral-fellowships-2027',
 goal:['Develop a fellowship idea on separating material properties from bending in microwave measurements.','Mikrodalga ölçümlerinde malzeme özellikleri ile bükülmenin etkilerini ayrıştıran bir burs önerisi geliştirelim.'],
 offer:['Flexible resonator modelling and parameter optimisation.','Esnek rezonatör modelleme ve parametre eniyilemesi.'],
 need:['A prospective fellow with experience in inverse problems and uncertainty analysis.','Ters problemler ve belirsizlik çözümlemesinde deneyimli doktora sonrası araştırmacı adayı.']},
 {id:'doctorate',kind:'career',name:['MSCA Doctoral Networks 2027 · Joint Doctorates','MSCA Doktora Ağları 2027 · Ortak doktora'],labels:'joint doctorates doctoral network ortak doktora',areas:['analog','power','signals'],team:['kircay','nbesli','fzadalar'],start:'2027-05-26',end:'2027-11-23',provisional:true,official:'https://marie-sklodowska-curie-actions.ec.europa.eu/funding/msca-doctoral-networks-2027',
 goal:['Design a joint doctoral training programme on low-power electronics and sensor data.','Düşük güçlü elektronik ve sensör verileri üzerine ortak bir doktora eğitim programı tasarlayalım.'],
 offer:['Circuit modelling, signal analysis and research supervision proposals.','Devre modelleme, işaret çözümleme ve ortak danışmanlık önerileri.'],
 need:['Degree-awarding institutions to agree on joint supervision, training and assessment.','Ortak danışmanlık, eğitim ve değerlendirme usullerini belirleyecek doktora derecesi veren kurumlar.']}
];
const partnershipKinds={all:['All routes','Tümü'],project:['Joint projects','Ortak projeler'],mobility:['Mobility','Hareketlilik'],network:['Networks','Ağlar'],career:['Doctoral & postdoctoral','Doktora ve sonrası']};
const shortAreas={rf:['RF and microwave','RF ve mikrodalga'],analog:['Analog ICs','Analog devreler'],power:['Power electronics','Güç elektroniği'],fractional:['Fractional order','Kesir mertebeli devreler'],signals:['Signal and image analysis','İşaret ve görüntü işleme'],agriculture:['Smart agriculture','Akıllı tarım']};
const dateWindow=(r,day=today())=>!r.end?'guide':day>r.end?'past':r.provisional?'indicative':day<r.start?'future':day===r.end?'deadline':'current';

// Each entry references existing catalogue IDs. No inferred new authors or facilities.
// Six proposed studies. Each field occurs twice. Author credits come only from the source publications.
const groupChallenges=[
 {id:'pulse',areas:['analog','signals'],refs:['biomedical','solar'],
 title:['Biomedical pulse detection','Biyomedikal darbe algılama'],
 question:['Can a low-power filter preserve the timing of weak pulses under interference?','Düşük güçlü bir süzgeç, girişim altında zayıf darbelerin zamanlamasını koruyabilir mi?'],
 test:['Vary the filter bandwidth with identical synthetic pulses. Train a detector on one noise range and test it on a different range.','Aynı yapay darbelerle süzgecin bant genişliğini değiştirin. Bir gürültü aralığında eğitilen algılayıcıyı başka bir aralıkta sınayın.'],
 need:['Circuit simulator and labelled pulse trains','Devre benzetim yazılımı ve etiketli darbe dizileri'],
 result:['A curve of timing error versus power consumption at a fixed false alarm rate.','Sabit yanlış alarm oranında güç tüketimine göre zamanlama hatası eğrisi.']},
 {id:'night',areas:['agriculture','power'],refs:['soil','inverters'],
 title:['Energy autonomy in the field','Tarla sensörlerinde enerji bağımsızlığı'],
 question:['Which sampling schedule keeps a sensor collecting data until sunrise?','Hangi örnekleme planı sensörün gün doğumuna kadar veri toplamasını sağlar?'],
 test:['Compare fixed and voltage-dependent sampling on the same load profile. Record gaps in the data during successive nights.','Aynı yük koşullarında sabit aralıklı ve gerilime bağlı örneklemeyi karşılaştırın. Ardışık gecelerdeki veri kayıplarını kaydedin.'],
 need:['Sensor node, current logger and repeatable solar input','Sensör düğümü, akım kaydedici ve yinelenebilir güneşlenme koşulları'],
 result:['A sampling schedule with a measured energy budget and data coverage.','Ölçüme dayalı enerji bütçesi ve veri kapsama oranıyla birlikte bir örnekleme planı.']},
 {id:'synthesis',areas:['analog','fractional'],refs:['genetic','multi'],
 title:['Learning-assisted circuit design','Öğrenme destekli devre tasarımı'],
 question:['Can a surrogate model reduce the number of simulations needed to tune a fractional-order filter?','Bir vekil model, kesir mertebeli bir süzgecin ayarı için gereken benzetim sayısını azaltabilir mi?'],
 test:['Train on a subset of component values. Compare with a genetic search using an equal budget, then verify both designs in a circuit simulator.','Eleman değerlerinin bir alt kümesiyle modeli eğitin. Aynı hesaplama bütçesiyle genetik arama yapın ve iki tasarımı da devre benzetimiyle doğrulayın.'],
 need:['Component library, circuit simulator and optimisation code','Devre elemanı kütüphanesi, benzetim yazılımı ve eniyileme kodu'],
 result:['A comparison of cut-off error, simulation count and tolerance sensitivity.','Kesim frekansı hatası, benzetim sayısı ve tolerans duyarlılığının karşılaştırması.']},
 {id:'pv-scan',areas:['power','signals'],refs:['pv-thesis','solar'],
 title:['Photovoltaic inspection and control','Fotovoltaik sistemlerde denetim ve kontrol'],
 question:['Can panel images help a controller decide when to scan for a new maximum power point?','Panel görüntüleri, denetleyicinin yeni bir maksimum güç noktası için ne zaman tarama yapacağına karar vermesini sağlayabilir mi?'],
 test:['Synchronise images and power traces. Compare image-triggered scans with periodic scans on previously unseen shading sequences.','Görüntüleri ve güç kayıtlarını eş zamanlı alın. Görüntüye bağlı tarama ile dönemsel taramayı yeni gölgelenme dizilerinde karşılaştırın.'],
 need:['Labelled images and time-aligned power measurements','Etiketli görüntüler ve zamanları eşleştirilmiş güç ölçümleri'],
 result:['A comparison of net energy harvested after accounting for scan losses.','Tarama kayıpları hesaba katıldıktan sonra elde edilen net enerjinin karşılaştırması.']},
 {id:'telemetry',areas:['rf','agriculture'],refs:['flexible','soil'],
 title:['Reliable wireless field measurements','Sahada güvenilir kablosuz ölçüm'],
 question:['How does antenna mounting affect the reliability of a field sensor link?','Antenin montaj biçimi saha sensörünün haberleşme güvenilirliğini nasıl etkiler?'],
 test:['Test a frequency-matched antenna on flat and curved supports at the same distance, transmit power and orientation.','İletim frekansına uygun bir anteni düz ve eğri yüzeylerde aynı uzaklık, verici gücü ve yönelimle sınayın.'],
 need:['Compatible radio nodes, antenna fixtures and packet logs','Uyumlu haberleşme düğümleri, anten tutucuları ve paket kayıtları'],
 result:['Packet delivery and energy per successful transmission for each mounting condition.','Her montaj türü için paket teslim oranı ve başarılı iletim başına enerji.']},
 {id:'phase',areas:['fractional','rf'],refs:['khn','resonator'],
 title:['Fractional-order filters for sensing','Algılama için kesir mertebeli süzgeçler'],
 question:['Does a fractional-order fit improve the prediction of a resonator’s phase response?','Kesir mertebeli bir model rezonatörün faz yanıtını daha doğru öngörebilir mi?'],
 test:['Fit integer- and fractional-order models to the same trace. Compare phase errors at frequencies excluded from fitting.','Aynı eğriye tam ve kesir mertebeli modeller uydurun. Uydurmada kullanılmayan frekanslardaki faz hatalarını karşılaştırın.'],
 need:['Complex frequency responses and model fitting software','Karmaşık frekans yanıtları ve model uydurma yazılımı'],
 result:['A phase error table and the range in which each model is reliable.','Faz hatası tablosu ve her modelin güvenilir olduğu çalışma aralığı.']}
];

const portfolioAreas=[
 ['analog',['biomedical','sinh'],'bio'],
 ['fractional',['multi','cheby'],'resonance'],
 ['rf',['resonator','flexible'],'readout'],
 ['agriculture',['soil','nitrogen'],'soil'],
 ['power',['inverters','pv-thesis'],'solar'],
 ['signals',['solar','pvgan'],'solar']
];
const selectedAreas=()=>portfolioAreas.filter(([id])=>param('areas').split(',').includes(id));

const packCount=list=>list.length?t(list.length+(list.length===1?' page':' pages')+' · '+(list.length*2)+' records',list.length+' sayfa · '+(list.length*2)+' çalışma'):t('Choose an area to preview.','Önizleme için alan seçin.');

// Assemble the selected, pre-typeset pages and their shared font resources only.

const vocabulary=[
 ['s11','reflection coefficient','yansima katsayisi','geri donus kaybi','return loss'],
 ['s21','iletim katsayisi','transmission coefficient','insertion loss','araya girme kaybi'],
 ['low power','low-power','dusuk guc','dusuk guclu','ultra dusuk guclu'],
 ['pv','photovoltaic','fotovoltaik','solar module'],
 ['mppt','maximum power point tracking','maksimum guc noktasi takibi','maksimum guc noktasi izleme'],
 ['inverse problem','inverse problems','ters problem','ters problemler','ters cozum','inverse modelling','inverse modeling','parameter estimation','parametre kestirimi'],
 ['fractional order','fractional-order','kesir mertebeli','kesirli','kesirli dereceli','fractional'],
 ['resonator','rezonator','rezonatorun','rezonatorler'],['antenna','antennas','anten','antenler'],
 ['microwave','mikrodalga'],['sensing','algilama'],['integrated circuit','tumlesik devre','integrated circuits','tumlesik devreler'],
 ['rf','radio frequency','radyo frekansi'],['dataset','data set','veri kumesi','veri seti'],
 ['software','yazilim','kaynak kod','source code','betik','script'],['discharge','desarj'],
 ['energy management','enerji yonetimi','guc yonetimi'],['wireless','kablosuz']
];
const indexedTopics={resonator:'S11 S21 resonator microwave',flexible:'S11 antenna',biomedical:'low power CMOS',sinh:'low power',soil:'solar power energy management embedded sensor',inverters:'energy management',khn:'fractional order',vlf:'VLF filter','pv-thesis':'MPPT PV',cheby:'fractional order',multi:'fractional order',solar:'PV',busbar:'PV',pvgan:'PV'};
function academicTerms(value){
 return String(value).normalize('NFKC').replace(/\b[sS]\s*(?:[_({\[]\s*)?([12])\s*[,._ ]?\s*([12])\b[)}\]]?/g,'s$1$2 ').trim()
}

// Optional counters stay in this browser. Only these fixed categories can be stored.
const usageKey='hu.microelectronics.counters.v1';
const usageLabels={
 experiment:['Experiments','Deneyler'],learn:['Study tools','Öğrenci araçları'],record:['Publication views','Yayın görüntülemeleri'],
 network:['Research network','Araştırma ağı'],download:['Downloads','İndirmeler'],source:['Publisher links','Yayıncı bağlantıları']
};
function usageTotals(){
 let raw;
 try{raw=JSON.parse(getStored(usageKey))}catch{return null}
 if(!raw||raw.enabled!==true)return null;
 return Object.fromEntries(Object.keys(usageLabels).map(k=>[k,Number.isSafeInteger(raw[k])&&raw[k]>0?raw[k]:0]))
}
function countUsage(id){
 if(!Object.hasOwn(usageLabels,id))return;
 const values=usageTotals();
 if(values)setStored(usageKey,JSON.stringify({...values,enabled:true,[id]:values[id]+1}))
}
function eventData(event){
 const key={publication_view:'record',publication_source:'source',citation_download:'download',pdf_download:'download',data_download:'download'}[event];
 if(key)countUsage(key)
}
function bindPreferences(){
 const key='hu.microelectronics.motion';
 const update=mode=>{
  document.documentElement.dataset.motion=mode;
  for(const b of $$('[data-toggle-motion]')){
   b.textContent=mode==='off'?t('Enable motion','Hareketi aç'):t('Reduce motion','Hareketi azalt');
   b.onclick=()=>{const next=mode==='off'?'on':'off';setStored(key,next);update(next)}
  }
 };
 update(getStored(key)||(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'off':'on'));
 if(['studio','workbench','toolbox','analysis','lab','bench'].includes(page))countUsage('experiment');
 if(['learning','academy','planner'].includes(page))countUsage('learn');
 if(['pathways','explorer','campus','matrix'].includes(page))countUsage('network')
}
function localStats(){
 const totals=usageTotals();
 return `<details class="localStats"><summary>${t('Usage on this device','Bu cihazdaki kullanım')}</summary>
  <p>${t('Optional counts for this browser only. No names, identifiers, dates, searches or files are collected. Nothing is sent to a server. Turning the counter off clears it.','Sayaç isteğe bağlıdır ve yalnızca bu tarayıcıdaki kullanımı gösterir. İsim, kimlik, tarih, arama veya dosya bilgisi kaydedilmez. Sunucuya veri gönderilmez. Sayacı kapatınca kayıtlar silinir.')}</p>
  <label><input type="checkbox" id="usageOpt"${totals?' checked':''}> ${t('Count activity on this device','Bu cihazdaki hareketleri say')}</label>
  <div id="usageTable" aria-live="polite"></div></details>`
}
function bindLocalStats(){
 const opt=$('#usageOpt');
 const render=()=>{
  const data=usageTotals();
  opt.checked=!!data;
  $('#usageTable').innerHTML=data?`<dl>${Object.entries(data).map(([k,n])=>`<div><dt>${t(...usageLabels[k])}</dt><dd>${n}</dd></div>`).join('')}</dl><button class="textlink" id="usageCsv">${t('Export totals','Toplamları indir')} · CSV</button>`:t('Counter off','Sayaç kapalı');
  if(data)$('#usageCsv').onclick=()=>downloadCSV([['category','events'],...Object.entries(data)],'local-use')
 };
 opt.onchange=()=>{
  if(opt.checked)setStored(usageKey,'{"enabled":true}');
  else try{localStorage.removeItem(usageKey)}catch{}
  render()
 };render()
}
function trackChoice(target){
 const b=target.closest('a,button');if(!b)return;
 const format=b.dataset.ris?'ris':b.dataset.bib?'bib':b.id==='allbib'?'bib':b.id==='allris'?'ris':null;
 if(format){eventData('citation_download',b.dataset.bib||b.dataset.ris,format,b.id?selection().length:1);return}
 if(!b.matches('a[href]'))return;
 let u;try{u=new URL(b.href)}catch{return}
 if(!['http:','https:'].includes(u.protocol))return;
 const remote=papers.find(p=>url(p)===u.href);
 if(remote){eventData('publication_source',remote.id);return}
 if(u.origin!==location.origin)return;
 const ext=u.pathname.split('.').pop().toLowerCase();
 if(ext==='pdf')eventData('pdf_download','','pdf');
 else if(['zip','csv','json','mjs','js','cjs'].includes(ext))eventData('data_download','',ext);
 else if(['ris','bib'].includes(ext))eventData('citation_download','',ext,papers.length)
}

function outline(){
 const main=$('#main'),host=main.querySelector('.wrap.inner');
 if(!host||['home','find','explorer','instruments','scenes','desk','studio','academy','reproduction','pathways','campus','workbench','toolbox','analysis','learning','quality','planner','matrix','compare','review','lab','bench','apply','portfolio','updates','publications'].includes(page))return;
 const headings=Array.from(host.querySelectorAll('h2')).filter(h=>!h.closest('details,[hidden]')&&h.textContent.trim().length>0);
 if(headings.length<3)return;
 const navEl=document.createElement('nav');navEl.className='pageOutline';navEl.setAttribute('aria-label',t('On this page','Bu sayfada'));
 navEl.innerHTML=`<details><summary>${ico('book',17)} ${t('On this page','Bu sayfada')} <span>${headings.length}</span></summary><div>${headings.map((h,i)=>`<button type="button" data-jump="${i}">${esc(h.textContent.trim())}</button>`).join('')}</div></details><button type="button" data-print>${ico('export',16)} ${t('Print / PDF','Yazdır / PDF')}</button>`;
 host.prepend(navEl);const menu=navEl.querySelector('details');
 navEl.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  menu.open=false;
  if(b.hasAttribute('data-print')){window.print();return}
  const h=headings[Number(b.dataset.jump)];if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start'})}
 };
 navEl.onkeydown=e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}};
 navEl.onfocusout=e=>{if(e.relatedTarget&&!navEl.contains(e.relatedTarget))menu.open=false}
}
function enhanceView(){
 if(page==='portfolio')bindPortfolio();
 if(page==='updates')bindEditor();
 if(page==='publications'&&study(part))eventData('publication_view',part);
 outline();
 const area=$('#main .wrap.inner');
 if(area&&!area.querySelector('.pageOutline')&&!['report','apply','bench','lab','instruments','scenes','desk','editor','studio','academy','reproduction','pathways','campus','updates','explorer','matrix','workbench','analysis','quality','toolbox','learning'].includes(page)){
  const bar=document.createElement('div');bar.className='standPrint';
  bar.innerHTML=`<button class="textlink" type="button">${ico('export',16)} ${t('Print / PDF','Yazdır / PDF')}</button>`;
  bar.querySelector('button').onclick=()=>window.print();area.append(bar)
 }
}

menus.bench=['Advanced experiments','İleri uygulamalar'];
const views={
 instruments:()=>instrumentsKit.render(),scenes:()=>scenesKit.render(),desk:()=>deskKit.render(),editor:()=>editorKit.render(),
 studio:()=>studioPage(),academy:()=>academyPage(),reproduction:()=>reproductionPage(),campus:()=>campusPage(),pathways:()=>pathwaysPage(),
 toolbox:()=>toolboxPage(),analysis:()=>analysisPage(),learning:()=>learningPage(),quality:()=>qualityPage(),
 matrix:()=>matrixPage(),workbench:()=>workbenchPage(),planner:()=>roadmapPage(),
 explorer:()=>explorerPage(),challenges:()=>challengesPage(),activities:()=>activitiesPage(),
 compare:()=>comparePage(),faq:()=>faqPage(),
 methods:()=>methodsPage(),glossary:()=>glossaryPage(),science:()=>sciencePage(),review:()=>reviewPage(),
 portfolio:()=>portfolioPage(),
international:()=>internationalPage(),
clusters:()=>clustersPage(),
technical:()=>technicalPage(),
briefs:()=>briefsPage(),
software:()=>softwarePage(),
feeds:()=>rssPage(),
questions:()=>questionPage(),
expertise:()=>expertisePage(),
visits:()=>visitingPage(),
archive:()=>annualArchive(),
ecosystem:()=>ecosystem(),
funding:()=>funding(),
cases:()=>sectorCases(),
inventory:()=>inventory(),
stories:()=>graduateStories(),
updates:()=>updatesPage(),
national:()=>national(),
finder:()=>finder(),
find:()=>findPage(),
report:()=>reportPage(),
roadmap:()=>roadPage(),
gallery:()=>gallery(),
seminars:()=>seminars(),
apply:()=>proposalForm(),
highlights:()=>highlights(),
data:()=>dataPage(),
bench:()=>benchPage(),
ideas:()=>openQuestions(),
partners:()=>partnerships(),
home:()=>home(),
research:()=>research(),
members:()=>members(),
publications:()=>publicationView(),
projects:()=>portfolio(),
facilities:()=>facilities(),
news:()=>newsPage(),
join:()=>join(),
contact:()=>contact(),
explore:()=>discovery(),
lab:()=>laboratory(),
impact:()=>impact(),
mentors:()=>mentorGraph(),
world:()=>world(),
open:()=>science(),
industry:()=>industryPage(),
timeline:()=>milestones(),
students:()=>studentPage()};
function portalPageLabel(){
 if(page==='publications'&&study(part))return t('Publication record','Yayın kaydı');
 if(page==='clusters'&&themes.some(r=>r[0]===part))return t('Research cluster','Araştırma kümesi');
 const item=page==='students'&&topicInfo(part,param('person'));
 if(item&&document.body.dataset.subject===item.m.id&&!location.hash)return t(...item.row[2]);
 if(page==='students'&&part==='msc')return t('Master’s research topics','Yüksek lisans konuları');
 if(page==='students'&&part==='phd')return t('Doctoral research topics','Doktora konuları');
 return current?display(current):page==='research'&&part==='studies'?t('One study from each researcher','Her araştırmacıdan bir çalışma'):page==='research'&&field(part)?t(...field(part).name):page==='news'?t('News & Events','Haber ve Etkinlikler'):t(...menus[page]);
}
// Editorial content is plain data. Only the reviewed file on this origin is public.
const editorialKinds={
 news:['Announcement','Duyuru'],publications:['Publication','Yayın'],projects:['Project','Proje'],
 members:['Team update','Ekip haberi'],seminars:['Seminar','Seminer'],award:['Award','Ödül'],
 patent:['Patent','Patent'],transfer:['Technology transfer','Teknoloji transferi'],visits:['Visit','Ziyaret']
};
function validateEditorial(input){
 const validDate=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().startsWith(s);
 if(!Array.isArray(input)||input.length>200)throw Error('JSON');
 const ids=new Set();
 return input.map(row=>{
  if(!row||typeof row!=='object')throw Error('JSON');
  const copy={};
  for(const k of ['id','date','until','kind','tr','en','descTr','descEn','source']){
   const v=row[k];
   if(typeof v!=='string'||(!v.trim()&&k!=='until')||v.length>(k.startsWith('desc')?1200:k==='source'?1000:180))throw Error(k);
   copy[k]=v.trim()
  }
  if(!/^[a-z][a-z0-9-]{1,59}$/.test(copy.id)||ids.has(copy.id))throw Error('id');
  ids.add(copy.id);
  if(!Object.hasOwn(editorialKinds,copy.kind))throw Error('kind');
  if(!validDate(copy.date)||copy.until&&(!validDate(copy.until)||copy.until<copy.date))throw Error('date');
  let u;
  try{u=new URL(copy.source)}catch{throw Error('HTTPS')}
  if(u.protocol!=='https:'||u.username||u.password||/[\s<>"'\\]/.test(copy.source))throw Error('HTTPS');
  copy.source=u.href;
  return copy
 }).sort((a,b)=>b.date.localeCompare(a.date))
}
async function editorialSource(){
 const res=await fetch(base+'data/editorial.json',{cache:'no-cache',credentials:'omit'});
 if(!res.ok)throw Error('JSON');
 return validateEditorial(await res.json())
}
function editorialItem(row,language){
 const tr=language==='tr';
 return `<article class="edItem" lang="${language}"><small>${editorialKinds[row.kind][+tr]} · ${esc(row.date)}</small>
  <h3>${esc(row[language])}</h3><p>${esc(tr?row.descTr:row.descEn)}</p>
  <a class="textlink" href="${esc(row.source)}" target="_blank" rel="noopener noreferrer">${tr?'Kaynak':'Source'} · ${esc(new URL(row.source).hostname)} ${ico('link',16)}</a></article>`
}
async function editorialFeed(){
 const channels={news:[],members:['members'],publications:['publications'],projects:['projects','patent','transfer'],activities:['award','patent','transfer','seminars'],visits:['visits'],seminars:['seminars']};
 if(current||!Object.hasOwn(channels,page)||part&&!(page==='activities'&&['awards','patents'].includes(part)))return;
 if(page==='activities'&&part)channels.activities=[part==='awards'?'award':'patent'];
 const container=$('#main .inner');
 if(!container)return;
 try{
  const kinds=channels[page],rows=(await editorialSource()).filter(r=>r.date<=today()&&(!r.until||r.until>=today())&&(!kinds.length||kinds.includes(r.kind)));
  if(!container.isConnected||!rows.length)return;
  if(page==='activities'&&part)container.querySelector('section .intro')?.remove();
  container.insertAdjacentHTML('afterbegin',`<section class="edFeed"><h2>${t('Group updates','Gruptan haberler')}</h2>${rows.map(r=>editorialItem(r,lang)).join('')}</section>`)
 }catch{/* Retain the static, sourced catalogue if the feed is unavailable. */}
}

function render(){
 stopSound();
 const label=portalPageLabel();
 $('.brand').href=pageRoot()+'#home';
 $('.brand').setAttribute('aria-label',group()+' · '+titleFor('home'));
 document.documentElement.lang=lang;
 document.title=(page==='home'?'':(page==='publications'&&study(part)?study(part).title:label)+' | ')+group()+' | '+uni();
 $('#skip').textContent=t('Skip to content','İçeriğe geç');
 $('#signature').innerHTML=`<strong>${t('Microelectronics','Mikroelektronik')}</strong><small>${t('Research Group','Araştırma Grubu')}</small>`;
 $('#links').innerHTML=portalNav();
 $('#theme-switch').setAttribute('aria-label',t('Dark mode','Koyu tema'));setPalette((getStored('hu.microelectronics.theme')||(window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark');
 $('#links').setAttribute('aria-label',t('Main menu','Ana menü'));
 for(const b of $$('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===lang);
 menu();
 for(const menuEl of $$('#links .subMenu'))menuEl.addEventListener('toggle',()=>{
  if(menuEl.open)for(const other of $$('#links .subMenu[open]'))if(other!==menuEl)other.open=false
 });
 $('#main').innerHTML=(page==='home'?'':banner(label))+(current?profile(current):views[page]());
 $('#foot').innerHTML=`<div><strong>${group()}</strong><p>${ex(dep,department())}</p><p>${ex(hu,uni())} · Şanlıurfa, Türkiye</p></div>
 <div class="footerlinks">${nav('explore')}${fixedPage('explorer')}${fixedPage('science')}${fixedPage('review')}${fixedPage('editor')}${fixedPage('international')}${fixedPage('portfolio')}${fixedPage('feeds')}${nav('members')}${nav('news/calendar',t('Calendar','Takvim'))}${nav('contact')}${ex(dep+'/duyurular',t('Department news','Bölüm duyuruları'))}</div>`;
 $('#qualityFoot').innerHTML=verificationStamp();
 bindPreferences();
 if(page==='national')$('#nat-owner').onchange=e=>{location.hash='national'+(e.target.value?'?author='+e.target.value:'')};
 bindOffline();
 if(page==='students')bindGraduate();
 if(page==='compare')bindCompare();
 if(page==='international')bindCallCalendar();
 if(pageModules[page]==='science')bindSciencePages();
 if(page==='explorer')bindExplorer();
 if(page==='report')bindAnnual();
 if(page==='matrix')bindMatrix();
 if(page==='planner')bindRoadmap();
 if(page==='workbench')bindWorkbench();
 if(page==='studio')bindStudio();
 if(page==='academy')bindAcademy();
 if(page==='reproduction')bindReproduction();
 if(page==='campus')bindCampus();
 if(page==='instruments')instrumentsKit.bind();
 if(page==='scenes')scenesKit.bind();
 if(page==='desk')deskKit.bind();
 if(page==='editor')editorKit.bind();
 if(page==='pathways')bindPathways();
 if(page==='toolbox')bindToolbox();
 if(page==='learning')bindLearning();
 if(page==='analysis')bindAnalysis();
 if(page==='quality'){bindLocalStats();bindQuality()}
 if(page==='publications'&&study(part))bindResearchFile();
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
 else if(page==='industry')bindIndustry();
 enhanceView();editorialFeed()
}
const pageModules={
 instruments:'instruments',scenes:'scenes',desk:'desk',editor:'editor',
 studio:'studio',academy:'academy',reproduction:'reproduction',campus:'campus',pathways:'pathways',
 toolbox:'toolbox',analysis:'analysis',learning:'study',quality:'quality',
 matrix:'connections',workbench:'workbench',planner:'study',
 explorer:'connections',challenges:'connections',activities:'connections',compare:'study',faq:'study',
 methods:'science',glossary:'science',science:'science',review:'science',
 "lab":"experiments","bench":"experiments","publications":"scholarship","impact":"scholarship","archive":"scholarship","open":"scholarship","timeline":"scholarship","data":"scholarship","software":"scholarship","feeds":"scholarship","updates":"scholarship","members":"team","ecosystem":"team","expertise":"team","finder":"team","mentors":"team","questions":"team","stories":"team","international":"outreach","partners":"outreach","briefs":"outreach","portfolio":"outreach","technical":"outreach","industry":"outreach","cases":"outreach","visits":"outreach","ideas":"outreach","apply":"outreach","funding":"outreach","students":"study","join":"study","seminars":"study","news":"study","research":"evidence","projects":"evidence","facilities":"evidence","inventory":"evidence","highlights":"evidence","gallery":"evidence","roadmap":"evidence","report":"evidence","explore":"evidence","clusters":"evidence","national":"evidence","world":"evidence","find":"search"};
 const moduleStyles={instruments:'labkit',scenes:'labkit',desk:'labkit',editor:'labkit',evidence:'report',studio:'studio',academy:'academy',reproduction:'reproduction',campus:'campus',pathways:'pathways',analysis:'analysis',toolbox:'toolbox',quality:'quality',scholarship:'dossier',workbench:'workbench',connections:'connections',science:'science',study:'study',outreach:'study'};
 const stylesForModule=key=>[moduleStyles[key],key==='study'?'roadmap':null].filter(Boolean);
 const loadedModules=new Map(),readyModules=new Set();
 let routeEpoch=0;
 function ensurePageModule(key){
  if(loadedModules.has(key))return loadedModules.get(key);
  for(const style of stylesForModule(key))if(!document.querySelector('link[data-section="'+style+'"]')){
   const link=document.createElement('link');
   link.rel='stylesheet';link.dataset.section=style;link.href=base+style+'.css?v=20270101a';
   link.onerror=()=>link.remove();
   document.head.append(link)
  }
  const p=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=base+'modules/'+key+'.js?v=20270101a';
   script.onload=()=>{readyModules.add(key);resolve()};
   script.onerror=()=>{script.remove();loadedModules.delete(key);reject(new Error(key))};
   document.head.appendChild(script)
  });
  loadedModules.set(key,p);
  return p
 }
async function route(event){
 const ticket=++routeEpoch;
 const [path,args]=location.hash.slice(1).split('?');
 let [slug,segment='']=(path||document.body.dataset.entry||'').split('/');
 if(slug==='announcements')slug='news';
 if(slug==='people')slug='members';
 page=current?'members':Object.hasOwn(menus,slug)?slug:'home';
 part=segment;
 query=new URLSearchParams(args);
 const key=pageModules[page];
 $('#main').removeAttribute('aria-busy');
 if(key&&!readyModules.has(key)){
  $('#main').setAttribute('aria-busy','true');
  try{await ensurePageModule(key)}
  catch{
   if(ticket===routeEpoch){
    $('#main').removeAttribute('aria-busy');
    $('#main').insertAdjacentHTML('afterbegin','<div class="wrap inner" role="alert"><button id="reloadSection" type="button" class="textlink">'+t('Could not load this section. Retry','Bölüm yüklenemedi. Yeniden dene')+'</button></div>');
    $('#reloadSection').onclick=()=>{$('#reloadSection').closest('[role=alert]').remove();route(true)}
   }
   return
  }
  if(ticket!==routeEpoch)return;
  $('#main').removeAttribute('aria-busy')
 }
 if(!path&&page==='students'&&document.body.dataset.subject)query.set('person',document.body.dataset.subject);
 if(page==='bench'&&args)restoreExperiment(advancedFor(part),query);
 if(page==='lab'&&args&&byID(stations,part))restoreExperiment(liveStation(),query);
 render();
 if(event)$('#main').focus({preventScroll:true});
 window.scrollTo(0,0);
 if(page==='news'&&newsIndex(part)>=0)$('#announcement-'+news[newsIndex(part)].id)?.scrollIntoView({block:'nearest'})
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
 if(e.defaultPrevented)return;
 trackChoice(e.target);
 const dOutline=$('.pageOutline details[open]');if(dOutline&&!dOutline.contains(e.target))dOutline.open=false;
 const b=e.target.closest('button,a');if($('#main').hasAttribute('aria-busy')&&b?.dataset.lang)return;
 for(const d of $$('#links details[open]'))if(!d.contains(e.target)||b?.matches('a'))d.open=false;
 if(b?.dataset.record&&study(b.dataset.record)){copy(groupSite+recordPath(study(b.dataset.record)));return}
 if(b?.dataset.feed){copy(groupSite+b.dataset.feed);return}
 if(b?.id==='theme-switch'){const dark=document.documentElement.dataset.theme!=='dark';setStored('hu.microelectronics.theme',dark?'dark':'light');setPalette(dark);return}
 if(b?.dataset.topic){
  const [d,q]=b.dataset.topic.split('?'),id=new URLSearchParams(q).get('person');
  if(topicInfo(d,id))copy(groupSite+topicSlug(d,id));
  return
 }
 if((!e.target.closest('header')||b?.closest('#links a'))&&$('#links').classList.contains('opened'))menu();
 if(b?.id==='menubtn'){menu(b.getAttribute('aria-expanded')!=='true');return}
 if(e.target===$('#viewer'))$('#viewer').close();
 if(!b)return;
 if(b.id==='skip'){e.preventDefault();$('#main').focus();return}
 if(!current&&b.getAttribute('href')?.startsWith('#')&&b.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();route(e);return}
 const d=b.dataset;
 if(b.id==='study-toggle'){
  const all=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',String(all));
  $('#study-grid').hidden=!all;
  $('#feature-frame').hidden=all;
  $('.studyFoot .slidebuttons').hidden=all;
  b.innerHTML=studyToggleLabel(all)
 }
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

function loadGroupTagManager(){
 const id='GTM-NWLN6VW2';
 const src='https://www.googletagmanager.com/gtm.js?id='+id;
 if(document.getElementById('group-gtm')||document.querySelector('script[src="'+src+'"]'))return;
 window.dataLayer=window.dataLayer||[];
 window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
 const script=document.createElement('script');
 script.id='group-gtm';script.async=true;script.src=src;
 document.head.append(script);
}

loadMetadata();
loadGroupTagManager();
route();
