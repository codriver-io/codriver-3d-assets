import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { ROOT } from './asset-catalog.mjs';
import { CC_BY, CC_BY_URL, LANDMARKS, MIT, SHARED, VIEW_ONLY, VIEW_ONLY_NOTE, VIEW_ONLY_URL, isViewOnly, landmarkFolder, markScript, publicEntry, scriptLicense } from './licenses.mjs';

const read = (path) => readFile(resolve(ROOT, path), 'utf8');
const { assets } = JSON.parse(await read('prototypes/assets3d/catalog.json'));
const only = assets.filter(isViewOnly), open = assets.filter((e) => !isViewOnly(e));
const scripts = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', LANDMARKS], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }).split('\n').filter((f) => f.endsWith('.js'));
const list = await read('docs/top-cities-landmarks.md'), licenses = await read('LICENSES.md');

// A grant, in any of the spellings this repository uses. The list of references is another matter: it names
// the licences of other people's photographs and data.
const GRANT = /\bMIT\b|\bCC[ -]BY\b|creativecommons\.org\/licenses\/by/;
// A credit for other people's data, which keeps its own licence, is no grant for the landmark.
const DATA = /Service public de Wallonie surface model and orthophotos, CC BY 4\.0/g;
const grants = (text, message) => assert.doesNotMatch(text.replace(DATA, ''), GRANT, message);
const ownWords = (page) => page.split('\n').filter((line) => !/^\s*[-*] /.test(line)).join('\n');
async function glb(url) { const b = await readFile(resolve(ROOT, 'public' + url)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))); }

test('a view-only landmark grants no licence anywhere', async () => {
  assert.ok(only.length > 0);
  for (const e of only) {
    assert.equal(e.codeLicense, VIEW_ONLY, e.id);
    const { references, ...source } = e.source;
    grants(JSON.stringify({ ...e, source }), `${e.id}: catalog`);
    const manifest = JSON.parse(await read('public' + e.manifest));
    assert.deepEqual([manifest.license, manifest.licenseUrl, manifest.notice], [VIEW_ONLY, VIEW_ONLY_URL, VIEW_ONLY_NOTE], e.id);
    grants(JSON.stringify(manifest), `${e.id}: manifest`);
    for (const { url } of Object.values(manifest.assets)) {
      const { asset } = await glb(url);
      assert.deepEqual([asset.extras.license, asset.extras.licenseUrl, asset.extras.notice], [VIEW_ONLY, VIEW_ONLY_URL, VIEW_ONLY_NOTE], url);
      assert.match(asset.copyright, /no licence granted, shown for viewing only/, url);
      grants(JSON.stringify(asset), url);
    }
    const own = scripts.filter((f) => f.startsWith(landmarkFolder(e) + '/'));
    assert.ok(own.includes(e.source.path), e.id);
    for (const file of own) {
      const text = await read(file);
      assert.equal(text, markScript(text, true), `${file}: head`);
      grants(text, file);
      assert.equal(scriptLicense(file, assets), VIEW_ONLY, file);
    }
    const page = await read(e.documentation);
    assert.ok(page.includes(VIEW_ONLY_NOTE), e.documentation);
    grants(ownWords(page), e.documentation);
    assert.ok(licenses.includes('`' + e.id + '`'), `${e.id}: LICENSES.md`);
    assert.match(list, new RegExp(`^\\| \`${e.id}\` \\|.*, viewing only \\|$`, 'm'));
    const published = JSON.stringify(publicEntry({ ...e, model: manifest }));
    for (const address of [e.manifest, e.source.path, '.glb', `/${e.id}.json`]) assert.ok(!published.includes(address), `${e.id}: the published list names ${address}`);
  }
});

test('every other landmark has its licence, script included', async () => {
  for (const e of open) {
    assert.equal(e.license, CC_BY, e.id);
    // Codriver's own scripts follow their model; an outside contributor's stays MIT (CONTRIBUTOR-LICENSE.md).
    assert.equal(e.codeLicense, /\bCodriver\b/.test(e.copyright) ? CC_BY : MIT, e.id);
    const manifest = JSON.parse(await read('public' + e.manifest));
    assert.deepEqual([manifest.license, manifest.licenseUrl, manifest.notice], [CC_BY, CC_BY_URL, undefined], e.id);
    for (const { url } of Object.values(manifest.assets)) {
      const { asset } = await glb(url);
      assert.deepEqual([asset.extras.license, asset.extras.notice], [CC_BY, undefined], url);
      assert.match(asset.copyright, / — CC BY 4\.0/, url);
    }
    assert.equal(publicEntry(e), e);
    assert.ok(!(await read(e.documentation)).includes(VIEW_ONLY_NOTE), e.documentation);
    assert.ok(!licenses.includes(`\`${e.id}\``), `${e.id}: LICENSES.md`);
    assert.doesNotMatch(list, new RegExp(`^\\| \`${e.id}\` \\|.*viewing only`, 'm'));
  }
});

test('every script belongs to one licence, and LICENSES.md names the shared helpers', async () => {
  const used = new Set();
  for (const file of scripts) {
    const licence = scriptLicense(file, assets);
    assert.ok([CC_BY, MIT, VIEW_ONLY].includes(licence), `${file} has no licence: give its landmark a catalog entry or list it in SHARED`);
    if (licence !== VIEW_ONLY) assert.ok(!(await read(file)).includes(VIEW_ONLY), file);
    if (SHARED.has(file)) { used.add(file); assert.ok(licenses.includes('`' + file.split('/').pop() + '`'), `LICENSES.md names ${file}`); }
  }
  assert.deepEqual([...SHARED].filter((f) => !used.has(f)), []);
  assert.equal(scriptLicense('src/asset-preview.js', assets), MIT);
});

test('the numbers and the limits of the licences are written down', async () => {
  const readme = await read('README.md');
  assert.ok(readme.includes(`**${only.length} landmarks are shown for viewing only:**`) && readme.includes(`every model but the ${only.length} `), `README.md says ${only.length}`);
  assert.ok(licenses.includes(`**${only.length} landmarks:**`));
  const mit = await read('LICENSE');
  assert.match(mit, /^MIT License/); assert.match(mit, /What this license does not cover/);
  assert.ok((await read('site/licenses.html')).includes('Landmarks shown for viewing only · no licence'));
});
