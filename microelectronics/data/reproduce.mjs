// Offline. Run with Node.js 22+.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const here=new URL('.',import.meta.url);
const read=file=>readFileSync(new URL(file,here),'utf8').replace(/^\uFEFF/,'');
const write=(file,data)=>writeFileSync(new URL(file,here),data);
function rows(name) {
 const csv=read(name).trimEnd().split(/\r?\n/);
 const cells=s=>[...s.matchAll(/(?:^|,)"((?:[^"]|"")*)"/g)].map(m=>m[1].replaceAll('""','"'));
 const headers=cells(csv.shift());
 assert.ok(headers.length>1);
 return csv.map(line=>{
  const values=cells(line);assert.equal(values.length,headers.length);
  const rec=Object.fromEntries(headers.map((name,i)=>[name,values[i]]));
  assert.equal(new URL(rec.source).protocol,'https:');return rec;
 });
}
const data=rows('discharge.csv'),catalogue=rows('catalogue.csv'),partners=rows('national.csv');
const points=data.map(r=>[Number(r.hours),Number(r.volts)]);
assert.deepEqual(points,[[0,5],[6,4.6],[12,4.1],[18,3.3],[24,2.4],[30,1.5],[36,0.8],[38,0.5]]);
assert.ok(data.every(r=>r.source==='https://doi.org/10.46578/humder.1210812'&&r.figure==='5'));
assert.equal(new Set(catalogue.map(r=>r.source)).size,catalogue.length);
const works=catalogue.filter(r=>r.doi);
assert.ok(works.every(r=>/^\d+$/.test(r.crossref_2026_12_26)));
const counts={};for(const r of partners)counts[r.university]=(counts[r.university]||0)+1;
const summary={catalogue_records:catalogue.length,articles:works.length,theses:catalogue.length-works.length,articles_2026:works.filter(r=>r.date.startsWith('2026')).length,crossref_sum:works.reduce((a,r)=>a+Number(r.crossref_2026_12_26),0),national_records:partners.length,university_count:Object.keys(counts).length,national_preprints:partners.filter(r=>r.type==='preprint').length,by_university:counts};
assert.deepEqual(Object.values(summary).slice(0,8),[27,24,3,6,117,6,5,1]);
write('summary.json',JSON.stringify(summary,null,2)+'\n');
const x=h=>80+h*16,y=v=>358-v*55;
const ticks=[0,1,2,3,4,5].map(v=>`<path d="M80 ${y(v)}h640" stroke="#dce7f1"/><text x="58" y="${y(v)+6}">${v}</text>`).join('');
const axis=[0,6,12,18,24,30,36,38].map(v=>`<text x="${x(v)}" y="382">${v}</text>`).join('');
const path=points.map(([a,b])=>`${x(a)},${y(b)}`).join(' ');
const marks=points.map(([a,b])=>`<circle fill="#0068b4" cx="${x(a)}" cy="${y(b)}" r="5"/><text x="${x(a)}" y="${y(b)-13}">${b}</text>`).join('');
write('discharge.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 464" role="img"><title>Sensor discharge in darkness. Eight values from Figure 5.</title><rect width="780" height="464" fill="white"/><g font-family="Arial,sans-serif" font-size="15" text-anchor="middle" fill="#062449"><text x="390" y="32" font-size="21" font-weight="bold">Karanlıkta deşarj / Discharge in darkness</text>${ticks}${axis}<path d="M80 68V358H720" stroke="#335578" fill="none"/><polyline points="${path}" fill="none" stroke="#0068b4" stroke-width="3"/>${marks}<text transform="translate(24 217) rotate(-90)">Gerilim / Voltage (V)</text><text x="390" y="414">Süre / Time (h)</text><text x="390" y="444" font-size="13">Şekil / Figure 5 · DOI 10.46578/humder.1210812</text></g></svg>`);
console.log(summary);
