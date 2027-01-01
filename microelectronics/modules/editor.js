'use strict';
const editorKit=(()=>{
 const localKey='hu.microelectronics.editor.v1';
 const labels={id:['Unique ID','Benzersiz kısa ad'],date:['Publish on','Yayım tarihi'],until:['Show through (optional)','Son gösterim (isteğe bağlı)'],kind:['Category','Kategori'],tr:['Title in Turkish','Türkçe başlık'],en:['Title in English','İngilizce başlık'],descTr:['Turkish text','Türkçe metin'],descEn:['English text','İngilizce metin'],source:['Public HTTPS source','Herkese açık HTTPS kaynağı']};
 const url='https://github.com/harranemlab/harranemlab.github.io/edit/main/microelectronics/data/editorial.json';
 const fieldControl=k=>{
  const attr=`name="${k}" ${k==='until'?'':'required'}`;
  const control=k==='kind'?`<select ${attr}>${Object.entries(editorialKinds).map(([v,label])=>`<option value="${v}">${t(...label)}</option>`).join('')}</select>`:
   k.startsWith('desc')?`<textarea ${attr} rows="4" maxlength="1200"></textarea>`:
   `<input ${attr} ${k==='id'?'pattern="[a-z][a-z0-9\\x2d]{1,59}" placeholder="lab-2027"':''} type="${['date','until'].includes(k)?'date':k==='source'?'url':'text'}" maxlength="${k==='source'?1000:180}">`;
  return `<label>${t(...labels[k])}${control}</label>`
 };
 function render(){
  return `<div class="wrap inner kit"><p>${t('Prepare updates for News and the corresponding section. Use public information only. Drafts stay in this browser. GitHub repository permissions control publication.','Haberler ve ilgili bölüm için içerik hazırlayın. Yalnızca herkese açık bilgileri kullanın. Taslaklar bu tarayıcıda kalır. Yayımlama yetkisini GitHub deposu belirler.')}</p>
  <p id="ed-state" role="status">${t('Loading the published list…','Yayımdaki liste yükleniyor…')}</p>
  <div class="kitSplit"><div class="kitPanel">
   <div class="kitLine"><button id="ed-new">${t('New item','Yeni kayıt')}</button><button id="ed-live">${t('Reload published list','Yayımdaki listeyi getir')}</button><button id="ed-restore">${t('Load local draft','Yerel taslağı aç')}</button></div>
   <label>${t('Records','Kayıtlar')}<select id="ed-list"></select></label>
   <form id="ed-form" autocomplete="off">
    <div class="kitPair">${['kind','id','date','until','tr','en','descTr','descEn'].map(fieldControl).join('')}</div>
    ${fieldControl('source')}
    <div class="kitLine"><button id="ed-save" type="submit">${t('Save to draft','Taslağa kaydet')}</button>
    <button type="button" id="ed-remove">${t('Remove from draft','Taslaktan çıkar')}</button></div>
   </form></div>
   <section class="kitPanel"><h2>${t('Preview','Ön izleme')}</h2><div id="ed-preview"></div>
    <h2>${t('Review & publish','İnceleme ve yayım')}</h2>
    <ol><li>${t('Save each item to the draft. Export the complete list.','Her kaydı taslağa kaydedin. Listenin tamamını dışa aktarın.')}</li>
    <li>${t('Check for newer repository edits. In GitHub replace editorial.json with the reviewed list and propose a pull request.','Depodaki yeni değişiklikleri kontrol edin. GitHub’da editorial.json içeriğini incelenmiş listeyle değiştirip birleştirme isteği açın.')}</li>
    <li>${t('When the change is merged and Pages deploys, verify News in both languages. Dates control visibility.','Değişiklik birleştirilip Pages güncellendiğinde Haberler bölümünü iki dilde doğrulayın. Görünürlüğü tarihler belirler.')}</li></ol>
    <div class="kitLine"><button id="ed-file">${t('Export list','Listeyi indir')}</button><button id="ed-copy">${t('Copy JSON','JSON kopyala')}</button>${outlet(url,t('Open GitHub','GitHub’ı aç'))}</div>
    <label>${t('Open a local list','Yerel liste aç')}<input type="file" id="ed-import" accept=".json,application/json"></label>
    <div class="tools">${topicLinks(['news','updates','quality'])}</div>
   </section></div></div>`
 }
 function bind(){
  const form=$('#ed-form'),el=id=>$('#ed-'+id),state=el('state'),list=el('list');
  let rows=[],chosen='',ticket=0,dirty=false;
  const say=s=>state.textContent=s;
  const snapshot=()=>JSON.stringify(rows,null,2)+'\n';
  const read=()=>validateEditorial([Object.fromEntries(new FormData(form))])[0];
  const problem=e=>t('Check the field or file','Alanı veya dosyayı kontrol edin')+' · '+(Object.hasOwn(labels,e.message)?t(...labels[e.message]):e.message==='HTTPS'?'HTTPS':'JSON');
  function preview(){
   try{const row=read();el('preview').innerHTML=editorialItem(row,'tr')+editorialItem(row,'en')}
   catch(e){el('preview').textContent=problem(e)}
  }
  function loadRow(id){
   chosen=id;dirty=false;
   const row=rows.find(r=>r.id===id)||{date:today(),kind:'news'};
   list.innerHTML='<option value="">'+t('New item','Yeni kayıt')+'</option>'+rows.map(r=>`<option value="${r.id}">${esc(r[lang])}</option>`).join('');
   list.value=id;el('remove').disabled=!id;
   for(const k of Object.keys(labels))form.elements.namedItem(k).value=row[k]||'';
   preview()
  }
  const allow=()=>!dirty||window.confirm(t('Discard unsaved fields?','Kaydedilmeyen alanlar silinsin mi?'));
  async function open(kind,file){
   if(!allow())return;
   const rev=++ticket;
   try{
    if(file&&file.size>1800000)throw Error();
    const data=kind==='live'?await editorialSource():validateEditorial(JSON.parse(file?await file.text():getStored(localKey)));
    if(rev!==ticket||!form.isConnected)return;
    rows=data;loadRow(rows[0]?.id||'');
    say((kind==='live'?t('Published list','Yayımdaki liste'):t('Local draft','Yerel taslak'))+' · '+rows.length)
   }catch(e){
    if(rev!==ticket)return;
    say(kind==='live'?t('Feed unavailable. Import the current list before editing.','Listeye erişilemiyor. Düzenleme öncesinde güncel listeyi içe aktarın.'):problem(e))
   }
  }
  function save(group,id){
   rows=validateEditorial(group);
   ++ticket;loadRow(id);setStored(localKey,snapshot());
   say(getStored(localKey)===snapshot()?t('Draft saved in this browser.','Taslak bu tarayıcıya kaydedildi.'):t('Storage unavailable. Export now.','Yerel depolama kapalı. Listeyi şimdi indirin.'))
  }
  form.oninput=()=>{dirty=true;++ticket;preview()};
  form.onsubmit=e=>{
   e.preventDefault();
   try{const row=read();save([...rows.filter(r=>r.id!==chosen),row],row.id)}catch(err){say(problem(err))}
  };
  el('new').onclick=()=>{if(allow()){++ticket;loadRow('')}};
  list.onchange=()=>{if(allow())loadRow(list.value);else list.value=chosen};
  el('remove').onclick=()=>{
   if(chosen&&window.confirm(t('Remove this item from the local draft?','Kayıt yerel taslaktan çıkarılsın mı?')))save(rows.filter(r=>r.id!==chosen),'')
  };
  el('live').onclick=()=>open('live');
  el('restore').onclick=()=>open('draft');
  el('import').onchange=e=>{if(e.target.files[0])open('import',e.target.files[0]);e.target.value=''};
  const canExport=()=>{if(dirty)say(t('Save the edited item first.','Önce düzenlediğiniz kaydı kaydedin.'));return !dirty};
  el('file').onclick=()=>{if(canExport())downloadFile(snapshot(),'editorial.json','application/json')};
  el('copy').onclick=async()=>{
   if(!canExport())return;
   try{await navigator.clipboard.writeText(snapshot());say(t('Copied.','Kopyalandı.'))}
   catch{say(t('Use the exported file instead.','İndirilen dosyayı kullanın.'))}
  };
  loadRow('');open('live')
 }
 return {render,bind}
})();
