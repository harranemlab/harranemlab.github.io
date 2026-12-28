// Public student topics, mixed-level comparison and calendar generation, without network access.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer} from './render.mjs';

export function auditRoadmap(){
 const count=(html,re)=>html.match(re)?.length||0;
 // Without a skill preference each researcher gets one first position per cycle.
 const firstChoices=new Set();
 for(let i=0;i<8;i++){
  const date=new Date(Date.UTC(2026,11,21+i*7)).toISOString().slice(0,10);
  const {render,get}=renderer({language:'tr',entry:'planner'},date);
  render('planner','tr');
  firstChoices.add(get('plannerState(query).topic.m.id'))
 }
 assert.equal(firstChoices.size,8);
 for(const lang of ['tr','en']){
  const {render,get}=renderer({root:'../../',entry:'planner',language:lang},'2026-12-27');
  const view=route=>render(route,lang,false).body;
  assert.equal(count(view('planner'),/<li>/g),12);
  assert.ok(get('studentRecords.every(r=>r.m && study(r.row[1]) && planKeys.every(k=>studyChoices[k][r.meta[k]]))'));
  assert.ok(get('people.every(m=>["ug","msc","phd"].every(d=>studentRecords.filter(r=>r.m===m && r.degree===d).length===1))'));
  assert.equal(count(view('students'),/data-project-pick/g),8);
  assert.equal(count(view('students/ug'),/data-thesis-pick/g),0);
  assert.equal(count(view('students/ug?period=3'),/data-project-pick/g),8);
  assert.equal(count(view('find?q=undergraduate'),/students\/ug\?person=/g),8);
  assert.ok(view('students?term=batarya').includes('idea-ug-kircay'));
  assert.ok(view('students/ug?term=battery').includes('idea-ug-kircay'));
  assert.equal(count(view('students/ug?person=nbesli&area=signals'),/data-project-pick/g),1);
  assert.equal(count(view('students/ug?person=nbesli&area=rf'),/data-project-pick/g),0);
  const mixed=view('compare?topics=ug-nbesli,phd-nbesli,msc-fadilesen&level=ug&area=signals');
  assert.equal(count(mixed,/class="compareMark"/g),3);
  assert.ok(mixed.includes('students/ug?person=nbesli'));
  assert.ok(!mixed.includes('files/topics/ug-')&&!mixed.includes('apply/ug'));
  assert.ok(get('compareReturn(selectedTheses()).startsWith("students/ug?") && compareReturn(selectedTheses()).includes("area=signals")'));
  for(const id of get('studentRecords.map(thesisKey)')){
   const html=view('planner?topic='+id+'&hours=8&skill=python');
   assert.equal(count(html,/<li>/g),12);
   assert.equal(get('thesisKey(plannerState(query).topic)'),id);
   assert.ok(html.includes('96 '+(lang==='tr'?'saat':'hours')));
   assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/);
   const text=get('planText(plannerState(query))');
   assert.equal(count(text,/^\d+\. /gm),12);
   assert.ok(text.includes('topic='+id));
   assert.ok(text.includes(get('url(study(plannerState(query).topic.row[1]))')))
  }
  for(const area of get('fields.map(x=>x.id)'))for(const level of ['ug','msc','phd']){
   view('planner?level='+level+'&area='+area+'&hours=2');
   assert.ok(get('plannerState(query).matches.every(r=>r.meta.area===param("area") && r.degree===param("level"))'));
   assert.ok(get('plannerState(query).topic===plannerState(plannerParams(plannerState(query))).topic'))
  }
  const example=view('planner?level=msc&area=signals&skill=python&hours=8');
  assert.ok(example.includes('msc-nbesli')&&example.includes('Python'));
  assert.ok(view('planner?level=msc&area=signals&skill=python&hours=4')!==example);
  assert.doesNotMatch(view('planner?skill=__proto__&area=%3Cscript%3E&hours=Infinity&topic=bad&level=__proto__'),/<script>|undefined|NaN|Infinity/);
  assert.equal(get('plannerState(query).hours'),8);
 }
 return 'Student planner · 8 projects, 16 thesis topics, 6 fields and 12-week schedules in both languages'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditRoadmap());
