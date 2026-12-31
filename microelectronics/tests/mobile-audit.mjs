// No npm packages. CI runs Chrome over a private debugging pipe. For the same
// local checks set CHROMIUM_PATH=/path/to/chrome and run node tests/mobile-audit.mjs.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';

const origin='https://harranemlab.github.io/microelectronics/';
const routes=['','academy','studio','reproduction','campus','pathways'];
const types={html:'text/html',css:'text/css',js:'application/javascript',svg:'image/svg+xml',png:'image/png',webp:'image/webp',jpg:'image/jpeg'};
const KiB=1024;

function auditBundles(){
 const assets=new Map(),pages=[];
 const add=(path,file)=>{
  if(!assets.has(path)){
   const content=readFileSync(new URL('../'+file,import.meta.url));
   assets.set(path,{content,type:types[file.split('.').at(-1)],size:gzipSync(content).length});
  }
  return assets.get(path)
 };
 for(const route of routes){
  const suffix=route?route+'/':'';
  const pair=[];
  for(const language of ['tr','en']){
   const key=language+'/'+suffix,url=new URL(key,origin),path=url.pathname;
   const page=add(path,key+'index.html'),html=page.content.toString();
   const heading=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
   const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
   assert.ok(heading&&description&&html.includes('<title>'+heading),key+' title, heading and description');
   assert.ok(html.includes('<html lang="'+language+'">')&&html.includes('data-language="'+language+'"'),key+' language');
   assert.ok(html.includes('<main id="main" tabindex="-1">')&&html.includes('href="#main"'),key+' skip link');
   assert.ok(html.includes('name="viewport" content="width=device-width'),key+' mobile viewport');
   assert.ok(html.includes('rel="canonical" href="'+url.href+'"'),key+' canonical');
   for(const l of ['en','tr']){
    assert.ok(html.includes('hreflang="'+l+'" href="'+origin+l+'/'+suffix+'"'),key+' alternate '+l);
    assert.ok(html.includes('data-lang="'+l+'"'),key+' language control '+l)
   }
   // A fixed byte budget catches regressions even when network speed varies.
   // Count each local resource once, including preloaded scripts, before caching.
   const files=new Set();
   let size=page.size;
   for(const [,src] of html.matchAll(/<(?:script|img|link)\b[^>]*(?:src|href)="([^"]+\.(?:js|css|svg|png|jpg|webp)(?:\?[^"]*)?)"/g)){
    const file=new URL(src,url);
    if(!file.href.startsWith(origin)||files.has(file.pathname))continue;
    files.add(file.pathname);
    size+=add(file.pathname,file.pathname.slice(new URL(origin).pathname.length)).size
   }
   assert.ok(files.has('/microelectronics/app.js')&&files.has('/microelectronics/site.css'),key+' shell');
   if(route){
    assert.ok(html.includes('data-entry="'+route+'"')&&files.has('/microelectronics/modules/'+route+'.js')&&files.has('/microelectronics/'+route+'.css'),key+' section bundle')
   }
   assert.ok(page.content.length<=128*KiB&&size<=220*KiB,key+' exceeds 128 KiB HTML or 220 KiB gzipped local bundle');
   pair.push({heading,description,files});
   pages.push({path,language,heading,size})
  }
  assert.notEqual(pair[0].heading,pair[1].heading,suffix+' translated heading');
  assert.notEqual(pair[0].description,pair[1].description,suffix+' translated description');
  const runtime=files=>Array.from(files).filter(f=>/\.(?:js|css)$/.test(f)).sort();
  assert.deepEqual(runtime(pair[0].files),runtime(pair[1].files),suffix+' TR/EN runtime parity')
 }
 return {assets,pages}
}

// Only the server's loopback origin and the explicitly audited assets are available.
function serve(assets){
 return createServer((req,res)=>{
  const item=assets.get(req.url.split('?')[0]);
  if(!item||req.method!=='GET')return res.writeHead(404).end();
  res.writeHead(200,{
   'Content-Type':item.type,
   'Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'",
   'Cache-Control':'no-store'
  }).end(item.content)
 })
}

// Chrome's pipe speaks NUL-delimited DevTools protocol messages on descriptors
// 3 and 4. No debugging port, browser extension or external web driver is needed.
function protocol(child){
 let next=0,buffer='',diagnostic='';
 const pending=new Map();
 child.stderr.on('data',chunk=>{diagnostic=(diagnostic+chunk).slice(-900)});
 let closed;
 const stop=error=>{closed=error;for(const waiter of pending.values())waiter.reject(error)};
 child.on('error',stop);
 child.on('exit',code=>stop(Error('Chrome exited '+code+' '+diagnostic)));
 child.stdio[3].on('error',stop);
 child.stdio[4].on('error',stop).setEncoding('utf8').on('data',chunk=>{
  const frames=(buffer+chunk).split('\0');
  buffer=frames.pop();
  for(const frame of frames){
   const {id,result,error}=JSON.parse(frame),waiter=pending.get(id);
   if(waiter)error?waiter.reject(Error(error.message)):waiter.resolve(result)
  }
 });
 function send(method,params={},sessionId){
  if(closed)return Promise.reject(closed);
  const id=++next;
  return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>finish(reject,Error('No reply for '+method+' '+diagnostic)),20000);
   function finish(done,value){clearTimeout(timer);pending.delete(id);done(value)}
   pending.set(id,{resolve:v=>finish(resolve,v),reject:e=>finish(reject,e)});
   child.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0')
  })
 }
 return send
}

