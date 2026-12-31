import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer} from './render.mjs';

export function auditAcademy(){
 for(const language of ['tr','en']){
  const {get,context,render}=renderer({entry:'academy',language,root:'../../'},'2026-12-30');
  const view=route=>render(route,language,false).body;
  const store=new Map();
  context.localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};
  const landing=view('academy');
  const acad=get('researchAcademy'),fields=get('fields'),theses=get('papers.filter(p=>p.degree)');
  assert.equal((landing.match(/class="academyArea"/g)||[]).length,fields.length);
  assert.equal((landing.match(/class="academyThesis"/g)||[]).length,theses.length);
  assert.equal((landing.match(/data-academy-skill=/g)||[]).length,3);
  for(const p of theses){
   assert.ok(landing.includes(language+'/publications/'+p.id+'/')&&landing.includes(p.url))
  }
  assert.equal(Object.keys(acad.lessons).length,6);
  const months=Array.from({length:12},(_,i)=>acad.monthly(2026,i));
  assert.equal(new Set(months.map(c=>c.task)).size,12);
  months.forEach(({task,id},m)=>{
   const report=acad.worksheet(2026,m);
   assert.ok(report.includes(task)&&report.includes('/'+language+'/#workbench/'+id))
  });
  const tasks=new Set();
  for(const {id} of fields){
   assert.equal(months.filter(c=>c.id===id).length,2);
   assert.equal(acad.questions(id).length,3);
   for(const [i,degree] of ['ug','msc','phd'].entries()){
    const html=view('academy/'+id+'?stage='+(i+1));
    assert.ok(html.includes('data-academy-stage="'+i+'" aria-pressed="true"'));
    assert.ok(html.includes('#workbench/'+id)&&html.includes('#studio/'+id));
    assert.ok(html.includes('#planner?area='+id+'&amp;level='+degree));
    assert.ok(html.includes(acad.lessons[id].tasks[i][language==='en'?0:1]));
    tasks.add(acad.lessons[id].tasks[i][language==='en'?0:1]);
    assert.doesNotMatch(html,/NaN|undefined|\[object Object\]/)
   }
   store.set(acad.key(id),'1100100');
   assert.ok(view('academy/'+id).includes('value="3" max="7"'));
   const other=fields.find(f=>f.id!==id).id;
   assert.ok(view('academy/'+other).includes('value="0" max="7"'));
   store.set(acad.key(id),'<b>1111</b>');
   assert.equal(acad.readFlags(id),'0000000');
   store.clear()
  }
  assert.equal(tasks.size,18);
  assert.doesNotMatch(view('academy/constructor?stage=%3Cscript%3E'),/<script>|undefined/);
  assert.ok(view('academy/analog?stage=04').includes('data-academy-stage="0" aria-pressed="true"'));
  assert.ok(acad.skills.every(({choices,answer})=>answer>=0&&answer<choices.length))
 }
 return 'Research academy · 18 learning tasks, 12 monthly challenges, local milestones and bilingual thesis links'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditAcademy())
