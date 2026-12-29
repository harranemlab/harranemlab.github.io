import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {renderer} from './render.mjs';

export function auditToolbox(){
 const {get,render}=renderer({root:'../../',language:'tr',entry:'toolbox'});
 render('toolbox');
 const {tools,defaults,touchstone,impedance,spectrum,parseSignal,quality,charts,envelope}=get('engineeringTools');
 const settings=id=>defaults(tools[id],new URLSearchParams());
 const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' vs '+b);
 assert.equal(Object.keys(tools).length,6);
 for(const [id,tool] of Object.entries(tools)){
  for(const lang of ['en','tr']){
   const {body}=render('toolbox/'+id+'?rf=NaN&n=%3Cscript%3E&vin=12',lang,false);
   assert.doesNotMatch(body,/\b(?:undefined|NaN|Infinity)\b|<script/);
   assert.equal((body.match(/class="tbTab"/g)||[]).length,6);
   assert.equal((body.match(/type="number"/g)||[]).length,tool.inputs.length);
   assert.ok(body.includes('id="tb-export"')&&body.includes('workbench/'+id))
  }
  const data=tool.compute(settings(id));
  assert.ok(data.rows.every(r=>r.length===data.headers.length&&r.every(Number.isFinite)));
  assert.doesNotMatch(charts(data),/NaN|Infinity|undefined/)
 }
 const a=tools.analog.compute({...settings('analog'),en:0,inoise:0,rs:0});
 near(a.gain,11);near(a.band,1e7/11);
 near(a.input,Math.sqrt(4*1.380649e-23*298.15*1e4/11)*1e9);
 near(a.output,a.input*11*Math.sqrt(Math.PI*a.band/2)/1000);
 const f=tools.fractional.compute(settings('fractional'));
 assert.equal(f.pairs.length,7);near(f.rows[100][1],f.rows[100][2]);
 const zero=tools.fractional.compute({...settings('fractional'),alpha:0});
 assert.ok(zero.rows.every(row=>row[1]===0&&row[3]===0));
 assert.throws(()=>tools.fractional.compute({...settings('fractional'),high:.1}));
 assert.equal(tools.rf.compute({r:50,x:0,z0:50}).metrics[1][0],'1');
 assert.equal(tools.rf.compute({r:.001,x:1e6,z0:.1}).metrics[1][0].replace(',','.'),'1.000e+16');
 const file=touchstone('! comment\n# MHz S DB R 75\n1 -6.02059991328 0 -3 90 -4 -90 -8 0 ! row\n2 0 0 0 0 0 0 0 0',2);
 assert.equal(file.z0,75);assert.equal(file.rows[0][0],1e6);
 const view=tools.rf.compute({},file);
 near(view.rows[0][2],-3);near(view.rows[0][3],-4);
 near(view.rows[0][5],3);near(view.rows[0][6],225);
 assert.equal(view.rows[1][5],null);assert.equal(view.rows[1][6],null);
 const one=touchstone('# GHz S RI R 50\n1.5 0 0',1);
 assert.equal(one.rows[0][0],1.5e9);assert.equal(impedance(0,0,50).vswr,1);
 near(touchstone('# MHz S MA R 50\n5 0.25 90',1).rows[0][2],.25);
 for(const source of ['# GHz S RI R 50\n0 0 1\n0 1 2','# MHz Z RI R 50\n5 1 0','# Hz S MA R 50\n4 -1 0','[Version] 2.0\n# Hz S RI R 50\n4 1 2','# GHz S DB R 50\n100 8000 0','# Hz S RI R 50\n0 <svg> 1']){
  assert.throws(()=>touchstone(source,1))
 }
 const sweep=Array.from({length:4000},(_,i)=>[i,i===1701?-72:0]);
 assert.ok(envelope(sweep,1).some(r=>r[1]===-72));
 const ag=tools.agriculture.compute({...settings('agriculture'),active:10,sleep:1000,duration:500,period:1,usable:100,capacity:132});
 near(ag.rows[0][1],.55);near(ag.rows[0][2],10);
 assert.throws(()=>tools.agriculture.compute({...settings('agriculture'),duration:1001,period:1}));
 const buck=tools.power.compute(settings('power'));
 near(buck.inductance,150e-6);near(buck.capacitance,10e-6);
 const boost=tools.power.compute({...settings('power'),vin:12,vout:24});
 near(boost.inductance,75e-6);near(boost.capacitance,200e-6);
 const samples=Array.from({length:1024},(_,i)=>.75*Math.cos(2*Math.PI*20*i/1024));
 near(spectrum(samples)[20],.75);
 const record=tools.signals.compute(settings('signals'),parseSignal(samples.join('\n')));
 assert.equal(record.rows[20][0],40);assert.equal(record.frames.length,15);
 assert.throws(()=>parseSignal('1\n2\nX'));
 assert.throws(()=>tools.signals.compute({...settings('signals'),rate:1400}));
 near(quality([0,0],[255,255]).psnr,0);
 near(quality([0,10],[1,7]).mse,5);
 assert.equal(quality([1],[1]).psnr,null);
 assert.throws(()=>quality([3],[1,2]));
 return 'Six engineering calculators · frequency response, Touchstone, energy, conversion, FFT and image metrics'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditToolbox());
