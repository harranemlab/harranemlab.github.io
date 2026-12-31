import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {pathToFileURL} from 'node:url';
import {renderer} from './render.mjs';

export function auditStudio(){
 const {render,get}=renderer({root:'../../',entry:'studio',language:'en'},'2026-12-30');
 render('studio');
 const {byArea,models,settings,plot,example}=get('learningStudio');
 const defaults=def=>settings(def,new URLSearchParams());
 const run=(name,v={})=>models[name].run({...defaults(models[name]),...v});
 const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps*Math.max(1,Math.abs(b)),a+' ≠ '+b);
 const clean=text=>assert.doesNotMatch(text,/NaN|Infinity|undefined|<script|onerror=|\u0000/);
 assert.equal(Object.keys(byArea).length,6);
 assert.equal(Object.keys(models).length,15);
 assert.deepEqual([...Object.values(byArea).flat()].sort(),Object.keys(models).sort());
 for(const [area,keys] of Object.entries(byArea)){
  for(const key of keys){
   const def=models[key],v=defaults(def),d=def.run(v);
   for(const lang of ['tr','en']){
    const {body}=render('studio/'+area+'?model='+key+'&threshold=1e9999&er=-1&x=%3Cscript%3E',lang,false);
    clean(body);
    assert.equal((body.match(/class="stField"/g)||[]).length,6);
    assert.equal((body.match(/class="stModel"/g)||[]).length,keys.length);
    assert.equal((body.match(/type="range"/g)||[]).length,def.controls.length);
    assert.ok(body.includes('id="st-metrics"')&&body.includes('id="st-plot"')&&body.includes('id="st-code"'));
    assert.ok(body.includes('workbench/'+area)&&body.includes('toolbox/'+area));
    assert.ok(body.includes(def.title[lang==='tr'?1:0]))
   }
   const printed=[];
   runInNewContext(example(def,v),{console:{log:line=>printed.push(line)}},{timeout:1000});
   assert.deepEqual(printed,[d.headers,...d.rows].map(row=>row.join(',')),key+' exported script');
   for(const values of [v,...[4,5].map(pos=>Object.fromEntries(def.controls.map(c=>[c[0],c[pos]])))]){
    const data=def.run(values);
    assert.ok(data.rows.length>1&&data.rows.every(row=>row.length===data.headers.length&&row.every(Number.isFinite)),key);
    clean(plot(def,data,values));
    clean(JSON.stringify(def.metrics(data)))
   }
  }
  clean(render('studio/'+area+'?model=constructor','tr',false).body)
 }
 const cutoff=run('mosfet',{gate:.1});
 near(cutoff.id,0);near(cutoff.v,5);
 const on=run('mosfet',{gate:5,drain:10});
 assert.equal(on.region,1);near(on.id,(5-on.v)/10);
 near(run('ota').fc,1e5/(2*Math.PI));
 near(run('feedback',{tracking:100,load:5,vz:1}).iy,200);
 assert.ok(run('companding').maxDiff<1e-12);
 const cpe=run('cpe',{alpha:1});
 for(const row of cpe.rows)near(row[1],row[2]);
 near(run('stability',{alpha:1,real:0}).margin,0);
 assert.ok(run('stability',{real:-1,alpha:1}).margin>0);
 near(run('smith',{resistance:50,reactance:0}).vswr,1);
 const line=run('smith',{distance:25,resistance:25,reactance:0});
 near(line.here[3],100);near(line.here[4],0);
 for(const row of line.rows)near(Math.hypot(row[1],row[2]),line.rho);
 near(run('microstrip',{width:1.5,h:.8,er:4.4}).z,50.82,.001);
 near(run('patch',{freq:2.45,er:4.4,h:.8}).length,29.05,.001);
 near(run('network',{nodes:2,gap:10,loss:50,retries:1}).useful,216);
 const water=run('irrigation'),initial=defaults(models.irrigation);
 near(water.rows.at(-1)[1],initial.capacity*initial.initial/100+water.total+water.rows.reduce((a,r)=>a+r[3],0)-water.spill-30*initial.demand+water.shortage);
 for(const step of [1,1.5,2,4])for(const initial of [25,50,90]){
  const last=run('mppt',{step,initial,drop:75,shape:15}).rows.at(-1);
  assert.ok(last[1]>0&&last[2]>0&&last[1]<=last[3]&&last[2]<=last[3]);
 }
 for(const cut of [40,130,220,235]){
  const d=run('classification',{noise:50,median:1,cut});
  assert.ok(d.rows.every(([,z,,,guess])=>guess===Number(Math.abs(z-d.square)<Math.abs(z-d.circle))));
  if(cut===235)assert.ok(d.circle===d.square&&d.rows.every(row=>row[4]===0))
 }
 const pv=run('mppt');
 assert.ok(pv.rows.every(([,a,b,limit])=>Math.min(a,b)>=0&&Math.max(a,b)<=limit+1e-10));
 near(run('pwm',{voltage:100,ratio:15,depth:80}).first,80/Math.SQRT2,.02);
 near(run('segmentation',{noise:0,median:0,cut:128}).dice,100);
 near(run('classification',{noise:0,median:0,cut:128}).accuracy,100);
 return 'Advanced lab · 15 bilingual models, finite bounds, 15 executable CSV examples'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditStudio())
