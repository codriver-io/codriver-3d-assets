import {chromium} from 'playwright';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {VIEW_ONLY_NOTE,isViewOnly,modelUrl} from '../src/view-only.js';
const base=process.argv[2]||'http://localhost:4173',out=process.argv[3]||'tmp/browser';
await mkdir(out,{recursive:true});
const catalog=JSON.parse(await readFile('dist/asset-catalog.json'));
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:1100}}),errors=[],failed=[],report=[];
const watch=p=>{p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)failed.push({url:r.url(),status:r.status()});});};
watch(page);
try{
 await page.goto(base+'/');await page.waitForSelector('#list .asset');assert.equal(await page.locator('#list .asset').count(),catalog.assets.length);
 assert.match(await page.locator('h1').innerText(),/Open models\.\s+Endless worlds\./);
 assert.equal(await page.locator('#total-models').innerText(),String(catalog.assets.length));
 assert.equal(await page.locator('#contribute').getAttribute('href'),'https://github.com/codriver-io/codriver-3d-assets/blob/main/CONTRIBUTING.md');
 assert.ok(await page.locator('.brand img').evaluate(img=>img.complete&&img.naturalWidth>0),'Helmet logo loaded');
 await page.locator('[data-kind="building"]').click();assert.equal(await page.locator('#list .asset').count(),catalog.assets.filter(a=>a.kind==='building').length);
 await page.locator('#search').fill('Habitat 67');assert.equal(await page.locator('#list .asset').count(),1);
 await page.locator('#search').fill('');await page.selectOption('#city',{label:'— — Paris'});
 assert.equal(await page.locator('#list .asset').count(),catalog.assets.filter(a=>a.kind==='building'&&a.location.includes('Paris')).length);
 await page.locator('#search').fill('not-a-real-model');assert.ok(await page.locator('#empty').isVisible());
 await page.locator('#empty-reset').click();await page.locator('#search').fill('Montreal');
 assert.ok(await page.locator('#list .asset').count()>0,'Accent-insensitive city search');
 await page.locator('#reset').click();
 if(catalog.assets.some(a=>a.added)){
  const firstCard=async()=>{const id=await page.locator('#list .asset').first().getAttribute('data-id');return catalog.assets.find(a=>a.id===id);},fresh=d=>!!d&&Date.now()-Date.parse(d+'T00:00:00Z')<7*864e5,latest=key=>catalog.assets.map(a=>a[key]).filter(Boolean).sort().at(-1);
  assert.equal(await page.locator('#list .fresh').count(),catalog.assets.filter(a=>fresh(a.added)||fresh(a.updated)).length,'New and Updated tags last a week');
  await page.selectOption('#sort','updated');assert.equal(await page.locator('#list .asset').count(),catalog.assets.filter(a=>a.updated).length,'Recently updated lists changed models only');
  assert.equal(new URL(page.url()).searchParams.get('sort'),'updated');
  assert.equal((await firstCard()).updated,latest('updated'),'Latest update first');
  await page.selectOption('#sort','new');assert.equal(await page.locator('#list .asset').count(),catalog.assets.length);
  assert.equal((await firstCard()).added,latest('added'),'Newest model first');
  await page.locator('#reset').click();assert.equal(await page.locator('#sort').inputValue(),'place');
 }
 await page.waitForTimeout(1000);await page.screenshot({path:out+'/desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});await page.locator('#search').fill('');
 await page.setViewportSize({width:320,height:740});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No narrow-phone horizontal page overflow');
 await page.setViewportSize({width:390,height:844});
 await page.waitForTimeout(200);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No mobile horizontal page overflow');
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:out+'/mobile.png'});
 await page.locator('#library').scrollIntoViewIfNeeded();await page.screenshot({path:out+'/mobile-library.png'});
 await page.locator('#search').fill('Jacques');await page.locator('[data-id="pont-jacques-cartier"]').click();
 assert.ok(await page.locator('#inspector-dialog').evaluate(d=>d.open),'Mobile sheet opens');
 assert.equal(await page.locator('#mobile-detail .files:not(.scene-files) a[download]').count(),2);
 const scenes=JSON.parse(await readFile('dist/scenes/catalog.json')),scene=scenes.scenes[0];
 assert.equal(await page.locator('#mobile-detail .scene-files a[download]').count(),1);
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#mobile-detail .scene-files a[download]').click()]);
 await download.saveAs(out+'/downloaded-scene.zip');
 assert.equal(createHash('sha256').update(await readFile(out+'/downloaded-scene.zip')).digest('hex'),scene.sha256);
 await page.locator('#mobile-detail iframe').waitFor();
 await page.frameLocator('#mobile-detail iframe').locator('#metrics').filter({hasText:'triangles'}).waitFor({state:'attached'});
 await page.screenshot({path:out+'/mobile-model.png'});
 await page.keyboard.press('Escape');assert.ok(!(await page.locator('#inspector-dialog').evaluate(d=>d.open)),'Escape closes mobile sheet');
 await page.waitForFunction(()=>!document.querySelector('#mobile-detail iframe'));
 assert.equal(await page.locator('#mobile-detail iframe').count(),0,'Closed mobile viewer releases its scene');
 await page.locator('[data-id="pont-jacques-cartier"]').click();await page.locator('#close-detail').click();
 await page.locator('#search').fill('');
 await page.setViewportSize({width:1200,height:900});
 // Geographic paths, keyboard collapse, outbound contract and responsive themes.
 for (const [key,value] of [['continent','Europe'],['country','Canada'],['region','Québec'],['city','Paris']]) {
  await page.goto(base+'/?'+new URLSearchParams({[key]:value}));
  await page.waitForSelector('#list .asset');
  const places=JSON.parse(await readFile('dist/places.json'));
  const expected=catalog.assets.filter(e => key==='city' ? e.city===value : places[e.city][key]===value);
  assert.equal(await page.locator('#list .asset').count(),expected.length, `${key} deep link`);
  assert.equal(new URL(page.url()).searchParams.get(key),value);
 }
 await page.goto(base+'/?country=Canada&region='+encodeURIComponent('Québec')+'&asset=pont-jacques-cartier');
 await page.waitForSelector('#detail .app-link');
 const openUrl = new URL(await page.locator('#detail .app-link').getAttribute('href'));
 const model = catalog.assets.find(e => e.id==='pont-jacques-cartier');
 assert.equal(openUrl.origin,'https://app.codriver.io');
 assert.equal(openUrl.searchParams.get('at'),`${model.model.origin[1]},${model.model.origin[0]}`);
 assert.equal(openUrl.searchParams.get('view'),'cityscape');
 assert.match(await page.locator('#detail .app-link').innerText(),/Premium required/);
 assert.equal(await page.locator('#detail .app-link').getAttribute('target'),'_blank');
 assert.equal(await page.locator('#detail .app-link').getAttribute('rel'),'noopener');
 const summary=page.locator('.place-continent > summary').first();
 await summary.focus();await page.keyboard.press('Enter');
 assert.equal(await summary.evaluate(s=>s.parentElement.open),false,'Keyboard collapses geographic section');
 await page.keyboard.press('Enter');
 for(const theme of ['light','dark']) {
  await page.emulateMedia({colorScheme:theme});
  await page.setViewportSize({width:1440,height:1100});
  await page.frameLocator('#detail iframe').locator('#metrics').filter({hasText:'triangles'}).waitFor({state:'attached'});
  await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:document.querySelector('#library').offsetTop,behavior:'instant'});});
  await page.screenshot({path:`${out}/grouped-desktop-${theme}.png`});
  await page.setViewportSize({width:390,height:844});
  await page.locator('#library').scrollIntoViewIfNeeded();
  await page.setViewportSize({width:320,height:740});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${theme} narrow-phone overflow`);
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('#library').offsetTop,behavior:'instant'}));
  await page.screenshot({path:`${out}/grouped-phone-${theme}.png`});
  await page.locator('[data-id="pont-jacques-cartier"]').click();
  await page.frameLocator('#mobile-detail iframe').locator('#metrics').filter({hasText:'triangles'}).waitFor({state:'attached'});
  await page.locator('#mobile-detail .app-link').scrollIntoViewIfNeeded();
  await page.screenshot({path:`${out}/open-in-codriver-phone-${theme}.png`});
  await page.locator('#close-detail').click();
 }
 await page.emulateMedia({colorScheme:'light'});await page.setViewportSize({width:1200,height:900});
 // The library's own card, computer and phone: note and no file for a view-only landmark, files for an ordinary one.
 const only=catalog.assets.filter(isViewOnly),ordinary=catalog.assets.filter(a=>!isViewOnly(a)),files='a[download],a[href*=".glb"],a[href*="/models/"],a[href*="/src/peregrine/"]';
 assert.ok(only.length&&ordinary.length);
 for(const [width,height,card] of [[1440,1100,'#detail'],[390,844,'#mobile-detail']])for(const entry of [only[0],only.at(-1),ordinary.at(-1)]){
  await page.setViewportSize({width,height});await page.goto(base+'/?asset='+entry.id);
  const info=page.locator(card+' .info');await info.waitFor();assert.equal(await info.locator('h2').innerText(),entry.name);
  await page.frameLocator(card+' iframe').locator('#metrics').filter({hasText:'triangles'}).waitFor({state:'attached'});
  if(isViewOnly(entry)){assert.equal(await page.locator(card).locator(files).count(),0);assert.equal(await info.locator('.view-only').innerText(),VIEW_ONLY_NOTE);assert.doesNotMatch(await info.innerText(),/Model and script CC BY|Download/);}
  else{assert.equal(await info.locator('.files a[download]').count(),Object.keys(entry.model.assets).length);assert.equal(await info.locator('.view-only').count(),0);}
  await info.locator('.download-heading').evaluate(h=>h.scrollIntoView({block:'center',behavior:'instant'}));await page.waitForTimeout(600);
  await page.screenshot({path:`${out}/card-${isViewOnly(entry)?'view-only':'ordinary'}-${entry.id}-${width}.png`});
 }
 await page.setViewportSize({width:1200,height:900});
 // Every viewer gets the same checks; several pages share the queue so the run scales with the catalog.
 // Each extra page has its own context, so a theme toggle in one viewer cannot leak into another.
 // The viewer redraws without pause and CI draws in software, so this pass uses a small window: same checks, fewer pixels.
 const small={width:720,height:540};await page.setViewportSize(small);
 const queue=[...catalog.assets],viewerWorkers=Math.max(1,Number(process.env.VIEWER_WORKERS)||4);
 const verifyViewers=async page=>{for(let entry;(entry=queue.shift());){try{
  await page.goto(base+'/asset-preview.html?asset='+entry.id);
  await page.waitForFunction(()=>document.querySelector('#metrics')?.textContent.includes('triangles'),null,{timeout:60000});
  assert.equal(await page.locator('#error').textContent(),'');
  // A view-only landmark shows the note and offers no file; every other one keeps its button.
  const offered=await page.locator('a[download],a[href*=".glb"],a[href*="/models/"]').count();
  if(isViewOnly(entry)){assert.equal(offered,0);assert.equal(await page.locator('#view-only').textContent(),VIEW_ONLY_NOTE);assert.equal(await page.locator('#license').textContent(),'No licence granted');}
  else{assert.equal(offered,1);assert.ok((await page.locator('#download').getAttribute('href')).startsWith(modelUrl(entry,'near')));assert.ok(await page.locator('#view-only').isHidden());assert.equal(await page.locator('#license').textContent(),'CC BY 4.0');}
  const procedural=await page.locator('#source').isEnabled();
  if(procedural)await page.selectOption('#source','procedural');
  await page.selectOption('#variant','far');await page.locator('#theme').click();
  assert.equal(await page.locator('#error').textContent(),'');
  if(procedural){const response=page.waitForResponse(r=>r.url().includes(modelUrl(entry,'far')));await page.selectOption('#source','glb');assert.equal((await response).status(),200);}
  await page.waitForTimeout(150);assert.equal(await page.locator('#error').textContent(),'');
  if(['pont-honore-mercier','biosphere-montreal','oratoire-saint-joseph'].includes(entry.id)){await page.setViewportSize({width:1200,height:900});await page.waitForTimeout(300);await page.screenshot({path:`${out}/${entry.id}.png`});await page.setViewportSize(small);}
  report.push(entry.id);console.log('PASS viewer',entry.id);
 }catch(error){queue.length=0;error.message=`viewer ${entry.id}: ${error.message}`;throw error;}}};
 const extraPages=[];
 for(let i=1;i<viewerWorkers;i++){const context=await browser.newContext({viewport:small,colorScheme:'light'});const extra=await context.newPage();watch(extra);extraPages.push(extra);}
 await Promise.all([page,...extraPages].map(verifyViewers));
 await Promise.all(extraPages.map(extra=>extra.context().close()));await page.setViewportSize({width:1200,height:900});
 assert.equal(report.length,catalog.assets.length);
 for(const source of ['glb','procedural'])for(const detail of ['near','far']){
  await page.goto(`${base}/asset-preview.html?asset=pont-jacques-cartier&view=pavilion&source=${source}&detail=${detail}&embed=1`);
  await page.waitForFunction(()=>window.__assetPreview?.model&&document.querySelector('#metrics').textContent.includes('triangles'));
  assert.equal(await page.locator('#error').textContent(),'');
  await page.screenshot({path:`${out}/jacques-pavilion-${source}-${detail}.png`});
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/asset-preview.html?asset=pont-jacques-cartier&view=pavilion');
 await page.waitForFunction(()=>window.__assetPreview?.model);assert.ok(!(await page.locator('aside').isVisible()),'Mobile inspector starts with unobstructed model');
 await page.locator('#toggle-controls').click();assert.ok(await page.locator('aside').isVisible());await page.selectOption('#variant','far');
 await page.locator('#toggle-controls').click();assert.ok(!(await page.locator('aside').isVisible()));
 await page.screenshot({path:out+'/mobile-inspector.png'});await page.setViewportSize({width:1200,height:900});
 await page.goto(base+'/bridge-preview.html?view=piers');await page.waitForFunction(()=>Number.parseFloat(document.querySelector('#triangles')?.textContent)>0);
 assert.equal(await page.locator('#error').textContent(),'');await page.screenshot({path:out+'/champlain-piers.png'});
 await page.goto(base+'/licenses.html');assert.match(await page.locator('body').innerText(),/CC BY 4.0/);
 await page.goto(base+'/scenes.html');assert.match(await page.locator('body').innerText(),/Experimental scene/);
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Scene page fits mobile');
 await page.screenshot({path:out+'/mobile-scene-info.png'});
 assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);console.log(`PASS public library, logo/contribution link, desktop/mobile, ${report.length} viewers, GLB/procedural, LOD/theme, Champlain piers, licenses`);
}finally{await writeFile(out+'/report.json',JSON.stringify({base,report,errors,failed},null,2));await browser.close();}
