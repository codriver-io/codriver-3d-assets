// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { mercStretch, lngToMercX, latToMercY, mercXToLng, mercYToLat } from '../../../facade/geo.js';
import { SPEC, PALETTES } from './config.js';

// Stations run from the Avenue du Pont de l'Europe (Strasbourg) to the Straßburger Straße (Kehl). The model's own frame has x along
// the girders, turned TURN from east towards south; heights are metres above the Strasbourg bank.
export const TURN = -21.747 * Math.PI / 180, ZC = 4.4, HALF = 9.25, ROAD = 7.3;   // axis offset, half deck, half carriageway (6.1 in reality: the mapped lanes need 7.3)
export const XP = 39.7, WEST = -96, EAST = 181;                                    // river pier, ends of the structure
/** Road surface of the structure: a long vertical curve with its crown over the pier. */
export const deckY = (x) => 11.2 - 1.1e-4 * (x - XP) ** 2;
const C = Math.cos(TURN), S = Math.sin(TURN), axis = (x) => [x * C - ZC * S, x * S + ZC * C];
// Street axes beyond the abutments, from the mapped roads; in Kehl the line halfway between the two carriageways.
const STREET_W = [[-202.1, 127.5], [-195.9, 123.1], [-142.9, 83.9], [-120.7, 66.1], [-98.9, 47.2]], STREET_E = [[181.5, -68.5], [204, -88], [232.9, -119.8], [261.8, -144.7], [290, -168.5]];
const K = mercStretch(SPEC.origin[1]), lngLat = ([x, z]) => [mercXToLng(lngToMercX(SPEC.origin[0]) + x * K), mercYToLat(latToMercY(SPEC.origin[1]) - z * K)];
const line = [...STREET_W, axis(WEST), axis(EAST), ...STREET_E], acc = line.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0), a), []);
/** Stations of the two ends of the structure, and the whole length. */
export const SW = acc[STREET_W.length], SE = acc[STREET_W.length + 1], LENGTH = acc.at(-1), PROUD = .1;
// In Kehl the carriageways part round a verge: [station, left edges, right edges], metres right of the axis.
const PART = [[SE, [-ROAD, -.02], [.02, ROAD]], [acc[STREET_W.length + 2], [-ROAD, .4], [.9, 8.8]], [450, [-ROAD, .9], [2.4, 12.4]], [acc[STREET_W.length + 3], [-9.4, -.3], [3, 13]], [480, [-12.2, -3.3], [5.2, 15.1]], [acc[STREET_W.length + 4], [-16.7, -7.8], [8.2, 17.8]], [531, [-16.7, -7.8], [8.2, 17.8]], [533, [-16.7, -4.5], [8.2, 17.8]], [LENGTH, [-16.7, -4.5], [6, 17.3]]];
/** Stations of the turning lane across the verge. */
export const TURNING = [509, 533];
export function roadEdgesAt(s) {
  if (s <= SE) return [PART[0][1], PART[0][2]];
  let i = 1; while (i < PART.length - 1 && PART[i][0] < s) i++;
  const a = PART[i - 1], b = PART[i], t = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0])));
  return [1, 2].map((k) => a[k].map((v, j) => v + (b[k][j] - v) * t));
}
/** Ramp of length R at `u` metres from its foot: a 30 m curve, one steady grade, 20 m easing into the deck's own slope `m`. */
function ramp(u, R, top, m) {
  const g = (top - PROUD - 10 * m) / (R - 25);
  if (u < 30) return PROUD + g * u * u / 60;
  if (u < R - 20) return PROUD + g * (u - 15);
  const v = u - R + 20; return PROUD + g * (R - 35) + g * v + (m - g) * v * v / 40;
}
// Ground beside the two abutments, about 137.5 m above sea level.
const BANKS = [[7.79995, 48.57326], [7.8038, 48.5748]];
const smooth = (t) => t * t * (3 - 2 * t), slope = (x) => 2.2e-4 * Math.abs(x - XP);
/** `ends` lifts only the two street ramps: the girders keep their level. */
export function deckHeight(s, ends = [0, 0]) {
  s = Math.max(0, Math.min(LENGTH, s));
  if (s < SW) return ramp(s, SW, deckY(WEST), slope(WEST)) + ends[0] * (1 - smooth(s / SW));
  if (s > SE) return ramp(LENGTH - s, LENGTH - SE, deckY(EAST), slope(EAST)) + ends[1] * smooth((s - SE) / (LENGTH - SE));
  return deckY(WEST + s - SW);
}
const base = createBridgeProfile({
  ...SPEC, width: 38, palette: PALETTES.light, centerline: line.map(lngLat), roadEdges: [PART[0][1], PART[0][2]], roadEdgesAt, terrainPolicy: 'bank-fit', lateralBankFit: { blendM: 60 }, clipStandardEnds: true,
  // The structure is set out from the river bank; the streets behind it stand on their own, higher ground.
  groundControls: ({ length }) => [{ s: 0, sampleS: 0 }, { s: SW, sampleLngLat: BANKS[0] }, { s: SE, sampleLngLat: BANKS[1] }, ...[60, 40, 20, 0].map((u) => ({ s: length - u, sampleS: length - u }))],
  profile: ({ length }) => [[0, 'start'], [length, 'end']],
});
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
function bridgeRoadHeight(lng, lat, heading, ends, joins, sections) {
  if (base.bridgeRoadHeight(lng, lat, heading, ends, joins, sections) === null) return null;
  const q = base.bridgeLocal(lng, lat); return deckHeight(base.projectBridge(q.x, q.z).s, ends);
}
// Kehl: the street is at grade where the line ends.
export const PROFILE = { ...base, fixedApproaches: [null, 0], ownershipMargin: 2, ownsAcross: (x, z) => { const q = base.projectBridge(x, z); return q.s > TURNING[0] && q.s < TURNING[1] && q.lateral > -8.6 && q.lateral < 8.6; }, deckHeight, bridgePoint, bridgeRoadHeight, fittedLateral: (_s, d) => d };
