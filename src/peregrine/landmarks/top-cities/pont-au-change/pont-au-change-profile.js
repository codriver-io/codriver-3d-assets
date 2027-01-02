import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { ENDS, ROAD, deckY } from './geometry.js';

// The model's own frame (geometry.js): u along the deck from the Île de la Cité to the Place du Châtelet, v downstream to upstream.
const X = 13, Z = -14.4, R = -68 * Math.PI / 180;
const seed = createBridgeProfile({ ...SPEC, width: 32, roadEdges: [ROAD], centerline: [SPEC.origin, [SPEC.origin[0] + 1e-3, SPEC.origin[1]]], profile: ({ length }) => [[0, 0], [length, 0]] });
const axis = (u) => seed.bridgeLngLat(X + u * Math.cos(R), Z + u * Math.sin(R));
const base = createBridgeProfile({
  ...SPEC, width: 32, palette: PALETTES.light, centerline: ENDS.map(axis), roadEdges: [ROAD], terrainPolicy: 'bank-fit', clipStandardEnds: true,
  // The deck spans straight between the streets at its two ends; the river in between never sets its level.
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;
/** Carriageway level: 14 cm under the walks, 0.1 m above the street at both mouths. */
export function deckHeight(s, ends = [0, 0]) {
  const q = Math.max(0, Math.min(L, s));
  return deckY(ENDS[0] + q / L * (ENDS[1] - ENDS[0])) - .14 + ends[0] + (ends[1] - ends[0]) * q / L;
}
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
function bridgeRoadHeight(lng, lat, heading, ends, joins, sections) {
  if (base.bridgeRoadHeight(lng, lat, heading, ends, joins, sections) === null) return null;
  const q = base.bridgeLocal(lng, lat); return deckHeight(base.projectBridge(q.x, q.z).s, ends);
}
// Stone walks and dividers keep their measured width whatever the lane tiles say.
export const PROFILE = { ...base, deckHeight, bridgePoint, bridgeRoadHeight, fittedLateral: (_s, d) => d };
