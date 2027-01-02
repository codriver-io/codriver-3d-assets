import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-mederic-martin-alignment.js';

/** Stations: flat-map ramps, then the bridge between its end joints. Piers from the deck joints, one pier foot on the aerial picture and the photograph. */
export const A = 106, Z = 693, PIERS = [177, 249, 317.5, 395.5, 473.5, 551.5, 596.5, 643.5];
/** Indexes of the piers that stand in or beside the river, on V legs. */
export const RIVER = [1, 5];
export const ROAD = [[-16.1, -1], [1, 16.1]];
const base = createBridgeProfile({
  ...SPEC, width: 35.4, railGap: 0.05, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: A, sampleS: A - 20 }, { s: Z, sampleS: Z + 20 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;

// Road levels read on the LiDAR over the river, joined by a monotone cubic; the first and last stretches are the flat-map ramps.
const KNOTS = [[0,0], [16,0.5], [106,6.2], [200,11.3], [306,15.5], [395,15.75], [500,15.6], [600,12], [693,6.4], [791,0.5], [807.5,0]];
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
export const PROFILE = { ...base, EXTRA, deckHeight, bridgePoint, bridgeRoadHeight, meshStep: 5, fittedLateral(s, d, joins, sections) { return s >= A && s <= Z ? d : base.fittedLateral(s, d, joins, sections); } };
