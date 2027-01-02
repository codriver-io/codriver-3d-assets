import assert from 'node:assert/strict';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { ROOT, glbMetrics } from './asset-catalog.mjs';
import { CC_BY, CC_BY_URL, MIT, VIEW_ONLY, VIEW_ONLY_NOTE, VIEW_ONLY_URL, isViewOnly, landmarkFolder, markDocumentation, markLicenses, markList, markScript } from './licenses.mjs';

export function licenseMetadata(entry) {
  for (const key of ['copyright', 'attribution', 'geographicDataLicense'])
    assert.ok(typeof entry[key] === 'string' && entry[key].trim(), `${entry.id}: missing ${key}`);
  // No licence is granted for a view-only landmark, script included. Every other model is CC BY 4.0, and so is
  // its script, or MIT where an outside contributor wrote it (CONTRIBUTOR-LICENSE.md).
  const viewOnly = isViewOnly(entry);
  if (viewOnly) assert.equal(entry.codeLicense, VIEW_ONLY, `${entry.id}: a view-only landmark's script carries the same mark`);
  else {
    assert.equal(entry.license, CC_BY, `${entry.id}: license`);
    assert.ok([CC_BY, MIT].includes(entry.codeLicense), `${entry.id}: codeLicense`);
  }
  if (entry.geographicDataLicense !== 'none')
    assert.match(entry.geographicDataUrl || '', /^https?:\/\//, `${entry.id}: geographic-data license URL required`);
  return {
    license: entry.license,
    licenseUrl: viewOnly ? VIEW_ONLY_URL : CC_BY_URL,
    notice: viewOnly ? VIEW_ONLY_NOTE : undefined,
    copyright: entry.copyright,
    attribution: entry.attribution,
    sourceUrl: entry.source.url,
    geographicDataLicense: entry.geographicDataLicense,
    geographicDataUrl: entry.geographicDataLicense === 'none' ? undefined : entry.geographicDataUrl,
  };
}

export function stampGlbLicense(original, metadata) {
  glbMetrics(original);
  const oldLength = original.readUInt32LE(12);
  const gltf = JSON.parse(original.subarray(20, 20 + oldLength));
  // Preserve creator credit. OSM credit belongs only on OSM-derived assets.
  const osm = metadata.geographicDataLicense === 'ODbL-1.0' && metadata.geographicDataUrl === 'https://www.openstreetmap.org/copyright';
  gltf.asset.copyright = metadata.copyright + (metadata.license === VIEW_ONLY ? ' — no licence granted, shown for viewing only' : ' — CC BY 4.0') + (osm ? '; geographic data © OpenStreetMap contributors' : '');
  gltf.asset.extras = {
    ...gltf.asset.extras, license: metadata.license, licenseUrl: metadata.licenseUrl,
    notice: metadata.notice, source: metadata.sourceUrl, attribution: metadata.attribution,
    geographicDataLicense: metadata.geographicDataLicense, geographicDataUrl: metadata.geographicDataUrl,
  };
  const json = Buffer.from(JSON.stringify(gltf));
  const padded = Buffer.alloc(Math.ceil(json.length / 4) * 4, 0x20); json.copy(padded);
  const tail = original.subarray(20 + oldLength), header = Buffer.from(original.subarray(0, 20));
  header.writeUInt32LE(20 + padded.length + tail.length, 8); header.writeUInt32LE(padded.length, 12);
  return Buffer.concat([header, padded, tail]);
}

export async function licenseModels(root = ROOT) {
  const catalog = JSON.parse(await readFile(resolve(root, 'prototypes/assets3d/catalog.json')));
  const entries = catalog.assets.map(entry => [entry, licenseMetadata(entry)]);
  for (const [entry, metadata] of entries) {
    const path = resolve(root, 'public' + entry.manifest);
    const manifest = JSON.parse(await readFile(path));
    Object.assign(manifest, metadata);
    if (manifest.codeLicense) manifest.codeLicense = entry.codeLicense;
    for (const variant of Object.values(manifest.assets)) {
      const file = resolve(root, 'public' + variant.url);
      const output = stampGlbLicense(await readFile(file), metadata);
      await writeFile(file, output);
      Object.assign(variant, glbMetrics(output));
    }
    await writeFile(path, JSON.stringify(manifest, null, 2) + '\n');
  }
}

/** Everything else that names a landmark's licence, from the same mark in the catalog. */
export async function licenseTexts(root = ROOT) {
  const { assets } = JSON.parse(await readFile(resolve(root, 'prototypes/assets3d/catalog.json')));
  const rewrite = async (path, change) => {
    const file = resolve(root, path), before = await readFile(file, 'utf8'), after = change(before);
    if (after !== before) await writeFile(file, after);
  };
  for (const entry of assets) {
    const folder = landmarkFolder(entry), viewOnly = isViewOnly(entry);
    if (!folder) { assert.ok(!viewOnly, `${entry.id}: a view-only landmark needs a script folder of its own`); continue; }
    for (const name of await readdir(resolve(root, folder))) if (name.endsWith('.js')) await rewrite(join(folder, name), (t) => markScript(t, viewOnly));
    await rewrite(entry.documentation, (t) => markDocumentation(t, viewOnly));
  }
  await rewrite('docs/top-cities-landmarks.md', (t) => markList(t, assets));
  await rewrite('LICENSES.md', (t) => markLicenses(t, assets));
}
if (process.argv[1] && resolve(process.argv[1]) === resolve(ROOT, 'scripts/license-models.mjs')) { await licenseModels(); await licenseTexts(); }
