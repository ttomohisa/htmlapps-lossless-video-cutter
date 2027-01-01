// Focused layout regression. Camera, file decoding and exports are outside this wording-only test.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const cfg={"language": "#languageButton", "help": "#helpButton", "modal": "#helpDialog", "scroll": "#helpDialog", "end": "#helpDialog [data-bk-about] > summary", "badge": "[data-i18n=\"privacy\"]", "hide": 640, "footer": 760, "header": "#helpDialog .help-head"};
const evidence=path.resolve('test-results/mobile-label');
async function main(){
 fs.mkdirSync(evidence,{recursive:true});const browser=await chromium.launch();
 try{for(const language of ['ja','en'])for(const [width,height]of [[1360,900],[320,568],[360,640],[390,844],[393,252]]){
 const context=await browser.newContext({viewport:{width,height},locale:language,reducedMotion:'reduce'});
 // Exercise the app's real no-camera fallback without requesting device access.
 if(cfg.noCamera)await context.addInitScript(()=>Object.defineProperty(navigator,'mediaDevices',{value:undefined}));
 const page=await context.newPage(),errors=[],requests=[],label=`${language}-${width}x${height}`;
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
 try{
 await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href);
 const langButton=width<=760&&cfg.phoneLanguage?cfg.phoneLanguage:cfg.language;
 await page.locator(langButton).waitFor();
 if(await page.locator('html').getAttribute('lang')!==language)await page.locator(langButton).click();
 assert.equal(await page.locator('#helpButton svg path').last().evaluate(el=>getComputedStyle(el).strokeLinecap),'round',label+': Help dot has round caps');
 const help=page.locator('#helpButton');
 assert.equal((await help.textContent()).trim(),'',label+': icon-only Help must have no visible text');
 assert.equal(await help.getAttribute('aria-label'),language==='ja'?'使い方と注意事項':'How to use & notes',label+': accessible Help name');
 assert.ok(await help.evaluate(el=>{const r=el.getBoundingClientRect();return r.width>=44&&r.height>=44;}),label+': Help touch target is 44px or larger');
 assert.equal((await page.locator('.intro-copy').textContent()).trim(),
  language==='ja'?'映像・音声を再圧縮せず、動画の必要な範囲を切り出します。':'Cut the selected video range without re-encoding its video or audio.',
  label+': concise intro');
 assert.ok(await page.locator('#dropZone').evaluate(el=>{
  const style=getComputedStyle(el),pseudo=getComputedStyle(el,'::before');
  return style.backgroundImage==='none'&&(pseudo.content==='none'||pseudo.content==='normal')&&style.backgroundColor!=='rgba(0, 0, 0, 0)';
 }),label+': drop area has a flat background without overlay');
 assert.ok(await page.locator('#fileInput').evaluate(el=>{
  const zone=el.closest('#dropZone'),singleTabStop=zone.tabIndex===-1&&el.tabIndex===0;
  el.focus();
  const focused=document.activeElement===el;
  const ring=getComputedStyle(zone).outlineStyle==='solid';
  el.blur();
  return singleTabStop&&focused&&ring;
 }),label+': keyboard file picker has one visible focus target');
 const expectedVersion = require('../app.config.json').version;
 assert.equal(await page.locator('header #versionBadge, header .version-badge, .app-header .version').count(), 0);
 const appFooter = page.locator('[data-bk-footer]');
 assert.ok((await appFooter.textContent()).includes('v' + expectedVersion));
 assert.equal(await page.locator('[data-bk-about] [data-bk-info]').getAttribute('data-version'), expectedVersion);
 const badge=page.locator(cfg.badge);
 assert.equal((await badge.textContent()).trim(),language==='ja'?'完全ローカル処理':'Fully local processing');
 assert.equal(await badge.isVisible(),page.viewportSize().width > 820 && (width>cfg.hide),label+': existing badge visibility');
 if (await badge.isVisible())assert.ok(await badge.evaluate(el=>{const r=el.getBoundingClientRect(),p=el.parentElement.getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1;}),label+': label fits');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+': page width');
 if(cfg.footer)assert.equal(await page.locator('body > footer').isVisible(),page.viewportSize().width > 820,label+': existing footer hiding');
 else assert.equal(await page.locator('body > footer').count(),0,'No informational footer is added');
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 if(width!==393)await page.screenshot({path:path.join(evidence,label+'.png')});
 await page.locator(width<=760&&cfg.phoneHelp?cfg.phoneHelp:cfg.help).click();
 assert.ok(await page.getByRole('button',{name:language==='ja'?'閉じる':'Close',exact:true}).isVisible(),label+': accessible Help close name');
 await page.locator(cfg.scroll).evaluate(el=>{el.scrollTop=el.scrollHeight;});
 const bounds=await page.locator(cfg.end).evaluate(el=>{el.scrollIntoView({block:'end'});const r=el.getBoundingClientRect();let top=0,bottom=innerHeight;for(let p=el.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(s.overflowY)){const b=p.getBoundingClientRect();top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom);}}return{top:r.top,bottom:r.bottom,clipTop:top,clipBottom:bottom};});
 assert.ok(bounds.top>=bounds.clipTop-1&&bounds.bottom<=bounds.clipBottom+1,label+': Help end reachable '+JSON.stringify(bounds));
 const header=await page.locator(cfg.header).boundingBox();assert.ok(header&&header.y>=0&&header.y+header.height<=height,label+': Help header visible');
 await page.keyboard.press('Escape');assert.equal(await page.locator(cfg.modal).isVisible(),false,label+': Escape closes Help');
 assert.deepEqual(errors,[],label+': runtime errors');assert.deepEqual(requests,[],label+': external requests');console.log('PASS '+label);
 }catch(error){await page.screenshot({path:path.join(evidence,'failure-'+label+'.png')}).catch(()=>{});throw error;}finally{await context.close();}
 }}finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
