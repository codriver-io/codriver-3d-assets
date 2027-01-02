// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-ile-d-orleans-alignment.js';

/** Stations from the start of the Québec ramp; piers read on the aerial picture, towers on the LiDAR. */
export const A = 33, Z = A + 1746, TOWERS = [A + 641, A + 964], BENTS = [A + 514, A + 1091], ANCHORS = [A + 437.5, A + 1166];
export const SPANS = 45.7;
export const PIERS = [18, 54, 90, 126, 162, 208, 254, 299.5, 345.5, 391.5, ...Array.from({ length: 9 }, (_, i) => 1166 + SPANS * (i + 1)), 1613, 1649, 1685, 1720].map((s) => s + A);
export const TRUSS = [[A + 162, BENTS[0]], [BENTS[1], A + 1166 + SPANS * 9]];
export const ROAD = [[-3.2, 3.2]];
const base = createBridgeProfile({
  ...SPEC, width: 11, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: A, sampleS: A - 20 }, { s: Z, sampleS: Z + 20 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;

// Road levels over the river read on the LiDAR, joined by a monotone cubic so the deck climbs evenly; the first and last stretches are the flat-map ramps.
const KNOTS = [[0, 0], [20, .8], [50, 2.9], [165, 11.2], [200, 13.8], [A + 300, 20.1], [A + 440, 26.3], [TOWERS[0], 32.4], [A + 800, 35.5], [TOWERS[1], 33.8], [A + 1100, 28.7], [A + 1200, 25.3], [A + 1400, 19.4], [A + 1600, 13.2], [A + 1700, 8.2], [Z + 50, 4], [L - 20, .7], [L, 0]];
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
// The parapets follow the mapped road on the ramps and ease back to the rigid deck, so they never step at an abutment.
const onRamp = (s) => { const t = Math.max(0, Math.min(1, (A + 25 - s) / 25, 1), Math.min(1, (s - Z) / 40)); return t * t * (3 - 2 * t); };
export const PROFILE = { ...base, deckHeight, bridgePoint, bridgeRoadHeight, meshStep: 5, fittedLateral(s, d, joins, sections) { const w = onRamp(s); return w ? d + (base.fittedLateral(s, d, joins, sections) - d) * w : d; } };
