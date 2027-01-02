// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-gouin-alignment.js';

/** Stations: the drawbridge starts at A and ends at LEAF; river piers and the east abutment Z were read on the aerial picture. */
export const A = 74, LEAF = 97.6, Z = 538, PIERS = [145.4, 202.4, 272.1, 341.9, 411.7, 481.9];
export const ROAD = [[-4.9, 4.7]];
const base = createBridgeProfile({
  ...SPEC, width: 44, railGap: 0, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: A, sampleS: A - 20 }, { s: Z, sampleS: Z + 20 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;

// Road levels read on the LiDAR over the river, joined by a monotone cubic; the first and last stretches are the flat-map ramps.
const KNOTS = [[0,0], [20,0.55], [62,3.05], [74,3.6], [98,4.05], [150,4.8], [300,5.6], [470,5], [532,4.35], [548,3.9], [600,0.75], [626,0]];
const GRADE = KNOTS.slice(1).map((k, i) => (k[1] - KNOTS[i][1]) / (k[0] - KNOTS[i][0]));
const SLOPE = KNOTS.map((_, i) => { const a = GRADE[i - 1], b = GRADE[i]; return a === undefined || b === undefined || a * b <= 0 ? 0 : 2 * a * b / (a + b); });
/** Deck level at station s; `ends` are the fitted road heights at both ends, eased out along the ramps. */
export function deckHeight(s, ends = [0, 0]) {
  const q = Math.max(0, Math.min(L, s)); let i = 1; while (i < KNOTS.length - 1 && KNOTS[i][0] < q) i++;
  const [x0, y0] = KNOTS[i - 1], [x1, y1] = KNOTS[i], h = x1 - x0, t = (q - x0) / h, u = 1 - t;
  const y = y0 * (1 + 2 * t) * u * u + y1 * t * t * (3 - 2 * t) + h * (SLOPE[i - 1] * t * u * u - SLOPE[i] * t * t * u);
  const fade = (d) => { const v = Math.max(0, 1 - d / 160); return v * v * (3 - 2 * v); };
  return y + ends[0] * fade(q) + ends[1] * fade(L - q);
}
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
function bridgeRoadHeight(lng, lat, heading, approaches, joins, sections) {
  if (base.bridgeRoadHeight(lng, lat, heading, approaches, joins, sections) === null) return null;
  const p = base.bridgeLocal(lng, lat); return deckHeight(base.projectBridge(p.x, p.z).s, approaches);
}
/** Stations every sweep keeps: where the grade changes, so road, slab and rails bend together at both detail levels. */
const EXTRA = [8, L - 8, ...KNOTS.slice(1, -1).flatMap((k, i, all) => [k[0], (k[0] + (all[i + 1]?.[0] ?? L)) / 2])].sort((a, b) => a - b);
export const PROFILE = { ...base, EXTRA, deckHeight, bridgePoint, bridgeRoadHeight, meshStep: 5, fittedLateral(s, d, joins, sections) { const t = Math.min(1, Math.max(0, Math.min(s - A, Z - s) / 45)); return t === 1 ? d : d * t + base.fittedLateral(s, d, joins, sections) * (1 - t); } };
