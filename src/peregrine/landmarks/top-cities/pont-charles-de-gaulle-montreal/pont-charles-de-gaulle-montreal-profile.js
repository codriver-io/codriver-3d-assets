// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-charles-de-gaulle-montreal-alignment.js';

/** Flat-map ramp, then the bridge: a short span and two runs of eight spans between the road joints. */
export const ROAD = [[-12.6, -.9], [.9, 12.6]];
const base = createBridgeProfile({
  ...SPEC, width: 29, railGap: .8, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: 161, sampleS: 141 }, { s: length - 161, sampleS: length - 141 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;
export const A = base.stationAt(CENTERLINE[2]), Z = base.stationAt(CENTERLINE[3]);
export const PIERS = Array.from({ length: 16 }, (_, i) => A + 37 + 61 * i);

// Road levels over the river read on the LiDAR, joined by a monotone cubic; the first and last stretches are the flat-map ramps.
const KNOTS = [[0, 0], [24, 1.15], [A - 20, 9.2], [A + 10, 10.55], [A + 110, 12.2], [A + 250, 14], [A + 410, 15.2], [A + 530, 15.5], [A + 650, 15.2], [A + 790, 14.1], [A + 910, 12.6], [Z - 5, 10.6], [Z + 22, 9.1], [L - 24, 1.1], [L, 0]];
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
// The parapets follow the mapped road on the ramps and ease back to the rigid deck before the abutments.
const onRamp = (s) => { const t = Math.max(0, Math.min(1, (A - s) / 60), Math.min(1, (s - Z) / 60)); return t * t * (3 - 2 * t); };
// Both ends meet their street at grade.
export const PROFILE = { ...base, fixedApproaches: [0, 0], deckHeight, bridgePoint, bridgeRoadHeight, meshStep: 5, fittedLateral(s, d, joins, sections) { const w = onRamp(s); return w ? d + (base.fittedLateral(s, d, joins, sections) - d) * w : d; } };
