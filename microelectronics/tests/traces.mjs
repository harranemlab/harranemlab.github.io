// Run with an optional directory of CSVs produced by examples/trace_examples.py or .m.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {renderer} from './render.mjs';

export function auditTraces(referenceDirectory){
 const {render,get}=renderer({root:'../../',language:'en',entry:'analysis'});
 render('analysis','en');
 const {sample,parse,plot,exportCSV}=get('traceLab');
 const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b)),a+' vs '+b);
 const clean=svg=>assert.doesNotMatch(svg,/NaN|undefined|Infinity|<script|<img|<foreignObject/i);
 const ids=['analog','fractional','rf','agriculture','power','signals'];
 for(const lang of ['en','tr']){
  for(const id of ids){
   const {body}=render('analysis/'+id,lang,false);
   clean(body);
   assert.match(body,/font-size="18pt"/);
   assert.equal((body.match(/class="traceField"/g)||[]).length,6);
   for(const name of ['trace_examples.py','trace_examples.m'])assert.ok(body.includes(name));
   const demo=sample(id);
   assert.equal(demo.rows.length,id==='agriculture'?8:101);
   assert.equal(demo.log,id==='analog'||id==='fractional');
   const copy=parse(exportCSV(demo,[0,1,2]));
   assert.deepEqual(copy.labels,demo.labels);
   assert.deepEqual(copy.rows,demo.rows);
   const svg=plot(copy,0,1,2,demo.log);
   clean(svg);
   assert.ok(body.includes(svg));
   if(referenceDirectory){
    const ref=parse(readFileSync(join(referenceDirectory,id+'.csv'),'utf8'));
    assert.equal(ref.rows.length,demo.rows.length);
    ref.rows.forEach((row,j)=>row.forEach((v,k)=>near(v,demo.rows[j][k])));
    clean(plot(ref,0,1,2,demo.log))
   }
  }
 }
 const analog=sample('analog').rows[50];
 near(analog[0],1000);near(analog[1],-10*Math.log10(2));near(analog[2],-10*Math.log10(2.08));
 near(sample('fractional').rows[50][2],-10*Math.log10(2+2*Math.cos(.375*Math.PI)));
 const rf=sample('rf').rows[50];
 near(rf[0],0);near(rf[1],0);near(rf[2],1/3);
 const readings=sample('agriculture').rows;
 assert.equal(readings[1][1],4.6);
 for(const index of [0,7])near(readings[index][1],readings[index][2]);
 const power=sample('power').rows[100];
 near(power[1],9.6);near(power[2],60);
 const signal=sample('signals').rows;
 near(signal[0][2],(3*signal[0][1]+signal[1][1]+signal[2][1])/5);

 const decimal=parse('\ufeff"f; Hz";"A ""unit""";note\r\n1,5;+2,5e-2;ok\r2;-.3;test\n');
 assert.equal(decimal.labels[1],'A "unit"');
 assert.equal(decimal.rows[0][1],.025);
 assert.equal(decimal.rows[1][1],-.3);
 assert.equal(decimal.numeric.join(','),'0,1');
 const tab=parse('x\ty\t\n0\t1,2\t\n1\t2,2\t');
 near(tab.rows[1][1],2.2);
 assert.equal(parse('0,1\n2,3').rows.length,2);
 const payload=parse('"=1+1","</text><script>","@bad"\n-1,2,3\n1,3,4');
 const svg=plot(payload,0,1,2,true);
 clean(svg);
 assert.ok(svg.includes('&lt;script&gt;')&&!svg.includes('log₁₀'));
 const csv=exportCSV(payload,[0,2]);
 assert.ok(csv.includes(`"'=1+1","'@bad"\r\n-1,3`));
 for(const source of ['1,1\n1,1','1e90,1e-299\n1.0000000000000002e90,3e-299','1e-300,1e100\n2e-300,-1e100']){
  const data=parse(source);
  clean(plot(data,0,1,-1,true));
  clean(plot(data,0,1,-1,false))
 }
 const columns=n=>Array(n).fill('1').join(',');
 assert.equal(parse(columns(48)+'\n'+columns(48)).numeric.length,48);
 assert.equal(parse('x,y\n'+'0,1\n'.repeat(20000)).rows.length,20000);
 for(const source of [
  '', '1,2','x,y\n1,2','nan\nnone','x,y\n1,2\n3','x,y\n1,2\n3,',
  'x,y\n1,2\n3,NaN','x,y\n1,2\n3,Infinity','x,y\n1,2\n3,1e101','x,y\n1,2\n3,1e-999',
  'x,y\n1,2\n3,=4','x,y\n1,2\n3,0x02','x,y\n1,2\n3,"4','x,y\n1,2\n3,"4"2',
  'x,y\n1,2\n3,1"2"','x,\0y\n1,2\n3,4',columns(49)+'\n'+columns(49),
  '0,1\n'.repeat(20001),'x,y\n'+'0,1\n'.repeat(20001),'ş'.repeat(1048576)+',y\n1,2\n3,4'
 ])assert.throws(()=>parse(source));
 return 'CSV analysis · six teaching examples, bilingual SVG, lossless numeric export and input validation'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(auditTraces(process.argv[2]));
