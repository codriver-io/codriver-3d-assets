import { dirname } from 'node:path';
import { VIEW_ONLY, VIEW_ONLY_NOTE, isViewOnly } from '../src/view-only.js';

export { VIEW_ONLY, VIEW_ONLY_NOTE, isViewOnly };
export const CC_BY = 'CC-BY-4.0', MIT = 'MIT';
export const CC_BY_URL = 'https://creativecommons.org/licenses/by/4.0/';
export const VIEW_ONLY_URL = 'https://github.com/codriver-io/codriver-3d-assets/blob/main/LICENSES.md#landmarks-shown-for-viewing-only';
export const LANDMARKS = 'src/peregrine/landmarks';

// Helpers several landmarks share, and the tests: MIT, like the viewer and the build tools. Every other
// script under src/peregrine/landmarks draws a landmark (or a few) and has the licence of its model.
export const SHARED = new Set(['asset-geometry.js', 'bridge-profile.js', 'ground-approach.js', 'landmark-loader.js', 'model-frame.js',
  'paris-architecture.js', 'paris-fidelity.test.js', 'quantized-bounds.js', 'street-bridge.js',
  ...['calgary', 'quebec', 'san-francisco', 'top-cities', 'toronto'].flatMap((d) => [`${d}/authoring.js`, `${d}/registry.js`]),
  'top-cities/paris-monuments-bridges.js', 'top-cities/paris-monuments-kit.js'].map((f) => `${LANDMARKS}/${f}`));

/** The folder a landmark has to itself, or null for the early ones, whose scripts lie side by side. */
export function landmarkFolder(entry) {
  const dir = dirname(entry.source.path);
  return dir.endsWith('/' + entry.id) ? dir : null;
}

/** The licence of one script in this repository, from the catalog's marks and the list above. */
export function scriptLicense(path, assets) {
  if (!path.startsWith(LANDMARKS + '/') || SHARED.has(path)) return MIT;
  const entry = assets.find((e) => e.source.path === path) || assets.find((e) => landmarkFolder(e) && path.startsWith(landmarkFolder(e) + '/'));
  if (entry) return entry.codeLicense;
  // Alignments, footprints, sites and profiles beside the early generators.
  return path.slice(LANDMARKS.length + 1).includes('/') ? null : CC_BY;
}

/** What the published catalog says of a landmark: a view-only one is listed without any address of its files. */
export function publicEntry(entry) {
  if (!isViewOnly(entry)) return entry;
  const { manifest, source: { path, url, ...source }, model: { sourceUrl, ...model }, ...rest } = entry;
  const assets = Object.fromEntries(Object.entries(model.assets).map(([name, { url: file, ...asset }]) => [name, asset]));
  return { ...rest, notice: VIEW_ONLY_NOTE, source, model: { ...model, assets } };
}

const HEAD = `// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: ${VIEW_ONLY}
`;
/** The head of a landmark's script: two lines for a view-only landmark, nothing for the others. */
export function markScript(text, viewOnly) {
  const body = text.startsWith(HEAD) ? text.slice(HEAD.length) : text;
  return viewOnly ? HEAD + body : body;
}

const DOC = `> **Viewing only.** ${VIEW_ONLY_NOTE} The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.\n\n`;
/** The note under the title of a landmark's documentation page. */
export function markDocumentation(text, viewOnly) {
  const body = text.replace(DOC, '');
  if (!viewOnly) return body;
  const at = body.indexOf('\n\n') + 2;
  if (!body.startsWith('# ') || at < 2) throw new Error('A documentation page starts with its title and an empty line');
  return body.slice(0, at) + DOC + body.slice(at);
}

const MARK = ', viewing only';
/** The mark in the table of docs/top-cities-landmarks.md. */
export function markList(text, assets) {
  const only = new Set(assets.filter(isViewOnly).map((e) => e.id));
  return text.replace(/^\| `([^`]+)` \|.*\|$/gm, (row, id) => {
    const plain = row.replace(MARK + ' |', ' |');
    return only.has(id) ? plain.replace(/ \|$/, MARK + ' |') : plain;
  });
}

const START = '<!-- view-only -->', END = '<!-- /view-only -->';
/** The list of view-only landmarks in LICENSES.md. */
export function markLicenses(text, assets) {
  const only = assets.filter(isViewOnly), from = text.indexOf(START), to = text.indexOf(END);
  if (from < 0 || to < from) throw new Error('LICENSES.md has lost the markers of its list');
  const list = only.map((e) => `\`${e.id}\``).sort().join(', ');
  return `${text.slice(0, from + START.length)}\n**${only.length} landmarks:** ${list}.\n${text.slice(to)}`;
}
