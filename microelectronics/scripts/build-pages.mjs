// Run from the repository with Node 22+. Uses the checked-in views for both languages.
// Pass --date=YYYY-MM-DD to reproduce a particular rotation and calendar snapshot.
import {mkdirSync,writeFileSync} from 'node:fs';
import {renderer,read} from '../tests/render.mjs';
const root=new URL('../',import.meta.url),origin='https://harranemlab.github.io/microelectronics/';
const date=process.argv.find(v=>v.startsWith('--date='))?.slice(7);
if(date&&!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Use an ISO date');
const version='20270101a';
const descriptions={
 instruments:['Build a passive circuit, inspect its frequency response and export a simulation.','Pasif devre kurun, frekans yanıtını inceleyin ve benzetim kodunu indirin.'],
 scenes:['Rotate and explore six animated models from devices to signal spectra.','Altı hareketli modeli döndürerek yarı iletkenlerden işaret spektrumlarına kadar farklı konuları inceleyin.'],
 desk:['Compare papers and sample data, calculate uncertainty and export references.','Yayınları ve örnek verileri karşılaştırın, belirsizlik hesaplayın ve kaynakça indirin.'],
 editor:['Prepare and review bilingual content for GitHub publication.','İki dilde içerik hazırlayın ve GitHub üzerinden yayımlamak için inceleyin.'],
 studio:['Explore six engineering fields with interactive circuit, wave, energy and image experiments.','Devre, dalga, enerji ve görüntü deneyleriyle altı mühendislik alanını keşfedin.'],
 academy:['Practise research skills, follow a thesis plan and try the monthly challenge.','Araştırma becerilerinizi geliştirin, tezinizi izleyin ve ayın sorusunu çözün.'],
 reproduction:['Follow the evidence from a publication to a calculation or teaching experiment.','Bir yayının verilerinden hesaplamaya veya eğitim deneyine geçin.'],
 campus:['Inspect a layered circuit board and explore six areas of research.','Devre kartını katmanlarına ayırın ve altı araştırma alanını keşfedin.'],
 pathways:['Develop a testable question, review its sources and find potential research partners.','Sınanabilir bir soru geliştirin, kaynaklarını inceleyin ve olası araştırma ortakları bulun.'],
 toolbox:['Calculate filter, radio, energy and image metrics or analyse a local Touchstone file.','Süzgeç, empedans, enerji ve görüntü hesaplarını yapın. Touchstone dosyanızı tarayıcınızda inceleyin.'],
 analysis:['Plot CSV data in your browser, compare two traces and download Python and MATLAB examples.','CSV verilerinizi tarayıcınızda çizin, iki eğriyi karşılaştırın ve Python ile MATLAB örneklerini indirin.'],
 learning:['Find reading guides, research templates, project assessment and student work in one place.','Makale okuma rehberlerini, proje şablonlarını, değerlendirme araçlarını ve öğrenci çalışmalarını inceleyin.'],
 quality:['Review links, metadata and publication candidates from a dated catalogue check.','Tarihli katalog denetimindeki bağlantıları, yayın kayıtlarını ve inceleme bekleyen adayları kontrol edin.'],
 matrix:['Select a pair of researchers to see their shared work, interests and possible new projects.','İki araştırmacının ortak çalışmalarını, ilgi alanlarını ve olası projelerini inceleyin.'],
 planner:['Build a 12-week study plan for a student project or thesis using your interests, skills and time.','İlgi alanınıza, becerilerinize ve ayırabileceğiniz süreye göre 12 haftalık proje veya tez planı oluşturun.'],
 workbench:['Explore six interactive engineering models, adjust parameters and export plots and data.','Altı etkileşimli mühendislik modelini inceleyin, değişkenleri ayarlayın ve grafiklerle verileri indirin.'],
 explorer:['Follow the links between six fields, researchers, publications, projects and thesis topics.','Altı araştırma alanı ile araştırmacılar, yayınlar, projeler ve tez konuları arasındaki bağlantıları inceleyin.'],
 challenges:['Explore joint research proposals, methods, resources and expected outcomes across disciplines.','Disiplinler arası araştırma önerilerini, yöntemleri, gerekli kaynakları ve beklenen çıktıları inceleyin.'],
 methods:['Compare research methods through published examples and independent validation ideas.','Araştırma yöntemlerini yayımlanmış örnekler ve bağımsız sınama önerileriyle karşılaştırın.'],
 glossary:['Browse Turkish and English engineering terms, abbreviations and examples from the research catalogue.','Mühendislik terimlerini, Türkçe ve İngilizce karşılıklarını ve yayınlardaki örnekleri inceleyin.'],
 science:['Reproduce a published chart, examine measurement data and download teaching models.','Yayımlanmış bir grafiği yeniden üretin, ölçüm verilerini inceleyin ve eğitim modellerini indirin.'],
 review:['Explore publications and theses by year and download a group report for offline use.','Yayınları ve tezleri yıllara göre inceleyin ve grubun faaliyet raporunu çevrimdışı kullanım için indirin.'],
 compare:['Compare the methods, skills and resources for up to three projects or thesis topics.','Üç proje veya tez konusunu yöntem, beceri ve kaynak gereksinimleri açısından karşılaştırın.'],
 faq:['Guidance for international students on research topics, language, supervision and formal applications.','Uluslararası öğrenciler için araştırma konuları, eğitim dili, danışmanlık ve resmî başvurular hakkında bilgi.'],
 activities:['Consult records of conference papers, university seminars, graduate research and awards.','Konferans bildirileri, üniversite seminerleri, mezun çalışmaları ve ödül kayıtlarını inceleyin.'],
 members:['Meet the research team and explore selected work and research topics.','Araştırma ekibini tanıyın, seçili çalışmaları ve araştırma konularını inceleyin.'],
 students:['Find research topics by degree, method, equipment and time commitment.','Program, yöntem, donanım ve süreye göre araştırma konusu bulun.'],
 projects:['Explore funded research, technology transfer and laboratory projects with their sources.','Destekli araştırmalar, teknoloji transferi ve laboratuvar projelerini kaynaklarıyla inceleyin.']
};
const write=(path,text)=>{
 const file=new URL(path,root);
 mkdirSync(new URL('.',file),{recursive:true});
 writeFileSync(file,text)
};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function makeLanding(lang,key,view){
 const shell=read(lang+'/finder/index.html');
 const [title,descr]=[view.label+' | '+view.title,descriptions[key][lang==='tr'?1:0]];
 const url=origin+lang+'/'+key+'/';
 const structured={'@context':'https://schema.org','@type':'CollectionPage',url,name:title,description:descr,inLanguage:lang,isPartOf:{'@type':'WebSite',url:origin,name:'Microelectronics Research Group'}};
 return shell.replaceAll('/finder/','/'+key+'/').replace('data-entry="finder"','data-entry="'+key+'"')
 .replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>')
 .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g,'$1'+escape(descr)+'"')
 .replace(/(<meta property="og:title" content=")[^"]*"/,'$1'+escape(title)+'"')
 .replace(/(<script type="application\/ld\+json">).*?(<\/script>)/,'$1'+JSON.stringify(structured)+'$2')
 .replace('modules/team.js','modules/'+view.module+'.js')
}
// Keep the canonical record and both languages tied to a single set of authors and subjects.
function enrichRecord(html,slug,engine){
 const key=slug.split('/')[1],record=engine.get('study('+JSON.stringify(key)+')');
 if(!record)return html;
 const keywords=[...new Set(record.topics.flatMap(id=>engine.get('field('+JSON.stringify(id)+').name')))];
 const authorTags=record.authors.split(', ').map(name=>'<meta name="citation_author" content="'+escape(name)+'">').join('\n');
 return html.replace(/(?:<meta name="citation_author" content="[^"]*">\s*)+/,()=>authorTags+'\n')
  .replace(/<meta name="citation_publication_date" content="[^"]*">/,()=>'<meta name="citation_publication_date" content="'+record.date.replaceAll('-','/')+'">')
  .replace(/<meta name="citation_keywords" content="[^"]*">\s*/g,'')
  .replace('<meta name="citation_title"',()=>'<meta name="citation_keywords" content="'+escape(keywords.join(', '))+'">\n<meta name="citation_title"')
  .replace(/(<script type="application\/ld\+json">)(.*?)(<\/script>)/,(_,start,body,end)=>{
   const graph=JSON.parse(body);
   graph.keywords=keywords;
   graph.about=record.topics.map(id=>({'@type':'Thing',name:engine.get('field('+JSON.stringify(id)+').name[0]'),url:origin+'en/#research/'+id}));
   graph.datePublished=record.date;
   return start+JSON.stringify(graph).replaceAll('<','\\u003c')+end
  })
}
function expand(html,dataset,language,view,engine){
 // Remove legacy inline tags: the shared app loads the approved container once.
 html=html.replace(/<script async src="https:\/\/www\.googletagmanager\.com\/gtm\.js[^"]*"><\/script>\s*<script>\s*window\.dataLayer[\s\S]*?<\/script>\s*/,'');
 const target=dataset.entry?.split('/')[0]||'home';
 const prefix=dataset.root??(dataset.member?'../../':dataset.entry?'../':'');
 if(view){
  let content=view.body;
  if(target==='publications'&&dataset.entry==='publications'){
   content=content.replace('id="results"></section>',()=> 'id="results">'+engine.get("papers.map(p=>paper(p)).join('')")+'</section>')
  }
  html=html.replace(/(<main id="main" tabindex="-1">)[\s\S]*?<\/main>/,(_,a)=>a+content+'</main>')
 }
 if(target==='publications'&&dataset.entry.includes('/'))html=enrichRecord(html,dataset.entry,engine);
 const extra=engine.get('stylesForModule(pageModules['+JSON.stringify(target)+'])');
 const styles=['site','group',...extra].map(style=>'<link rel="stylesheet" '+(extra.includes(style)?'data-section="'+style+'" ':'')+'href="'+prefix+style+'.css?v='+version+'">').join('\n');
 return html.replace(/<link rel="stylesheet" [^>]*href="[^"]*(?:labkit|report|studio|academy|reproduction|campus|pathways|connections|group|science|study|roadmap|workbench|toolbox|quality|dossier|analysis)\.css[^"]*">\n/g,'')
  .replace(/<link rel="stylesheet" href="[^"]*site\.css[^"]*">/,styles)
  .replace(/((?:app|catalog|research|chip|modules\/[a-z]+)\.js\?v=)\w+/g,'$1'+version)
  .replace('id="skip">Skip to content','id="skip">'+(language==='tr'?'İçeriğe geç':'Skip to content'))
  .replace(/class="brand"(?: aria-label="[^"]*")?/,'class="brand" aria-label="'+(language==='tr'?'Mikroelektronik Araştırma Grubu · Ana Sayfa':'Microelectronics Research Group · Home')+'"')
  .replace(/<span id="signature">[\s\S]*?<\/span>/,'<span id="signature">'+(language==='tr'?'<strong>Mikroelektronik</strong><small>Araştırma Grubu</small>':'<strong>Microelectronics</strong><small>Research Group</small>')+'</span>')
}
for(const lang of ['en','tr']){
 const engine=renderer({root:'../../',language:lang,entry:'finder'},date);
 for(const key of Object.keys(descriptions)){
  const v=engine.render(key,lang);
  write(lang+'/'+key+'/index.html',makeLanding(lang,key,v))
 }
}
const newEntries=Object.keys(descriptions).flatMap(k=>['tr','en'].map(l=>origin+l+'/'+k+'/'));
for(const map of ['sitemap.xml','../sitemap.xml']){
 const text=read(map),added=newEntries.filter(u=>!text.includes('<loc>'+u+'</loc>'));
 if(added.length)write(map,text.replace('</urlset>',added.sort().map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>'))
}
const paths=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]).filter(u=>u.startsWith(origin)).map(u=>u.slice(origin.length)+'index.html');
const engines=new Map();
for(const path of paths){
 const html=read(path);
 const dataset=Object.fromEntries([...html.match(/<body[^>]*>/)[0].matchAll(/data-([a-z]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
 const lang=dataset.language||'en';
 const key=JSON.stringify(dataset);
 if(!engines.has(key))engines.set(key,renderer(dataset,date));
 const engine=engines.get(key);
 const slug=dataset.member?'members':dataset.entry||'home';
 const rebuild=(dataset.member||/^(home|instruments|scenes|desk|editor|studio|academy|reproduction|campus|pathways|learning|toolbox|quality|analysis|matrix|workbench|planner|updates|portfolio|technical|cases|data|members|students|finder|projects|publications|international|visits|find|report|roadmap|research|stories|archive|facilities|apply|partners|compare|faq|science|glossary|methods|review|explorer|activities|challenges)(\/|$)/.test(slug));
 const view=rebuild?engine.render(slug,lang):null;
 const next=expand(html,dataset,lang,view,engine).replace(/[ \t]+$/gm,'');
 if(next!==html)write(path,next)
}
console.log('Generated landing pages and refreshed assets across '+paths.length+' pages.');
