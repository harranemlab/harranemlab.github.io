'use strict';
function qualityPage(){
 return `<div class="wrap inner auditDesk">
  <p class="intro">${t('This dated report distinguishes unreachable sources from confirmed broken links. Open the run history for more recent checks.','Bu tarihli rapor erişilemeyen kaynaklarla doğrulanmış kırık bağlantıları ayrı gösterir. Daha yeni denetimler için çalışma geçmişine bakın.')}</p>
  <div class="tools">${outlet(auditLink,t('Run history','Çalışma geçmişi'))}${fixedPage('updates')}${fixedPage('publications')}</div>
  ${localStats()}
  <div id="audit-body" aria-busy="true"><p>${t('Loading the report…','Rapor yükleniyor…')}</p></div>
 </div>`
}
function reviewLabels(){
 return {
  '403':t('Access denied','Erişim engeli'),'429':t('Rate limit','İstek sınırı'),
  'Network error':t('Network error','Ağ hatası'),redirect:t('Redirect','Yönlendirme'),
  broken:t('Broken link','Kırık bağlantı'),crossref:t('Crossref lookup','Crossref taraması'),
  profile:t('Profile match','Profil eşleştirmesi'),doi:t('DOI confirmation','DOI doğrulaması'),other:t('Other','Diğer')
 }
}
function reviewKind(item){
 return item.status.startsWith('Redirect')?'redirect':item.status.startsWith('Broken')?'broken':item.status
}
async function bindQuality(){
 const host=$('#audit-body');
 try{
  const res=await fetch(base+'data/link-review.json?v=20261231a',{credentials:'omit'});
  if(!res.ok)throw Error();
  const d=await res.json();
  if(!host.isConnected)return;
  const entries=d.entries,labels=reviewLabels(),categories=[...new Set(entries.map(reviewKind))];
  const pending=entries.filter(x=>!['redirect','broken'].includes(reviewKind(x))).length;
  const key='hu.microelectronics.review.'+d.run;
  const done=new Set((getStored(key)||'').split(',').filter(Boolean));
  const later=d.followUp,record=later?.candidate;
  const answered=entries.filter(e=>e.secondResponse===200).length;
  const controls=[[d.ok,t('Successful responses','Başarılı yanıtlar')],[pending,t('Links awaiting review','İncelenecek bağlantılar')],[d.checks.length,t('Metadata checks','Kayıt doğrulaması')],[d.errors,t('Confirmed errors','Doğrulanmış hatalar')]];
  host.innerHTML=`<div class="auditStamp"><strong>${fullDate(d.date)}</strong>${outlet('https://github.com/harranemlab/harranemlab.github.io/actions/runs/'+d.run,t('Source report','Kaynak rapor'))}</div>
   <div class="auditStats">${controls.map(([n,label])=>`<div><b>${n}</b>${label}</div>`).join('')}</div>
   <h2>${t('Publication review','Yayın incelemesi')}</h2>
   <p>${[...new Set(d.checks)].map(k=>`${labels[k]||labels.other} · ${d.checks.filter(x=>x===k).length}`).join(' / ')||'—'}</p>
   <p>${t('Confirm authorship and DOI in the editor before adding any candidate.','Aday kayıtları eklemeden önce editör araçlarında yazarlığı ve DOI bilgisini doğrulayın.')}</p>
   ${record?`<details class="reviewFollow"><summary>${t('DataCite check','DataCite doğrulaması')} · ${fullDate(record.checked)}</summary>
   <p lang="en">${esc(record.title)}</p><p>${t('The author identifier matches the profile of','Yazar tanımlayıcısının eşleştiği profil')} ${personLink(member(record.member))}. ${t('The archive lists the second DOI as a version of the first. Inclusion in the catalogue awaits editorial review.','Arşiv, ikinci DOI kaydını birincinin sürümü olarak gösteriyor. Kataloğa eklenmesi için editör incelemesi bekleniyor.')}</p>
   <div class="tools">${[record.concept,record.version].map(id=>outlet('https://api.datacite.org/dois/'+id,esc(id))).join('')}</div></details>`:''}
   <h2>${t('External links','Dış bağlantılar')}</h2>
   ${later?`<p><strong>${t('Follow-up','İkinci kontrol')} · ${fullDate(later.date)}</strong> · ${answered} / ${entries.length} ${t('returned HTTP 200 after redirects. A response alone does not verify identity or the content.','adres, yönlendirmelerden sonra HTTP 200 yanıtı verdi. İçerik ve kimlik ayrıca doğrulanmalıdır.')}</p>`:''}
   <p>${t('Marking a link records your review in this browser only. Redirects are listed separately. Alternatives may give context without replacing the original source.','İnceleme işaretleri yalnızca bu tarayıcıda tutulur. Yönlendirmeler ayrı sayılır. Alternatifler, özgün kaynağı kontrol etmenize yardımcı olur.')}</p>
   <div class="auditFilters"><label>${t('Status','Durum')}<select id="audit-type"><option value="">${t('All','Tümü')}</option>${categories.map(k=>`<option value="${esc(k)}">${esc(labels[k]||k)} (${entries.filter(x=>reviewKind(x)===k).length})</option>`).join('')}</select></label>
   <label>${t('Find a URL','Bağlantı ara')}<input id="audit-search" type="search" maxlength="180"></label>
   <label><input type="checkbox" id="audit-todo"> ${t('Not yet checked','İncelenmeyenler')}</label>
   <button class="textlink" id="audit-export">${ico('export',17)} CSV</button></div>
   <p id="audit-progress" role="status"></p><div id="audit-items"></div>`;
  const rows=()=>entries.map((e,i)=>({...e,i:String(i)})).filter(e=>{
   const kind=$('#audit-type').value,term=$('#audit-search').value.trim().toLowerCase();
   return (!kind||reviewKind(e)===kind)&&e.url.toLowerCase().includes(term)&&(!$('#audit-todo').checked||!done.has(e.i))
  });
  function progress(){
   $('#audit-progress').textContent=rows().length+t(' shown · ',' kayıt · ')+done.size+' / '+entries.length+t(' checked',' incelendi')
  }
  function list(){
   progress();
   $('#audit-items').innerHTML=rows().map(e=>{
    const name=reviewKind(e),u=new URL(e.url);
    return `<article><div><strong>${esc(labels[name]||name)} · ${esc(u.hostname)}</strong>${e.secondResponse?`<small> · ${t('Follow-up','İkinci kontrol')} HTTP ${esc(e.secondResponse)}</small>`: ''}
     <p>${ex(e.url,esc(u.pathname+u.search),'study')}</p>
     <div class="tools">${e.alternatives.map(h=>outlet(h,h.includes('doi.org/')?'DOI':h.endsWith('.pdf')?'CV':t('Related page','İlgili sayfa'))).join('')}</div></div>
     <label><input type="checkbox" data-reviewed="${e.i}" ${done.has(e.i)?'checked':''}> ${t('Checked','İncelendi')}</label></article>`
   }).join('')||`<p>${t('No matching link.','Eşleşen bağlantı yok.')}</p>`
  }
  $('#audit-items').onchange=e=>{
   const i=e.target.dataset.reviewed;
   if(i===undefined)return;
   if(e.target.checked)done.add(i);else done.delete(i);
   setStored(key,[...done].join(','));
   if($('#audit-todo').checked)list();else progress()
  };
  $('#audit-search').oninput=list;$('#audit-type').onchange=list;$('#audit-todo').onchange=list;
  $('#audit-export').onclick=()=>downloadCSV([['url','status','reviewed','second_http','alternatives'],...rows().map(e=>[e.url,e.status,done.has(e.i)?'yes':'no',e.secondResponse||'',e.alternatives.join(' ')])],'review-'+d.date);
  list()
 }catch{
  host.textContent=t('The report is unavailable. See the run history.','Rapor yüklenemedi. Çalışma geçmişini inceleyin.')
 }finally{host.removeAttribute('aria-busy')}
}
