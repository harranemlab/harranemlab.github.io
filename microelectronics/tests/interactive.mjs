import assert from 'node:assert/strict';
import {renderer} from './render.mjs';
import {auditWorkbench} from './workbench.mjs';
import {auditRoadmap} from './roadmap.mjs';
import './scholar-review.mjs';

export function auditInteractive(){
 auditWorkbench();
 const studentSummary=auditRoadmap();
 for(const language of ['tr','en']){
  const r=renderer({language,root:'../../',entry:'matrix'},'2026-12-28');
  const view=slug=>r.render(slug,language,false).body;
  const all=view('home');
  const roster=r.get('people.slice().sort(byFamilyName)');
  assert.equal((all.match(/class="studyTile"/g)||[]).length,roster.length);
  for(const m of roster)assert.ok(all.split('id="study-grid"')[1].split('id="feature-frame"')[0].includes('people/'+m.id+'/'));
  for(const f of r.get('fields')){
   const directory=roster.filter(p=>p.topics.includes(f.id)).map(p=>p.id);
   assert.deepEqual(f.members,directory);
   const field=view('research/'+f.id);
   assert.ok(field.includes('workbench/'+f.id));
   assert.ok(field.includes('class="methodSummary"')||field.includes('class="illustration"'));
   const brief=view('industry/'+f.id);
   assert.ok(!brief.includes('id="draft" href="mailto:'));
   const options=brief.split('id="recipient"')[1].split('</select>')[0];
   for(const m of roster)assert.equal(options.includes('value="'+m.id+'"'),directory.includes(m.id));
   assert.ok(options.includes('value="coordination"'));
  }
  const matrix=view('matrix');
  assert.equal((matrix.match(/data-a="/g)||[]).length,roster.length*(roster.length-1));
  const pairs=r.get('people.flatMap((a,i)=>people.slice(i+1).map(b=>[a,b,pairData(a,b),pairData(b,a)]))');
  for(const [a,b,ab,ba] of pairs){
   for(const type of ['works','grants','shared','ideas','topics'])assert.deepEqual([...ab[type]].sort(),[...ba[type]].sort());
   assert.ok([...ab.works,...ab.grants].every(p=>p.members.includes(a.id)&&p.members.includes(b.id)));
   const body=view('matrix?first='+a.id+'&second='+b.id+'&view=shared');
   assert.ok(body.includes('pairTitle')&&body.includes('pairProposals'));
   assert.doesNotMatch(body,/\bundefined\b|\bNaN\b|\[object Object\]/)
  }
  assert.ok(!view('matrix?first=%3Cscript%3E&second=xyz&view=constructor').includes('<script>'));
  assert.ok(view('students').includes('data-project-pick'));
  assert.ok(view('projects').includes('bap-19087'))
 }
 return studentSummary+'\nInteractive tools · 6 models, 28 researcher pairs, editorial checks and recipient selection'
}
