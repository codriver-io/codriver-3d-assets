// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { mercStretch, lngToMercX, latToMercY, mercXToLng, mercYToLat } from '../../../facade/geo.js';
import { LINE, RAMP, deckY } from './alignment.js';
import { SPEC, PALETTES } from './config.js';

// Stations run west from Saint-Denis to La Possession; heights are metres above sea level, and the deck keeps them in Full 3D world.
const K = mercStretch(SPEC.origin[1]), lngLat = ([x, z]) => [mercXToLng(lngToMercX(SPEC.origin[0]) + x * K), mercYToLat(latToMercY(SPEC.origin[1]) - z * K)];
const base = createBridgeProfile({ ...SPEC, width: 28.9, palette: PALETTES.light, centerline: LINE.map(lngLat), terrainPolicy: 'absolute-deck', lateralBankFit: { blendM: 120 }, clipStandardEnds: true,
  roadEdges: [[-13.2, -1.1], [1.1, 12.1]], profile: ({ length }) => [[0, 'start'], [length, 'end']] });
const L = base.BRIDGE_LENGTH, smooth = (t) => t * t * (3 - 2 * t), near = (d) => (d < RAMP ? 1 - smooth(d / RAMP) : 0);
/** Road surface; `ends` lifts only the two ramps. */
export function deckHeight(s, ends = [0, 0]) { s = Math.max(0, Math.min(L, s)); return deckY(s) + ends[0] * near(s) + ends[1] * near(L - s); }
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
function bridgeRoadHeight(lng, lat, heading, ends, joins, sections) {
  if (base.bridgeRoadHeight(lng, lat, heading, ends, joins, sections) === null) return null;
  const q = base.bridgeLocal(lng, lat); return deckHeight(base.projectBridge(q.x, q.z).s, ends);
}
export const PROFILE = { ...base, deckHeight, bridgePoint, bridgeRoadHeight, fittedLateral: (_s, d) => d };
