import assert from 'node:assert/strict';
import {renderer,read} from './render.mjs';
import {pathToFileURL} from 'node:url';

export function auditKit(){
 const {render,get}=renderer({root:'../../',language:'en',entry:'instruments'},'2027-01-01');
 for(const lang of ['tr','en']){
  for(const route of ['instruments','editor','desk','desk/data','desk/uncertainty','desk/math','desk/gaps','international','activities/patents','desk/constructor','scenes/__proto__',...get('fields').map(f=>'scenes/'+f.id)]){
   const view=render(route,lang,false).body;
   assert.doesNotMatch(view,/NaN|Infinity|undefined|\[object Object\]/,route);
   if(route==='international')assert.equal((view.match(/data-pilot="/g)||[]).length,6)
  }
 }
 const {response,scan,scope,program,poleData,presets}=get('instrumentsKit');
 const near=(a,b,epsilon=1e-8)=>assert.ok(Math.abs(a-b)<epsilon,a+' vs '+b);
 const through=response([],1000,50);
 near(through.h[0],.5);near(through.s11[0],0);near(through.s21[0],1);
 const f3=1/(2*Math.PI*37.5*1e-8);
 const low=response(presets.RC,f3,50);
 near(low.h[0],.125);near(low.h[1],-.125);
 const {rows,errors}=get('deskKit').benchmark(5);
 assert.equal(rows.length,8);
 for(const [i,v] of errors.entries())near(v,Math.sqrt(rows.slice(5).reduce((a,r)=>a+(r[1]-r[i+2])**2,0)/3));
 for(const row of scan(presets.LC,1e5,50)){
  near(10**(row[5]/10)+10**(row[6]/10),1);
  near(row[6]-row[1],20*Math.log10(2))
 }
 for(const key of Object.keys(presets)){
  const parts=presets[key];
  const sweep=scan(parts,1e5,50);
  assert.equal(sweep.length,161);
  near(sweep[0][0],1000);near(sweep.at(-1)[0],1e7);
  const [wave,spectrum]=scope(parts,1e5,50,true);
  assert.equal(wave.length,401);
  near(spectrum[1][2],0);near(spectrum[0][1],4/Math.PI);
  assert.match(program('cir',parts,1e5,50),/Rload 2 0 50\n\.ac dec 40 1000 10000000/);
  assert.match(program('m',parts,1e5,50),/for n = 0:160/);
  assert.match(program('py',parts,1e5,50),/range\(161\)/)
 }
 assert.ok(poleData(-2,1,-1).every(row=>row.every(Number.isFinite)));
 const desk=get('deskKit');
 near(desk.propagation(5,1,.1,.02,-1,false)[1],0);
 near(desk.propagation(5,1,.1,.02,1,true)[1],0);
 for(const p of get('papers')){
  assert.ok(desk.ieee(p,0).includes(p.title));
  assert.ok(desk.endnote(p).includes('%T '+p.title))
 }
 const validate=get('validateEditorial'),feed=validate(JSON.parse(read('data/editorial.json')));
 const row={id:'test-case',kind:'news',en:'Item',tr:'Kayıt',descTr:'Metin',descEn:'Text',date:'2027-01-01',until:'',source:'https://example.org/'};
 assert.equal(validate([row]).length,1);
 assert.throws(()=>validate([row,row]));
 for(const change of [{kind:'constructor'},{date:'2027-02-30'},{until:'2026-12-30'},{en:' '},{id:'<test>'},{source:'javascript:1'},{source:'https://a@b/'}])assert.throws(()=>validate([{...row,...change}]));
 assert.doesNotMatch(get('editorialItem')({...row,en:'<img>'},'en'),/<img>/);
 const f=get('fields');
 for(const field of f){
  const brief=get('pilotBrief')(field);
  assert.ok(brief.includes(field.proposal[0])&&brief.includes('https://'));
  const cfg=get('scenesKit').scenes[field.id];
  assert.ok(render('studio/'+field.id+'?model='+cfg[7],'tr',false).body.includes('id="st-plot"'));
  assert.ok(get('learningStudio').byArea[field.id].includes(cfg[7]))
 }
 const {models,settings}=get('learningStudio');
 const sim=(key,extra={})=>models[key].run({...settings(models[key],new URLSearchParams()),...extra});
 near(sim('dcdc',{vin:10,duty:50}).m[2],-10);
 near(sim('haar',{level:0}).m[1],sim('haar',{level:0}).m[2]);
 near(sim('array',{angle:0}).m[1],0);
 near(sim('peak',{amp:.5,drop:.8}).m[0],0);
 near(sim('pll',{offset:0}).m[0],0);
 near(sim('soil',{adc:820}).m[0],0);
 near(sim('fosc',{alpha:1}).m[1],2);
 near(sim('resonance',{f0:900,q:30}).m[0],30);
 return 'Circuit invariants, benchmarks, 6 animated scenes, partner proposals and '+feed.length+' editorial records'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditKit());
