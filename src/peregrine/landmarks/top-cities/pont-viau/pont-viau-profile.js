import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-viau-alignment.js';

/** Stations: flat-map ramps, then the bridge. Its end spans, A to the first pier and the last pier to Z, leave room for the quay streets. The line starts and ends where the slip roads have joined.
 * Piers from the aerial picture: two noses show, 80 m apart, and set the rhythm. */
export const A = 56, Z = 416, PIERS = [74, 114, 194, 274, 354, 394];
export const ROAD = [[-8.4, 10.2]];
const base = createBridgeProfile({
  ...SPEC, width: 25.6, railGap: 0, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: A, sampleS: A - 20 }, { s: Z, sampleS: Z + 20 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;

// Road levels read on the LiDAR over the river, joined by a monotone cubic; the first and last stretches are the flat-map ramps, whose grade is the third number.
const KNOTS = [[0,0], [12,0.47,0.078], [56,3.9,0.078], [100,7.33,0.076], [134,9.6,0.052], [182,11.05], [232,11.35], [280,11.05], [328,10.1], [374,8.1], [408,5.95,-0.072], [484,0.49,-0.072], [498,0]];
const GRADE = KNOTS.slice(1).map((k, i) => (k[1] - KNOTS[i][1]) / (k[0] - KNOTS[i][0]));
const SLOPE = KNOTS.map((k, i) => { if (k[2] !== undefined) return k[2]; const a = GRADE[i - 1], b = GRADE[i]; return a === undefined || b === undefined || a * b <= 0 ? 0 : 2 * a * b / (a + b); });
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
/** `approachCentres`: the map has two carriageways on the one drawn road; an end takes its height from them. */
export const PROFILE = { ...base, EXTRA, deckHeight, bridgePoint, bridgeRoadHeight, meshStep: 5, approachCentres: () => [-4.4, 6.6], fittedLateral(s, d, joins, sections) { return s >= A && s <= Z ? d : base.fittedLateral(s, d, joins, sections); } };
