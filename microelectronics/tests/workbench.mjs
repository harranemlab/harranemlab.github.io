import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer,read} from './render.mjs';

export function auditWorkbench(){
 const {render,get}=renderer({root:'../../',language:'tr',entry:'workbench'});
 render('workbench');
 const {experiments,settings,chart,csv,smith,pvCurve}=get('fieldExperiments');
 const defaults=id=>settings(id,new URLSearchParams());
 assert.equal(Object.keys(experiments).length,6);
 for(const [id,def] of Object.entries(experiments)){
  for(const lang of ['en','tr']){
   const {body}=render('workbench/'+id+'?R=NaN&n=%3Cscript%3E',lang,false);
   assert.doesNotMatch(body,/\b(?:undefined|Infinity|NaN)\b|<script/);
   assert.equal((body.match(/class="wbLink"/g)||[]).length,6);
   assert.equal((body.match(/type="range"/g)||[]).length,def.inputs.length);
   assert.ok(body.includes('id="wb-svg"')&&body.includes('id="wb-csv"'))
  }
  for(const index of [3,4,6]){
   const v=Object.fromEntries(def.inputs.map(row=>[row[0],row[index]]));
   assert.deepEqual({...settings(id,new URLSearchParams(v))},v);
   const r=def.compute(v);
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
 return 'Six teaching models · numerical references, inputs, plots and CSV data in both languages'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditWorkbench());
