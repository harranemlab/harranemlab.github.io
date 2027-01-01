'use strict';
// This registration is initiated explicitly on a study page. Only cache these public resources.
// Reinstall to refresh the shared app after restoring the approved tag loader.
const release='20270101a';
const scope=self.registration.scope;
const prefix='hu-microelectronics-lab-'+new URL(scope).pathname+'-';
const bucket=prefix+release;
const pages=['','workbench/','toolbox/','analysis/','planner/','learning/','students/','studio/','academy/','reproduction/','campus/','pathways/','instruments/','scenes/','desk/'];
const assets=[
 './',...['en/','tr/'].flatMap(language=>pages.map(path=>language+path)),
 'favicon.svg','figures/vlf.webp','data/reproduce.mjs','data/discharge.csv','examples/trace_examples.py','examples/trace_examples.m',
 ...['0001','0004','0005','0009','0061','0068'].map(id=>'elpv/cell'+id+'.png'),
 ...['models','advanced','bibliography'].map(key=>key+'.js?v=20261226a'),
 ...['app','catalog','research','chip','modules/workbench','modules/toolbox','modules/analysis','modules/study','modules/experiments','modules/studio','modules/academy','modules/reproduction','modules/campus','modules/pathways','modules/instruments','modules/scenes','modules/desk'].map(key=>key+'.js?v='+release),
 ...['site','group','workbench','toolbox','analysis','study','roadmap','studio','academy','reproduction','campus','pathways','labkit'].map(key=>key+'.css?v='+release)
];
const allowed=new Set(assets.map(path=>new URL(path,scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(bucket);
 await store.addAll([...allowed].map(url=>new Request(url,{cache:'reload',credentials:'omit',redirect:'error'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==bucket).map(key=>caches.delete(key)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('range'))return;
 const url=new URL(request.url);
 url.hash='';
 if(!allowed.has(url.href))return;
 event.respondWith((async()=>{
  const copy=()=>caches.match(url.href,{cacheName:bucket});
  if(url.search)return await copy()||fetch(request);
  try{
   const response=await fetch(request);
   return response.status>=500?await copy()||response:response
  }catch(error){
   const saved=await copy();
   if(saved)return saved;
   throw error
  }
 })())
});
