// Requires Node 22+, Playwright and Chromium. From the repository root:
// node microelectronics/tests/offline.mjs
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {resolve,extname} from 'node:path';
import {readFile} from 'node:fs/promises';

const {chromium}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const prefix='/microelectronics/';
const cachePrefix='hu-microelectronics-lab-';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json',
 '.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2',
 '.webmanifest':'application/manifest+json','.csv':'text/csv','.py':'text/plain','.m':'text/plain'};

// A real loopback origin allows native worker registration and navigation interception.
let offline=false;
const server=createServer(async(req,res)=>{
 try{
  const {pathname}=new URL(req.url,'http://127.0.0.1');
  const file=resolve(root,decodeURIComponent(pathname.slice(prefix.length)),pathname.endsWith('/')?'index.html':'');
  // Chromium workers can still reach loopback despite context.setOffline.
  if(offline)return req.socket.destroy();
  if(!pathname.startsWith(prefix)||!file.startsWith(root))return res.writeHead(404).end();
  const content=await readFile(file);
  res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(content)
 }catch{res.writeHead(404).end()}
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
const origin='http://127.0.0.1:'+server.address().port;
const scope=origin+prefix;
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const context=await browser.newContext({serviceWorkers:'allow',reducedMotion:'reduce'});
 try{await run(context)}finally{await context.close()}
}finally{
 await browser?.close();
 server.close()
}

async function run(context){
 const errors=[];
 context.setDefaultTimeout(15000);
 await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
 context.on('page',page=>{
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',msg=>{
   const url=msg.location().url;
   if(msg.type()==='error'&&(!url||url.startsWith(origin)))errors.push(url+' '+msg.text())
  })
 });
 async function visit(path,marker){
  const page=await context.newPage();
  const response=await page.goto(scope+path);
  assert.ok(response.ok(),path+' HTTP '+response.status());
  if(offline)assert.ok(response.fromServiceWorker(),path+' bypassed the worker');
  await page.locator('#main:not([aria-busy]) '+marker).first().waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'),path.slice(0,2));
  assert.deepEqual(errors,[],path+' '+errors.join('\n'));
  return page
 }
 async function toggle(page,install){
  const button=page.locator('#lab-offline');
  await button.click();
  try{
   await page.locator('#lab-offline[data-installed="'+install+'"]:enabled').waitFor()
  }catch(error){
   throw new Error('Offline status: '+await page.locator('#offline-status').textContent(),{cause:error})
  }
  assert.ok((await page.locator('#offline-status').textContent()).trim())
 }
 const start=await visit('tr/workbench/','#lab-offline');
 assert.deepEqual(await start.evaluate(async()=>[!!await navigator.serviceWorker.getRegistration(),await caches.keys()]),[false,[]]);
 await start.evaluate(async()=>{
  const other=await caches.open('unrelated-cache');
  await other.put('/other-app/data',new Response('preserve'))
 });
 await toggle(start,true);
 assert.equal(await start.evaluate(async()=>(await navigator.serviceWorker.getRegistration())?.scope),scope);
 const names=await start.evaluate(()=>caches.keys());
 assert.ok(names.some(name=>name.startsWith(cachePrefix)));
 assert.deepEqual(names.filter(name=>!name.startsWith(cachePrefix)),['unrelated-cache']);
 await start.close();

 // A new tab per route prevents an already rendered page from masking an uncached dependency.
 await context.setOffline(true);
 offline=true;
 for(const [path,marker] of [['en/toolbox/','#tb-plot svg'],['tr/analysis/','#trace-plot svg'],
  ['tr/planner/','#planForm'],['en/learning/','.learnGrid a'],['en/studio/','#st-plot svg'],
  ['tr/campus/','#campusModel'],['tr/pathways/','#questionForm'],['en/reproduction/','#rep-record'],
  ['en/instruments/','#ik-chart svg'],['tr/scenes/','#sc-board'],['tr/desk/','#dk-references'],
  ['tr/academy/','#academy-sheet']]){
  const page=await visit(path,marker);
  await page.close()
 }
 const rf=await visit('tr/#workbench/rf','#wb-match');
 const xs=rf.locator('#wb-Xs'),expected=String(-Number(await rf.locator('#wb-X').inputValue()));
 assert.notEqual(await xs.inputValue(),expected);
 await rf.locator('#wb-match').click();
 assert.equal(await xs.inputValue(),expected);
 const reload=await rf.reload();
 assert.ok(reload.ok()&&reload.fromServiceWorker());
 await rf.locator('#main:not([aria-busy]) #wb-match').waitFor();
 assert.equal(await xs.inputValue(),expected);
 await rf.close();

 offline=false;
 await context.setOffline(false);
 const finish=await visit('tr/workbench/','#lab-offline[data-installed="true"]');
 await toggle(finish,false);
 assert.equal(await finish.evaluate(async()=>!!await navigator.serviceWorker.getRegistration()),false);
 assert.deepEqual(await finish.evaluate(()=>caches.keys()),['unrelated-cache']);
 assert.equal(await finish.evaluate(async()=>(await caches.match('/other-app/data'))?.text()),'preserve');
 assert.deepEqual(errors,[]);
 console.log('PASS offline opt-in, thirteen fresh navigations, RF matching, reload and scoped removal')
}
