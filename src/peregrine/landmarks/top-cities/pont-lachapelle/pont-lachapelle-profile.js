import { createBridgeProfile } from '../../bridge-profile.js';
import { edgeLine, withRoadSpan } from '../../ground-approach.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-lachapelle-alignment.js';

/** Stations: 49 and 55 m flat-map ramps, then side span, main span and side span; the panel points and piers were read on the aerial picture. */
export const A = 49, Z = 313, PIERS = [118, 245];
/** Carriageway edges between the trusses and the arches. */
export const ROAD = [[-16.9, -6.6], [4.5, 15.5]];
/** The same edges along the whole line: on the ramps they follow the mapped lanes, which swing away at both ends. */
const RIGHT = edgeLine([[0, 3.3], [9, 3.9], [21, 4.3], [30, 4.5], [320, 4.5], [328, 4.1], [339, 3.4], [348, 2.4], [353, 1.8], [360, .5], [365, -.6], [368, -1.3]]);
const LEFT = [edgeLine([[351, -16.9], [361, -17.9], [368, -19.2]]), edgeLine([[350, -6.6], [356, -7], [362, -7.9], [368, -9]])];
/** The downstream road loses a lane along the first ramp, before the arches begin. */
const OUTER = edgeLine([[0, 17.3], [40, 17.2], [47, 15.5], [320, 15.5], [328, 15.1], [339, 14.4], [348, 13.6], [353, 12.9], [360, 11.7], [367, 10.5], [368, 10.3]]);
export const roadAt = (s) => [[LEFT[0](s), LEFT[1](s)], [RIGHT(s), OUTER(s)]];
export const EDGES = [0, 1].map((i) => [0, 1].map((j) => (s) => roadAt(s)[i][j]));
const base = createBridgeProfile({
  ...SPEC, width: 44, railGap: 4, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: A, sampleS: A - 20 }, { s: Z, sampleS: Z + 20 }, { s: length, sampleS: length }],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;

// Road levels read on the LiDAR over the river, joined by a monotone cubic; the first and last stretches are the flat-map ramps, whose grade is the third number.
const KNOTS = [[0,0], [10,0.37,0.074], [49,3.25,0.074], [70,4.45], [118,5.35], [180,5.95], [242,5.4], [285,4.6], [313,3.5,-0.069], [358,0.38,-0.069], [368,0]];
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
/** Stations every sweep keeps: where the grade changes, so road, slab and rails bend together at both detail levels. */
const EXTRA = [8, L - 8, 9, 21, 30, 40, 47, 320, 328, 339, 348, 353, 361, ...KNOTS.slice(1, -1).flatMap((k, i, all) => [k[0], (k[0] + (all[i + 1]?.[0] ?? L)) / 2])].sort((a, b) => a - b);
export const PROFILE = withRoadSpan({ ...base, EXTRA, deckHeight, bridgePoint, meshStep: 5, approachCentres: (s) => roadAt(s).map(([a, b]) => (a + b) / 2) }, roadAt);
