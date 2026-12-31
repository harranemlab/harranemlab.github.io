// Requires Node 22+, Playwright and its Chromium runtime. From the repository root:
// node microelectronics/tests/browser.mjs
// All navigation is fulfilled from the local static files. There is no server, analytics or external I/O.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {resolve,sep} from 'node:path';
import {readFile} from 'node:fs/promises';

const {chromium}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const origin='https://local.invalid';
const prefix='/microelectronics/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try {
 for(const lang of ['tr','en']){
  for(const width of [390,1440])await run(lang,width)
 }
} finally {
 await browser.close()
}

async function run(lang,width){
 const context=await browser.newContext({
  viewport:{width,height:width===390?844:950},locale:lang,serviceWorkers:'block',
  reducedMotion:'reduce',colorScheme:'light'
 });
 const errors=[];
 await context.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.origin!==origin)return route.abort();
  const name=decodeURIComponent(url.pathname.slice(prefix.length));
  const path=resolve(root,name,url.pathname.endsWith('/')?'index.html':'');
  if(!url.pathname.startsWith(prefix)||!path.startsWith(root.endsWith(sep)?root:root+sep)){
   return route.abort()
  }
  try{await route.fulfill({path})}
  catch(error){errors.push(error.message);await route.abort()}
 });
 const page=await context.newPage();
 page.setDefaultTimeout(8000);
 page.on('pageerror',e=>errors.push(e.message));
 const el=selector=>page.locator(selector);
 const wait=selector=>el(selector).first().waitFor({state:'visible'});
 const click=selector=>el(selector).click();
 async function layout(){
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  assert.ok(overflow<=1,`Overflow ${overflow}px at ${width}px on ${page.url()}`);
  assert.deepEqual(errors,[],page.url())
 }
 async function visit(path,marker){
  await page.goto(origin+prefix+lang+'/'+path);
  await wait('#main:not([aria-busy]) '+marker);
  assert.equal(await el('html').getAttribute('lang'),lang);
  await layout()
 }
 try {
  await visit('','.fieldTile');
  assert.equal(await el('.fieldTile').count(),6);
  const leaderLabel=lang==='tr'?'Grup yürütücüsü':'Group leader';
  assert.ok((await el('.portalhero .leaderLink').textContent()).includes(leaderLabel));
  await el('.portalhero .leaderLink').press('Enter');
  await wait('.profile .leaderBadge');
  assert.equal(await el('.profile .leaderBadge').textContent(),leaderLabel);
  assert.equal(await el('html').getAttribute('lang'),lang);
  assert.ok((await el('main h1').textContent()).includes('Ali Kırçay'));
  await layout();
  await visit('','.fieldTile');
  await click('#study-toggle');
  assert.equal(await el('#study-grid .studyTile:visible').count(),8);
  assert.equal(await el('#feature-frame').isVisible(),false);
  await layout();
  await click('#study-toggle');
  await wait('#feature-frame .studyPrompt');
  const studies=new Set();
  for(let i=0;i<8;i++){
   studies.add(await el('#feature-frame .studyPrompt a').getAttribute('href'));
   await click('[data-slide="1"]')
  }
  assert.equal(studies.size,8);
  assert.equal(await el('#feature-frame .studyPrompt a').getAttribute('href'),[...studies][0]);
  await click('#theme-switch');
  assert.equal(await el('html').getAttribute('data-theme'),'dark');
  await click('#theme-switch');

  if(await el('#menubtn').isVisible())await click('#menubtn');
  const menu=el('#links .subMenu').filter({has:el('a[href*="/explorer/"]')});
  await menu.locator('summary').press('Enter');
  await menu.locator('a[href*="/explorer/"]').click();
  await wait('.rgDiagram');
  assert.equal(await el('.rgNode').count(),14);
  await click('[data-network="analog"]');
  await click('[data-network="tab-topics"]');
  await wait('.rgList article');
  await layout();
  await click('[data-network="reset"]');
  assert.equal(await el('.rgList article').count(),27);

  await visit('campus/','#campusModel');
  await click('[data-scene="1"]');
  assert.equal(await el('#spread').inputValue(),'85');
  await click('[data-scene="2"]');
  assert.ok(await el('#rho').isVisible());
  await el('#rho').fill('1');
  assert.ok((await el('#standingRatio').textContent()).includes('∞'));
  await layout();
  await visit('pathways/','#problemForm');
  await el('#problemText').fill('antenna rf test-only');
  await click('#problemForm button');
  assert.ok(await el('#problemMatches a[href*="industry/rf"]').count());
  await el('#fromField').selectOption('analog');
  await el('#toField').selectOption('power');
  await el('#testKind').selectOption('2');
  await click('#questionForm button');
  assert.ok(page.url().includes('pathways/analog?with=power&check=2'));
  assert.ok(!page.url().includes('test-only'));
  await layout();
  await visit('quality/','.auditStamp');
  await click('.localStats summary');
  assert.ok(!(await el('#usageOpt').isChecked()));
  await el('#usageOpt').check();
  await visit('studio/','#st-plot');
  await visit('quality/','.auditStamp');
  await click('.localStats summary');
  assert.equal(await el('#usageTable dd').first().textContent(),'1');
  await el('#usageOpt').uncheck();
  assert.equal(await page.evaluate(()=>localStorage.getItem('hu.microelectronics.counters.v1')),null);
  await visit('#members','.teamRoster');
  assert.equal(await el('.leaderContact [href^="mailto:"]').getAttribute('href'),'mailto:kircay@harran.edu.tr');
  assert.equal(await el('.teamRoster .leaderBadge').count(),1);
  assert.equal(await el('.teamRoster .person').count(),8);
  const widths=await el('.teamRoster .person').evaluateAll(cards=>cards.map(c=>c.getBoundingClientRect().width));
  assert.ok(Math.max(...widths)-Math.min(...widths)<1);
  await visit('finder/','.natCards');
  await el('.natCards a[href*="apply/joint"]').first().click();
  await wait('#applyForm');
  assert.equal(await el('#applyForm [name=kind]').inputValue(),'joint');

  await visit('students/','[data-thesis-pick]');
  const picks=el('[data-thesis-pick]');
  assert.equal(await picks.count(),16);
  for(const i of [0,8,1])await picks.nth(i).check();
  assert.equal(await picks.nth(2).isDisabled(),true);
  await click('.thesisTray a');
  await wait('.thesisMatrix');
  assert.equal(await el('.compareMark').count(),3);
  await layout();
  await page.reload();
  await wait('.thesisMatrix');
  const other=lang==='en'?'tr':'en';
  await click('[data-lang="'+other+'"]');
  assert.equal(await el('html').getAttribute('lang'),other);
  assert.equal(await el('.compareMark').count(),3);
  await click('[data-lang="'+lang+'"]');
  await click('#resetTopics');
  assert.equal(await el('#shareTopics').isDisabled(),true);
  await visit('faq/','.studentFAQ');
  await click('#applicant-2 summary');
  await wait('#applicant-2 p');

  await visit('challenges/','.rgTaskGrid');
  assert.equal(await el('.rgTaskGrid article').count(),6);
  await el('.rgTaskGrid summary').first().click();
  await wait('.rgTaskGrid details[open] dl');
  await visit('activities/','.natCards');
  await visit('methods/','.scMethod');
  await visit('glossary/','.scTerm');
  await el('#scSearch input').fill('MPPT');
  await click('#scSearch button');
  await wait('.scResults a');
  assert.match(await el('.scTermPair').first().innerText(),/MPPT/i);
  await visit('science/','#scPlot');
  await click('[data-point="7"]');
  assert.equal(await el('[data-point="7"]').getAttribute('aria-pressed'),'true');
  await visit('review/','#scReportDownload');
  const download=page.waitForEvent('download');
  await click('#scReportDownload');
  const file=await download;
  assert.ok(file.suggestedFilename().endsWith('-'+lang+'.html'));
  assert.doesNotMatch(await readFile(await file.path(),'utf8'),/<script\b/i);

  await visit('matrix/','.pairTable');
  assert.equal(await el('.pairTable button').count(),56);
  const pair='[data-a="fzadalar"][data-b="kircay"]';
  await click(pair);
  assert.ok(await el('.pairResult a[href*="/publications/biomedical/"]').count());
  await click('[data-pair-view="grants"]');
  assert.equal(await el(pair).getAttribute('data-count'),'1');
  await click('[data-pair-view="shared"]');
  await el(pair).press('ArrowRight');
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.b),'mhsuzer');
  await click('[data-pair-reset]');
  assert.equal(await el('.pairTable [aria-pressed=true]').count(),0);
  await el('select[name=first]').selectOption('nbesli');
  await el('select[name=second]').selectOption('ruknettin');
  await wait('.pairResult .pairTitle');
  await page.reload();
  await wait('.pairResult .pairTitle');
  assert.equal(await el('.pairTable [aria-pressed=true]').count(),2);
  await layout();

  await visit('#industry/analog','#recipient');
  assert.equal(await el('#recipient optgroup option').count(),4);
  assert.equal(await el('#draft').getAttribute('href'),null);
  await el('#recipient').selectOption('fzadalar');
  await el('#brief').fill('A&B + test');
  const draft=await el('#draft').getAttribute('href');
  assert.ok(draft.startsWith('mailto:fzadalar@harran.edu.tr?'));
  assert.ok(decodeURIComponent(draft).includes('A&B + test'));
  await el('#recipient').selectOption('coordination');
  assert.match(await el('#draft').getAttribute('href'),/^mailto:kircay@/);
  await layout();
  await visit('#research/power','.methodSummary');
  assert.equal(await el('.fieldRoster a').count(),3);
  await visit('planner/','#planForm');
  await el('#planForm [name=hours]').fill('8');
  await click('#planForm button[type=submit]');
  await wait('#planResult');
  await layout();
  await visit('workbench/','#wb-csv');
  await click('#wb-play');
  await page.waitForFunction(()=>document.querySelector('#wb-play').getAttribute('aria-pressed')==='true');
  await click('#wb-play');
  assert.equal(await el('#wb-play').getAttribute('aria-pressed'),'false');
  await click('#wb-link');
  await layout();

  await visit('publications/','#q');
  await el('#q').fill('https://doi.org/10.46578/humder.1741743');
  await wait('#results .paper');
  assert.equal(await el('#results .paper').count(),1);
  await layout();
  console.log('PASS',lang,width)
 } finally {
  await context.close()
 }
}
