// Offline student resources, safe transfers from the workbench and local progress.
import {renderer} from './render.mjs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

export function auditLearning(){
 for(const language of ['en','tr']){
  const {get,render,context}=renderer({entry:'learning',language,root:'../../'},'2026-12-29');
  const view=path=>render(path,language,false).body;
  assert.equal((view('learning').match(/class="learnTile"/g)||[]).length,6);
  for(const key of get('Object.keys(learningSections)')){
   const body=view('learning/'+key);
   assert.doesNotMatch(body,/undefined|NaN|\[object Object\]/);
   assert.ok(body.includes(get('learningTitle(part)')))
  }
  const templates=get('Object.keys(learningTemplates).map(learningTemplateText)');
  assert.equal(templates.length,4);
  assert.ok(templates.every(txt=>txt.includes('6. ')&&txt.includes('_____')));
  assert.equal((view('learning/gallery').match(/<article class="learnTile">/g)||[]).length,get('people.length+papers.filter(p=>p.degree).length'));
  assert.equal((view('learning/tubitak').match(/<input type="checkbox">/g)||[]).length,14);
  assert.equal((view('learning/tubitak').match(/https:\/\/tubitak\.gov\.tr/g)||[]).length,2);
  assert.ok(get('learningScore(["2","2","2","2","2"],false)').includes('100 / 100'));
  assert.ok(get('learningScore(["1","1","1","1","1"],false)').includes('50 / 100'));
  assert.ok(get('learningScore(["1","2","2","2"],true)').includes('planner?skill=python'));
  assert.ok(get('learningScore(["2","2","2","2"],true)').includes('planner?skill=any'));

  view('workbench');
  for(const [id,def] of Object.entries(get('fieldExperiments.experiments'))){
   context.id=id;
   const constraints=Object.fromEntries(def.inputs.map(([name,,,lo,hi,step,,unit])=>[name,[lo,hi,step,unit]]));
   assert.equal(JSON.stringify(get('planControls[id]')),JSON.stringify(constraints));
   const parameters=get('fieldExperiments.settings(id,new URLSearchParams())');
   const exp='workbench/'+id+'?'+new URLSearchParams(parameters);
   context.experimentPath=exp;
   const body=view('planner?'+new URLSearchParams({area:id,exp,hours:'4'}));
   assert.ok(body.includes('class="planBaseline"')&&body.includes('workbench/'+id+'?'));
   assert.equal((body.match(/<input type="checkbox"/g)||[]).length,12);
   assert.ok(get('planText(plannerState(query)).includes(experimentPath)'));
   assert.equal(get('plannerState(plannerParams(plannerState(query))).experiment.path'),exp);
   const firstKey=Object.keys(parameters)[0];
   for(const bad of ['https://example.org',exp+'&x=1',exp+'&'+firstKey+'=1',exp.replace(/\?[^&]*/,'?'+firstKey+'=1e13'),exp.replace(/\?[^&]*/,'?'+firstKey+'=-999'),'<script>']){
    assert.doesNotMatch(view('planner?'+new URLSearchParams({area:id,exp:bad})),/planBaseline|<script>/)
   }
   const other=id==='rf'?'power':'rf';
   assert.ok(!view('planner?'+new URLSearchParams({area:other,exp})).includes('planBaseline'))
  }
  const store=new Map();
  context.localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
  const topic=get('thesisKey(studentRecords[0])');
  view('planner?topic='+topic);
  const flags='101000000000';
  store.set(get('planProgressKey(studentRecords[0])'),flags+'|topic='+topic+'&hours=9');
  assert.ok(view('planner?topic='+topic).includes('max="12" value="2"'));
  assert.ok(!get('planUrl(plannerState(query))').includes(flags));
  assert.ok(view('learning').includes('hours=9'));
  store.clear();
  assert.ok(!view('learning').includes('learnResume'))
 }
 return 'Student centre · 6 guides, 4 templates, 2 preparation lists, 12-week tracking and 6 workbench transfers'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditLearning());
