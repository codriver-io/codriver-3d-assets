import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { copyFile, cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { ROOT, loadAssetCatalog } from './asset-catalog.mjs';
import { licenseModels, licenseTexts } from './license-models.mjs';
import { isViewOnly, publicEntry } from './licenses.mjs';
import { withAnalytics } from './analytics.mjs';
import { modelDates } from './model-dates.mjs';

export async function buildAssetCatalogPreview() {
  await licenseModels();await licenseTexts();
  const catalog=await loadAssetCatalog(),out=resolve(ROOT,'dist');
  await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
  const pages=[['asset-catalog','prototypes/assets3d'],['asset-preview','prototypes/assets3d'],['bridge-preview','prototypes/bridges']];
  await build({entryPoints:pages.map(([name])=>resolve(ROOT,`src/${name}.js`)),bundle:true,minify:true,target:'es2019',format:'iife',outdir:out,legalComments:'linked'});
  for(const [name,dir] of pages)await copyFile(resolve(ROOT,dir,`${name}.html`),resolve(out,`${name}.html`));
  await copyFile(resolve(out,'asset-catalog.html'),resolve(out,'index.html'));
  await cp(resolve(ROOT,'public/models'),resolve(out,'models'),{recursive:true});
  await cp(resolve(ROOT,'public/scenes'),resolve(out,'scenes'),{recursive:true});
  const dates=modelDates(catalog.assets);for(const entry of catalog.assets)Object.assign(entry,dates[entry.id]);
  await writeFile(resolve(out,'asset-catalog.json'),JSON.stringify({...catalog,assets:catalog.assets.map(publicEntry)},null,2)+'\n');
  // Nothing published points at a view-only landmark's files; the viewer alone knows where they are.
  for(const entry of catalog.assets.filter(isViewOnly))await rm(resolve(out,'.'+entry.manifest));
  await copyFile(resolve(ROOT,'prototypes/assets3d/places.json'),resolve(out,'places.json'));
  for(const file of ['LICENSE','LICENSE-MODELS.txt','LICENSES.md','THIRD_PARTY_NOTICES.md','CONTRIBUTOR-LICENSE.md'])await copyFile(resolve(ROOT,file),resolve(out,file));
  await mkdir(resolve(out,'docs'),{recursive:true});
  await copyFile(resolve(ROOT,'docs/contribution-acceptance.md'),resolve(out,'docs/contribution-acceptance.md'));
  await mkdir(resolve(out,'licenses'),{recursive:true});
  await copyFile(resolve(ROOT,'node_modules/three/LICENSE'),resolve(out,'licenses/three.txt'));
  await copyFile(resolve(ROOT,'node_modules/meshoptimizer/LICENSE.md'),resolve(out,'licenses/meshoptimizer.txt'));
  await cp(resolve(ROOT,'site'),out,{recursive:true});
  await writeFile(resolve(out,'robots.txt'),'User-agent: *\nAllow: /\n');
  for(const name of (await readdir(out)).filter((n)=>n.endsWith('.html'))){const file=resolve(out,name);await writeFile(file,withAnalytics(await readFile(file,'utf8')));}
  // Cache-bust the pages' own scripts and stylesheets: browsers keep /asset-catalog.js for hours, so a deploy
  // would otherwise not show until the cache expires. Each local .js/.css reference gets ?v=<content hash>.
  const version=async(path)=>createHash('sha256').update(await readFile(resolve(out,path.replace(/^\//,'')))).digest('hex').slice(0,10);
  for(const name of (await readdir(out)).filter((n)=>n.endsWith('.html'))){
    const file=resolve(out,name);let html=await readFile(file,'utf8');
    for(const m of [...html.matchAll(/(src|href)="(\/[^"?#]+\.(?:js|css))"/g)])if(existsSync(resolve(out,m[2].slice(1))))html=html.replace(m[0],`${m[1]}="${m[2]}?v=${await version(m[2])}"`);
    await writeFile(file,html);
  }
  console.log(`Public library built: ${catalog.assets.length} models in dist/`);
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(ROOT,'scripts/build-asset-catalog.mjs'))await buildAssetCatalogPreview();
