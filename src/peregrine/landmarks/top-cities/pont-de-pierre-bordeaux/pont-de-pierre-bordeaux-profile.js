// Axis midway between the two mapped tram tracks, OSM ways 25689291 and 196535666, ODbL 1.0.
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';

const CENTERLINE = [[-0.5652417, 44.8369519], [-0.560469, 44.8398769]];
export const HALF = 9.6;
/** Deck over the river 9.6 m, 12.8 m above sea level; the quays stand at 10.9 m (IGN LiDAR HD). */
const CROWN = 9.6, SEA = 3.2, QUAY = 10;
// No vehicle pavement: closed to cars since 2017, trams, buses, cycles and walkers only.
const base = createBridgeProfile({ ...SPEC, width: 2 * HALF, roadEdges: [], centerline: CENTERLINE, palette: PALETTES.light, modelDir: 'bridges', terrainPolicy: 'absolute-deck', profile: ({ length }) => [[0, 'start'], [length, 'end']] });
export const L = base.BRIDGE_LENGTH;
/** Pier axes: midpoints of the facing vertices of the mapped outline, way 119097731; the seventeenth arch lies under the flared city end. */
export const PIERS = [[-154.15, 152.75], [-134.3, 135.6], [-113.45, 117.6], [-91.65, 98.8], [-68.8, 78.95], [-45.45, 58.8], [-22.35, 38.8], [.85, 18.7], [24.1, -1.3], [47.3, -21.4], [70.5, -41.5], [93.7, -61.55], [115.95, -80.8], [138.1, -99.95], [158.8, -117.85], [178.85, -135.15]].map(([x, z]) => base.projectBridge(x, z).s);
export const START = PIERS[0] - 23.6, END = base.projectBridge(196.75, -150.65).s;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** Flat map: the quays are at river level, so the deck climbs over the first arches. On terrain both ends take the quay and the crown its true height. */
export function deckHeight(s, approaches = [0, 0]) {
  const mid = (START + END) / 2, side = s < mid ? 0 : 1, t = clamp((side ? END - s : s - START) / (mid - START), 0, 1);
  const top = CROWN + SEA * clamp((approaches[0] + approaches[1]) / 2 / QUAY, 0, 1), foot = approaches[side] + .25;
  return foot + (top - foot) * (1 - (1 - t) ** 3.2);
}
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
export const PROFILE = { ...base, deckHeight, bridgePoint, meshStep: 6 };
