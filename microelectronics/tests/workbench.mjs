import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer,read} from './render.mjs';

export function auditWorkbench(){
 const {render,get}=renderer({root:'../../',language:'tr',entry:'workbench'});
 render('workbench');
 const {experiments,settings,chart,csv,smith,pvCurve}=get('fieldExperiments');
 const {comparison,sensitivity,sensitivityCSV,profiles,mapGraphic,report,questions,planPath}=get('fieldExperiments');
 const defaults=id=>settings(id,new URLSearchParams());
 assert.equal(Object.keys(experiments).length,6);
 for(const [id,def] of Object.entries(experiments)){
  for(const lang of ['en','tr']){
   const {body}=render('workbench/'+id+'?R=NaN&n=%3Cscript%3E',lang,false);
   assert.doesNotMatch(body,/\b(?:undefined|Infinity|NaN)\b|<script/);
   assert.equal((body.match(/class="wbLink"/g)||[]).length,6);
   assert.equal((body.match(/type="range"/g)||[]).length,def.inputs.length);
   assert.ok(body.includes('id="wb-svg"')&&body.includes('id="wb-csv"'));
   assert.equal((body.match(/class="wbQuiz"/g)||[]).length,2);
   assert.equal(questions[id].length,2);
   for(const key of ['wb-report','wb-full','wb-save','wb-tolerance','wb-plan','wb-seed'])assert.ok(body.includes('id="'+key+'"'));
   const v=defaults(id),r=def.compute(v),path=planPath(id,v),plan=new URLSearchParams(path.split('?')[1]);
   assert.ok(path.startsWith('planner?'));
   assert.equal(plan.get('area'),id);
   assert.equal(plan.get('exp'),'workbench/'+id+'?'+new URLSearchParams(v));
   assert.ok(body.includes('analysis/'+id)&&body.includes('toolbox/'+id));
   const s=sensitivity(id,v,5,42);
   assert.equal(s.draws.length,128);
   assert.equal(s.grid.length,id==='signals'?3:9);
   assert.ok(s.grid.every(row=>row.length===9&&row.every(Number.isFinite)));
   assert.ok(s.draws.every(([x,y,value])=>Number.isFinite(value)&&
    [x,y].every((a,i)=>a>=s.axes[i].lower&&a<=s.axes[i].upper&&(!s.axes[i].integer||Number.isInteger(a)))));
   assert.ok(s.sd>=0&&s.p05<=s.p95&&Number.isFinite(s.avg));
   const c=comparison(id,v,r,[v,v,v]);
   assert.equal(c.runs.length,4);
   assert.ok(c.rows.every(row=>row.length===5));
   assert.ok(c.rows.slice(1).every(row=>row.every(Number.isFinite)&&row[1]===row[4]));
   const table=sensitivityCSV(s);
   assert.equal(table.length,s.draws.length+s.grid.flat().length+1);
   assert.ok(table.every(row=>row.length===table[0].length));
   const svg=mapGraphic(s);
   assert.doesNotMatch(svg+c.svg,/NaN|undefined|Infinity|<script|&(?!amp;|lt;|gt;|quot;|#39;)/);
   const doc=report(id,v,r,c,s);
   assert.ok(doc.includes('<html lang="'+lang+'"')&&doc.includes('Monte Carlo')&&doc.includes('#workbench/'+id+'?'));
   assert.doesNotMatch(doc,/NaN|undefined|Infinity|<script/);
   assert.equal((doc.match(/<svg /g)||[]).length,3)
  }
  const d=defaults(id),s=sensitivity(id,d,10,100);
  assert.deepEqual(s.draws,sensitivity(id,d,10,100).draws);
  assert.notDeepEqual(s.draws,sensitivity(id,d,10,101).draws);
  assert.ok(Math.abs(s.avg-s.draws.reduce((a,row)=>a+row[2],0)/128)<1e-8);
  for(const index of [3,4,6]){
   const v=Object.fromEntries(def.inputs.map(row=>[row[0],row[index]]));
   assert.deepEqual({...settings(id,new URLSearchParams(v))},v);
   const r=def.compute(v);
   const metric=profiles[id].metric(v);
   assert.ok(Number.isFinite(metric));
   if(id==='signals'){
    const row=r.plots[0].subset;
    assert.equal(metric,Math.sqrt(row.reduce((a,q)=>a+(q[2]-q[5])**2,0)/row.length))
   }
   if(id==='rf')assert.equal(metric,r.rows[v.Xs+150][3]);
   if(id==='power')assert.ok(metric>=0&&metric<=100);
   if(id==='analog'){
    const f=1e6/(2*Math.PI*v.R*v.C),fb=1000*v.GBW/v.G;
    assert.ok(Math.abs((1+(metric/f)**2)*(1+(metric/fb)**2)-2)<1e-10)
   }
   if(id==='fractional')assert.equal(metric,r.rows.find(row=>row[0]===1000)[2]);
   if(id==='agriculture'){
    const joules=metric*3.6*(v.idle+v.energy/v.period);
    assert.ok(Math.abs(joules-25*(5**2-.5**2)/2)<1e-10)
   }
   assert.ok(r.rows.every(row=>row.every(Number.isFinite)&&row.length===r.headers.length),id);
   const table=csv(id,v,r);
   assert.ok(table.every(row=>row.length===table[0].length));
   const svg=chart(id,r,v);
   assert.ok(svg.startsWith('<svg xmlns=')&&svg.endsWith('</svg>'));
   assert.doesNotMatch(svg,/NaN|undefined|Infinity|<script|&(?!amp;|lt;|gt;|quot;|#39;)/)
  }
 }
 assert.equal(settings('rf',new URLSearchParams('n=0.5001&X=151')).n,defaults('rf').n);
 assert.equal(settings('rf',new URLSearchParams('R=-1')).R,defaults('rf').R);
 assert.equal(smith(50,0)[2],0);
 assert.ok(Math.abs(smith(100,0)[2]-1/3)<1e-10);
 const matched=experiments.rf.compute({R:50,X:50,Xs:-50,n:1});
 assert.equal(matched.rows[100][4],1);
 assert.ok(matched.rows.every(r=>r[3]<1&&r[4]>=1));
 const analog=experiments.analog.compute(defaults('analog')).rows;
 assert.ok(analog.every(r=>r[1]>=r[2]&&r[3]<=0));
 assert.ok(analog[0][2]>analog.at(-1)[2]);
 const curves=experiments.fractional.compute({...defaults('fractional'),drift:0}).rows;
 assert.ok(curves.every(r=>r[5]===0&&r[6]===0));
 for(const shade of [0,1,20,45,60,95]){
  const {watts,peak}=pvCurve(shade),ref=get('model.pv('+shade+')');
  assert.ok(Math.abs(ref.best[1]-peak)<0.1);
  for(const [v,w] of ref.points.filter((_,k)=>k%30===0&&_[0]<39.99))assert.ok(Math.abs(watts(v)-w)<.01)
 }
 const tracks=experiments.power.compute(defaults('power')).rows;
 assert.ok(tracks.every(r=>r[6]>=-1e-9&&r[7]>=-1e-9));
 assert.notEqual(tracks[49][3],tracks[50][3]);
 const sensor=experiments.agriculture.compute(defaults('agriculture')).rows;
 const points=read('data/discharge.csv').trim().split(/\r?\n/).slice(1).map(s=>s.replaceAll('"','').split(',').slice(0,2).map(Number));
 assert.deepEqual(Array.from(sensor,r=>[r[0],r[1]]),points);
 assert.equal(sensor[0][3],0);
 const image=experiments.signals.compute({...defaults('signals'),noise:0}).rows;
 assert.ok(image.every(r=>r[2]===r[3]));
 assert.equal(image.length,48*48)
 return 'Six teaching models · reference values, seeded tolerance trials, comparisons, maps and bilingual reports'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditWorkbench());
