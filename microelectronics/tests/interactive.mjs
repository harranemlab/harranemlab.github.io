import {auditKit} from './labkit.mjs';
import {auditCampus} from './campus.mjs';
import {auditAnnual} from './annual.mjs';
import {auditReproduction} from './reproduction.mjs';
import {auditStudio} from './studio.mjs';
import {auditAcademy} from './academy.mjs';
import assert from 'node:assert/strict';
import {renderer,read} from './render.mjs';
import {parseReview} from '../scripts/review-snapshot.mjs';
import {auditWorkbench} from './workbench.mjs';
import {auditRoadmap} from './roadmap.mjs';
import './scholar-review.mjs';
import {auditTraces} from './traces.mjs';
import {auditLearning} from './learning.mjs';
import {auditToolbox} from './toolbox.mjs';

export function auditInteractive(){
 auditKit();
 auditCampus();
 auditAnnual();
 auditWorkbench();
 auditReproduction();
 auditStudio();
 auditAcademy();
 auditTraces();
 auditLearning();
 auditToolbox();
 const snapshot=JSON.parse(read('data/link-review.json'));
 assert.match(snapshot.run,/^\d+$/);
 assert.ok(snapshot.entries.every(e=>[e.url,...e.alternatives].every(url=>new URL(url).protocol==='https:')));
 const sample=[
  '### Review links and alternatives',
  '- 403 · [source](https://example.org/paper) · [DOI](https://doi.org/10.1234/example)',
  '- Redirect · [source](https://example.org/archive)',
  'External links · 12 successful',
  '### Manual review · 2',
  '- 403 / https://example.org/paper',
  '- Unconfirmed journal DOI',
  '### Local errors, broken links and DOI mismatches · 0'
 ].join('\n');
 const parse=log=>parseReview(log,'1234','2026-12-29');
 assert.deepEqual(parse(sample).checks,['doi']);
 assert.equal(parse(sample).entries[0].alternatives.length,1);
 assert.throws(()=>parse(sample.replace('review · 2','review · 1')));
 assert.throws(()=>parse('Truncated'));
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
  assert.match(matrix,/data-pair-view="shared" aria-pressed="true"/);
  assert.match(view('matrix?view=ideas'),/data-pair-view="ideas" aria-pressed="true"/);
  for(const record of r.get('papers')){
   const detail=view('publications/'+record.id);
   assert.ok(detail.includes('class="researchFile"')&&detail.includes('data-poster'));
   assert.equal((detail.match(/data-step=/g)||[]).length,3);
   const source=detail.split('class="fileSource">')[1].split('</div>')[0];
   assert.equal((source.match(/https:\/\//g)||[]).length,1);
  }
  assert.match(view('quality'),/id="audit-body"/);
  for(const slug of ['workbench','toolbox','analysis','learning','planner']){
   assert.match(view(slug),/id="lab-offline"/);
  }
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
 return studentSummary+'\nInteractive tools · 29 advanced models, 45 study plans, 6 fields, 28 pairs, CSV analysis and research posters'
}
