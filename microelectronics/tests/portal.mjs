// Functional coverage independent of live Crossref responses and the current calendar.
import assert from 'node:assert/strict';
import {renderer,read} from './render.mjs';

export function auditPortal(){
 const snapshot='2026-12-27';
 const r=renderer({root:'../../',language:'tr',entry:'explorer'},snapshot);
 const {get,render}=r;
 const count=(s,re)=>(s.match(re)||[]).length;
 const keys=get('Object.keys(views)');
 const fields=get('fields'),people=get('people'),papers=get('papers');
 const challenges=get('groupChallenges');
 const topics=get('topicRecords.map(r=>r.degree+"-"+r.m.id)');
 const stories=get('historicalNews');
 assert.equal(new Set(get('news.map(n=>n.id)')).size,get('news.length'));
 assert.ok(get('calendar.every(e=>byID(news,e[3])?.link)'));
 assert.ok(get('people.every(m=>study(examples[m.id].paper).members.includes(m.id))'));
 for(const slug of keys){
  // Cold entries must work without another lazy module already loaded.
  const cold=renderer({language:'en',root:'../../',entry:slug},snapshot);
  for(const lang of ['tr','en']){
   const {body,menu}=cold.render(slug,lang);
   assert.ok(body.includes('<')&&menu.includes('/explorer/'),slug);
   assert.doesNotMatch(body+menu,/\bundefined\b|\[object Object\]|\bNaN\b/,slug)
  }
 }
 for(const lang of ['en','tr']){
  const view=slug=>render(slug,lang,false).body;
  for(const path of get('[...landingPages]')){
   const html=read(lang+'/'+path+'/index.html');
   assert.ok(html.includes('data-entry="'+path+'"')&&html.includes('hreflang="en"')&&html.includes('hreflang="tr"'),path)
  }
  assert.equal(count(view('home'),/class="fieldTile"/g),fields.length);
  assert.equal(count(view('members'),/class="person"/g),people.length);
  const leader=get('groupLeader'),role=lang==='tr'?'Grup yürütücüsü':'Group leader';
  assert.equal(leader.id,'kircay');
  for(const path of ['home','members','contact']){
   const body=view(path);
   assert.equal(count(body,/class="leaderLink"/g),1);
   const link=body.split('class="leaderLink"')[1].split('</a>')[0];
   assert.ok(link.includes('people/'+leader.id+'/?lang='+lang)&&link.includes(leader.name)&&link.includes(role));
   if(path!=='home')assert.ok(body.includes('mailto:'+get('lead')));
  }
  const roster=view('members').split('class="teamRoster"')[1];
  assert.equal(count(roster,/class="kicker leaderBadge"/g),1);
  const order=Array.from(roster.matchAll(/<h3><a class="featurelink" href="[^"]*people\/([^/]+)\//g),m=>m[1]);
  assert.deepEqual(order,Array.from(get('people.slice().sort(byFamilyName)'),m=>m.id));
  for(const term of ['grup lideri','grup yürütücüsü','group leader']){
   assert.ok(view('find?q='+encodeURIComponent(term)).includes(leader.name+' · '+role));
  }
  assert.equal(count(view('students'),/data-thesis-pick/g),topics.length);
  assert.equal(count(view('explorer'),/class="rgNode[ "]/g),fields.length+people.length);
  assert.equal(count(view('challenges'),/<article>/g),challenges.length);
  assert.equal(count(view('faq'),/id="applicant-/g),6);
  for(const f of fields){
   const area='?area='+f.id;
   assert.equal(count(view('methods'+area),/class="scMethod"/g),2);
   assert.equal(count(view('glossary'+area),/class="scTerm"/g),4);
   assert.equal(count(view('challenges'+area),/<article>/g),2);
   for(const tab of ['works','topics','ideas','portfolio']){
    const output=view('explorer'+area+'&show='+tab);
    assert.equal(count(output,/<article>/g),get('connectionData().'+(tab==='ideas'?'related':tab)+'.length'))
   }
  }
  for(const c of challenges){
   assert.ok(c.refs.every(key=>papers.some(p=>p.id===key)));
   assert.ok(view('challenges/'+c.id).includes('apply/joint?challenge='+c.id))
  }
  for(const m of people){
   view('explorer?person='+m.id);
   assert.ok(get('connectionData().works.every(p=>p.members.includes(param("person")))'));
   assert.equal(get('connectionData().topics.length'),2)
  }
  for(const p of papers){
   view('explorer?record='+p.id);
   assert.equal(get('connectionData().works[0].id'),p.id);
   if(!p.doi)continue;
   for(const prefix of ['','https://doi.org/','http://dx.doi.org/','doi: ','DOI:']){
    r.context.testTerm=prefix+p.doi;
    assert.equal(get('query=new URLSearchParams({q:testTerm});selection().map(p=>p.id).join()'),p.id);
    assert.equal(get('papers.filter(p=>smartMatch(p,[testTerm])).map(p=>p.id).join()'),p.id)
   }
   const html=read(lang+'/publications/'+p.id+'/index.html');
   assert.equal(count(html,/name="citation_author"/g),p.authors.split(', ').length);
   assert.ok(html.includes('name="citation_doi" content="'+p.doi+'"'))
  }
  assert.equal(get('papers.filter(p=>smartMatch(p,["AI"])).map(p=>p.id).sort().join()'),'drawings,pvgan,solar');
  assert.ok(get('papers.every(p=>smartMatch(p,["S₁₁"])===smartMatch(p,["S11"]))'));
  for(const term of ['MPPT','S₁₁','CMOS'])assert.ok(view('glossary?q='+term).includes('class="scTerm"'));
  assert.doesNotMatch(view('find?q=%3Cscript%3E'),/<script>/i);
  for(const x of topics)for(const y of topics){
   if(x===y)continue;
   assert.equal(count(view('compare?topics='+x+','+y+','+x+',invalid'),/class="compareMark"/g),2)
  }
  assert.equal(count(view('compare?topics='+topics.slice(0,4).join(',')),/class="compareMark"/g),3);
  view('international');
  for(const ics of get('partnerRoutes.filter(r=>r.end).map(r=>callCalendar(r,"2026-12-27"))')){
   assert.match(ics,/DTEND;VALUE=DATE:\d{8}/);
   assert.match(ics,/TRIGGER:-P7D/);
   assert.ok(ics.split('\r\n').every(l=>Buffer.byteLength(l)<=75))
  }
  assert.ok(get('partnerRoutes.filter(r=>r.end).every(r=>callCalendar(r,"2100-01-01")==="")'));
  for(const year of new Set(papers.map(p=>p.date.slice(0,4)))){
   view('review?year='+year);
   const actual=get('scienceAnnual()');
   assert.equal(actual.year,year);
   assert.equal(actual.works.length,papers.filter(p=>p.date.startsWith(year)).length);
   get('downloadFile=(body,name)=>{window.report={body,name}};scienceReportFile()');
   const report=get('window.report');
   assert.ok(report.name.endsWith(year+'-'+lang+'.html'));
   assert.doesNotMatch(report.body,/<script\b|\bundefined\b/)
  }
  view('activities');
  assert.ok(get('recognitions.every(r=>r.source.startsWith("https://")&&r.year&&r.people.length&&r.people.every(member))'));
  view('finder');
  assert.ok(get('Array.from({length:people.length},(_,i)=>finderResults([],i)[0][0].id).every((id,i,ids)=>ids.indexOf(id)===i)'));
  assert.equal(get('new Set(Array.from({length:people.length},(_,i)=>{galleryOffset=i;return featuredStudy().match(/people\\/([a-z]+)\\//)?.[1]})).size'),people.length)
 }
 get('news.unshift({id:"future-news",date:"2099-01-01"})');
 for(const [i,slug] of stories.entries()){
  const detail=render('news/'+slug,'tr',false).body;
  assert.equal(detail,render('news/'+i,'tr',false).body);
  assert.ok(detail.includes('id="announcement-'+slug+'" open'))
 }
 return 'Both languages · '+keys.length+' views, '+topics.length+' topics, '+challenges.length+' proposals, DOI lookup and legacy news links'
}
if(process.argv[1]&&import.meta.url===new URL('file://'+process.argv[1]).href)console.log(auditPortal());