// Run inside the loaded page. Runtime-only controls and footer distinguish a
// successful startup from the static HTML that is visible before scripts run.
async function inspect(){
 const $=s=>document.querySelector(s),problems=window.__mobileErrors;
 const check=(ok,label)=>{if(!ok)problems.push(label)};
 await document.fonts.ready;
 await new Promise(requestAnimationFrame);
 check($('#foot .footerlinks')&&!$('#main[aria-busy],#reloadSection'),'client startup');
 check(document.querySelectorAll('main h1').length===1,'expected one main h1');
 check(!document.querySelector('img:not([alt])'),'missing alt text');
 const ids=Array.from(document.querySelectorAll('[id]'),n=>n.id);
 check(new Set(ids).size===ids.length,'duplicate IDs');
 const width=()=>check(innerWidth===360&&document.documentElement.scrollWidth<=361,'horizontal overflow at '+innerWidth+' / '+document.documentElement.scrollWidth);
 width();
 const menu=$('#menubtn');
 check(menu?.getBoundingClientRect().height>0&&menu.getAttribute('aria-expanded')==='false'&&menu.getAttribute('aria-controls')==='links','mobile menu');
 if(menu){
  menu.click();
  check(menu.getAttribute('aria-expanded')==='true'&&$('#links').getBoundingClientRect().height>0,'menu opening');
  width();
  const first=$('#links a');
  first?.focus();
  check(first&&document.activeElement===first,'menu link focus');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  check(menu.getAttribute('aria-expanded')==='false'&&document.activeElement===menu,'Escape and focus restoration')
 }
 const language=document.documentElement.lang;
 check($('[data-lang="'+language+'"][aria-pressed=true]'),'active language');
 return {path:location.pathname,language,problems,heading:$('main h1')?.innerText.replace(/\s+/g,' ').trim()}
}

async function runBrowser(executable,{assets,pages}){
 const server=serve(assets);
 server.listen(0,'127.0.0.1');
 await once(server,'listening');
 const base='http://127.0.0.1:'+server.address().port;
 const dir=mkdtempSync(join(tmpdir(),'hu-mobile-'));
 const child=spawn(executable,[
  '--headless','--no-first-run','--disable-background-networking','--disable-gpu','--disable-dev-shm-usage',
  '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--remote-debugging-pipe','--user-data-dir='+dir,'about:blank'
 ],{stdio:['ignore','ignore','pipe','pipe','pipe']});
 const send=protocol(child);
 try{
  const {targetId}=await send('Target.createTarget',{url:'about:blank'});
  const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  const call=(method,args)=>send(method,args,sessionId);
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await call('Page.addScriptToEvaluateOnNewDocument',{source:`
   window.__mobileErrors=[];
   addEventListener('error',e=>window.__mobileErrors.push(e.message));
   addEventListener('unhandledrejection',e=>window.__mobileErrors.push(String(e.reason)));
   window.__mobileReady=new Promise(resolve=>addEventListener('load',resolve,{once:true}));
  `});
  for(const {path,language,heading} of pages){
   const target=base+path;
   const {errorText}=await call('Page.navigate',{url:target});
   assert.ok(!errorText,path+' '+errorText);
   // Page.navigate commits the new document. Wait on its actual load event,
   // including the section module, rather than sleeping for a fixed interval.
   const {result,exceptionDetails}=await call('Runtime.evaluate',{
    expression:`window.__mobileReady.then(${inspect.toString()})`,awaitPromise:true,returnByValue:true
   });
   assert.ok(!exceptionDetails,path+' '+exceptionDetails?.exception?.description);
   assert.deepEqual(result.value,{path,language,heading,problems:[]},path+' mobile layout and startup');
   const {nodes}=await call('Accessibility.getFullAXTree');
   const controls=nodes.filter(n=>!n.ignored&&/^(button|link|textbox|searchbox|checkbox|radio|combobox|slider|spinbutton)$/.test(n.role?.value));
   assert.ok(controls.length,path+' accessible controls');
   const unnamed=controls.filter(n=>!n.name?.value.trim()).map(n=>n.role.value);
   assert.deepEqual(unnamed,[],path+' missing accessible names')
  }
 }finally{
  server.close();
  server.closeAllConnections();
  if(child.exitCode===null&&!child.signalCode&&child.pid){
   const exited=once(child,'exit');
   // Give the browser time to stop its renderers before deleting the profile.
   const timeout=setTimeout(()=>child.kill('SIGKILL'),3000);
   try{
    await send('Browser.close').catch(()=>{});
    await exited
   }finally{clearTimeout(timeout)}
  }
  rmSync(dir,{recursive:true,force:true,maxRetries:3})
 }
}

export async function auditMobile(){
 const bundle=auditBundles(),exe=process.env.CHROMIUM_PATH||(process.env.GITHUB_ACTIONS==='true'?'google-chrome':'');
 if(exe)await runBrowser(exe,bundle);
 const peak=Math.ceil(Math.max(...bundle.pages.map(p=>p.size))/KiB);
 return 'Mobile · '+bundle.pages.length+' bilingual entries, peak '+peak+' KiB gzipped, '+
  (exe?'360 px in Chrome, menu and accessible names verified':'browser skipped (set CHROMIUM_PATH)')
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(await auditMobile())
