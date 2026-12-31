import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer} from './render.mjs';

export function auditAnnual(){
 for(const language of ['en','tr']){
  const {get,render,context}=renderer({language,root:'../../',entry:'report'});
  const view=path=>render(path,language,false).body;
  const records=get('papers'),fields=get('fields');
  const years=[...new Set(records.map(p=>p.date.slice(0,4)))].sort().reverse();
  const report=view('report');
  assert.ok(report.includes('aria-current="page">'+years[0]+'</a>'));
  assert.equal(view('report/bad-year'),report);
  for(const year of years){
   const html=view('report/'+year);
   const list=records.filter(p=>p.date.slice(0,4)===year);
   const summary=get('annualSelection(part)');
   assert.equal(summary.year,year);
   assert.equal(summary.articles.length,list.filter(r=>r.doi).length);
   assert.equal(summary.theses.length,list.filter(r=>r.degree).length);
   assert.equal(summary.members.size,new Set(list.flatMap(r=>r.members)).size);
   assert.equal(summary.counts.length,fields.length);
   assert.equal((html.match(/class="annualEntry"/g)||[]).length,list.length);
   for(const [area,count] of summary.counts){
    assert.equal(count,list.filter(p=>p.topics.includes(area.id)).length);
   }
   assert.doesNotMatch(html,/undefined|NaN|Infinity|\[object Object\]/);
   assert.ok(html.includes('files/Research-2026-'+language+'.pdf'));
   const rows=get('annualRows(annualSelection(part).list)');
   assert.equal(rows.length,list.length+1);
   for(const [i,r] of list.entries()){
    assert.ok(html.includes(language+'/publications/'+r.id+'/'));
    assert.equal(rows[i+1][2],r.title);
    assert.equal(rows[i+1][7],r.doi?'https://doi.org/'+r.doi:r.url);
    assert.equal(rows[i+1].length,rows[0].length)
   }
  }
  context.commands={};
  context.document.querySelector=id=>context.commands[id]??={};
  context.window.print=()=>context.didPrint=true;
  view('report/'+years.at(-1));
  get('downloadFile=(contents,file)=>{window.csv={contents,file}};bindAnnual()');
  context.commands['#annualCsv'].onclick();
  context.commands['#annualPrint'].onclick();
  assert.ok(context.didPrint);
  assert.equal(context.window.csv.file,'Harran-research-'+years.at(-1)+'-'+language+'.csv');
  assert.match(context.window.csv.contents,/source_url/);
  for(const f of fields){
   const road=view('roadmap/'+f.id);
   assert.ok(road.includes(f.name[language==='tr'?1:0]));
   for(const page of ['campus','academy','studio','pathways'])assert.ok(road.includes(page+'/'+f.id));
   assert.ok(road.includes(language+'/publications/'+f.study+'/'));
   for(const year of get('planYears'))assert.ok(road.includes('<strong>'+year[0]+'</strong>'));
   assert.doesNotMatch(road,/undefined|NaN|\[object Object\]/)
  }
 }
 return 'Annual reports, CSV exports and six roadmap tracks verified in both languages'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditAnnual())
