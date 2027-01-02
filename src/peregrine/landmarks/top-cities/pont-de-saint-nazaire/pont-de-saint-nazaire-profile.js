// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { mercStretch, lngToMercX, latToMercY, mercXToLng, mercYToLat } from '../../../facade/geo.js';
import { LINE } from './pont-de-saint-nazaire-alignment.js';
import { SPEC, PALETTES } from './config.js';

// Stations run from the Montoir abutment (north) to the Saint-Brevin abutment (south); heights are metres above the low land at both ends.
const K = mercStretch(SPEC.origin[1]), lngLat = ([x, z]) => [mercXToLng(lngToMercX(SPEC.origin[0]) + x * K), mercYToLat(latToMercY(SPEC.origin[1]) - z * K)];
const base = createBridgeProfile({ ...SPEC, width: 15, palette: PALETTES.light, centerline: LINE.map(lngLat), roadEdges: [[-6, 6]], clipStandardEnds: true, profile: ({ length }) => [[0, 'start'], [length, 'end']] });
export const LENGTH = base.BRIDGE_LENGTH;
/** Neither the flat map nor the open terrain has the 5.3 and 6.4 m embankments behind the abutments, so the first and last RAMP metres of the viaducts come down to the road. */
export const RAMP = 190, PROUD = .1;
const ROWS = base.ALIGNMENT.map((p, i) => [p.s, LINE[i][2]]), smooth = (t) => t * t * (3 - 2 * t);
/** The surveyed road surface. */
export function surveyed(s) { let i = 1; while (i < ROWS.length - 1 && ROWS[i][0] < s) i++; const [a, p] = ROWS[i - 1], [b, q] = ROWS[i]; return p + (q - p) * (s - a) / (b - a); }
/** Road surface; `ends` lifts the two ends (ground or road there) and eases across the whole length, which stays true to the survey. */
export function deckHeight(s, ends = [0, 0]) {
  s = Math.max(0, Math.min(LENGTH, s));
  const down = (y, d) => (d < RAMP ? (y - PROUD) * (1 - smooth(d / RAMP)) : 0);
  return surveyed(s) - down(ROWS[0][1], s) - down(ROWS.at(-1)[1], LENGTH - s) + ends[0] + (ends[1] - ends[0]) * s / LENGTH;
}
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
function bridgeRoadHeight(lng, lat, heading, ends, joins, sections) {
  if (base.bridgeRoadHeight(lng, lat, heading, ends, joins, sections) === null) return null;
  const q = base.bridgeLocal(lng, lat); return deckHeight(base.projectBridge(q.x, q.z).s, ends);
}
// One rigid carriageway of three lanes: it keeps its measured width whatever the lane tiles say.
// The Saint-Nazaire end meets its street at grade.
export const PROFILE = { ...base, fixedApproaches: [0, null], deckHeight, bridgePoint, bridgeRoadHeight, fittedLateral: (_s, d) => d };
