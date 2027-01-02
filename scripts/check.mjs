import assert from 'node:assert/strict';
import { access, readFile, readdir, stat } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { ROOT, loadAssetCatalog, glbMetrics } from './asset-catalog.mjs';
import { checkSceneReleases } from './check-scenes.mjs';
import { CC_BY, MIT, VIEW_ONLY, VIEW_ONLY_NOTE, isViewOnly, publicEntry } from './licenses.mjs';

const catalog=await loadAssetCatalog(),out=resolve(ROOT,'dist');
assert.ok(catalog.assets.length>0);
const places=JSON.parse(await readFile(resolve(ROOT,'prototypes/assets3d/places.json')));
assert.deepEqual(JSON.parse(await readFile(resolve(out,'places.json'))),places);
for(const [city,place] of Object.entries(places)){
  assert.ok(place.country && place.continent, `Incomplete geography: ${city}`);
  assert.equal(!!place.region,place.continent==='North America', `Province/state required only for North America: ${city}`);
}
let variants=0;
for(const entry of catalog.assets){
  assert.ok(places[entry.city], `${entry.id}: missing geography for city ${entry.city}`);
  assert.equal(entry.status,'ready');
  const viewOnly=isViewOnly(entry);
  if(viewOnly)assert.equal(entry.codeLicense,VIEW_ONLY);else{assert.equal(entry.license,CC_BY);assert.ok([CC_BY,MIT].includes(entry.codeLicense));}
  assert.ok(entry.source.url.startsWith('https://github.com/codriver-io/codriver-3d-assets/blob/main/'));
  for(const view of [entry.inspection,...entry.inspection.views])await access(resolve(out,view.url.slice(1).split('?')[0]));
  const manifest=JSON.parse(await readFile(resolve(viewOnly?resolve(ROOT,'public'):out,'.'+entry.manifest)));
  if(viewOnly)await assert.rejects(access(resolve(out,'.'+entry.manifest)),`${entry.id}: its manifest is not published`);
  await access(join(out,'thumbnails',entry.id+'.jpg'));
  assert.equal(manifest.license,entry.license);assert.equal(manifest.geographicDataLicense,entry.geographicDataLicense);assert.equal(manifest.copyright,entry.copyright);assert.equal(manifest.attribution,entry.attribution);
  for(const variant of Object.values(manifest.assets)){
    const buffer=await readFile(resolve(out,'.'+variant.url)),source=await readFile(resolve(ROOT,'public'+variant.url));
    assert.deepEqual(buffer,source);assert.deepEqual(glbMetrics(buffer),{bytes:variant.bytes,triangles:variant.triangles,drawCalls:variant.drawCalls});
    const json=JSON.parse(buffer.subarray(20,20+buffer.readUInt32LE(12)));
    assert.equal(json.asset.extras.landmarkCodec,'codriver-meshopt-v2');
    assert.ok(json.extensionsRequired.includes('EXT_meshopt_compression'));assert.ok(json.extensionsRequired.includes('KHR_mesh_quantization'));
    for(const mesh of json.meshes)for(const primitive of mesh.primitives){const p=json.accessors[primitive.attributes.POSITION],n=json.accessors[primitive.attributes.NORMAL];assert.equal(p.componentType,5122);assert.equal(p.normalized,true);assert.equal(n.componentType,5120);assert.equal(n.normalized,true);}
    assert.equal(json.asset.extras.license,entry.license);assert.ok(json.asset.copyright.startsWith(entry.copyright));assert.equal(json.asset.extras.attribution,entry.attribution);assert.equal(json.asset.extras.geographicDataLicense,entry.geographicDataLicense);assert.equal(json.asset.extras.geographicDataUrl,entry.geographicDataUrl);variants++;
  }
}
assert.ok(variants>=catalog.assets.length);
assert.match(await readFile(join(out,'LICENSE-MODELS.txt'),'utf8'),/Creative Commons Attribution 4.0/);
for(const name of ['LICENSE','LICENSES.md','THIRD_PARTY_NOTICES.md','CONTRIBUTOR-LICENSE.md','docs/contribution-acceptance.md','licenses/three.txt','licenses/meshoptimizer.txt','licenses.html','404.html','_headers'])await access(join(out,name));
// The published list and every published text: no address of a view-only landmark's files, its script's included.
const listed=JSON.parse(await readFile(join(out,'asset-catalog.json'),'utf8')).assets,only=catalog.assets.filter(isViewOnly);
assert.equal(listed.length,catalog.assets.length);
for(const entry of only){const e=listed.find(a=>a.id===entry.id);assert.equal(e.notice,VIEW_ONLY_NOTE);assert.deepEqual(Object.keys(e.model.assets),Object.keys(entry.model.assets));assert.deepEqual(Object.keys(e).sort(),Object.keys({...publicEntry(entry),added:1,...(e.updated&&{updated:1})}).sort());}
const addresses=only.flatMap(e=>[e.manifest,e.source.path,...Object.values(e.model.assets).map(a=>a.url)]).map(p=>p.split('/').slice(-2).join('/'));
const headers=await readFile(join(out,'_headers'),'utf8');assert.match(headers,/Access-Control-Allow-Origin: \*/);
async function inspect(dir){for(const item of await readdir(dir,{withFileTypes:true})){
  const file=join(dir,item.name);assert.ok(!item.isSymbolicLink(),file);
  if(item.isDirectory()){await inspect(file);continue;}
  assert.ok((await stat(file)).size<25*1024*1024,'Cloudflare Pages per-file limit: '+file);
  const name=relative(out,file);assert.ok(!/(^|\/)(\.env|node_modules|\.git|_worker\.js|functions)(\/|$)|peregrine(?:-worker)?\.js|bridge-map-preview|\/cars\//.test(name),'Only the asset library is published: '+name);
  if(!name.endsWith('.glb')){
    const text=await readFile(file,'utf8');
    for(const address of addresses)assert.ok(!text.includes(address),`${name} names a file of a view-only landmark: ${address}`);
   assert.ok(!/\/Users\/|\/var\/folders\/|op:\/\/|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[op]_[A-Za-z0-9]{30,}/.test(text),'Private material in '+name);
  }
}}
await inspect(out);
await checkSceneReleases(out);
console.log(`PASS ${catalog.assets.length} models (${only.length} for viewing only), ${variants} self-contained GLBs, public views, metadata, notices and deployment contents`);
