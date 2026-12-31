import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer,read} from './render.mjs';

export function auditReproduction(){
 for(const language of ['tr','en']){
  const {render,get}=renderer({language,entry:'reproduction',root:'../../'},'2026-12-30');
  const page=slug=>render(slug,language,false).body;
  assert.ok(page('reproduction').includes('id="rep-source"'));
  const lab=get('reproductionLab'),refs=get('papers');
  assert.equal(Object.keys(lab.protocols).length,refs.length);
  for(const p of refs){
   const body=page('reproduction/'+p.id);
   assert.ok(body.includes('studio/'+p.topics[0]+'?model='+lab.protocols[p.id][0]));
   assert.ok(body.includes('publications/'+p.id+'/'));
   assert.equal(body.includes('id="rep-source"'),p.id==='soil');
   assert.doesNotMatch(body,/undefined|NaN|Infinity|\[object Object\]/);
   const record=page('publications/'+p.id);
   assert.ok(record.includes('reproduction/'+p.id+'"')&&record.includes('class="readingPair"'));
   assert.ok(record.includes('data-poster'));
   assert.equal((record.split('class="readingGrid"')[1].split('</div>')[0].match(/<article>/g)||[]).length,2);
   assert.doesNotMatch(record,/undefined|NaN|Infinity|\[object Object\]/)
  }
  const src=read('data/discharge.csv');
  assert.ok(lab.checkReference(src));
  for(const altered of [src.replace('4.6','5.6'),src.slice(0,100),src.replace('1210812','1200000')])assert.ok(!lab.checkReference(altered));
  const d=lab.discharge();
  assert.equal(d.duration,38);
  assert.equal(d.drop,4.5);
  assert.equal(d.energy,309.375);
  assert.ok(Math.abs(d.average-114.1/38)<1e-12);
  const sample=lab.draft(get("study('soil')"));
  const initial=lab.parseRows(sample,true);
  assert.equal(initial.length,8);
  assert.ok(lab.summary(initial).rmse>0);
  const exact=initial.map(([x,v])=>[x,v,v]);
  assert.equal(lab.summary(exact).peak,0);
  assert.equal(lab.summary(exact).rmse,0);
  assert.throws(()=>lab.parseRows(sample.replace('6,4.6','6,4.5'),true));
  assert.throws(()=>lab.parseRows(sample.replace('6,4.6','5,4.6'),true));
  const h='x,reference,trial\n';
  const pairs=lab.parseRows(h+'0,1,3\n1,2,1');
  const stats=lab.summary(pairs);
  assert.equal(stats.mae,1.5);assert.equal(stats.rmse,Math.sqrt(2.5));
  assert.equal(stats.bias,0.5);assert.equal(stats.peak,2);
  for(const sample of ['',h,h+'1,1,1',h+'1,1,1\n1,1,2',h+'1,1,1\n2,1,1\n3,2,1,0',h+'1,1,1\n0,2,2',
    ...['','NaN','1e999','1e-999','1e-13','<img>','=1+2','0x10','1,2'].map(v=>h+'0,0,1\n1,0,'+v),
    h+Array.from({length:513},(_,k)=>k+',0,0').join('\n'),h+'0,1,2\n1,2,3'.padEnd(65536)]){
   assert.throws(()=>lab.parseRows(sample))
  }
  assert.doesNotMatch(lab.chart([[0,0,0],[1,0,0]],false),/NaN|Infinity|undefined|<script/i);
  assert.ok(!page('reproduction/%3Cscript%3E').includes('<script>'))
 }
 return 'Paper to experiment · 27 study guides, source checks and paired-value comparison'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditReproduction())
