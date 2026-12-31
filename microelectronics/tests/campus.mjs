import assert from 'node:assert/strict';
import {renderer} from './render.mjs';

export function auditCampus(){
 for(const language of ['tr','en']){
  const r=renderer({root:'../../',entry:'campus',language},'2026-12-31');
  const view=slug=>r.render(slug,language,false).body;
  const fields=r.get('fields');
  view('campus');
  const wave=r.get('campusLab.wave');
  for(const x of [0,.125,.25,.5,1,2]){
   assert.ok(Math.abs(wave(x,0,1)-2*Math.cos(2*Math.PI*x))<1e-10);
   assert.ok(Math.abs(wave(x,0,-1))<1e-10)
  }
  for(const f of fields){
   const body=view('campus/'+f.id);
   assert.equal((body.match(/class="campusTab"/g)||[]).length,fields.length);
   const key=r.get('campusLab.paths.'+f.id+'[4]');
   assert.ok(body.includes('studio/'+f.id+'?model='+key));
   view('studio/'+f.id+'?model='+key);
   assert.ok(r.get('learningStudio.byArea.'+f.id).includes(key));
   const related=view('explorer?area='+f.id+'&show=evidence');
   assert.ok(related.includes('reproduction/'+f.study));
  }
  view('pathways');
  const workshop=r.get('researchWorkshop');
  const pairs=new Set(),questions=new Set();
  for(const a of fields)for(const b of fields){
   if(a===b)continue;
   const row=workshop.pair(a.id,b.id);
   assert.equal(row,workshop.pair(b.id,a.id));
   pairs.add(row);
   for(let k=0;k<3;k++){
    const prompt=workshop.prompt(row,k);
    questions.add(prompt.join('/'));
    const body=view('pathways/'+a.id+'?with='+b.id+'&check='+k);
    assert.ok(prompt.every(s=>body.includes(s)));
    assert.doesNotMatch(body,/\bundefined\b|\bNaN\b|\[object Object\]/);
   }
   for(const n of [0,1])assert.ok(r.get('study("'+row[n+8]+'").topics').includes(workshop.ids[row[n]]))
  }
  assert.equal(pairs.size,15);
  assert.equal(questions.size,45);
  assert.equal(workshop.match('Toprak nemi')[0].id,'agriculture');
  assert.equal(workshop.match('microwave antenna')[0].id,'rf');
  assert.equal(workshop.match('xyz1234').length,0);
  assert.doesNotMatch(view('pathways/__proto__?with=%3Cscript%3E&check=constructor'),/<script>/)
 }
}
