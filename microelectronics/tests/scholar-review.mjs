import assert from 'node:assert/strict';
import {discover} from '../scripts/publication-review.mjs';
import {doiKey,openURL,topics} from '../scripts/review-tools.js';
import {linkGuide} from '../scripts/link-review.mjs';
import {renderer} from './render.mjs';

assert.equal(doiKey('https://doi.org/10.1234/Ab'), '10.1234/ab');
assert.equal(doiKey('10.1234/ab?token=abc'), '');
for(const url of ['javascript:alert(1)','https://user:pass@example.org/','file:///tmp/doc','http://example.org/']){
 assert.equal(openURL({open_access:{is_oa:true,oa_url:url}}),'');
}
const oa={open_access:{is_oa:true,oa_url:'https://example.org/paper'}};
assert.equal(openURL(oa),'https://example.org/paper');
assert.equal(openURL({open_access:{...oa.open_access,is_oa:false}}),'');
assert.deepEqual(topics('CMOS fractional-order circuits'),['analog','fractional']);
assert.deepEqual(topics('Microwave agricultural sensor'),['rf','agriculture']);
assert.deepEqual(topics('Güneş paneli görüntü işleme'),['power','signals']);
assert.deepEqual(topics('Unclassified work'),[]);

const people=[{name:'Dr. A One',orcid:'0000-0000-0000-0001'},{name:'B Two'}];
const work={type:'journal-article',DOI:'10.1234/ab',title:['<i>Analog</i> | sample'],author:[{given:'B',family:'Two'}]};
const calls=[],review=[];
const crossref=async path=>{
 const q=new URLSearchParams(path);calls.push(q);
 const items=q.get('filter').startsWith('doi:')?[{...work,DOI:'10.1234/cd'}]:
  [work,{...work,DOI:'10.1234/known'},{...work,DOI:'bad'}];
 return {item:{items}}
};
const openalex=async path=>{
 if(path.startsWith('/authors?'))return {data:{results:[{id:'https://openalex.org/A123',display_name:'B Two'}]}};
 const authorships=[{raw_author_name:'B Two'}];
 const results=['ab','cd','ef','known'].map(k=>({doi:'https://doi.org/10.1234/'+k.toUpperCase(),authorships,...oa}));
 return {data:{results}};
};
const lines=await discover({people,known:new Set(['10.1234/known']),crossref,openalex,review});
const candidates=lines.filter(l=>l.startsWith('[10.'));
assert.equal(candidates.length,2);
assert.ok(candidates.every(l=>l.includes('A One, B Two (name only)')&&l.includes('OpenAlex OA')&&!l.includes('<i>')));
assert.ok(lines.some(l=>l.startsWith('- [10.1234/known]')));
assert.ok(review.some(l=>l.includes('10.1234/ef')));
assert.deepEqual(calls.slice(0,2).map(q=>q.get('rows')),['12','12']);
const deferred=[];
const fallback=await discover({people,known:new Set(['10.1234/known']),crossref,openalex:async()=>({code:429}),review:deferred});
assert.ok(fallback.some(l=>l.startsWith('[10.1234/ab]'))&&deferred.some(s=>s.includes('429')));

const {get,render}=renderer();
const origin='https://harranemlab.github.io/microelectronics/';
const guide=linkGuide({origin,people:get('people'),papers:get('papers'),coauthors:[],projects:get('projects'),linksAbroad:get('linksAbroad')});
for(const m of get('people')){
 const resourceLinks=get('resources(member('+JSON.stringify(m.id)+'),true)');
 const links=[...resourceLinks.matchAll(/href="(https:[^"]+)"/g)];
 assert.ok(links.length>=2);
 for(const [,href] of links){
  const alternative=guide.alternative(href.replaceAll('&amp;','&'));
  assert.ok(alternative.includes('/people/'+m.id+'/')&&alternative.includes('/files/'+m.id+'.pdf'),href)
 }
}
for(const relation of get('linksAbroad'))assert.ok(guide.alternative(relation[6].split('#')[0]).includes('doi.org/'));
const source='https://example.org/review?name=one&lang=tr';
guide.remember(source,origin);
guide.remember(source,origin+'tr/');
assert.ok(guide.format(source,403).includes(source)&&guide.alternative(source).includes(origin+'tr/'));
for(const lang of ['tr','en']){
 const html=render('updates',lang).body;
 assert.ok(html.includes('OpenAlex')&&html.includes('scripts/publication-review.md')&&html.includes('id="reviewExport" disabled'));
 assert.match(html,/<select name="source"><option value="cr">Crossref<\/option><option value="oa">/);
 const owner=html.match(/<select name="owner" required>(.*?)<\/select>/s)[1];
 const ids=[...owner.matchAll(/<option value="([^"]+)">/g)].map(m=>m[1]);
 assert.equal(ids.join(','),get('[...people].sort(byFamilyName).map(m=>m.id).join(",")'));
}
